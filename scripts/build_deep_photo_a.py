#!/usr/bin/env python3
"""Supernova remnants, a wind bubble and a pre-planetary nebula as points read off their photographs: site/data/deep/pn-<id>.bin.

    python3 scripts/build_deep_photo_a.py --refs DIR [--preview DIR] [id ...]

scripts/build_deep_photopn.py's method and file (its head says both): places, colours and light are the photograph's, the
DEPTH is modelled, laid along the arriving camera's sight lines. What differs: a shell's depth is drawn from the light its
thickness sends along each sight line, with the outline read off the photograph, so from any side it has a bright limb;
the header's reserved u16 is the widest footprint in arcseconds (0 means 64). Needs Pillow and numpy; photographs not in git.
"""
import argparse, math, struct, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_deep_carina import remove_stars  # noqa: E402
from build_deep_photopn import KERNEL, smooth_noise  # noqa: E402

# at: the record's place in the picture (px of the picture as it is); px: arcsec per picture pixel; north: degrees north is
# turned clockwise from up; crop: the part read (px); work: its longest side when read; near: the arriving camera, arcsec.
PHOTOS = {
    "bubble": dict(clump=11, file="bubble/1full.jpg", at=(2243, 2189), px=5.19 * 60 / 3840, north=-33.6, crop=None, work=1600, n=70000, floor=14, gain=1.12,
        stars=(41, 9, 22, 60), near=400.7, soft=1.9, rb=97.0, mask=(6, 46, 178, 160, 20, 0.34), size=60, fade=0.09,
        page="https://esahubble.org/images/heic1608a/", credit="NASA, ESA, Hubble Heritage Team", licence="public domain"),
    "boomerang": dict(clump=3.4, file="boomerang/2.jpg", at=(790, 793), px=1.32 * 60 / 1590, north=-59.6, crop=None, work=1590, n=60000, floor=34, gain=0.92,
        stars=(41, 9, 22, 60), near=137.8, soft=2.4, size=16, fade=0.10, pa=-10.0,
        page="https://esahubble.org/images/heic0301a/", credit="European Space Agency, NASA", licence="public domain"),
    "tycho": dict(clump=24, file="tycho/2011_lg.jpg", at=(1860, 1870), px=0.165, north=0.0, crop=None, work=1500, n=71000, floor=10, gain=1.1,
        stars=None, near=915.0, soft=1.9, tilt=0.0022, size=64, fade=0.02,
        page="https://chandra.harvard.edu/photo/2011/tycho2/", credit="NASA/CXC/Chinese Academy of Sciences/F. Lu et al.", licence="public domain"),
    "sn1006": dict(clump=85, file="sn1006/2013_lg.jpg", at=(1788, 1785), px=0.561, north=0.0, crop=None, work=1500, n=71000, floor=22, gain=1.15,
        stars=None, near=3434.0, soft=1.9, size=200, fade=0.02,
        page="https://chandra.harvard.edu/photo/2013/sn1006/", credit="NASA/CXC/Middlebury College/F. Winkler", licence="public domain"),
    "ic443": dict(clump=80, smear=0.015, sway=0.03, deep=0.20, file="ic443/2full.jpg", at=(4141, 2601), px=1.4748, north=1.7, crop=(2900, 1150, 5400, 3850), work=1600, n=71000, floor=14, gain=1.2,
        stars=(41, 7, 24, 110), near=5150.0, soft=1.9, size=255, fade=0.06, mask=(-40, -60, 1640, 1440, 20, 0.10), back=(16, 18, 22),
        page="https://commons.wikimedia.org/wiki/File:IC_443_(51138147265).jpg", credit="Carsten Frenzl", licence="CC BY 2.0"),
}


def outline(X, Y, lum, share, np, bins=72, soft=3.0):
    """The radius, at each position angle, inside which `share` of the light lies: smoothed round the circle."""
    r = np.hypot(X, Y); a = ((np.arctan2(-X, Y) / (2 * math.pi)) % 1 * bins).astype(int) % bins
    out = np.zeros(bins)
    for b in range(bins):
        m = a == b; rr, ll = r[m], lum[m]; o = np.argsort(rr); c = np.cumsum(ll[o]); out[b] = rr[o][min(np.searchsorted(c, share * c[-1]), len(c) - 1)]
    k = np.exp(-0.5 * (((np.arange(bins) + bins // 2) % bins - bins // 2) / soft) ** 2); k /= k.sum()
    sm = np.real(np.fft.ifft(np.fft.fft(out) * np.fft.fft(k)))
    return lambda x, y: np.interp((np.arctan2(-x, y) / (2 * math.pi)) % 1 * bins, np.arange(-1, bins + 1) + 0.5, np.r_[sm[-1], sm, sm[0]])


def shell(q, u, eps, np, T=1.08, steps=161, lean=0.0):
    """`lean` (radius over the camera's distance): the sight lines meet at the camera, and the shell is round in space.
    Depths (of the radius) drawn from the emissivity `eps` along the sight line at `q` radii, at the quantile `u`."""
    t = np.linspace(-T, T, steps); z = np.empty(len(q))
    for i in range(0, len(q), 4096):
        e = eps(np.sqrt((q[i:i + 4096, None] * (1 - t[None] * lean)) ** 2 + t[None] ** 2) * math.sqrt(1 + lean * lean)) + 1e-5 * np.exp(-0.5 * (t[None] / 0.12) ** 2)
        c = np.cumsum(e, axis=1); c /= c[:, -1:]; uu = u[i:i + 4096]
        k = np.clip((c < uu[:, None]).sum(axis=1), 1, steps - 1); row = np.arange(len(uu)); lo, hi = c[row, k - 1], c[row, k]
        z[i:i + 4096] = t[k - 1] + (t[1] - t[0]) * np.clip((uu - lo) / np.maximum(hi - lo, 1e-9), 0, 1)
    return z


def ramp(x, a, b, np):
    s = np.clip((x - a) / (b - a), 0, 1); return s * s * (3 - 2 * s)


def depth(name, P, X, Y, u, j, R, col, np):
    """z (arcsec, toward the Sun) at sky offsets X west, Y north. u: a quantile along the sight line; j: a soft jitter."""
    r = np.hypot(X, Y)
    if name in ("tycho", "sn1006", "ic443"):
        rad = np.maximum(R(X, Y), 1e-3); mean = float(np.mean(rad)); q = r / rad
        lo, pk, hi = {"tycho": (0.52, 0.86, 1.05), "sn1006": (0.62, 0.97, 1.06), "ic443": (0.60, 0.95, 1.10)}[name]
        eps = lambda p: ramp(p, lo, pk, np) ** 1.6 * (1 - ramp(p, pk, hi, np))
        return shell(q, u, eps, np, lean=mean / P["near"]) * mean + np.where(q > 1.03, j * 0.05 * mean, 0)
    if name == "boomerang":
        # two open cones about an axis in the plane of the sky: hollow, their walls where the light is
        ca, sa = math.cos(math.radians(P["pa"])), math.sin(math.radians(P["pa"])); s = -X * sa + Y * ca; t = X * ca + Y * sa
        a = np.abs(s); W = np.maximum(1.6 + 0.95 * a / (1 + a / 55.0), np.abs(t) * 1.12)
        q = np.abs(t) / W; return shell(q, u, lambda p: (0.22 + ramp(p, 0.15, 0.85, np)) * (1 - ramp(p, 0.72, 1.08, np)), np) * W + j * 0.4
    # the Bubble: a round hollow shell; outside it the cloud as a thick sheet, curving back, the bubble set into it
    q = r / R(X, Y); Rb = float(P["rb"])
    zs = shell(q, u, lambda p: ramp(p, 0.80, 0.96, np) * (1 - ramp(p, 0.97, 1.05, np)), np, lean=Rb / P["near"]) * Rb
    zc = -0.25 * Rb - 0.20 * np.maximum(r - Rb, 0) + j * (0.30 * Rb)
    w = ramp(q, 1.0, 1.12, np)
    warm = ramp(col[:, 0] / np.maximum(col[:, 2], 8) , 1.1, 1.8, np) * (1 - w)     # the orange finger inside the rim: the cloud in front
    return (1 - w) * ((1 - warm) * zs + warm * (0.52 * Rb * np.sqrt(np.maximum(1 - q * q, 0.0)) + j * 5)) + w * zc


def even(levels, cells, V, foot, side, np):
    """How much each point's light is raised or lowered so that, from the arriving camera, the points together are the
    photograph: where coarse cells meet fine ones their footprints spill over one another, and a patchwork would show."""
    n = len(cells); Y = np.array([c[1] for c in cells]); X = np.array([c[2] for c in cells]); k = np.ones(n)
    want = np.array([levels[v][0][y, x] for v, y, x in cells]); fy, fx = np.fft.fftfreq(side)[:, None], np.fft.rfftfreq(side)[None]
    for _ in range(7):
        F = 0
        for v in np.unique(V):
            m = V == v; c = 2 ** int(v); f = float(foot[m][0]); g = np.zeros((side, side), "float32")
            np.add.at(g, (Y[m] * c + (c - 1) // 2, X[m] * c + (c - 1) // 2), k[m] * want[m] * c * c); h = 0.5 if v else 0.0
            F = F + np.fft.rfft2(g) * np.exp(-(math.pi * f) ** 2 / 4.5 * (fx * fx + fy * fy) - 2j * math.pi * h * (fx + fy)).astype("complex64")
        pyr = [np.fft.irfft2(F, s=(side, side))]
        while len(pyr) < len(levels): q = pyr[-1]; pyr.append((q[0::2, 0::2] + q[1::2, 0::2] + q[0::2, 1::2] + q[1::2, 1::2]) / 4)
        got = np.empty(n)
        for v in np.unique(V): m = V == v; got[m] = pyr[int(v)][Y[m], X[m]]
        k = np.clip(k * np.clip(want / np.maximum(got, 1e-4), 0.4, 2.2) ** 0.8, 0.15, 3.0)
    return k


def bake(name, refs, preview):
    import numpy as np
    from PIL import Image
    Image.MAX_IMAGE_PIXELS = None
    P = PHOTOS[name]; im = Image.open(refs / P["file"]).convert("RGB"); at, px = list(P["at"]), P["px"]
    if P["crop"]:
        im = im.crop(P["crop"]); at = [at[0] - P["crop"][0], at[1] - P["crop"][1]]
    k = P["work"] / max(im.size)
    if k < 1:
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); at = [v * k for v in at]; px /= k
    w, h = im.size; a = np.asarray(im).astype("float32")
    if P["stars"]:
        a, _ = remove_stars(a, *P["stars"])
    yy, xx = np.mgrid[0:h, 0:w].astype("float32"); dx = (xx - at[0]) * px; dy = -(yy - at[1]) * px
    n = math.radians(P["north"]); N = (math.sin(n), math.cos(n)); WE = (math.cos(n), -math.sin(n))
    X = dx * WE[0] + dy * WE[1]; Y = dx * N[0] + dy * N[1]
    if "mask" in P:      # the remnant only: a soft ellipse (centre, radii, position angle, arcsec) round it
        x0, y0, ra, rb, pa, s = P["mask"]; c_, s_ = math.cos(math.radians(pa)), math.sin(math.radians(pa))
        m = np.hypot((-(X - x0) * s_ + (Y - y0) * c_) / ra, ((X - x0) * c_ + (Y - y0) * s_) / rb); a *= (1 - ramp(m, 1 - s, 1 + s, np))[..., None]
    if "back" in P: a = np.clip(a - np.array(P["back"], "float32"), 0, 255)
    lum0 = a.max(axis=2, keepdims=True); f0 = P["floor"]
    a = np.clip(a * np.clip((lum0 - f0) / (255 - f0), 0, 1) / np.maximum(lum0 / 255, 1e-3) * P["gain"], 0, 255)
    fx = np.minimum(xx, w - xx) / (P["fade"] * w); fy = np.minimum(yy, h - yy) / (P["fade"] * h)
    a *= np.clip(np.minimum(fx, fy), 0, 1)[..., None] ** 1.2
    lum = a.mean(axis=2) / 255
    side = 1 << (max(w, h) - 1).bit_length(); L = np.zeros((side, side), "float32"); L[:h, :w] = lum
    C = np.zeros((side, side, 3), "float32"); C[:h, :w] = a
    levels = [(L, L * L, C)]
    while levels[-1][0].shape[0] > side // 16:
        half = lambda q: (q[0::2, 0::2] + q[1::2, 0::2] + q[0::2, 1::2] + q[1::2, 1::2]) / 4
        levels.append(tuple(half(q) for q in levels[-1]))
    import heapq
    def score(v, y, x):
        A, B, _ = levels[v]; m = float(A[y, x]); return -(math.sqrt(max(float(B[y, x]) - m * m, 0)) + 0.10 * m) * (2 ** v)
    top = len(levels) - 1; m0 = levels[top][0]
    heap = [(score(top, y, x), top, y, x) for y in range(m0.shape[0]) for x in range(m0.shape[1]) if m0[y, x] > 0.0015]
    heapq.heapify(heap); done = []
    while heap and len(heap) + len(done) < P["n"]:
        _, v, y, x = heapq.heappop(heap)
        if v == 0: done.append((v, y, x)); continue
        A = levels[v - 1][0]
        for y2 in (2 * y, 2 * y + 1):
            for x2 in (2 * x, 2 * x + 1):
                if A[y2, x2] > 0.003: heapq.heappush(heap, (score(v - 1, y2, x2), v - 1, y2, x2))
    cells = done + [(v, y, x) for _, v, y, x in heap]
    rnd = np.random.default_rng(1488); cells = [cells[i] for i in rnd.permutation(len(cells))]
    V = np.array([c[0] for c in cells]); cell = 2.0 ** V
    cx = np.array([c[2] for c in cells]) * cell + cell / 2 - .5; cy = np.array([c[1] for c in cells]) * cell + cell / 2 - .5
    ddx = (cx - at[0]) * px; ddy = -(cy - at[1]) * px
    ux = ddx * WE[0] + ddy * WE[1]; uy = ddx * N[0] + ddy * N[1]
    col = np.array([levels[v][2][y, x] for v, y, x in cells]); idx = np.clip(cy.astype(int), 0, h - 1) * w + np.clip(cx.astype(int), 0, w - 1)
    f = lambda c, seed: smooth_noise((h, w), max(3, w // c), seed, np).ravel()[idx]
    # THE CLUMPS: neighbours share a depth, or a filament becomes a smear along the sight line. Three patterns of ragged
    # patches lie over one another; each patch has a quantile of its own, and within it a depth about as deep as it is wide.
    clump = P["clump"]; layer = rnd.integers(0, 3, len(idx)); warp = [0.55 * clump * v / v.std() for v in (f(60, 23), f(60, 29))]
    u = np.zeros(len(idx))
    for L_ in range(3):
        m = layer == L_; gx, gy = [(v[m] + w_[m]) / (clump * (0.8 + 0.25 * L_)) + 64 + 0.37 * L_ for v, w_ in ((ux, warp[0]), (uy, warp[1]))]
        seeds = np.random.default_rng(31 + L_).random((160, 160, 3)); best = np.full(m.sum(), 9.0); uu = np.zeros(m.sum())
        for ox in (-1, 0, 1):
            for oy in (-1, 0, 1):
                kx, ky = np.clip(np.floor(gx).astype(int) + ox, 0, 159), np.clip(np.floor(gy).astype(int) + oy, 0, 159); sd = seeds[kx, ky]
                d = np.hypot(kx + sd[:, 0] - gx, ky + sd[:, 1] - gy); t = d < best; best[t] = d[t]; uu[t] = sd[t, 2]
        u[m] = uu
    u = np.clip(u + P.get("smear", 0.05) * rnd.normal(size=len(idx)) + P.get("sway", 0.06) * f(40, 11) + P.get("tilt", 0.0) * uy * 0.4, 0.004, 0.996)
    j = 0.6 * f(60, 13) + 0.7 * rnd.normal(size=len(idx))
    R = outline(X, Y, lum ** 0.7, P.get("share", 0.965), np) if name != "bubble" else (lambda x, y: np.full_like(x, P["rb"]))
    z = depth(name, P, ux, uy, u, j, R, col, np)
    z = z + P.get("deep", 0.30) * clump * rnd.normal(size=len(idx)) * np.clip(1.2 - np.hypot(ux, uy) / np.percentile(np.hypot(ux, uy), 99.5), 0.25, 1)
    persp = 1 - z / P["near"]; ux, uy = ux * persp, uy * persp
    foot = np.maximum(P.get("soft", 1.75) * cell, P.get("least", 3.2)); foot = np.minimum(foot, P["size"] / px / 1.1)
    size = np.clip(foot * px * persp, 0, P["size"]); light = col / 255 * ((cell / foot) ** 2 / KERNEL)[:, None]
    light *= even(levels, cells, V, foot, side, np)[:, None]
    unit = float(max(np.abs(ux).max(), np.abs(uy).max(), np.abs(z).max()) / 32000); gain = float(light.max())
    rec = np.empty(len(idx), dtype=[("p", "<i2", 3), ("c", "u1", 3), ("s", "u1")])
    rec["p"] = np.round(np.stack([ux, uy, z], 1) / unit); rec["c"] = np.round(light / gain * 255); rec["s"] = np.clip(np.round(np.sqrt(size / P["size"]) * 255), 1, 255)
    out = ROOT / f"site/data/deep/pn-{name}.bin"
    out.write_bytes(b"SRPN" + struct.pack("<HHIff", 1, P["size"], len(idx), unit, gain) + rec.tobytes())
    print(name, len(idx), out.stat().st_size // 1024, "KB; gain", round(gain, 3), "half", [round(float(np.percentile(np.abs(q), 98)), 1) for q in (ux, uy, z)], flush=True)
    if not preview: return
    S = Image.new("RGB", (2000, 500)); pic = im.copy(); pic.thumbnail((500, 500)); S.paste(pic, (0, 0)); half = float(np.percentile(np.hypot(ux, uy), 97)) * 1.08
    for v, (yaw, pitch) in enumerate([(0, 0), (45, 0), (85, 0)]):
        cyw, sy = math.cos(math.radians(yaw)), math.sin(math.radians(yaw)); x1 = ux * cyw + z * sy; pv = P["near"] / np.maximum(P["near"] + ux * sy - z * cyw, 0.1 * P["near"]); img = np.zeros((500, 500, 3)); sc = 250 / half
        ob = abs(sy); fat = 1 + 2.4 * ob; gn = 1 - 0.58 * ob
        for i in range(len(x1)):
            sz = size[i] * sc * fat * pv[i]; r = max(sz, 0.9); kk = gn / fat ** 2 * min(1, (sz / r) ** 2); c0, c1 = 250 + x1[i] * sc * pv[i], 250 - uy[i] * sc * pv[i]; Q = int(r) + 1
            x0, y0 = int(c0) - Q, int(c1) - Q
            if x0 < 0 or y0 < 0 or x0 + 2 * Q + 1 > 500 or y0 + 2 * Q + 1 > 500: continue
            gx = np.exp(-4.5 * ((np.arange(x0, x0 + 2 * Q + 1) + .5 - c0) / r) ** 2); gy = np.exp(-4.5 * ((np.arange(y0, y0 + 2 * Q + 1) + .5 - c1) / r) ** 2)
            img[y0:y0 + 2 * Q + 1, x0:x0 + 2 * Q + 1] += (gy[:, None] * gx)[..., None] * light[i] * kk
        S.paste(Image.fromarray((np.clip(img, 0, 1) * 255).astype("uint8")), (500 * (v + 1), 0))
    S.save(preview / f"bake-{name}.jpg", quality=88)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("--refs", type=Path, required=True); ap.add_argument("--preview", type=Path); ap.add_argument("ids", nargs="*")
    A = ap.parse_args()
    for nm in A.ids or PHOTOS:
        bake(nm, A.refs, A.preview)
