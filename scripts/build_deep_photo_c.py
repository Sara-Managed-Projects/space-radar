#!/usr/bin/env python3
"""M82 (its disc and its galactic wind) and El Gordo as points read off their photographs: site/data/deep/pn-<id>.bin.

    python3 scripts/build_deep_photo_c.py --refs DIR [id ...]

As scripts/build_deep_photogalaxy.py (the same file, laid along the arriving camera's sight lines). New here: the light is
parted into layers before it is cut into cells (M82's disc and its wind; El Gordo's galaxies, their halo and the gas), and a
wind's depth is drawn from a 3D field of filaments on a hollow double cone, so that turned it is strands, not a smear.
Needs Pillow and numpy; the photographs are not in git (the rows below name each).
"""
import argparse, math, struct, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_deep_carina import remove_stars  # noqa: E402
from build_deep_photopn import KERNEL  # noqa: E402
from build_deep_photogalaxy import axes, cells_of, relight, ellipse, sech2, components  # noqa: E402

SIZE_MAX = 64.0
M82 = dict(near=785.0, width_arcmin=7.91, north=-50.1, star=(0.5297, 0.490), pa=65, incl=80, side=-1, work=1280,
    optical="m82/1.jpg", infrared="m82/15.jpg", n_disc=34000, n_wind=38000)


def write(name, ux, uy, z, size, light, np, rnd):
    o = rnd.permutation(len(ux)); ux, uy, z, size, light = [q[o] for q in (ux, uy, z, size, light)]
    unit = float(max(np.abs(ux).max(), np.abs(uy).max(), np.abs(z).max()) / 32000); gain = float(light.max())
    sz = np.clip(np.round(np.sqrt(size / SIZE_MAX) * 255), 1, 255)
    rec = np.empty(len(ux), dtype=[("p", "<i2", 3), ("c", "u1", 3), ("s", "u1")])
    rec["p"] = np.round(np.stack([ux, uy, z], 1) / unit); rec["c"] = np.round(light / gain * 255); rec["s"] = sz
    out = ROOT / f"site/data/deep/pn-{name}.bin"
    out.write_bytes(b"SRPN" + struct.pack("<HHIff", 1, 0, len(ux), unit, gain) + rec.tobytes())
    print(name, len(ux), out.stat().st_size // 1024, "KB; gain", round(gain, 3), "depth", np.round(np.percentile(z, (2, 25, 75, 98)), 1), flush=True)


class Noise:
    """A smooth 3D value noise on a periodic lattice, 0..1."""
    def __init__(self, seed, np, n=48):
        self.np = np; self.n = n; self.g = np.random.default_rng(seed).random((n, n, n)).astype("float32")

    def __call__(self, x, y, z):
        np, n, g = self.np, self.n, self.g; out = 0
        ix, iy, iz = [np.floor(q).astype(int) for q in (x, y, z)]; f = [q - i for q, i in ((x, ix), (y, iy), (z, iz))]
        f = [t * t * (3 - 2 * t) for t in f]
        for a in (0, 1):
            for b in (0, 1):
                for c in (0, 1):
                    w = (f[0] if a else 1 - f[0]) * (f[1] if b else 1 - f[1]) * (f[2] if c else 1 - f[2])
                    out = out + w * g[(ix + a) % n, (iy + b) % n, (iz + c) % n]
        return out


def ridge(v):
    """1 on the noise's middle level, falling off either side: sheets, and where two cross, strands."""
    return abs(2 * v - 1)


def draw(density, x, y, near, K, rnd, np, N=240):
    """z (arcsec, toward the Sun) drawn along the arriving sight line of each point from density(px, py, z)."""
    out = np.empty(len(x))
    for s in range(0, len(x), 4000):
        a, b = x[s:s + 4000, None], y[s:s + 4000, None]; n = len(a)
        z = (np.arange(N)[None] + rnd.random((n, N))) / N * 2 * K - K; k = 1 - z / near
        c = np.cumsum(density(a * k, b * k, z) + 1e-9, 1)
        out[s:s + 4000] = z[np.arange(n), np.minimum((c < rnd.random((n, 1)) * c[:, -1:]).sum(1), N - 1)]
    return out


def points(a, X, Y, px, n, np, rnd, floor=0.004, least=1, soft=1.75, most=8, jitter=0.35, share=0.72):
    """The light of one layer as points: (west, north, size, light). Bright cells are laid down several times."""
    h, w = a.shape[:2]; cx, cy, cell, col = cells_of(a.mean(2) / 255, a, int(n * share), np, floor, least)
    col = relight(cx, cy, cell, col, a, soft, np); wt = col.mean(1) * cell ** 2; lo, hi = 1e-6, float(wt.max())
    cap = np.clip(np.floor(col.mean(1) * 0.6 / 4), 1, most)
    for _ in range(50):
        t = math.sqrt(lo * hi); lo, hi = (t, hi) if np.minimum(np.clip(np.ceil(wt / t), 1, most), cap).sum() > n else (lo, t)
    rep = np.minimum(np.clip(np.ceil(wt / hi), 1, most), cap).astype(int)
    cx, cy, cell, col = [np.repeat(v, rep, 0) for v in (cx, cy, cell, col / rep[:, None])]
    cx = cx + jitter * cell * (rnd.random(len(cx)) - .5); cy = cy + jitter * cell * (rnd.random(len(cy)) - .5)
    iy, ix = np.clip(cy, 0, h - 1).astype(int), np.clip(cx, 0, w - 1).astype(int)
    ux = X[iy, ix] + 0.0; uy = Y[iy, ix] + 0.0
    foot = np.maximum(soft * cell, 3.2); size = np.minimum(foot * px, SIZE_MAX)
    return ux.astype("float64"), uy.astype("float64"), size, col / 255 * ((cell * px) ** 2 / (size ** 2 * KERNEL))[:, None]


def load(path, work, np, box=None):
    from PIL import Image
    Image.MAX_IMAGE_PIXELS = None; im = Image.open(path).convert("RGB")
    if box: im = im.crop(box)
    return np.asarray(im.resize((work, round(work * im.height / im.width)), Image.LANCZOS)).astype("float32")


def frame(P, w, h, np):
    px = P["width_arcmin"] * 60 / w; yy, xx = np.mgrid[0:h, 0:w].astype("float32"); dx = (xx - P["star"][0] * w) * px; dy = -(yy - P["star"][1] * h) * px
    n = math.radians(P["north"]); return dx * math.cos(n) - dy * math.sin(n), dx * math.sin(n) + dy * math.cos(n), px


def blur(a, r, np):
    from PIL import Image, ImageFilter
    one = lambda q: np.asarray(Image.fromarray(q.astype("float32"), mode="F").resize((q.shape[1], q.shape[0]))) if r <= 0 else _gauss(q, r, np)
    return one(a) if a.ndim == 2 else np.stack([one(a[..., c]) for c in range(a.shape[2])], 2)


def _gauss(q, r, np):
    h, w = q.shape; H, W = h + 4 * int(r) + 2, w + 4 * int(r) + 2; p = np.pad(q, ((0, H - h), (0, W - w)), mode="edge")
    fy, fx = np.fft.fftfreq(H)[:, None], np.fft.rfftfreq(W)[None]
    return np.fft.irfft2(np.fft.rfft2(p) * np.exp(-2 * (math.pi * r) ** 2 * (fx * fx + fy * fy)), s=(H, W))[:h, :w].astype("float32")


def m82_light(refs, np):
    """The Hubble picture's galaxy and wind, and the Webb picture's wind on the same frame: (disc, wind, X, Y, px)."""
    P = M82; a = load(refs / P["optical"], P["work"], np); b = load(refs / P["infrared"], P["work"], np)
    h, w = a.shape[:2]; b = b[:h, :w]; X, Y, px = frame(P, w, h, np)
    yy, xx = np.mgrid[0:h, 0:w]
    for (cx, cy, r) in ((1595 / 1920, 728 / 1496, 0.030),):     # the bright foreground star, filled from round it
        d = np.hypot(xx - cx * w, yy - cy * h) / (r * w)
        k = np.clip((1.25 - d) / 0.35, 0, 1)[..., None]
        for q in (a, b): q[:] = q * (1 - k) + k * np.median(q[(d > 1.1) & (d < 1.5)], axis=0)
    t = ellipse(X, Y, 0, 0, 1e9, 1, P["pa"], np)                # arcsec off the disc's line of nodes
    s = ellipse(X, Y, 0, 0, 1, 1e9, P["pa"], np)
    off = np.clip((t - 14 - 10 * np.clip(s / 60 - 1, 0, 2)) / 22, 0, 1)
    edge = np.clip(np.minimum(np.minimum(xx, w - xx) / (0.05 * w), np.minimum(yy, h - yy) / (0.06 * h)), 0, 1) ** 1.2
    # the wind in each: what is redder than the stars' light
    ra = np.clip(a[..., 0] - 1.02 * np.maximum(a[..., 1], a[..., 2]) - 5, 0, 255)
    from PIL import Image, ImageFilter
    rb = np.asarray(Image.fromarray(np.clip(b[..., 0] - 1.06 * b[..., 2] - 9, 0, 255).astype("uint8")).filter(ImageFilter.MedianFilter(3))).astype("float32"); sm = blur(rb, 22, np)
    fil = np.clip(rb - 0.62 * sm, 0, 255)                        # Webb's filaments, sharpened against their own haze
    near = np.clip(1.25 - ellipse(X, Y, 0, 0, 230, 270, P["pa"], np), 0, 1)
    cone = np.clip((42 + 0.80 * t - s) / 24, 0, 1); foot = off + (1 - off) * np.clip(1.5 - s / 34, 0.1, 0.8)
    wv = cone * (0.95 * ra * off + (2.1 * fil + 0.30 * sm) * foot) * np.clip(near * 3, 0, 1) * edge
    wv = 235 * (1 - np.exp(-wv / 120))
    v = np.clip(wv / 150, 0, 1)[..., None]
    wind = wv[..., None] * (np.array([1.0, .21, .15]) * (1 - v) + np.array([1.06, .46, .30]) * v)
    # the galaxy: Hubble's own colours, the red off the disc taken down to the starlight under it
    g = a.copy(); g[..., 0] = np.minimum(a[..., 0], np.maximum(a[..., 1], a[..., 2]) * (1.02 + 1.0 * (1 - off)) + 3 * (1 - off))
    lum = g.max(2, keepdims=True); fl = 17 + 10 * off[..., None]; g = g * np.clip((lum - fl) / (255 - fl), 0, 1) / np.maximum(lum / 255, 1e-3)
    g *= (np.clip((1.16 - ellipse(X, Y, 0, 0, 250, 100, P["pa"], np)) / 0.4, 0, 1) * edge)[..., None]
    g = 0.45 * g + 0.55 * blur(g, 0.9, np)                       # single stars at the picture's grain are not what is drawn
    return np.clip(g, 0, 255), np.clip(wind, 0, 255), X, Y, px


def m82(refs, dbg):
    import numpy as np
    from PIL import Image
    P = M82; rnd = np.random.default_rng(1498); g, wind, X, Y, px = m82_light(refs, np)
    if dbg: Image.fromarray(np.clip(np.concatenate([g, wind, g + wind], 1), 0, 255).astype("uint8")).save(dbg / "m82-layers.jpg", quality=88)
    m, u, pole = axes(P["pa"], P["incl"], P["side"]); n1, n2, n3 = Noise(1, np), Noise(2, np), Noise(3, np)
    own = lambda x, y, z: (x * m[0] + y * m[1], x * u[0] + y * u[1] + z * u[2], x * pole[0] + y * pole[1] + z * pole[2])
    lane = lambda a, b, h: np.clip(1 - 1.25 * np.exp(-(ridge(n1(a / 20 + 9, b / 20 + 9, h / 16)) / 0.16) ** 2) * np.exp(-(h / 12) ** 2), 0.04, 1)

    def disc(x, y, z):
        a, b, h = own(x, y, z); r = np.hypot(a, b); th = np.arctan2(b, a)
        # two arms of pitch 14 degrees (Mayya, Carrasco & Luna 2005; their phase is ours) outside a bar; the knots are ours
        arm = 1 + 0.9 * np.cos(2 * (th - np.log(np.maximum(r, 8) / 30) / math.tan(math.radians(14)))) * np.clip(r / 55 - 0.5, 0, 1)
        knot = 0.25 + 1.5 * n2(a / 9, b / 9, h / 9) ** 3
        bar = 1.8 * np.exp(-(np.abs(a) / 34) ** 4 - (b / 12) ** 2)
        return (arm * np.exp(-r / 62) + bar) * knot * lane(a, b, h) * (sech2(h / (9 + 0.03 * r), np) + 0.03 * sech2(h / 34, np)) / (1 + np.exp((r - 235) / 12))

    def cone(x, y, z):
        a, b, h = own(x, y, z); H = np.abs(h); R = 22 + 0.48 * H; r = np.hypot(a, b) / R; s = np.sign(h) * 7
        # the funnel opens upward: the noise is drawn on it, its strands along the flow, warped so that none runs straight
        q = 4.6 / (0.45 + 0.55 * r); e = np.log1p(H / 26) * 2.4; wa = 0.8 * (n3(a / 30, b / 30, h / 30) - .5); wb = 0.8 * (n3(b / 30 + 20, a / 30, h / 30) - .5)
        f = ridge(n1(a / R * 2.3 + wa + 20 + s, b / R * 2.3 + wb + 20, e + 20)); f2 = ridge(n2(a / R * 4.9 + wb + 9 + s, b / R * 4.9 + wa + 20, e * 2.3))
        strand = np.exp(-(f / 0.16) ** 2) * (0.35 + 0.65 * np.exp(-(f2 / 0.30) ** 2)) + 0.22 * np.exp(-(f2 / 0.14) ** 2)
        wall = np.exp(-((r - 1) / 0.26) ** 2) + 0.12 * np.exp(-(r / 0.9) ** 2) + 0.03 * np.exp(-(r / 1.9) ** 2)
        return wall * (0.012 + strand ** 1.5) / R

    ax, ay, asz, al = points(g, X, Y, px, P["n_disc"], np, rnd, most=1, jitter=0.0, share=1.0)
    bx, by, bsz, bl = points(wind, X, Y, px, P["n_wind"], np, rnd, most=3, jitter=0.45)
    az = draw(disc, ax, ay, P["near"], 280, rnd, np); bz = draw(cone, bx, by, P["near"], 260, rnd, np, 320)
    x, y, z, s, l = [np.concatenate(q) for q in ((ax, bx), (ay, by), (az, bz), (asz, bsz), (al, bl))]
    k = 1 - z / P["near"]; s = np.clip(s * k, 0, SIZE_MAX)
    print("disc", len(ax), "wind", len(bx))
    write("m82", x * k, y * k, z, s, l, np, rnd)


GORDO = dict(near=385.7, width_arcmin=2.21, north=5.2, work=1920, n_gal=68000, webb="gordo/11.jpg", xray="gordo/elgordo_xray.jpg",
    centre=(0.0, 0.0),                     # the drawing's origin, arcsec east and north of the Webb picture's middle (the record's place is 28 west, 39 north of it)
    # stars (spikes and all), and what the colours do not tell: (x, y, radius), of a picture 1600 wide
    spots=[(921, 528, 150), (970, 386, 62), (1218, 1098, 95), (1466, 1046, 62), (1068, 505, 14), (772, 17, 18), (1265, 22, 18), (72, 732, 14), (530, 795, 34), (433, 900, 34), (498, 1062, 44),
           (1054, 132, 44), (665, 384, 22), (230, 676, 30), (1166, 947, 22), (1368, 1030, 26), (683, 148, 18), (1545, 492, 40), (1100, 590, 72), (440, 1522, 46), (368, 1530, 34)],
    keep_spots=[(1545, 490, 13)])


def gordo(refs, dbg):
    """El Gordo: its galaxies from Webb's picture (by colour and shape; the lensed arcs far behind are left out), its gas from Chandra's."""
    import numpy as np
    from PIL import Image, ImageFilter
    P = GORDO; rnd = np.random.default_rng(1498); a = load(refs / P["webb"], P["work"], np); h, w = a.shape[:2]; px = P["width_arcmin"] * 60 / w
    yy, xx = np.mgrid[0:h, 0:w].astype("float32"); dx, dy = (xx - w / 2) * px, -(yy - h / 2) * px; n = math.radians(P["north"])
    X = dx * math.cos(n) - dy * math.sin(n) + P["centre"][0]; Y = dx * math.sin(n) + dy * math.cos(n) - P["centre"][1]
    a = np.clip(a - np.array([17, 16, 18], "float32"), 0, 255); k = w / 1600
    hole = np.ones((h, w), "float32")
    for x, y, r in P["spots"]:
        if r < 20:                  # a small one is filled from round it
            d = np.hypot(xx - x * k, yy - y * k) / (r * k); m = d < 1; a[m] = np.median(a[(d > 1) & (d < 1.6)], axis=0); continue
        hole = np.minimum(hole, np.clip((np.hypot(xx - x * k, yy - y * k) / (r * k) - 0.75) / 0.25, 0, 1))
    soft = blur(a, 1.2, np); sl = soft.mean(2); wide = blur(soft, 16, np); lab = components((sl - wide.mean(2) > 9) & (hole > 0.5), np); flat = lab.ravel()
    ids, inv, cnt = np.unique(flat, return_inverse=True, return_counts=True); cnt = cnt.astype("float64")
    W = soft.reshape(-1, 3).sum(1) * (flat > 0); tot = np.bincount(inv, W) + 1e-6; mean = lambda v: np.bincount(inv, W * v) / tot
    R, G, B = [np.bincount(inv, soft[..., c].ravel() * (flat > 0)) for c in range(3)]; t = (R - B) / np.maximum(R + G + B, 1) * 3
    mx, my = mean(xx.ravel()), mean(yy.ravel()); sxx, syy, sxy = mean(xx.ravel() ** 2) - mx ** 2, mean(yy.ravel() ** 2) - my ** 2, mean((xx * yy).ravel()) - mx * my
    q = np.sqrt(np.maximum((sxx - syy) ** 2 + 4 * sxy ** 2, 0)); l1, l2 = np.maximum((sxx + syy + q) / 2, .3), np.maximum((sxx + syy - q) / 2, .3); el = np.sqrt(l1 / l2)
    # a cluster galaxy here is old: cream. Blue is nearer or younger, orange and red are far behind and lensed, long and thin are arcs
    ok = (t > 0.03) & (t < 0.36) & (el < 3.4) & (G >= 0.5 * (R + B) * 0.90) & (ids > 0)
    far = np.hypot(X, Y); rim = np.clip((105 - far) / 30, 0, 1) * np.clip(np.minimum(np.minimum(xx, w - xx), np.minimum(yy, h - yy)) / (0.07 * w), 0, 1)
    inside = ok[inv].reshape(h, w).astype("float32"); bad = np.clip(blur(((flat > 0) & ~ok[inv]).reshape(h, w).astype("float32"), 3.0, np) * 2.2, 0, 1) * np.clip(1 - inside, 0, 1)
    gal = np.clip(np.maximum(blur(inside, 2.5, np) * 2.2, blur(inside * np.clip(sl / 60, 0, 1), 11, np) * 2.6), 0, 1)
    big = ((cnt > 900) & ok)[inv].reshape(h, w).astype("float32"); gal = np.maximum(gal, np.clip(blur(big, 14, np) * 3.4, 0, 1))
    sm = Image.fromarray(np.clip(a * hole[..., None], 0, 255).astype("uint8")).resize((w // 4, h // 4), Image.BOX).filter(ImageFilter.MedianFilter(15)).filter(ImageFilter.GaussianBlur(4))
    glow = np.clip(np.asarray(sm.resize((w, h), Image.BICUBIC)).astype("float32") - 3, 0, 90)          # the stars between the galaxies
    g = (np.maximum(a * (gal * (1 - bad))[..., None], glow)) * (rim * np.maximum(hole, 0.0))[..., None]
    g = np.clip(g * np.array([1.40, 1.16, 0.92], "float32") * (1 - 0.18 * (g / 255)), 0, 255)           # over the blue gas: a little warmer and brighter than the picture
    print("patches", len(ids), "kept", int(ok.sum()))
    if dbg: Image.fromarray(np.clip(np.concatenate([a * 1.2, g], 1), 0, 255).astype("uint8")).save(dbg / "gordo-layers.jpg", quality=88)
    cx, cy, cell, col = cells_of(g.mean(2) / 255, g, P["n_gal"], np, 0.010, 1); col = relight(cx, cy, cell, col, g, 1.75, np)
    iy, ix = np.clip(cy, 0, h - 1).astype(int), np.clip(cx, 0, w - 1).astype(int); gx, gy = X[iy, ix].astype("float64"), Y[iy, ix].astype("float64")
    near = np.where(inside > 0, lab, 0)         # the points round a galaxy are its own
    for _ in range(3): near = np.maximum(near, np.asarray(Image.fromarray(near.astype("int32")).filter(ImageFilter.MaxFilter(3))) if False else np.maximum.reduce([np.roll(near, s, ax) for s in (-1, 1) for ax in (0, 1)]))
    who = np.searchsorted(ids, near[iy, ix]); own = near[iy, ix] > 0
    dz = np.random.default_rng(5).normal(size=len(ids)); rad = np.sqrt(cnt / math.pi) * px
    # two clusters side by side in the plane of the sky: every galaxy at a depth drawn at random inside its cluster
    sub = np.where(mx * 0 + (X[np.clip(my, 0, h - 1).astype(int), np.clip(mx, 0, w - 1).astype(int)] - 0) > -2, 34.0, 30.0)
    big = rad > 1.6; place = dz * sub * np.where(big, 0.5, 1.0)
    rho = np.hypot(gx - X[np.clip(my[who], 0, h - 1).astype(int), np.clip(mx[who], 0, w - 1).astype(int)], gy - Y[np.clip(my[who], 0, h - 1).astype(int), np.clip(mx[who], 0, w - 1).astype(int)])
    z = np.where(own, place[who] + rnd.normal(size=len(gx)) * (0.08 * rad[who] + 0.50 * np.minimum(rho, 2 * rad[who])), rnd.normal(size=len(gx)) * 16)
    size = np.maximum(1.9 * cell, 3.6) * px; light = col / 255 * ((cell * px) ** 2 / (size ** 2 * KERNEL))[:, None]
    # the gas: Chandra's picture, its colours kept (a false blue)
    b = load(refs / P["xray"], 640, np); hh, ww = b.shape[:2]; qx = 5.3 * 60 / ww; by, bx = np.mgrid[0:hh, 0:ww].astype("float32")
    XX = (bx - ww / 2) * qx + P["centre"][0]; YY = -(by - hh / 2) * qx - 2.5 - P["centre"][1]
    tone = np.maximum(blur(np.clip(b - np.array([2, 6, 14], "float32"), 0, 255).max(2), 2.0, np), 0)
    tone *= np.clip((150 - np.hypot(XX, YY)) / 45, 0, 1)
    # a grid of 160 x 160, 2 arcsec a step: the module lays it out in depth (site/js/scene/deep/deepvolume.js)
    G = 160; T = np.asarray(Image.fromarray(tone.astype("float32")).resize((G, G), Image.BOX)); (ROOT / "site/data/deep/pn-el-gordo-gas.bin").write_bytes(np.clip(np.round(T), 0, 255).astype("uint8").tobytes())
    print("gas step", 5.3 * 60 / G)
    x, y, s, l = gx, gy, size, light; kk = 1 - z / P["near"]
    print("galaxy points", len(gx))
    write("el-gordo", x * kk, y * kk, z, np.clip(s * kk, 0, SIZE_MAX), l, np, rnd)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("--refs", type=Path, required=True); ap.add_argument("--layers", type=Path); ap.add_argument("ids", nargs="*")
    A = ap.parse_args(); ALL = {"m82": m82, "el-gordo": gordo}
    for nm in A.ids or list(ALL): ALL[nm](A.refs, A.layers)
