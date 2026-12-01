#!/usr/bin/env python3
"""Planetary nebulae and a wind bubble as points read off their photographs: site/data/deep/pn-<id>.bin.

    python3 scripts/build_deep_photopn.py --refs DIR [--preview DIR] [id ...]

Every point's place ON THE SKY, its colour and its light are the photograph's (stars taken out); its DEPTH is modelled
(the shape each row below names), so from our side the cloud is the photograph and, turned, it is that light on the
modelled shape. What is modelled is said on the card. Needs Pillow and numpy; the photographs are not in git (PHOTOS).

FILE  "SRPN", u16 version, u16 reserved, u32 count, f32 unit (arcsec per int16 step); then per point, shuffled (so the
      first half is the same picture thinner): i16 x (west), y (north), z (toward the Sun); u8 r, g, b, size
      (size: the footprint radius is (size / 255)^2 * 64 arcsec; the colour is c / 255 * gain, f32 in the header.)
"""
import argparse, math, struct, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_deep_carina import remove_stars  # noqa: E402
SIZE_MAX = 64.0
KERNEL = math.pi / 4.5          # the footprint exp(-4.5 r^2), integrated

# star: the origin's place in the picture (fractions); north: degrees the picture's north is turned clockwise from up.
PHOTOS = {
    "butterfly": dict(near=289.3, file="butterfly/1.jpg", width_arcmin=2.35, north=128.4, star=(0.545, 0.460), n=68000, floor=20, stars=(41, 7, 26, 60),
        page="https://esahubble.org/images/heic0910h/", credit="NASA, ESA and the Hubble SM4 ERO Team", licence="public domain"),
    "eskimo": dict(near=75.4, file="eskimo/1.jpg", width_arcmin=None, north=None, star=(0.478, 0.492), n=56000, floor=8, stars=None,
        page="https://esahubble.org/images/heic9910a/", credit="NASA, ESA, Andrew Fruchter (STScI), and the ERO team (STScI + ST-ECF)", licence="public domain"),
    "saturn-nebula": dict(near=68.8, file="saturn/1.jpg", width_arcmin=None, north=None, star=(0.489, 0.545), n=56000, floor=34, stars=None,
        page="https://commons.wikimedia.org/wiki/File:NGC_7009_%22Saturn_Nebula%22.jpg", credit="NASA/ESA Hubble data, processed by Judy Schmidt", licence="CC BY 2.0"),
    "thors-helmet": dict(near=858.1, file="thor/full.jpg", width_arcmin=19.16, north=-90.0, star=(0.478, 0.470), n=72000, floor=38, stars=(61, 9, 18, 46),
        page="https://noirlab.edu/public/images/noaoann10014a/", credit="SSRO/PROMPT/CTIO and NOIRLab/NSF/AURA", licence="CC BY 4.0"),
}

def smooth_noise(shape, cell, seed, np):
    from PIL import Image
    r = np.random.default_rng(seed); h, w = shape
    g = r.normal(size=(max(2, h // cell + 2), max(2, w // cell + 2))).astype("float32")
    return np.asarray(Image.fromarray(g).resize((w, h), Image.BICUBIC))

def depth(name, X, Y, pa, sgn, rnd, np, j, pick):
    """z (arcsec, toward the Sun) at sky offsets X west, Y north. pa: the axis' position angle, from the photograph."""
    ca, sa = math.cos(math.radians(pa)), math.sin(math.radians(pa))
    s = -X * sa + Y * ca            # along the axis, toward pa (east is -X)
    t = X * ca + Y * sa             # across it
    if name == "butterfly":
        # two open lobes: the wall's radius grows from the waist, then levels; the axis 12.8 degrees off the sky's plane
        a = np.abs(s); R = 3 + 46 * (1 - np.exp(-a / 34.0)); R = np.maximum(R, np.abs(t) * 1.03)
        z = sgn * np.sqrt(np.maximum(R * R - t * t, 0)) * 0.82 + j * (1.2 + 0.07 * a)
        return z + s * math.tan(math.radians(12.8))
    r = np.hypot(X, Y)
    if name == "eskimo":
        # the face: a prolate bubble seen nearly along its axis; the parka: a thick disc about it; a round envelope
        q = np.hypot(t / 8.6, s / 10.4); inner = q < 1.06
        zi = sgn * 17.0 * np.sqrt(np.maximum(1 - np.minimum(q, 1) ** 2, 0)) + j * 1.3
        zo = sgn * np.sqrt(np.maximum(24.5 ** 2 - r * r, 0)) * 0.42 * pick ** 0.7 + j * 0.8
        return np.where(inner, zi, zo)
    if name == "saturn-nebula":
        # inner prolate shell, the fatter outer shell, and the streams and handles on the axis
        bend = 0.0; inner = np.hypot((s - bend) / 13.8, t / 6.4); outer = np.hypot(s / 16.5, t / 13.0)
        zi = sgn * 6.4 * np.sqrt(np.maximum(1 - np.minimum(inner, 1) ** 2, 0)) + j * 0.9
        zo = sgn * 13.0 * np.sqrt(np.maximum(1 - np.minimum(outer, 1) ** 2, 0)) + j * 1.6
        w = np.clip((1.06 - inner) / 0.12, 0, 1) * np.clip((0.92 - pick) / 0.5, 0, 1)
        za = j * 1.3
        z = w * zi + (1 - w) * np.where(outer < 1, zo, 0) + (1 - w) * np.clip((outer - 0.9) / 0.2, 0, 1) * za
        return z + s * math.tan(math.radians(26.0)) * np.where(outer < 1, 0.8, 1.0)
    # Thor's Helmet: a round bubble; outside it the wings and the cloud as a curved sheet behind and beside it
    R = 132.0; inb = r < R
    zb = sgn * np.sqrt(np.maximum(R * R - r * r, 0)) + j * 14
    zs = -0.16 * (r - R) + 48 * np.sin(X / 95.0) * np.cos(Y / 120.0) + j * (22 + 0.09 * r)
    return np.where(inb, zb * np.clip(1.3 - 0.6 * pick, 0.3, 1), 0) + np.clip((r / R - 0.8) / 0.5, 0, 1) * zs

def bake(name, refs, preview):
    import numpy as np
    from PIL import Image, ImageFilter
    P = PHOTOS[name]; im = Image.open(refs / P["file"]).convert("RGB"); w, h = im.size
    a = np.asarray(im).astype("float32")
    if P["stars"]:
        a, _ = remove_stars(a, *P["stars"])
    floor = P["floor"]; lum0 = a.max(axis=2, keepdims=True)
    k = np.clip((lum0 - floor) / (255 - floor), 0, 1) / np.maximum(lum0 / 255, 1e-3)
    a = np.clip(a * k, 0, 255)
    W = P["width_arcmin"] * 60; px = W / w
    yy, xx = np.mgrid[0:h, 0:w].astype("float32")
    fx = np.minimum(xx, w - xx) / (0.07 * w); fy = np.minimum(yy, h - yy) / (0.07 * h)
    a *= np.clip(np.minimum(fx, fy), 0, 1)[..., None] ** 1.2      # no hard edge where the picture ends
    dx = (xx - P["star"][0] * w) * px; dy = -(yy - P["star"][1] * h) * px       # right, up
    n = math.radians(P["north"]); N = (math.sin(n), math.cos(n)); WE = (math.cos(n), -math.sin(n))   # west is right of north-up
    X = dx * WE[0] + dy * WE[1]; Y = dx * N[0] + dy * N[1]
    lum = a.mean(axis=2) / 255
    # an adaptive grid: cells are split where the light in them varies most, until there are n of them
    side = 1 << (max(w, h) - 1).bit_length(); L = np.zeros((side, side), "float32"); L[:h, :w] = lum
    C = np.zeros((side, side, 3), "float32"); C[:h, :w] = a
    levels = [(L, L * L, C)]
    while levels[-1][0].shape[0] > side // 16:
        A, B, D = levels[-1]; half = lambda q: (q[0::2, 0::2] + q[1::2, 0::2] + q[0::2, 1::2] + q[1::2, 1::2]) / 4
        levels.append((half(A), half(B), half(D)))
    import heapq
    def score(v, y, x):
        A, B, _ = levels[v]; m = float(A[y, x])
        return -(math.sqrt(max(float(B[y, x]) - m * m, 0)) + 0.10 * m) * (2 ** v)
    top = len(levels) - 1; m0 = levels[top][0]; heap = [(score(top, y, x), top, y, x) for y in range(m0.shape[0]) for x in range(m0.shape[1]) if m0[y, x] > 0.0015]
    heapq.heapify(heap); done = []
    while heap and len(heap) + len(done) < P["n"]:
        _, v, y, x = heapq.heappop(heap)
        if v == 0: done.append((v, y, x)); continue
        A = levels[v - 1][0]
        for yy2 in (2 * y, 2 * y + 1):
            for xx2 in (2 * x, 2 * x + 1):
                if A[yy2, xx2] > 0.003: heapq.heappush(heap, (score(v - 1, yy2, xx2), v - 1, yy2, xx2))
    cells = done + [(v, y, x) for _, v, y, x in heap]
    rnd = np.random.default_rng(1487); cells = [cells[i] for i in rnd.permutation(len(cells))]
    V = np.array([c[0] for c in cells]); cell = 2.0 ** V
    cxp = np.array([c[2] for c in cells]) * cell + cell / 2 - .5; cyp = np.array([c[1] for c in cells]) * cell + cell / 2 - .5
    ddx = (cxp - P["star"][0] * w) * px; ddy = -(cyp - P["star"][1] * h) * px
    ux = ddx * WE[0] + ddy * WE[1]; uy = ddx * N[0] + ddy * N[1]
    col = np.array([levels[v][2][y, x] for v, y, x in cells]); ix = np.clip(cxp.astype(int), 0, w - 1); iy = np.clip(cyp.astype(int), 0, h - 1); idx = iy * w + ix
    f = lambda c, k: smooth_noise((h, w), max(3, w // c), k, np).ravel()[idx]
    R1 = rnd.normal(size=len(idx))
    thick = rnd.random(len(idx)) ** 0.22                           # a shell with a thickness, denser at its skin
    sgn = np.where(0.8 * f(26, 7) + 0.8 * R1 > 0, 1.0, -1.0) * thick   # a near wall and a far one
    j = 0.45 * f(60, 11) + 0.75 * rnd.normal(size=len(idx))
    pick = np.clip(0.5 + 0.16 * f(40, 13) + 0.25 * rnd.normal(size=len(idx)), 0, 1)
    z = depth(name, ux, uy, P["pa"], sgn, rnd, np, j, pick)
    # along the sight lines of the camera the app arrives with (P["near"] arcsec off), so that view IS the photograph
    persp = 1 - z / P["near"]; ux, uy = ux * persp, uy * persp
    area = (cell * px) ** 2 * persp ** 2
    # no footprint under 3.2 picture pixels (about the app's least on screen), and the points' light evened against the photograph
    from build_deep_photo_a import even
    foot = np.minimum(np.maximum(1.75 * cell, 3.2), SIZE_MAX / px / 1.1); size = np.clip(foot * px * persp, 0, SIZE_MAX)
    light = col / 255 * ((cell / foot) ** 2 / KERNEL * even(levels, cells, V, foot, side, np))[:, None]
    unit = float(max(np.abs(ux).max(), np.abs(uy).max(), np.abs(z).max()) / 32000)
    sz = np.clip(np.round(np.sqrt(size / SIZE_MAX) * 255), 1, 255)
    gain = float(light.max()); rec = np.empty(len(idx), dtype=[("p", "<i2", 3), ("c", "u1", 3), ("s", "u1")])
    rec["p"] = np.round(np.stack([ux, uy, z], 1) / unit); rec["c"] = np.round(light / gain * 255); rec["s"] = sz
    out = ROOT / f"site/data/deep/pn-{name}.bin"
    out.write_bytes(b"SRPN" + struct.pack("<HHIff", 1, 0, len(idx), unit, gain) + rec.tobytes())
    print(name, len(idx), out.stat().st_size // 1024, "KB; unit", round(unit, 5), "gain", round(gain, 3))
    if preview:
        pic = im.copy(); pic.thumbnail((420, 420)); S = Image.new("RGB", (1680, 420)); S.paste(pic, (0, 0))
        half = float(np.percentile(np.hypot(ux, uy), 97)) * 1.08
        for v, (yaw, pitch) in enumerate([(0, 0), (40, 18), (85, 8)]):
            cy, sy, cp, sp = [f(math.radians(q)) for q in (yaw, pitch) for f in (math.cos, math.sin)]
            x1 = ux * cy + z * sy; z1 = -ux * sy + z * cy; y1 = uy * cp - z1 * sp
            img = np.zeros((420, 420, 3)); sc = 210 / half
            ob = math.sqrt(max(0, 1 - (cy * cp) ** 2)); fat = 1 + 1.6 * ob; gn = 1 - 0.45 * ob
            for i in range(len(x1)):
                r = max(size[i] * sc * fat, 0.9); kk = gn / fat ** 2 * min(1, (size[i] * sc * fat / r) ** 2); cx, cyy = 210 + x1[i] * sc, 210 - y1[i] * sc; R = int(r) + 1
                x0, y0 = int(cx) - R, int(cyy) - R
                if x0 < 0 or y0 < 0 or x0 + 2 * R + 1 > 420 or y0 + 2 * R + 1 > 420: continue
                gx = np.exp(-4.5 * ((np.arange(x0, x0 + 2 * R + 1) + .5 - cx) / r) ** 2); gy = np.exp(-4.5 * ((np.arange(y0, y0 + 2 * R + 1) + .5 - cyy) / r) ** 2)
                img[y0:y0 + 2 * R + 1, x0:x0 + 2 * R + 1] += (gy[:, None] * gx)[..., None] * light[i] * kk
            S.paste(Image.fromarray((np.clip(img, 0, 1) * 255).astype("uint8")), (420 * (v + 1), 0))
        S.save(preview / f"bake-{name}.jpg", quality=88)

PHOTOS["butterfly"]["pa"] = None  # set below from the photograph
for _n, _v in {"butterfly": dict(pa=276.0), "eskimo": dict(pa=20.0, width_arcmin=1.25, north=-168.4),
               "saturn-nebula": dict(pa=72.5, width_arcmin=51.5 / 60.0, north=26.0), "thors-helmet": dict(pa=345.0)}.items():
    PHOTOS[_n].update(_v)

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("--refs", type=Path, required=True); ap.add_argument("--preview", type=Path); ap.add_argument("ids", nargs="*")
    A = ap.parse_args()
    for nm in A.ids or PHOTOS:
        bake(nm, A.refs, A.preview)
