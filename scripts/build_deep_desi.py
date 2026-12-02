#!/usr/bin/env python3
"""DESI DR1's galaxies at the cosmic-web scale (forge internal #21, spec 0075 task 23, DS-D05): the data behind
scene/deep/desi.js, baked into site/data/deep/desi.json (the manifest, with the footprint) and four tiles
site/data/deep/desi-0.bin ... desi-3.bin.

    python3 scripts/build_deep_desi.py --fetch [--cache DIR]   # stream four LSS clustering files, keep RA, Dec and z (about 670 MB read, 85 MB kept)
    python3 scripts/build_deep_desi.py --bake  [--cache DIR]   # the columns -> the manifest and the tiles
    python3 scripts/build_deep_desi.py --check                 # the tiles are the size and hash the manifest says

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
  - THE SAMPLE: a seeded uniform random BGS_SHARE of the bright galaxies and LRG_SHARE of the red ones. Uniform, so the
    picture keeps the survey's real selection: dense near us, thinner with distance as the faint galaxies drop out of a
    flux-limited sample, and the red galaxies' own band farther out. The counts are in the manifest.
  - FOUR TILES, each a random quarter of the sample (the rows are shuffled, then dealt), so any number of tiles is the
    same picture at a lower density: a phone loads two, a desktop four (scene/deep/desi.js TILES_BY_TIER).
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
    time, on different tiles), each one bit per cell; scene/deep/desi.js draws each one's edge at its sample's far end.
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
TILES = 4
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
BGS_SHARE = 0.045
LRG_SHARE = 0.045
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
    picks = {}
    for k, share in (("bgs", BGS_SHARE), ("lrg", LRG_SHARE)):
        n = full[k]
        picks[k] = np.sort(rng.choice(n, size=int(round(n * share)), replace=False))
    ra = np.concatenate([cat[k][0][picks[k]] for k in ("bgs", "lrg")])
    dec = np.concatenate([cat[k][1][picks[k]] for k in ("bgs", "lrg")])
    z = np.concatenate([cat[k][2][picks[k]] for k in ("bgs", "lrg")])
    red = np.concatenate([np.zeros(len(picks["bgs"]), bool), np.ones(len(picks["lrg"]), bool)])
    if z.max() >= Z_MAX or z.min() < 0:
        raise SystemExit(f"desi: z {z.min()}..{z.max()} outside 0..{Z_MAX}")
    order = rng.permutation(len(z))
    ra, dec, z, red = ra[order], dec[order], z[order], red[order]
    qra = np.round(ra % 360 / 360 * 65536).astype(np.int64) % 65536
    qdec = np.clip(np.round(dec / 90 * 32767), -32767, 32767).astype(np.int16)
    qz = np.clip(np.round(z / Z_MAX * 32767), 0, 32767).astype(np.uint16) | (red.astype(np.uint16) << 15)
    rows = np.zeros(len(z), dtype=[("ra", "<u2"), ("dec", "<i2"), ("z", "<u2")])
    rows["ra"], rows["dec"], rows["z"] = qra.astype(np.uint16), qdec, qz
    tiles = []
    for t in range(TILES):
        part = rows[t::TILES]
        binary = MAGIC + struct.pack("<III", VERSION, len(part), STRIDE) + part.tobytes()
        tiles.append({"file": f"desi-{t}.bin", "count": int(len(part)), "bytes": len(binary), "sha256": hashlib.sha256(binary).hexdigest(), "red": int((part["z"] >> 15).sum()), "_bin": binary})
    areas = {n: nz_area((cache / n).read_text()) for n in NZ}
    import base64
    bits = lambda f: base64.b64encode(np.packbits(f["on"].astype(np.uint8), bitorder="little").tobytes()).decode()
    man = {
        "version": VERSION,
        "built": READ_ON,
        "stride": STRIDE,
        "count": int(len(rows)),
        "tiles": [{k: v for k, v in t.items() if k != "_bin"} for t in tiles],
        "row": "uint16 RA (x 360/65536 deg), int16 Dec (x 90/32767 deg), uint16: bit 15 the sample (0 BGS, 1 LRG), bits 0-14 z (x zMax/32767); little-endian, after a 16-byte head SRDS, version, count, stride",
        "zMax": Z_MAX,
        "samples": {
            "bgs": {"name": "Bright Galaxy Survey (BGS_BRIGHT, r < 19.5)", "inCatalogue": full["bgs"], "drawn": int(len(picks["bgs"])), "share": BGS_SHARE, "z": zr["bgs"]},
            "lrg": {"name": "Luminous red galaxies (LRG)", "inCatalogue": full["lrg"], "drawn": int(len(picks["lrg"])), "share": LRG_SHARE, "z": zr["lrg"]},
        },
        "seed": SEED,
        "footprint": {
            "grid": f"equal-area: {FOOT_DEG} deg bands in Dec from -90, round(360 cos(dec) / {FOOT_DEG}) cells each, RA from 0; {foot['cells']} cells",
            "deg": FOOT_DEG,
            "rule": f"one mask per sample: a cell is in when that sample's whole catalogue (not the drawn share) has at least {int(FOOT_SHARE * 100)} % of its median count per occupied cell there (floors: bright {feet['bgs']['floors'][0]}, red {feet['lrg']['floors'][0]} galaxies); a lone hole with all four neighbours in is filled, a lone cell with none dropped",
            "mask": "bySample.*.bits: base64 of one bit per cell, band by band from the south, cells from RA 0, little-endian bit order",
            "squareDegrees": round(foot["area"], 1),
            "skyShare": round(foot["area"] / foot["sky"], 4),
            "bySample": {k: {"squareDegrees": round(f["area"], 1), "cells": f["onCells"], "bits": bits(f)} for k, f in feet.items()},
            "published": "DESI DR1 release page (read 2026-12-02), approximate area of the Main Survey: bright 9 739, dark 9 528 square degrees",
            "catalogueAreas": {n: areas[n] for n in NZ},
        },
        "cosmology": "none baked: scene/deep/desi.js reads each z through data/cosmology.js comovingLy (Planck 2018)",
        "source": {
            "release": "DESI Data Release 1 (DESI Collaboration et al. 2026, AJ 171, 285; arXiv:2503.14745), https://data.desi.lbl.gov/doc/releases/dr1/ (read 2026-12-02)",
            "files": {name: {"url": BASE + name, "sha256": sums[name]} for name in [f[0] for f in FILES] + NZ},
            "catalogues": "LSS clustering catalogues v1.5: DESI Collaboration et al. 2025, DESI 2024 II (arXiv:2411.12020); Ross et al. 2025, JCAP 01, 125",
            "licence": "CC BY 4.0 (https://data.desi.lbl.gov/doc/acknowledgments/, read 2026-12-02); changed here: a random sample, quantised, with a footprint drawn from it",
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
    if problems:
        print("desi: " + "; ".join(problems), file=sys.stderr)
        return 1
    print(f"desi ok: {total} galaxies in {len(man['tiles'])} tiles, footprint {man['footprint']['squareDegrees']} square degrees")
    return 0


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--fetch", action="store_true")
    ap.add_argument("--bake", action="store_true")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--cache", type=Path, default=DEFAULT_CACHE)
    a = ap.parse_args(argv)
    if a.fetch:
        fetch(a.cache)
    if a.bake:
        man, tiles = bake(a.cache)
        for t in tiles:
            (OUT_DIR / t["file"]).write_bytes(t["_bin"])
        OUT_JSON.write_text(json.dumps(man, indent=1, ensure_ascii=False) + "\n")
        print(f"desi: {man['count']} galaxies, {sum(t['bytes'] for t in tiles)} bytes in {len(tiles)} tiles, manifest {OUT_JSON.stat().st_size} bytes; footprint {man['footprint']['squareDegrees']} sq deg")
    if a.check or not (a.fetch or a.bake):
        return check()
    return 0


if __name__ == "__main__":
    sys.exit(main())
