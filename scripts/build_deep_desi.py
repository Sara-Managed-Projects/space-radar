#!/usr/bin/env python3
"""DESI DR1's galaxies at the cosmic-web scale (forge internal #21, spec 0075 task 23, DS-D05): the data behind
scene/deep/desi.js, baked into site/data/deep/desi.json (the manifest, with the footprint) and four tiles
site/data/deep/desi-0.bin ... desi-3.bin.

    python3 scripts/build_deep_desi.py --fetch [--cache DIR]   # stream four LSS clustering files, keep RA, Dec and z (about 670 MB read, 85 MB kept)
    python3 scripts/build_deep_desi.py --bake  [--cache DIR]   # the columns -> the manifest and the tiles
    python3 scripts/build_deep_desi.py --outline               # the masks (registry/desi/) -> the manifest's outline, standard library only
    python3 scripts/build_deep_desi.py --check                 # the tiles are the size and hash the manifest says, and the outline rebuilt from the masks is the shipped one

(--fetch and --bake need numpy, installed or not; --check needs only the standard library.)

SOURCE. DESI Data Release 1 (DESI Collaboration et al. 2026, "Data Release 1 of the Dark Energy Spectroscopic Instrument",
AJ 171, 285; arXiv:2503.14745), https://data.desi.lbl.gov/doc/releases/dr1/ (read 2026-12-02): "released under the Creative
Commons Attribution 4.0 International License (CC BY 4.0)"; the acknowledgement text of
https://data.desi.lbl.gov/doc/acknowledgments/ (read 2026-12-02) is in CREDITS.md. The files are the large-scale-structure
CLUSTERING catalogues of LSScats v1.5 (DESI Collaboration et al. 2025, "DESI 2024 II: sample definitions, characteristics,
and two-point clustering statistics", arXiv:2411.12020; Ross et al. 2025, JCAP 01, 125), pinned by the SHA-256 DESI
publishes beside them (dr1_survey_catalogs_dr1_LSS_iron_LSScats_v1.5.sha256sum), which --fetch checks:
  - BGS_BRIGHT_{NGC,SGC}_clustering.dat.fits: the Bright Galaxy Survey, flux-limited (r < 19.5), 0.01 < z < 0.5;
  - LRG_{NGC,SGC}_clustering.dat.fits: the luminous red galaxies, 0.4 < z < 1.1.
A clustering catalogue holds only targets with a GOOD redshift (no redshift warning, a confident fit) inside the parts of
the sky the survey covered well enough to measure clustering, so the quality flag is the catalogue's own cut; nothing is
fitted here. Only RA, DEC and Z are read: each file is streamed once (never stored), its hash checked as it passes.
REDUCED HERE.
  - THE SAMPLE, DENSER NEAR US, IN LEVELS OF DETAIL (round 4 of the look). Each galaxy draws one seeded uniform number u, and
    LEVELS says, as a share of the catalogue at its redshift, how many each level of detail takes: level L holds the galaxies
    whose u falls between the sum of the shares below it and that sum plus its own, so the levels never share a galaxy and
    any first few of them are a random sample of the catalogue, a denser one near us. A level's share is `flat + near * s(z)`
    with s(z) = 1 / (1 + (z / z0)^4): near us (z < 0.1, 1.4 billion light-years) up to 43 % of the bright galaxies are kept,
    past z 0.3 about 3 %, and of the red ones (z 0.4 to 1.1) 2.6 %. Smooth in z, so no shell edge is drawn into the
    picture. The share at every z is in the manifest (`levels`), and so is how many each level holds. Within a flux-limited
    survey that is already dense near us and thin far away, so the picture keeps the survey's own selection, more of it near.
  - FOUR TILES, ONE PER LEVEL (scene/deep/desi.js loads them by the camera's place and the device's tier): level 0 is the
    whole survey, coarse, for every device; level 1 the near detail a phone gets too; level 2 more of the far survey for a
    laptop (T1 and up); level 3 the densest near detail for a desktop (T2). A level whose detail is near (its z0) is fetched
    only while the camera is within the layer's reach of it, so from 25 billion light-years a desktop draws the coarse
    survey and from 1 to 5 billion the dense one. Each tile's rows are shuffled.
  - A ROW is 6 bytes: RA as uint16 (360/65536 deg, 20 arcsec), Dec as int16 (90/32767 deg), and a uint16 with the
    sample in its top bit (0 bright, 1 red) and z/Z_MAX in the other 15 (Z_MAX/32767 = 3.7e-5 in z, half a million
    light-years at most). The DISTANCE is not baked: scene/deep/desi.js reads each z through data/cosmology.js, the map's
    one cosmology (Planck 2018), so this file and the map can never disagree about it.
  - THE FOOTPRINT: the sky the drawn catalogues cover, on an equal-area grid of FOOT_DEG bands in declination, each band
    cut into round(360 cos(dec) / FOOT_DEG) cells. A cell is in the footprint when the bright or the red catalogue (all of
    it, not just the drawn share) has at least FOOT_SHARE of its median count per occupied cell there: DR1's first year laid
    its tiles over the whole planned footprint with gaps between them, so a cell with a few galaxies at a tile's rim is
    not counted as covered. A lone empty cell with all four neighbours in is filled (a bright star's mask), and a lone full
    cell with none is dropped. One mask per sample (the bright galaxies were observed in bright time, the red ones in dark
    time, on different tiles), each one bit per cell, kept in registry/desi/footprint-masks.json and NOT shipped: the manifest
    carries the masks' areas and the OUTLINE traced from them (outline_of below), which scene/deep/desi.js draws at each sample's far end.
    With FOOT_SHARE at 0.25 the bright mask is 9 745 and the red 9 401 square degrees, against the 9 739 (bright) and 9 528
    (dark) DESI's release page gives for DR1's Main Survey (a sweep on a runner, 2026-12-02: 0.1 gives 10 251 and 9 886,
    0.5 gives 8 938 and 8 411); their union (the OR of the two) is about 12 130. The catalogues' own `#area is` lines (*_nz.txt, an effective
    area weighted by completeness) are kept beside them.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import math
import struct
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "site" / "data" / "deep"
OUT_JSON = OUT_DIR / "desi.json"
TILES = 4  # one per level of detail (LEVELS)
DEFAULT_CACHE = Path.home() / "space-radar-handoff" / "desi-cache"
BASE = "https://data.desi.lbl.gov/public/dr1/survey/catalogs/dr1/LSS/iron/LSScats/v1.5/"
SUMS = "dr1_survey_catalogs_dr1_LSS_iron_LSScats_v1.5.sha256sum"
READ_ON = "2026-12-02"
UA = "space-radar-build (https://github.com/Sara-Managed-Projects/space-radar)"
# The four catalogues: (file, sample, the SHA-256 DESI publishes for it, read 2026-12-02)
FILES = [
    ("BGS_BRIGHT_NGC_clustering.dat.fits", "bgs", "04b86400761459a30592d52e86cb56cdd9457c1a6a3b8a310e31f517e9dfc5b1"),
    ("BGS_BRIGHT_SGC_clustering.dat.fits", "bgs", "1a411153ebb6f492f45d55ac7347fc702665994c8fd94ffe71f29a160c3fe053"),
    ("LRG_NGC_clustering.dat.fits", "lrg", "84548c4ea5208232f1c2f04416ddf272c72fa31313e3bbb60e67d134f186a027"),
    ("LRG_SGC_clustering.dat.fits", "lrg", "ae478557d9ef70257cc689197052515f5ebbc0b23359c81159a8ad3289332e69"),
]
NZ = ["BGS_BRIGHT_NGC_nz.txt", "BGS_BRIGHT_SGC_nz.txt", "LRG_NGC_nz.txt", "LRG_SGC_nz.txt"]
COLUMNS = ("RA", "DEC", "Z")
# The levels of detail (see THE SAMPLE above): per sample, per level, the share of the catalogue `flat + near / (1 + (z / z0)^4)`,
# and the lowest device tier that fetches it. Chosen on 2026-12-02 against the round 3 sample's redshifts so a desktop's four
# levels are about 2.9 MB and a phone's two about 1.47 MB (registry/budgets.yaml deep_desi_bytes, deep_desi_phone_bytes).
LEVELS = [
    {"level": 0, "tier": 0, "bgs": {"flat": 0.012, "near": 0.100, "z0": 0.10}, "lrg": {"flat": 0.014, "near": 0.0, "z0": None}},
    {"level": 1, "tier": 0, "bgs": {"flat": 0.0, "near": 0.085, "z0": 0.12}, "lrg": {"flat": 0.0, "near": 0.0, "z0": None}},
    {"level": 2, "tier": 1, "bgs": {"flat": 0.008, "near": 0.028, "z0": 0.16}, "lrg": {"flat": 0.012, "near": 0.0, "z0": None}},
    {"level": 3, "tier": 2, "bgs": {"flat": 0.0, "near": 0.160, "z0": 0.11}, "lrg": {"flat": 0.0, "near": 0.0, "z0": None}},
]
DESKTOP_BYTES = 3000000   # registry/budgets.yaml deep_desi_bytes
PHONE_BYTES = 1500000     # registry/budgets.yaml deep_desi_phone_bytes


def level_share(c: dict, z):
    """A level's share of one sample's catalogue at redshift z (a float or a numpy array)."""
    if not c["near"] or not c["z0"]:
        return c["flat"] + 0 * z
    return c["flat"] + c["near"] / (1 + (z / c["z0"]) ** 4)
SEED = 826
Z_MAX = 1.2
FOOT_DEG = 0.5
FOOT_MIN = 3
FOOT_SHARE = 0.25
MAGIC = b"SRDS"
VERSION = 1
STRIDE = 6


def get(url: str, rng: str | None = None):
    req = urllib.request.Request(url, headers={"User-Agent": UA, **({"Range": rng} if rng else {})})
    return urllib.request.urlopen(req, timeout=120)


def published_sums() -> dict:
    with get(BASE + SUMS) as r:
        text = r.read().decode()
    out = {}
    for line in text.splitlines():
        parts = line.split()
        if len(parts) == 2:
            out[parts[1]] = parts[0]
    return out


def read_exact(stream, n: int, h) -> bytes:
    buf = bytearray()
    while len(buf) < n:
        chunk = stream.read(n - len(buf))
        if not chunk:
            raise SystemExit("desi: the stream ended early")
        buf += chunk
    h.update(buf)
    return bytes(buf)


def header(stream, h) -> dict:
    """One FITS header (2880-byte blocks to END) as {keyword: value string}."""
    cards = {}
    while True:
        block = read_exact(stream, 2880, h)
        done = False
        for i in range(0, 2880, 80):
            card = block[i:i + 80].decode("ascii", "replace")
            key = card[:8].strip()
            if key == "END":
                done = True
                break
            if card[8:10] == "= ":
                val = card[10:].split("/")[0].strip().strip("'").strip()
                cards[key] = val
        if done:
            return cards


FORMS = {"K": (8, ">i8"), "D": (8, ">f8"), "E": (4, ">f4"), "J": (4, ">i4"), "I": (2, ">i2"), "A": (1, "S1"), "L": (1, "S1"), "B": (1, "u1")}


def fetch_one(cache: Path, name: str, want_sha: str):
    import numpy as np
    out = cache / (name.replace(".fits", ".npz"))
    if out.exists():
        print(f"desi: {name} already read", flush=True)
        return
    h = hashlib.sha256()
    t0 = time.time()
    with get(BASE + name) as r:
        header(r, h)  # the empty primary
        cards = header(r, h)
        width, rows, nf = int(cards["NAXIS1"]), int(cards["NAXIS2"]), int(cards["TFIELDS"])
        offsets, at = {}, 0
        for i in range(1, nf + 1):
            form = cards[f"TFORM{i}"].strip()
            rep = int(form[:-1]) if len(form) > 1 else 1
            size, dt = FORMS[form[-1]]
            offsets[cards[f"TTYPE{i}"].strip()] = (at, dt)
            at += size * rep
        if at != width:
            raise SystemExit(f"desi: {name}: the columns are {at} bytes, the row {width}")
        dtype = np.dtype({"names": list(COLUMNS), "formats": [offsets[c][1] for c in COLUMNS], "offsets": [offsets[c][0] for c in COLUMNS], "itemsize": width})
        cols = {c: np.empty(rows, dtype=np.float64) for c in COLUMNS}
        step = 100000
        for start in range(0, rows, step):
            n = min(step, rows - start)
            a = np.frombuffer(read_exact(r, n * width, h), dtype=dtype, count=n)
            for c in COLUMNS:
                cols[c][start:start + n] = a[c]
        rest = r.read()
        h.update(rest)
    got = h.hexdigest()
    if got != want_sha:
        raise SystemExit(f"desi: {name}: sha256 {got}, DESI publishes {want_sha}")
    np.savez(out, ra=cols["RA"], dec=cols["DEC"], z=cols["Z"].astype(np.float32), sha256=np.array(got))
    print(f"desi: {name}: {rows} rows, sha256 ok, {time.time() - t0:.0f} s", flush=True)


def fetch(cache: Path):
    cache.mkdir(parents=True, exist_ok=True)
    sums = published_sums()
    for name, _, pinned in FILES:
        if pinned and sums.get(name) != pinned:
            raise SystemExit(f"desi: DESI's sum for {name} is now {sums.get(name)}, pinned {pinned}")
        fetch_one(cache, name, sums[name])
    for name in NZ:
        with get(BASE + name) as r:
            body = r.read()
        if hashlib.sha256(body).hexdigest() != sums.get(name):
            raise SystemExit(f"desi: {name}: not the published sum")
        (cache / name).write_bytes(body)
    (cache / "sums.json").write_text(json.dumps({k: sums[k] for k in [f[0] for f in FILES] + NZ}, indent=1))


# ---------------------------------------------------------------------------------------------- the footprint
def bands():
    """The equal-area grid: for each band of FOOT_DEG in Dec, its lower edge and its number of cells."""
    out = []
    n = int(round(180 / FOOT_DEG))
    for b in range(n):
        lo = -90 + b * FOOT_DEG
        mid = lo + FOOT_DEG / 2
        out.append((lo, max(1, int(round(360 * math.cos(math.radians(mid)) / FOOT_DEG)))))
    return out


def footprint(parts):
    """`parts`: [(ra, dec)] per sample. A cell is in when one sample has at least FOOT_SHARE of its usual count there."""
    import numpy as np
    B = bands()
    starts = np.cumsum([0] + [c for _, c in B])
    on = np.zeros(int(starts[-1]), bool)
    floors = []
    for kind_ra, kind_dec in parts:
        b = np.clip(((kind_dec + 90) / FOOT_DEG).astype(np.int64), 0, len(B) - 1)
        ncell = np.array([c for _, c in B])[b]
        c = np.clip((kind_ra % 360 / 360 * ncell).astype(np.int64), 0, ncell - 1)
        counts = np.bincount(starts[b] + c, minlength=int(starts[-1]))
        floor = max(FOOT_MIN, FOOT_SHARE * float(np.median(counts[counts > 0])))
        floors.append(round(floor, 1))
        on |= counts >= floor

    def cell(bi, x):  # the cell of band bi under RA x (deg)
        n = B[bi][1]
        return int(starts[bi] + int(x % 360 / 360 * n) % n)

    def neighbours(bi, ci):
        n = B[bi][1]
        mid = (ci + 0.5) * 360 / n
        out = [starts[bi] + (ci - 1) % n, starts[bi] + (ci + 1) % n]
        if bi > 0:
            out.append(cell(bi - 1, mid))
        if bi < len(B) - 1:
            out.append(cell(bi + 1, mid))
        return out

    fixed = on.copy()
    filled = dropped = 0
    for bi in range(len(B)):
        for ci in range(B[bi][1]):
            k = starts[bi] + ci
            ns = [on[j] for j in neighbours(bi, ci)]
            if not on[k] and all(ns):
                fixed[k] = True
                filled += 1
            elif on[k] and not any(ns):
                fixed[k] = False
                dropped += 1
    on = fixed
    # area: each band's cells share its area equally
    area = 0.0
    sq = (180 / math.pi) ** 2
    for bi, (lo, n) in enumerate(B):
        band_sr = 2 * math.pi * (math.sin(math.radians(lo + FOOT_DEG)) - math.sin(math.radians(lo)))
        area += on[starts[bi]:starts[bi] + n].sum() * band_sr / n * sq
    total = 4 * math.pi * sq
    return {"on": on, "area": area, "sky": total, "floors": floors, "filled": filled, "dropped": dropped, "cells": int(starts[-1]), "onCells": int(on.sum())}


def union_of(feet: dict) -> dict:
    """The sky either sample covers: the OR of the two masks (what scene/deep/desi.js draws), and its area."""
    import numpy as np
    on = np.logical_or.reduce([f["on"] for f in feet.values()])
    B = bands()
    starts = np.cumsum([0] + [c for _, c in B])
    sq = (180 / math.pi) ** 2
    area = 0.0
    for bi, (lo, n) in enumerate(B):
        band_sr = 2 * math.pi * (math.sin(math.radians(lo + FOOT_DEG)) - math.sin(math.radians(lo)))
        area += on[starts[bi]:starts[bi] + n].sum() * band_sr / n * sq
    return {"on": on, "area": area, "sky": 4 * math.pi * sq, "cells": int(starts[-1]), "onCells": int(on.sum())}


# ---------------------------------------------------------------------------------------------- the outline
# What is DRAWN of the footprint (the lead's review of PR 1517: every cell edge of the mask drawn was a jagged mesh that
# filled the frame). Standard library only, so --check can rebuild it anywhere from the committed masks (MASKS_FILE).
#   1. Each sample's mask is read onto a plane per galactic cap (OUTLINE_CAPS): a Lambert azimuthal EQUAL-AREA projection
#      about the cap's middle, OUTLINE_PIX degrees a pixel (a pixel is OUTLINE_PIX^2 square degrees wherever it is, so the
#      areas below are true). A pixel belongs to the cap whose middle is nearer.
#   2. MERGE: the mask blurred (a Gaussian of OUTLINE_MERGE_SIGMA degrees) and cut at OUTLINE_MERGE_LEVEL, so the gaps
#      between DR1's round tiles (about 3 degrees across) close; the largest connected region is the cap's survey.
#   3. HOLES: an unobserved patch inside it smaller than OUTLINE_HOLE_MIN square degrees (about 12 degrees across) is filled;
#      a larger one (DR1 has three: one in the bright sample's northern cap, two in the red one's) stays a hole, its own ring.
#   4. SMOOTH: the region blurred again (OUTLINE_SMOOTH_SIGMA) and traced at half height by marching squares; the line is
#      then simplified (Douglas-Peucker, OUTLINE_SIMPLIFY degrees) and stored in hundredths of a degree.
# So each sample has ONE closed outer ring per cap (the north and the south galactic caps are apart on the sky) and its large
# holes; never a cell edge. The area the words say stays the MASK's (what was observed, 29 %): the outline encloses more,
# because it closes the gaps between tiles, and the manifest says both.
MASKS_FILE = ROOT / "registry" / "desi" / "footprint-masks.json"
OUTLINE_CAPS = (("ngc", 185.0, 32.0), ("sgc", 15.0, 5.0))
OUTLINE_PIX = 0.5
OUTLINE_EXTENT = 80.0
OUTLINE_MERGE_SIGMA = 1.5
OUTLINE_MERGE_LEVEL = 0.35
OUTLINE_HOLE_MIN = 150.0
OUTLINE_SMOOTH_SIGMA = 1.5
OUTLINE_SIMPLIFY = 0.08
D2R = math.pi / 180


def _unit(ra, dec):
    a, d = ra * D2R, dec * D2R
    return (math.cos(d) * math.cos(a), math.cos(d) * math.sin(a), math.sin(d))


def _frame(ra0, dec0):
    c = _unit(ra0, dec0)
    e = (-math.sin(ra0 * D2R), math.cos(ra0 * D2R), 0.0)
    n = (c[1] * e[2] - c[2] * e[1], c[2] * e[0] - c[0] * e[2], c[0] * e[1] - c[1] * e[0])
    return c, e, n


def _from_plane(fr, x, y):
    """The plane's point (degrees) back to RA and Dec; None outside the projection's disc."""
    c, e, n = fr
    X, Y = x * D2R, y * D2R
    r2 = X * X + Y * Y
    if r2 > 4:
        return None
    s = math.sqrt(1 - r2 / 4)
    v = [X * s * e[i] + Y * s * n[i] + (1 - r2 / 2) * c[i] for i in range(3)]
    return math.degrees(math.atan2(v[1], v[0])) % 360, math.degrees(math.asin(max(-1.0, min(1.0, v[2]))))


def _blur(g, n, sigma_px):
    r = int(math.ceil(3 * sigma_px))
    w = [math.exp(-0.5 * (i / sigma_px) ** 2) for i in range(-r, r + 1)]
    tot = sum(w)
    w = [x / tot for x in w]
    tmp = [0.0] * (n * n)
    for y in range(n):
        row = g[y * n:(y + 1) * n]
        for x in range(n):
            acc = 0.0
            for i in range(max(-r, -x), min(r, n - 1 - x) + 1):
                acc += row[x + i] * w[i + r]
            tmp[y * n + x] = acc
    out = [0.0] * (n * n)
    for y in range(n):
        for x in range(n):
            acc = 0.0
            for i in range(max(-r, -y), min(r, n - 1 - y) + 1):
                acc += tmp[(y + i) * n + x] * w[i + r]
            out[y * n + x] = acc
    return out


def _components(on, n):
    """4-connected regions where on[k]: [(cells, whether it touches the plane's border)]."""
    seen = bytearray(n * n)
    out = []
    for k in range(n * n):
        if seen[k] or not on[k]:
            continue
        stack, cells, border = [k], [], False
        seen[k] = 1
        while stack:
            p = stack.pop()
            cells.append(p)
            y, x = divmod(p, n)
            if x in (0, n - 1) or y in (0, n - 1):
                border = True
            for q in (p - 1 if x > 0 else -1, p + 1 if x < n - 1 else -1, p - n if y > 0 else -1, p + n if y < n - 1 else -1):
                if q >= 0 and not seen[q] and on[q]:
                    seen[q] = 1
                    stack.append(q)
        out.append((cells, border))
    return out


def _contours(f, n, level):
    """The closed lines where f == level (marching squares on the grid padded with zeros, so every line closes), in pixels."""
    def val(y, x):
        return f[y * n + x] if 0 <= x < n and 0 <= y < n else 0.0

    def point(key):
        kind, y, x = key
        if kind == "h":
            a, b = val(y, x), val(y, x + 1)
            return (x + (level - a) / (b - a), float(y))
        a, b = val(y, x), val(y + 1, x)
        return (float(x), y + (level - a) / (b - a))

    link = {}

    def add(k1, k2):
        link.setdefault(k1, []).append(k2)
        link.setdefault(k2, []).append(k1)

    for y in range(-1, n):
        for x in range(-1, n):
            a, b, c, d = val(y, x), val(y, x + 1), val(y + 1, x + 1), val(y + 1, x)
            idx = (a >= level) | ((b >= level) << 1) | ((c >= level) << 2) | ((d >= level) << 3)
            if idx in (0, 15):
                continue
            top, right, bottom, left = ("h", y, x), ("v", y, x + 1), ("h", y + 1, x), ("v", y, x)
            if idx in (5, 10):  # a saddle: the middle's mean decides
                mid = (a + b + c + d) / 4 >= level
                pairs = [(top, left), (bottom, right)] if (idx == 5) == mid else [(top, right), (bottom, left)]
            else:
                es = [e for e, (p, q) in ((top, (a, b)), (right, (b, c)), (bottom, (c, d)), (left, (d, a))) if (p >= level) != (q >= level)]
                pairs = [(es[0], es[1])]
            for p, q in pairs:
                add(p, q)
    rings, used = [], set()
    for start in sorted(link):
        if start in used:
            continue
        ring, prev, cur = [], None, start
        while True:
            used.add(cur)
            ring.append(point(cur))
            nxt = [k for k in link[cur] if k != prev]
            if not nxt:
                break
            prev, cur = cur, nxt[0]
            if cur == start:
                break
        rings.append(ring)
    return rings


def _area(ring):
    return sum(ring[i - 1][0] * ring[i][1] - ring[i][0] * ring[i - 1][1] for i in range(len(ring))) / 2


def _simplify(ring, tol):
    """Douglas-Peucker on a closed ring, cut at the point farthest from its first."""
    def dp(pts):
        if len(pts) < 3:
            return pts
        (x0, y0), (x1, y1) = pts[0], pts[-1]
        dx, dy = x1 - x0, y1 - y0
        length = math.hypot(dx, dy) or 1e-12
        best, at = -1.0, 0
        for i in range(1, len(pts) - 1):
            dist = abs(dy * (pts[i][0] - x0) - dx * (pts[i][1] - y0)) / length
            if dist > best:
                best, at = dist, i
        if best <= tol:
            return [pts[0], pts[-1]]
        return dp(pts[:at + 1])[:-1] + dp(pts[at:])
    far = max(range(len(ring)), key=lambda i: (ring[i][0] - ring[0][0]) ** 2 + (ring[i][1] - ring[0][1]) ** 2)
    return dp(ring[:far + 1])[:-1] + dp(ring[far:] + [ring[0]])[:-1]


def outline_of(bits_b64: str, deg: float = FOOT_DEG) -> list:
    """One sample's mask (base64, as MASKS_FILE holds it) -> its rings: [{cap, hole, squareDegrees, radec}], radec flat
    [ra, dec, ra, dec, ...] in hundredths of a degree. One outer ring per cap, then that cap's holes."""
    import base64
    raw = base64.b64decode(bits_b64)
    B = bands()
    starts = [0]
    for _, c in B:
        starts.append(starts[-1] + c)

    def on(ra, dec):
        bi = min(len(B) - 1, int((dec + 90) / deg))
        n = B[bi][1]
        k = starts[bi] + int(ra / 360 * n) % n
        return (raw[k >> 3] >> (k & 7)) & 1

    mids = {cap: _unit(ra, dec) for cap, ra, dec in OUTLINE_CAPS}
    n = int(round(2 * OUTLINE_EXTENT / OUTLINE_PIX))
    px2 = OUTLINE_PIX * OUTLINE_PIX
    out = []
    for cap, ra0, dec0 in OUTLINE_CAPS:
        fr = _frame(ra0, dec0)
        g = [0.0] * (n * n)
        for y in range(n):
            for x in range(n):
                p = _from_plane(fr, -OUTLINE_EXTENT + (x + 0.5) * OUTLINE_PIX, -OUTLINE_EXTENT + (y + 0.5) * OUTLINE_PIX)
                if p is None:
                    continue
                v = _unit(*p)
                mine = sum(v[i] * mids[cap][i] for i in range(3))
                if any(sum(v[i] * mids[o][i] for i in range(3)) > mine for o in mids if o != cap):
                    continue
                g[y * n + x] = float(on(*p))
        merged = [1 if v >= OUTLINE_MERGE_LEVEL else 0 for v in _blur(g, n, OUTLINE_MERGE_SIGMA / OUTLINE_PIX)]
        regions = _components(merged, n)
        if not regions:
            continue
        keep = bytearray(n * n)
        for k in max(regions, key=lambda r: len(r[0]))[0]:
            keep[k] = 1
        for cells, border in _components([0 if v else 1 for v in keep], n):
            if not border and len(cells) * px2 < OUTLINE_HOLE_MIN:
                for k in cells:
                    keep[k] = 1
        lines = _contours(_blur([float(v) for v in keep], n, OUTLINE_SMOOTH_SIGMA / OUTLINE_PIX), n, 0.5)
        lines = [[(-OUTLINE_EXTENT + (x + 0.5) * OUTLINE_PIX, -OUTLINE_EXTENT + (y + 0.5) * OUTLINE_PIX) for x, y in r] for r in lines]
        lines.sort(key=lambda r: -abs(_area(r)))
        for i, r in enumerate(lines):
            if i > 0 and abs(_area(r)) < OUTLINE_HOLE_MIN:
                continue
            s = _simplify(r, OUTLINE_SIMPLIFY)
            flat = []
            for x, y in s:
                ra, dec = _from_plane(fr, x, y)
                flat += [int(round(ra * 100)) % 36000, int(round(dec * 100))]
            out.append({"cap": cap, "hole": i > 0, "squareDegrees": round(abs(_area(s)), 1), "radec": flat})
    return out


def outline_block(masks: dict) -> dict:
    """The manifest's footprint.outline from the committed masks."""
    rings = {k: outline_of(masks["bySample"][k]["bits"], masks["deg"]) for k in ("bgs", "lrg")}
    enclosed = {k: round(sum(-r["squareDegrees"] if r["hole"] else r["squareDegrees"] for r in v), 1) for k, v in rings.items()}
    return {
        "rule": (f"what is drawn: per sample, the mask on an equal-area plane per galactic cap ({OUTLINE_PIX} deg pixels), blurred "
                 f"({OUTLINE_MERGE_SIGMA} deg) and cut at {OUTLINE_MERGE_LEVEL} so the gaps between tiles close; the largest region; "
                 f"holes under {int(OUTLINE_HOLE_MIN)} square degrees filled; blurred again ({OUTLINE_SMOOTH_SIGMA} deg), traced at "
                 f"half height and simplified to {OUTLINE_SIMPLIFY} deg. One outer ring per cap, then its larger holes; never a cell edge"),
        "unit": "radec: flat [ra, dec, ...] in hundredths of a degree, the ring closed from its last point to its first",
        "masks": {"file": str(MASKS_FILE.relative_to(ROOT)), "sha256": hashlib.sha256(MASKS_FILE.read_bytes()).hexdigest()},
        "enclosedSquareDegrees": enclosed,
        "bySample": rings,
    }


def write_masks(masks: dict) -> None:
    MASKS_FILE.parent.mkdir(parents=True, exist_ok=True)
    MASKS_FILE.write_text(json.dumps(masks, indent=1, ensure_ascii=False) + "\n")


def footprint_block(masks: dict) -> dict:
    """The manifest's footprint: the masks' figures (what was observed) and the outline (what is drawn); no mask, no cell."""
    return {
        "grid": masks["grid"],
        "deg": masks["deg"],
        "rule": masks["rule"],
        "squareDegrees": masks["squareDegrees"],
        "skyShare": masks["skyShare"],
        "bySample": {k: {kk: vv for kk, vv in v.items() if kk != "bits"} for k, v in masks["bySample"].items()},
        "published": masks["published"],
        "catalogueAreas": masks["catalogueAreas"],
        "outline": outline_block(masks),
    }


def nz_area(text: str) -> float:
    for line in text.splitlines():
        if line.startswith("#area is"):
            return float(line.split("is")[1].replace("square degrees", "").strip())
    return float("nan")


def bake(cache: Path):
    import numpy as np
    sums = json.loads((cache / "sums.json").read_text())
    data = {"bgs": [], "lrg": []}
    for name, kind, _ in FILES:
        d = np.load(cache / name.replace(".fits", ".npz"))
        data[kind].append((d["ra"], d["dec"], d["z"].astype(np.float64)))
    cat = {k: tuple(np.concatenate([p[i] for p in v]) for i in range(3)) for k, v in data.items()}
    full = {k: len(v[0]) for k, v in cat.items()}
    zr = {k: [round(float(v[2].min()), 4), round(float(v[2].max()), 4)] for k, v in cat.items()}
    feet = {k: footprint([(cat[k][0], cat[k][1])]) for k in ("bgs", "lrg")}
    foot = union_of(feet)
    rng = np.random.default_rng(SEED)
    # Each galaxy's one number u; level L takes it when u lies between the shares of the levels below and that plus its own.
    rows_of, counts = [], {k: [0] * len(LEVELS) for k in ("bgs", "lrg")}
    for lv in LEVELS:
        rows_of.append([])
    for k in ("bgs", "lrg"):
        ra_k, dec_k, z_k = cat[k]
        u = rng.random(len(z_k))
        lo = np.zeros(len(z_k))
        for lv in LEVELS:
            hi = lo + level_share(lv[k], z_k)
            pick = np.nonzero((u >= lo) & (u < hi))[0]
            counts[k][lv["level"]] = int(len(pick))
            rows_of[lv["level"]].append((ra_k[pick], dec_k[pick], z_k[pick], np.full(len(pick), k == "lrg")))
            lo = hi
        if lo.max() > 1:
            raise SystemExit(f"desi: the {k} levels take more than the whole catalogue somewhere ({lo.max():.3f})")
    tiles = []
    for lv in LEVELS:
        parts = rows_of[lv["level"]]
        ra = np.concatenate([p[0] for p in parts]); dec = np.concatenate([p[1] for p in parts])
        z = np.concatenate([p[2] for p in parts]); red = np.concatenate([p[3] for p in parts])
        if len(z) and (z.max() >= Z_MAX or z.min() < 0):
            raise SystemExit(f"desi: z {z.min()}..{z.max()} outside 0..{Z_MAX}")
        order = rng.permutation(len(z))
        ra, dec, z, red = ra[order], dec[order], z[order], red[order]
        qra = np.round(ra % 360 / 360 * 65536).astype(np.int64) % 65536
        qdec = np.clip(np.round(dec / 90 * 32767), -32767, 32767).astype(np.int16)
        qz = np.clip(np.round(z / Z_MAX * 32767), 0, 32767).astype(np.uint16) | (red.astype(np.uint16) << 15)
        part = np.zeros(len(z), dtype=[("ra", "<u2"), ("dec", "<i2"), ("z", "<u2")])
        part["ra"], part["dec"], part["z"] = qra.astype(np.uint16), qdec, qz
        binary = MAGIC + struct.pack("<III", VERSION, len(part), STRIDE) + part.tobytes()
        # nearZ: a level that adds only near detail (no flat share anywhere) is fetched only while the camera is near it.
        near_only = all(lv[k]["flat"] == 0 for k in ("bgs", "lrg"))
        z0 = max([lv[k]["z0"] for k in ("bgs", "lrg") if lv[k]["z0"] and lv[k]["near"] > 0] or [0]) if near_only else None
        tiles.append({"file": f"desi-{lv['level']}.bin", "level": lv["level"], "tier": lv["tier"], "nearZ": z0, "count": int(len(part)), "bytes": len(binary), "sha256": hashlib.sha256(binary).hexdigest(), "red": int(red.sum()), "_bin": binary})
    rows = sum(t["count"] for t in tiles)
    areas = {n: nz_area((cache / n).read_text()) for n in NZ}
    import base64
    bits = lambda f: base64.b64encode(np.packbits(f["on"].astype(np.uint8), bitorder="little").tobytes()).decode()
    # The masks are the outline's input, kept in the repository (MASKS_FILE), never shipped: the page gets the outline.
    masks = {
        "about": "DESI DR1's footprint masks, the input of the outline scene/deep/desi.js draws (scripts/build_deep_desi.py --bake writes this, --outline and --check read it); not served",
        "grid": f"equal-area: {FOOT_DEG} deg bands in Dec from -90, round(360 cos(dec) / {FOOT_DEG}) cells each, RA from 0; {foot['cells']} cells",
        "deg": FOOT_DEG,
        "rule": f"one mask per sample: a cell is in when that sample's whole catalogue (not the drawn share) has at least {int(FOOT_SHARE * 100)} % of its median count per occupied cell there (floors: bright {feet['bgs']['floors'][0]}, red {feet['lrg']['floors'][0]} galaxies); a lone hole with all four neighbours in is filled, a lone cell with none dropped",
        "mask": "bySample.*.bits: base64 of one bit per cell, band by band from the south, cells from RA 0, little-endian bit order",
        "squareDegrees": round(foot["area"], 1),
        "skyShare": round(foot["area"] / foot["sky"], 4),
        "bySample": {k: {"squareDegrees": round(f["area"], 1), "cells": f["onCells"], "bits": bits(f)} for k, f in feet.items()},
        "published": "DESI DR1 release page (read 2026-12-02), approximate area of the Main Survey: bright 9 739, dark 9 528 square degrees",
        "catalogueAreas": {n: areas[n] for n in NZ},
    }
    write_masks(masks)
    man = {
        "version": VERSION,
        "built": READ_ON,
        "stride": STRIDE,
        "count": int(rows),
        "tiles": [{k: v for k, v in t.items() if k != "_bin"} for t in tiles],
        "row": "uint16 RA (x 360/65536 deg), int16 Dec (x 90/32767 deg), uint16: bit 15 the sample (0 BGS, 1 LRG), bits 0-14 z (x zMax/32767); little-endian, after a 16-byte head SRDS, version, count, stride",
        "zMax": Z_MAX,
        "samples": {
            "bgs": {"name": "Bright Galaxy Survey (BGS_BRIGHT, r < 19.5)", "inCatalogue": full["bgs"], "drawn": sum(counts["bgs"]), "byLevel": counts["bgs"], "z": zr["bgs"]},
            "lrg": {"name": "Luminous red galaxies (LRG)", "inCatalogue": full["lrg"], "drawn": sum(counts["lrg"]), "byLevel": counts["lrg"], "z": zr["lrg"]},
        },
        "seed": SEED,
        "levels": {
            "about": "the share of each sample's catalogue each level takes at redshift z: flat + near / (1 + (z / z0)^4); a level is one tile, fetched from the tier `tier` up (scene/deep/desi.js)",
            "rows": [{k: v for k, v in lv.items()} for lv in LEVELS],
            "shareAt": {k: [[zz, round(float(sum(level_share(lv[k], zz) for lv in LEVELS)), 4)] for zz in (0.02, 0.05, 0.1, 0.15, 0.2, 0.3, 0.45, 0.7, 1.0)] for k in ("bgs", "lrg")},
        },
        "footprint": footprint_block(masks),
        "cosmology": "none baked: scene/deep/desi.js reads each z through data/cosmology.js comovingLy (Planck 2018)",
        "source": {
            "release": "DESI Data Release 1 (DESI Collaboration et al. 2026, AJ 171, 285; arXiv:2503.14745), https://data.desi.lbl.gov/doc/releases/dr1/ (read 2026-12-02)",
            "files": {name: {"url": BASE + name, "sha256": sums[name]} for name in [f[0] for f in FILES] + NZ},
            "catalogues": "LSS clustering catalogues v1.5: DESI Collaboration et al. 2025, DESI 2024 II (arXiv:2411.12020); Ross et al. 2025, JCAP 01, 125",
            "licence": "CC BY 4.0 (https://data.desi.lbl.gov/doc/acknowledgments/, read 2026-12-02); changed here: a random sample, denser near us (levels of detail), quantised, with a footprint drawn from it",
        },
    }
    return man, tiles


def check() -> int:
    if not OUT_JSON.exists():
        print("desi: the manifest is missing", file=sys.stderr)
        return 1
    man = json.loads(OUT_JSON.read_text())
    problems = []
    total = 0
    for t in man["tiles"]:
        p = OUT_DIR / t["file"]
        if not p.exists():
            problems.append(f"{t['file']} is missing")
            continue
        b = p.read_bytes()
        magic, version, count, stride = struct.unpack_from("<4sIII", b, 0)
        if magic != MAGIC or version != VERSION or stride != STRIDE:
            problems.append(f"{t['file']}: head {magic!r} v{version} stride {stride}")
        if len(b) != 16 + count * stride or t["bytes"] != len(b) or t["count"] != count:
            problems.append(f"{t['file']}: {len(b)} bytes for {count} rows; the manifest says {t['bytes']}")
        if hashlib.sha256(b).hexdigest() != t["sha256"]:
            problems.append(f"{t['file']}: sha256 is not the manifest's")
        total += count
    if total != man["count"]:
        problems.append(f"the tiles hold {total} rows, the manifest says {man['count']}")
    # The outline: rebuilt from the committed masks, it must be the shipped one, to the hundredth of a degree.
    fp = man["footprint"]
    if any("bits" in v for v in fp.get("bySample", {}).values()) or "outline" not in fp:
        problems.append("the manifest ships a mask, or no outline")
    elif not MASKS_FILE.exists():
        problems.append(f"{MASKS_FILE.relative_to(ROOT)} is missing")
    else:
        if hashlib.sha256(MASKS_FILE.read_bytes()).hexdigest() != fp["outline"]["masks"]["sha256"]:
            problems.append(f"{MASKS_FILE.relative_to(ROOT)} is not the masks the outline was built from")
        if footprint_block(json.loads(MASKS_FILE.read_text())) != fp:
            problems.append("the footprint rebuilt from the masks is not the shipped one (python3 scripts/build_deep_desi.py --outline)")
    if problems:
        print("desi: " + "; ".join(problems), file=sys.stderr)
        return 1
    rings = {k: len(v) for k, v in fp["outline"]["bySample"].items()}
    print(f"desi ok: {total} galaxies in {len(man['tiles'])} tiles, footprint {fp['squareDegrees']} square degrees observed, outline rebuilt from the masks ({rings['bgs']} rings bright, {rings['lrg']} red)")
    return 0


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--fetch", action="store_true")
    ap.add_argument("--bake", action="store_true")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--outline", action="store_true", help="rebuild the manifest's footprint from the committed masks (standard library only)")
    ap.add_argument("--cache", type=Path, default=DEFAULT_CACHE)
    a = ap.parse_args(argv)
    if a.fetch:
        fetch(a.cache)
    if a.bake:
        man, tiles = bake(a.cache)
        man_bytes = len(json.dumps(man, indent=1, ensure_ascii=False)) + 1
        desk = man_bytes + sum(t["bytes"] for t in tiles)
        phone = man_bytes + sum(t["bytes"] for t in tiles if t["tier"] == 0)
        print(f"desi: levels {[t['count'] for t in tiles]} rows; a desktop {desk} B, a phone {phone} B")
        if desk > DESKTOP_BYTES or phone > PHONE_BYTES:
            raise SystemExit(f"desi: over the budget (desktop {desk} of {DESKTOP_BYTES}, phone {phone} of {PHONE_BYTES})")
        for t in tiles:
            (OUT_DIR / t["file"]).write_bytes(t["_bin"])
        OUT_JSON.write_text(json.dumps(man, indent=1, ensure_ascii=False) + "\n")
        print(f"desi: {man['count']} galaxies, {sum(t['bytes'] for t in tiles)} bytes in {len(tiles)} tiles, manifest {OUT_JSON.stat().st_size} bytes; footprint {man['footprint']['squareDegrees']} sq deg")
    if a.outline:
        man = json.loads(OUT_JSON.read_text())
        man["footprint"] = footprint_block(json.loads(MASKS_FILE.read_text()))
        OUT_JSON.write_text(json.dumps(man, indent=1, ensure_ascii=False) + "\n")
        print(f"desi: the outline rebuilt from {MASKS_FILE.relative_to(ROOT)}: manifest {OUT_JSON.stat().st_size} bytes")
    if a.check or not (a.fetch or a.bake or a.outline):
        return check()
    return 0


if __name__ == "__main__":
    sys.exit(main())
