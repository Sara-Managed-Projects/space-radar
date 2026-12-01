#!/usr/bin/env python3
"""Galaxies and a cluster of galaxies as points read off their photographs: site/data/deep/pn-<id>.bin.

    python3 scripts/build_deep_photogalaxy.py --refs DIR [--preview DIR] [id ...]

As scripts/build_deep_photopn.py (its file format, its adaptive grid, its points laid along the arriving camera's sight
lines), but the DEPTH is drawn, point by point, from a 3D distribution of light: along each sight line a point falls where
the modelled galaxy (a disc with its published inclination and position angle, a round bulge, a hollow double cone) has
its light. So from our side it IS the photograph, and turned it is a disc, thin edge on, and not a folded sheet.
Needs Pillow and numpy; the photographs are not in git (PHOTOS names each).
"""
import argparse, heapq, math, struct, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_deep_carina import remove_stars  # noqa: E402
from build_deep_photopn import KERNEL, SIZE_MAX  # noqa: E402

# star: the origin (the record's place) in the picture, fractions from its left and top; north: degrees its north is turned
# clockwise from up; near: how far off the app's camera arrives, arcsec at the record's distance. pa, incl: the disc's, degrees
# (north through east); side: +1 when the side 90 degrees from pa toward east of it is the near one.
# single foreground stars and far galaxies, (x, y) as fractions of the picture and a radius in its pixels
_c = lambda x, y, r: ((350 + x * .7222) / 1000, (150 + y * .7222) / 920, r)
CART = [_c(712, 367, 26), _c(736, 367, 12), _c(700, 340, 8), _c(727, 340, 8), _c(727, 395, 8), _c(698, 392, 8), _c(690, 367, 9), _c(168, 378, 16), _c(478, 423, 10), _c(310, 215, 13), _c(283, 203, 12), _c(480, 313, 14), _c(296, 763, 18), _c(290, 745, 12),
        _c(195, 600, 10), _c(195, 617, 10), _c(192, 632, 10), _c(213, 633, 10), _c(154, 590, 9), _c(522, 573, 11), _c(565, 375, 10), _c(170, 622, 8),
        _c(58, 210, 18), _c(150, 165, 18), _c(735, 187, 14), _c(713, 645, 12), _c(545, 448, 9), _c(258, 160, 8), _c(340, 100, 8), _c(708, 530, 8)]
HOAG = [(0.5745, 0.3358, 26), (0.752, 0.405, 13), (0.262, 0.603, 22), (0.80, 0.422, 8)]
M82 = [(1595 / 1920, 728 / 1496, 46)]
PHOTOS = {
    "m82": dict(near=785.0, file="m82/1.jpg", width_arcmin=7.91, north=-50.1, n=72000, floor=20, stars=(41, 5, 70, 120),
        pa=65, incl=80, side=-1, reach=420, keep=(0, 0, 215, 62, 65), spots=M82, dim=(0, 0, 255, 200, 65),
        page="https://esahubble.org/images/heic0604a/", credit="NASA, ESA and the Hubble Heritage Team (STScI/AURA)", licence="public domain"),
    "cartwheel": dict(near=141.6, file="cartwheel/1.jpg", width_arcmin=2.34, north=-28.0, n=72000, floor=20, stars=None,
        pa=123, incl=41, side=-1, reach=70, dim=(9.8, -0.3, 45, 32, 123), spots=CART, page="https://esawebb.org/images/weic2211a/", credit="NASA, ESA, CSA, STScI", licence="public domain"),
    "hoag": dict(near=71.5, file="hoag/1.jpg", width_arcmin=1.26, north=-19.3, n=72000, floor=13, stars=None,
        pa=43, incl=18, side=1, reach=40, dim=(0, 0, 27, 27, 0), spots=HOAG, page="https://esahubble.org/images/opo0221a/", credit="NASA and The Hubble Heritage Team (STScI/AURA)", licence="public domain"),
    "ngc4565": dict(near=1213.0, file="ngc4565/3.jpg", width_arcmin=12.42, north=-107.7, n=72000, floor=17, stars=(31, 7, 16, 40),
        pa=135, incl=87.5, side=-1, reach=560, page="https://noirlab.edu/public/images/noao-n4565hugo/",
        credit="KPNO/NOIRLab/NSF/AURA/Bruce Hugo and Leslie Gaul/Adam Block", licence="CC BY 4.0"),
}


def axes(pa, incl, side):
    """The disc's own axes in (west, north, toward): its line of nodes, its near direction, its pole."""
    p, i = math.radians(pa), math.radians(incl)
    m = (-math.sin(p), math.cos(p), 0.0)
    q = (-math.cos(p) * side, -math.sin(p) * side)           # on the sky, square to the line of nodes (side +1: pa + 90)
    return m, (q[0] * math.cos(i), q[1] * math.cos(i), math.sin(i)), (q[0] * math.sin(i), q[1] * math.sin(i), -math.cos(i))


def sech2(x, np):
    return 1 / np.cosh(np.clip(x, -30, 30)) ** 2


def density(name, a, b, h, red, np):
    """The modelled light at (a, b) in the disc's plane and h above it, arcsec. Relative."""
    r = np.hypot(a, b)
    if name == "ngc4565":
        # the thin disc of Wu et al. 2002 (8.05 kpc at 14.5 Mpc: 114"; z0 half of 1.17 kpc, thinner outside the photograph's halo),
        # two arms (ours), and the box of the bar: 0.65 kpc high
        th = np.arctan2(b, a); arm = 1 + 0.85 * np.cos(2 * (th - np.log(np.maximum(r, 1) / 40) / math.tan(math.radians(16))))
        d = np.exp(-r / 114) * (0.12 + 0.88 * arm) * (sech2(h / 8.5, np) + 0.05 * sech2(h / 34, np)) / (1 + np.exp((r - 480) / 18))
        bulge = 9 * np.exp(-np.sqrt((a / 2.2) ** 2 + (b / 1.6) ** 2 + (h / 1.0) ** 2) / 11.0)
        return d + bulge
    if name == "m82":
        # (two arms of pitch 14 degrees: Mayya, Carrasco & Luna 2005; their phase is ours)
        th = np.arctan2(b, a); arm = 1 + 0.8 * np.cos(2 * (th - np.log(np.maximum(r, 8) / 30) / math.tan(math.radians(14)))) * np.clip(r / 60 - 0.5, 0, 1)
        disc = (arm * np.exp(-r / 62) + 1.6 * np.exp(-(np.abs(a * 0.94 + b * 0.34) / 34) ** 4 - ((b * 0.94 - a * 0.34) / 11) ** 2)) * (sech2(h / 15, np) + 0.05 * sech2(h / 50, np)) / (1 + np.exp((r - 250) / 9))
        # the wind: a hollow double cone off the disc's poles, 150 pc wide at its foot (18"), opening 20 degrees and more
        H = np.abs(h); R = 26 + 0.42 * H; w = 0.30 * R
        wall = (np.exp(-((r - R) / w) ** 2) + 0.16 * np.exp(-(r / R) ** 2)) / R
        return disc * (1 - red) + red * wall * (1 - np.exp(-(H / 20) ** 2))
    if name == "hoag":
        core = 60.0 * np.exp(-(r * r + h * h) / 110) / ((np.sqrt(r * r + h * h) / 2.2 + 0.12) * (np.sqrt(r * r + h * h) / 2.2 + 1) ** 3)
        ring = np.exp(-((r - 20.5) / 6.5) ** 2) * sech2(h / 0.55, np) * 6
        return core * np.clip((15.5 - r) / 3, 0, 1) + ring + 0.02 * sech2(h / 0.55, np)
    # the Cartwheel: a thin disc, and a small round heart
    s = np.sqrt(r * r + (h * 1.2) ** 2)
    return sech2(h / (0.45 + 0.012 * r), np) + 5 * np.exp(-s / 1.1)


def sample_depth(name, P, X, Y, red, rnd, np):
    """z (arcsec, toward the Sun) for points seen from our side at X west, Y north: drawn along the arriving sight line."""
    m, u, pole = axes(P["pa"], P["incl"], P["side"]); K = P["reach"]; out = np.empty(len(X)); N = 260
    ci = max(math.cos(math.radians(P["incl"])), 0.02); q0 = P.get("plane", True)
    for s in range(0, len(X), 6000):
        x = X[s:s + 6000, None]; y = Y[s:s + 6000, None]; rr = red[s:s + 6000, None]; n = len(x)
        z = (np.arange(N)[None, :] + rnd.random((n, N))) / N * 2 * K - K
        w0 = np.ones_like(z)
        if P["incl"] < 60:                       # a tilted thin disc: half of the trials stand about its plane
            zp = -(x * pole[0] + y * pole[1]) / pole[2]
            t = rnd.normal(size=(n, N)); sp = 0.06 * K; z2 = zp + t * sp
            g = lambda v: np.exp(-((v - zp) / sp) ** 2 / 2) / (sp * 2.5066)
            z = np.concatenate([z, z2], 1); w0 = 1 / (1 / (2 * K) + g(z))
        k = 1 - z / P["near"]; px, py = x * k, y * k
        a = px * m[0] + py * m[1]; b = px * u[0] + py * u[1] + z * u[2]; h = px * pole[0] + py * pole[1] + z * pole[2]
        d = density(name, a, b, h, rr, np) * w0 + 1e-12
        c = np.cumsum(d, 1); pick = rnd.random((n, 1)) * c[:, -1:]
        out[s:s + 6000] = z[np.arange(n), np.minimum((c < pick).sum(1), z.shape[1] - 1)]
    return out


def cells_of(lum, col, n, np, floor=0.003, least=1):
    """An adaptive grid: cells are split where the light in them varies most, until there are n of them, none under 2^least pixels
    (a point under half a screen pixel is so faint that a screen's 8 bits round it to nothing)."""
    h, w = lum.shape; side = 1 << (max(w, h) - 1).bit_length(); L = np.zeros((side, side), "float32"); L[:h, :w] = lum
    C = np.zeros((side, side, 3), "float32"); C[:h, :w] = col
    levels = [(L, L * L, C)]
    while len(levels) < 5:
        A, B, D = levels[-1]; half = lambda q: (q[0::2, 0::2] + q[1::2, 0::2] + q[0::2, 1::2] + q[1::2, 1::2]) / 4
        levels.append((half(A), half(B), half(D)))
    def score(v, y, x):
        A, B, _ = levels[v]; m = float(A[y, x])
        return -(math.sqrt(max(float(B[y, x]) - m * m, 0)) + 0.10 * m) * (2 ** v)
    top = len(levels) - 1; m0 = levels[top][0]; ys, xs = np.nonzero(m0 > 0.0015)
    heap = [(score(top, y, x), top, int(y), int(x)) for y, x in zip(ys, xs)]
    heapq.heapify(heap); done = []
    while heap and len(heap) + len(done) < n:
        _, v, y, x = heapq.heappop(heap)
        if v <= least: done.append((v, y, x)); continue
        A = levels[v - 1][0]
        for y2 in (2 * y, 2 * y + 1):
            for x2 in (2 * x, 2 * x + 1):
                if A[y2, x2] > floor: heapq.heappush(heap, (score(v - 1, y2, x2), v - 1, y2, x2))
    cells = done + [(v, y, x) for _, v, y, x in heap]
    V = np.array([c[0] for c in cells]); cell = 2.0 ** V
    return (np.array([c[2] for c in cells]) * cell + cell / 2 - .5, np.array([c[1] for c in cells]) * cell + cell / 2 - .5, cell,
            np.array([levels[v][2][y, x] for v, y, x in cells]))


def relight(cx, cy, cell, col, a, wide, np):
    """Where small cells meet large ones their footprints leave a dark seam: draw the points flat, compare, and correct each one's light."""
    h, w = a.shape[:2]; want = a.mean(2); col = col.astype("float64"); ix, iy = np.clip(np.round(cx).astype(int), 0, w - 1), np.clip(np.round(cy).astype(int), 0, h - 1)
    for _ in range(4):
        img = np.zeros((h, w), "float32")
        for c in np.unique(cell):
            g = cell == c; t = np.zeros((h, w), "float32"); np.add.at(t, (iy[g], ix[g]), (col[g].mean(1) * c * c).astype("float32")); sd = wide * c / 3; m = int(math.ceil(sd * 3))
            k = np.exp(-0.5 * (np.arange(-m, m + 1) / sd) ** 2); k /= k.sum()
            for ax in (0, 1):
                o = np.zeros_like(t)
                for d, v in zip(range(-m, m + 1), k): o += np.roll(t, d, ax) * v
                t = o
            img += t
        r = np.ones(len(cx))
        for c in np.unique(cell):           # the cell's own patch, wanted over drawn, from a mean over it
            g = cell == c; n = max(1, int(c) // 2); A = np.zeros(g.sum()); B = np.zeros(g.sum())
            for dy in range(-n, n + 1, max(1, n // 2)):
                for dx in range(-n, n + 1, max(1, n // 2)):
                    y, x = np.clip(iy[g] + dy, 0, h - 1), np.clip(ix[g] + dx, 0, w - 1); A += want[y, x]; B += img[y, x]
            r[g] = np.clip((A + 2) / (B + 2), 0.7, 1.4)
        col = np.minimum(col * r[:, None], 400)
    return col


def ellipse(xw, yn, cx, cy, A, B, pa, np):
    p = math.radians(pa); dx, dy = xw - cx, yn - cy
    s = -dx * math.sin(p) + dy * math.cos(p); t = dx * math.cos(p) + dy * math.sin(p)
    return np.hypot(s / A, t / B)


def read_photo(P, refs, np):
    """The photograph, its stars out and its sky at black: (colour, west, north, arcsec a pixel)."""
    from PIL import Image
    Image.MAX_IMAGE_PIXELS = None
    im = Image.open(refs / P["file"]).convert("RGB"); w, h = im.size; px = P["width_arcmin"] * 60 / w
    yy, xx = np.mgrid[0:h, 0:w].astype("float32"); dx = (xx - P["star"][0] * w) * px; dy = -(yy - P["star"][1] * h) * px
    n = math.radians(P["north"]); X = dx * math.cos(n) - dy * math.sin(n); Y = dx * math.sin(n) + dy * math.cos(n)
    a = np.asarray(im).astype("float32"); raw = a
    if P["stars"]:
        kept = refs / (P["file"] + ".%d.npy" % (hash(P["stars"]) & 0xffffff)); a = np.load(kept) if kept.exists() else remove_stars(a, *P["stars"])[0]
        np.save(kept, a)
        if P.get("keep"):           # the galaxy's own bright knots are its own: stars are taken out only outside this ellipse
            e = ellipse(X, Y, *P["keep"], np); k = np.clip((1.12 - e) / 0.2, 0, 1)[..., None]; a = raw * k + a * (1 - k)
    for (cx, cy, r) in P.get("spots", ()):      # single foreground stars and far galaxies, filled from round them
        d = np.hypot(xx - cx * w, yy - cy * h); rim = (d > r) & (d < r * 1.5); ins = d <= r * 1.15
        y0, y1, x0, x1 = [int(v) for v in (max(cy * h - 1.3 * r, 0), min(cy * h + 1.3 * r, h), max(cx * w - 1.3 * r, 0), min(cx * w + 1.3 * r, w))]
        box = a[y0:y1, x0:x1].copy(); hole = ins[y0:y1, x0:x1]; box[hole] = np.median(a[rim], axis=0)
        for _ in range(int(40 + r * r)):                # harmonic: what is round the hole runs smoothly across it
            p = np.pad(box, ((1, 1), (1, 1), (0, 0)), mode="edge"); box[hole] = ((p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4)[hole]
        fill = box[hole]; grain = a[rim][np.random.default_rng(7).integers(0, rim.sum(), int(ins.sum()))]
        k = np.clip((r * 1.15 - d[ins]) / (0.15 * r), 0, 1)[:, None]; a[ins] = a[ins] * (1 - k) + (0.82 * fill + 0.18 * grain) * k
    floor = P["floor"]; lum0 = a.max(axis=2, keepdims=True)
    a = np.clip(a * (np.clip((lum0 - floor) / (255 - floor), 0, 1) / np.maximum(lum0 / 255, 1e-3)), 0, 255)
    fx = np.minimum(xx, w - xx) / (0.05 * w); fy = np.minimum(yy, h - yy) / (0.05 * h)
    a = a * np.clip(np.minimum(fx, fy), 0, 1)[..., None] ** 1.2
    if P.get("dim"):
        a = a * np.clip((1.12 - ellipse(X, Y, *P["dim"], np)) / 0.24, 0, 1)[..., None]
    return a, X, Y, px


def write(name, ux, uy, z, size, light, np, preview, pic, near):
    unit = float(max(np.abs(ux).max(), np.abs(uy).max(), np.abs(z).max()) / 32000)
    sz = np.clip(np.round(np.sqrt(size / SIZE_MAX) * 255), 1, 255); gain = float(light.max())
    rec = np.empty(len(ux), dtype=[("p", "<i2", 3), ("c", "u1", 3), ("s", "u1")])
    rec["p"] = np.round(np.stack([ux, uy, z], 1) / unit); rec["c"] = np.round(light / gain * 255); rec["s"] = sz
    out = ROOT / f"site/data/deep/pn-{name}.bin"
    out.write_bytes(b"SRPN" + struct.pack("<HHIff", 1, 0, len(ux), unit, gain) + rec.tobytes())
    print(name, len(ux), out.stat().st_size // 1024, "KB; unit", round(unit, 5), "gain", round(gain, 3), "depth", np.round(np.percentile(z, (2, 25, 75, 98)), 1), flush=True)
    if not preview: return
    from PIL import Image
    pic = pic.copy(); pic.thumbnail((420, 420)); S = Image.new("RGB", (2100, 420)); S.paste(pic, (0, 0))
    f = 210 / (math.tan(math.radians(22.5)))
    for v, (yaw, pitch) in enumerate([(0, 0), (45, 0), (85, 0), (20, 60)]):
        cy, sy, cp, sp = [g(math.radians(q)) for q in (yaw, pitch) for g in (math.cos, math.sin)]
        x1 = ux * cy + z * sy; z1 = -ux * sy + z * cy; y1 = uy * cp - z1 * sp; z2 = uy * sp + z1 * cp; dist = near - z2
        img = np.zeros((420, 420, 3)); ob = math.sqrt(max(0, 1 - (cy * cp) ** 2)); fat = 1 + FAT[name] * ob; gn = 1 + (GAIN[name] - 1) * ob
        ok = dist > near * 0.05; sc = f / np.maximum(dist, 1e-9); r0 = size * sc * fat; cx = (210 + x1 * sc).astype(int); cyy = (210 - y1 * sc).astype(int)
        ok &= (cx >= 0) & (cyy >= 0) & (cx < 420) & (cyy < 420); lv = np.clip(np.round(np.log2(np.maximum(r0, 0.5)) * 2), -2, 12)
        for q in np.unique(lv[ok]):             # every size's light on the grid, then its footprint as a blur
            g = ok & (lv == q); t = np.zeros((420, 420, 3)); np.add.at(t, (cyy[g], cx[g]), light[g] * (r0[g] ** 2 * KERNEL)[:, None] * gn / fat ** 2)
            R = 2 ** (q / 2) / 3; ch = [np.asarray(Image.fromarray(t[..., c].astype("float32")).resize((420, 420))) for c in range(3)]
            m = int(math.ceil(R * 3)); k1 = np.exp(-0.5 * (np.arange(-m, m + 1) / max(R, 0.3)) ** 2); k1 /= k1.sum()
            for c in range(3):
                e = np.apply_along_axis(lambda v: np.convolve(v, k1, "same"), 0, ch[c]); img[..., c] += np.apply_along_axis(lambda v: np.convolve(v, k1, "same"), 1, e)
        S.paste(Image.fromarray((np.clip(img, 0, 1) * 255).astype("uint8")), (420 * (v + 1), 0))
    S.save(preview / f"bake-{name}.jpg", quality=88)


# site/js/scene/deep/photogalaxy.js LOOK: how much wider the footprints grow square to our line, and the light they then keep
FAT = {"m82": 2.2, "cartwheel": 1.2, "hoag": 1.2, "ngc4565": 2.8, "bullet-cluster": 1.0}
GAIN = {"m82": 1.8, "cartwheel": 0.5, "hoag": 0.45, "ngc4565": 2.2, "bullet-cluster": 1.0}


def bake(name, refs, preview):
    import numpy as np
    from PIL import Image
    P = PHOTOS[name]; rnd = np.random.default_rng(1487)
    a, X, Y, px = read_photo(P, refs, np); h, w = a.shape[:2]
    cx, cy, cell, col = cells_of(a.mean(axis=2) / 255, a, int(P["n"] * 0.66), np)
    col = relight(cx, cy, cell, col, a, 1.75, np)
    # the rest of the points: the cells with the most light are laid down several times, each share at a depth of its own, so that a
    # smooth bulge is smooth from the side too
    wt = col.mean(1) * cell ** 2; lo, hi = 1e-6, float(wt.max())
    for _ in range(50):
        t = math.sqrt(lo * hi); lo, hi = (t, hi) if np.clip(np.ceil(wt / t), 1, 8).sum() > P["n"] else (lo, t)
    rep = np.clip(np.ceil(wt / hi), 1, np.clip(np.floor(col.mean(1) * 0.468 / 4), 1, 8)).astype(int); cx, cy, cell, col = [np.repeat(v, rep, 0) for v in (cx, cy, cell, col / rep[:, None])]
    o = rnd.permutation(len(cx)); cx, cy, cell, col = cx[o], cy[o], cell[o], col[o]
    iy = np.clip(cy, 0, h - 1).astype(int); ix = np.clip(cx, 0, w - 1).astype(int); ux, uy = X[iy, ix].astype("float64"), Y[iy, ix].astype("float64")
    red = np.zeros(len(ux))
    if name == "m82":               # what is red and off the disc is the wind's hydrogen light
        ex = col[:, 0] - 0.5 * (col[:, 1] + col[:, 2]); t = ellipse(ux, uy, 0, 0, 1e9, 1, P["pa"], np)
        red = np.clip((ex / np.maximum(col.max(1), 4) - 0.10) / 0.22, 0, 1) * np.clip((t - 22) / 22, 0, 1)
    z = sample_depth(name, P, ux, uy, red, rnd, np)
    k = 1 - z / P["near"]; ux, uy = ux * k, uy * k
    size = np.clip(1.75 * cell * px * k, 0, SIZE_MAX); light = col / 255 * ((cell * px * k) ** 2 / (size ** 2 * KERNEL))[:, None]
    write(name, ux, uy, z, size, light, np, preview, Image.fromarray(np.clip(a, 0, 255).astype("uint8")), P["near"])


def components(mask, np):
    """Connected patches of a mask, by flooding the smallest label through it: an int label a pixel, 0 outside."""
    lab = np.where(mask, np.arange(1, mask.size + 1).reshape(mask.shape), 0)
    for _ in range(1500):
        p = np.pad(lab, 1); m = np.maximum.reduce([p[1:-1, 1:-1], p[:-2, 1:-1], p[2:, 1:-1], p[1:-1, :-2], p[1:-1, 2:]]) * mask
        if (m == lab).all(): break
        lab = m
    return lab


def bake_bullet(refs, preview):
    """The Bullet Cluster: its galaxies from Webb's picture, its hot gas from Chandra's. The dark matter is not drawn."""
    import numpy as np
    from PIL import Image, ImageFilter
    rnd = np.random.default_rng(1487); B = PHOTOS["bullet-cluster"]
    a, X, Y, px = read_photo(B, refs, np); h, w = a.shape[:2]; mx = np.maximum(a.max(2), 1)
    # a cluster's own galaxies are old and white here; what is blue (stars, their spikes, near spirals) or orange (far behind) is not
    soft = np.asarray(Image.fromarray(a.astype("uint8")).filter(ImageFilter.GaussianBlur(2))).astype("float32"); sm = np.maximum(soft.max(2), 6)
    tint = (soft[..., 0] - soft[..., 2]) / sm
    keep = np.clip((tint + 0.10) / 0.06, 0, 1) * np.clip((0.34 - tint) / 0.08, 0, 1); a = a * keep[..., None]
    lum = a.mean(2) / 255; broad = np.asarray(Image.fromarray((lum * 255).clip(0, 255).astype("uint8")).filter(ImageFilter.GaussianBlur(14))) / 255.0
    lab = components(lum - broad > 0.07, np); flat = lab.ravel()
    cx, cy, cell, col = cells_of(lum, a, B["n"], np, 0.012)
    iy = np.clip(cy, 0, h - 1).astype(int); ix = np.clip(cx, 0, w - 1).astype(int); gx, gy = X[iy, ix].astype("float64"), Y[iy, ix].astype("float64")
    ids, inv, cnt = np.unique(lab[iy, ix], return_inverse=True, return_counts=True)
    area = np.array([0 if i == 0 else (flat == i).sum() if c > 400 else c for i, c in zip(ids, cnt)], "float64")
    # what is long and thin is a star's spike, not a galaxy
    spike = np.zeros(len(ids), bool)
    for q in np.nonzero(cnt > 4)[0]:
        if ids[q] == 0: continue
        g = inv == q; e = np.linalg.eigvalsh(np.cov(np.stack([gx[g], gy[g]]))); spike[q] = 4 * math.sqrt(max(e[1], 0)) > 4.5 and e[1] > 22 * max(e[0], 0.01)
    col = np.where(spike[inv][:, None], 0, col)
    gz0 = rnd.normal(size=len(ids)); xs = np.array([gx[inv == k].mean() for k in range(len(ids))]) if len(ids) < 20000 else np.zeros(len(ids))
    wid = np.where(xs > 60, 30.0, 62.0); wid = np.where(area > 350, 0.35, 1.0) * wid; z = (gz0 * wid)[inv] + rnd.normal(size=len(gx)) * np.minimum(np.sqrt(area)[inv] * px * 0.30, 9)
    loose = ids[inv] == 0; z[loose] = (rnd.normal(size=len(gx)) * np.where(gx > 60, 14, 22))[loose]
    col = relight(cx, cy, cell, col, a * np.ones(1), 1.75, np) * np.where(spike[inv][:, None], 0, 1)
    size = 1.75 * cell * px; light = col / 255 * ((cell * px) ** 2 / (size ** 2 * KERNEL))[:, None] * 1.0
    # the gas
    G = B["gas"]; b, XX, YY, qx = read_photo(G, refs, np); hh, ww = b.shape[:2]
    b = np.asarray(Image.fromarray(b.clip(0, 255).astype("uint8")).filter(ImageFilter.GaussianBlur(5))).astype("float32")
    cx, cy, cell, col = cells_of(b.mean(2) / 255, b, G["n"] // 2, np, 0.006, 3); col = relight(cx, cy, cell, col, b, 3.2, np); cx, cy, cell, col = [np.repeat(q, 2, 0) for q in (cx, cy, cell, col)]
    iy = np.clip(cy, 0, hh - 1).astype(int); ix = np.clip(cx, 0, ww - 1).astype(int); tx, ty = XX[iy, ix].astype("float64"), YY[iy, ix].astype("float64")
    K = 190.0; N = 220; tz = np.empty(len(tx))
    for s in range(0, len(tx), 6000):
        x, y = tx[s:s + 6000, None], ty[s:s + 6000, None]; n = len(x); zz = (np.arange(N)[None] + rnd.random((n, N))) / N * 2 * K - K
        kk = 1 - zz / B["near"]; x, y = x * kk, y * kk
        r2 = ((x - 4) / 30) ** 2 + ((y - 10) / 48) ** 2 + (zz / 42) ** 2; d = 1 / (1 + r2) ** 1.6
        back = 103 - x; rho = np.hypot(y - 17, zz); rb = 7 + 0.55 * np.maximum(back, 0)
        d += 2.2 * np.exp(-(rho / (0.75 * rb)) ** 2) * np.clip((back + 4) / 4, 0, 1) * np.exp(-np.maximum(back, 0) / 30)
        d += 0.10 * np.exp(-((x / 120) ** 2 + (y / 115) ** 2 + (zz / 100) ** 2)); c = np.cumsum(d, 1)
        tz[s:s + 6000] = zz[np.arange(n), np.minimum((c < rnd.random((n, 1)) * c[:, -1:]).sum(1), N - 1)]
    tint_ = np.array(G["tint"]); gc = col.mean(1, keepdims=True) * tint_
    ts = 3.2 * cell * qx; tl = gc / 255 * ((cell * qx) ** 2 / (ts ** 2 * KERNEL))[:, None] * 0.5 * G["share"]
    ux, uy, z, size, light = [np.concatenate(q) for q in ((gx, tx), (gy, ty), (z, tz), (size, ts), (light, tl))]
    k = 1 - z / B["near"]; o = rnd.permutation(len(ux)); pic = Image.fromarray(np.clip(a, 0, 255).astype("uint8"))
    print("galaxy points", len(gx), "gas points", len(tx), "patches", len(ids), flush=True)
    write("bullet-cluster", (ux * k)[o], (uy * k)[o], z[o], np.clip(size * k, 0, SIZE_MAX)[o], light[o], np, preview, pic, B["near"])


_w = lambda *q: [(x / 1920, y / 806, r) for x, y, r in q]
PHOTOS["bullet-cluster"] = dict(near=387.7, file="bullet/4.jpg", width_arcmin=5.85, north=16.3, star=(807.4 / 1920, 328.6 / 806), n=50000, floor=26, stars=None,
    page="https://esawebb.org/images/bullet-cluster/", credit="NASA, ESA, CSA, STScI, J. Jee, S. Cha, K. Finner", licence="CC BY 4.0",
    spots=_w((98, 193, 34), (40, 268, 20), (138, 415, 24), (438, 237, 26), (575, 222, 22), (558, 128, 24), (676, 462, 26), (1243, 88, 48), (923, 348, 14), (935, 370, 14),
             (1403, 262, 20), (1677, 208, 22), (1867, 98, 22), (1073, 709, 44), (1502, 551, 22), (1890, 628, 34), (43, 681, 28), (641, 128, 10), (15, 665, 18), (828, 447, 10),
             (672, 253, 10), (790, 735, 8), (655, 663, 8), (818, 705, 10), (615, 515, 12), (1708, 103, 10), (1638, 410, 10), (1303, 555, 12), (1685, 665, 10), (1410, 738, 10),
             (1360, 370, 10), (1402, 332, 10), (1520, 212, 10), (62, 335, 10), (232, 484, 9), (266, 152, 10), (447, 140, 10), (420, 103, 8), (990, 415, 66), (308, 428, 24)),
    gas=dict(file="bullet/3.jpg", width_arcmin=406 / 60, north=0.2, star=(0.4695, 0.490), n=22000, floor=10, stars=(31, 9, 30, 60), tint=(1.75, 0.6, 1.2), share=0.48,
             page="https://chandra.si.edu/photo/2008/bullet/more.html", credit="NASA/CXC/CfA/M. Markevitch et al.", licence="public domain"))

for _n, _v in {"m82": dict(star=(0.5297, 0.490)), "cartwheel": dict(star=(0.576, 0.549)), "hoag": dict(star=(0.5265, 0.491)),
               "ngc4565": dict(star=(1060 / 1920, 737 / 1294))}.items():
    PHOTOS[_n].update(_v)

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("--refs", type=Path, required=True); ap.add_argument("--preview", type=Path); ap.add_argument("ids", nargs="*")
    A = ap.parse_args()
    for nm in A.ids or list(PHOTOS):
        (bake_bullet if nm == 'bullet-cluster' else lambda r, p: bake(nm, r, p))(A.refs, A.preview)
