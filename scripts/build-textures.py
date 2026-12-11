#!/usr/bin/env python3
"""Build the 4k texture tier (registry/textures.yaml, tier 1) and the moons' maps from the originals it names.

2026-09-28. The 2k set every visitor boots with is untouched; this makes the sharper maps a laptop or
a desktop swaps in after the first frame (site/js/scene/texturetiers.js). Every output is written
under site/textures/4k/ and every one is a NEW name, so a deploy needs no invalidation for them.

Run (never in CI -- it needs Pillow, NumPy and OpenEXR, and 250 MB of originals):
    python3 scripts/build-textures.py --originals DIR [--only earth-day,milky-way,...]

DIR holds the files registry/textures.yaml lists under `original:` (their URLs are there too), by
the basename given here in ORIGINALS. Nothing downloaded is committed; only what ships is.

WHY EACH MAP IS TREATED AS IT IS
  earth-day   Blue Marble Next Generation (NASA Earth Observatory), one map per month of 2004, so the
              snow line and the green of the land follow the clock's month. BMNG as published is a
              DARK Earth -- deep ocean near (2, 5, 20) -- while the Solar System Scope map the site
              boots with was graded brighter from the same data (its land correlates 0.95 with BMNG
              June, measured). A laptop swaps the 4k map in a second after the 2k one, in front of
              the visitor, so the 4k map is graded to the 2k one's colours: a 32-cube colour table
              per surface (land, water, split by the real water mask), fitted on June against the
              2k map and applied unchanged to all twelve months. The swap then adds detail and the
              season, not a different planet. The physical-lighting PR is where the grade is revisited.
  earth-water The Solar System Scope 8k specular map is a land/water mask (white = water, lakes
              included), registered to BMNG to the pixel (agreement peaks at 0 px offset, measured).
              Box-filtered to 4k so a coast pixel carries the fraction of it that is water.
  earth-night Black Marble 2016, the GREYSCALE map (NASA Earth Observatory, 13500 x 6750): lights only,
              no moonlit ground, which the colour map carries and the shader would read as city light. The
              shader reads only the brightness. Its levels are matched to the 2k night map's by
              quantile, so the night gain the shader was tuned with still holds.
  milky-way   NASA SVS Deep Star Maps 2020, the Milky Way BACKGROUND (Gaia DR2, with the Hipparcos and
              Tycho stars left out, because the app draws its own 5 044 stars on top). Galactic frame.
              Flipped top to bottom into the convention the 2k Solar System Scope map uses (galactic
              north at the BOTTOM of the image; scene/starfield.js says how that was found), and its
              brightness distribution matched to the 2k map's, so the backdrop stays "a whisper".
  earth-relief  NOAA's ETOPO 2022 (CC0) as one grey channel of height above the sea, for the relief a
              low Sun shows (`--only earth-relief`; build_earth_relief says how the original is fetched).
  moon, mars  Solar System Scope's own 8k maps resampled to 4096 x 2048: the same pictures as the 2k
              maps, so nothing changes but the detail. Venus and the Sun are left at 2k.
  jupiter, saturn, uranus, neptune  (`--only giants`, 2026-10-07)
              Hubble's OPAL maps of 2025, from the calibrated FITS files: see GIANTS below. They are
              each giant's SECOND face (registry/textures.yaml `<id>-hubble`, asked for on the card);
              the face a giant is met with is still Solar System Scope's 2k map, and Jupiter's 4k
              one (`4k/jupiter.webp`, made by an earlier version of this script from their 8k file).

THE MOONS AND SMALL WORLDS (2026-10-05, `--only moons` or `--only moon-ganymede,...`)
  One map per world, written to site/textures/ under a NEW name (2k_<world>_<source>.webp, or 1k_ when the
  file is narrower than 1536: the five Uranian moons, whose only public-domain map is 1440 wide, and
  the crater fields that would not fit the byte cap at 2048). A world's map is tier 0 and is
  fetched the first time its disc is big enough to show a surface or it is selected (scene/worlds.js
  `waiting`), never at boot. MOONS below says, for every one: the original, whether its centre is
  longitude 180 (then it is rolled half a turn: the mesh has longitude 0 at the middle of the map),
  how much of its colour is kept, and what is done where nobody has looked.
    grey mosaics   (USGS Voyager/Galileo, New Horizons, Viking, Cassini ISS 938 nm) are tinted with the
                   world's `look.flat` colour from registry/worlds.yaml: the hue is still chosen from
                   published descriptions, only the brightness pattern is measured.
    colour mosaics Cassini's (P. Schenk, LPI) are infrared-green-ultraviolet, far more colourful than
                   the eye sees, so 35 % of their saturation is kept. Io's is USGS's colour merge, kept.
    the mean       every map is taken, in linear light, to an area-weighted mean with the luminance
                   of `look.flat`, so the albedo order the flat colours were chosen in still holds:
                   by a gain where that clips under 2 % of the map, by a power curve otherwise.
    the gaps       where the original has no data (0 in a USGS mosaic, black in the JPL/USGS Voyager
                   maps of Uranus's moons) the map is the world's flat colour, feathered over a few
                   pixels. Nothing is invented; the share of the sphere that has data is printed and
                   goes in registry/textures.yaml `coverage:`.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "site" / "textures" / "4k"
W, H = 4096, 2048

ORIGINALS = {
    "bmng": "bm_base_{mm}.jpg",                    # world.2004MM.3x5400x2700.jpg
    "mask": "sss_8k_earth_specular_map.tif",
    "night": "blackmarble_2016_3km_gray.jpg",       # BlackMarble_2016_3km_gray.jpg, lights only
    "milky": "svs_milkyway_2020_4k_gal.exr",
    "moon": "sss_8k_moon.jpg",
    "mars": "sss_8k_mars.jpg",
}

# WebP quality per map, chosen by eye on close-ups (2026-09-28) and by the bytes they cost.
MONTHS: list[int] = []  # --months 9 builds one, for looking at
Q = {"day": 86, "night": 80, "milky": 90, "planet": 84, "dense": 72}
# The Moon's and Mercury's maps are crater fields to the pixel: at 84 they cost 2.5 and 2.2 MB; at 72,
# 1.8 MB, with no difference visible on a disc filling a 1440 x 900 screen.
DENSE = {"moon"}


def lazy():
    global Image, np
    from PIL import Image  # noqa: F401
    import numpy as np  # noqa: F401
    Image.MAX_IMAGE_PIXELS = None


def save_webp(img, path: Path, q: int, lossless: bool = False) -> int:
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, "WEBP", quality=q, method=6, lossless=lossless)
    return path.stat().st_size


def water_mask(orig: Path, w: int, h: int):
    m = Image.open(orig / ORIGINALS["mask"]).convert("L")
    return np.asarray(m.resize((w, h), Image.BOX), dtype=np.float32) / 255.0


# --- earth day ---------------------------------------------------------------------------------

def fit_grade(orig: Path):
    """Two 32^3 colour tables (land, water) taking BMNG June to the shipped 2k day map."""
    sss = np.asarray(Image.open(ROOT / "site/textures/2k_earth_daymap.jpg").convert("RGB"), dtype=np.float64)
    bm = np.asarray(Image.open(orig / ORIGINALS["bmng"].format(mm="06")).convert("RGB")
                    .resize((2048, 1024), Image.BOX), dtype=np.float64)
    mask = water_mask(orig, 2048, 1024)
    n = 32

    def fit(sel):
        src, dst = bm[sel], sss[sel]
        idx = np.clip((src / 256 * n).astype(int), 0, n - 1)
        flat = idx[:, 0] * n * n + idx[:, 1] * n + idx[:, 2]
        cnt = np.bincount(flat, minlength=n ** 3).astype(float)
        mean = np.stack([np.bincount(flat, weights=dst[:, k], minlength=n ** 3) for k in range(3)], 1)
        # A per-channel curve for the bins the data never visits, and to steady the thin ones.
        curves = []
        for k in range(3):
            v = src[:, k].astype(int)
            c = np.bincount(v, minlength=256).astype(float)
            t = np.bincount(v, weights=dst[:, k], minlength=256)
            xs = np.nonzero(c > 20)[0]
            curves.append(np.maximum.accumulate(np.interp(np.arange(256), xs, t[xs] / c[xs])))
        centres = (np.stack(np.unravel_index(np.arange(n ** 3), (n, n, n)), 1) + 0.5) * 256 / n
        fb = np.stack([np.interp(centres[:, k], np.arange(256), curves[k]) for k in range(3)], 1)
        trust = (cnt / (cnt + 30))[:, None]
        table = np.where(cnt[:, None] > 0, mean / np.maximum(cnt, 1)[:, None], fb) * trust + fb * (1 - trust)
        return table.reshape(n, n, n, 3)

    return fit(mask < 0.05), fit(mask > 0.95)


def dense(table):
    """The 32-cube resampled trilinearly to 128^3, so applying it is one lookup per pixel."""
    n = table.shape[0]
    g = (np.arange(128) * 2 + 1) / 256 * n - 0.5
    g = np.clip(g, 0, n - 1 - 1e-6)
    i0 = np.floor(g).astype(int)
    f = (g - i0).astype(np.float32)
    i1 = np.minimum(i0 + 1, n - 1)
    out = np.zeros((128, 128, 128, 3), np.float32)
    for dr in (0, 1):
        ir = (i1 if dr else i0)[:, None, None]
        wr = (f if dr else 1 - f)[:, None, None]
        for dg in (0, 1):
            ig = (i1 if dg else i0)[None, :, None]
            wg = (f if dg else 1 - f)[None, :, None]
            for db in (0, 1):
                ib = (i1 if db else i0)[None, None, :]
                wb = (f if db else 1 - f)[None, None, :]
                out += table[ir, ig, ib] * (wr * wg * wb)[..., None]
    return out


def build_earth_day(orig: Path, report: dict) -> None:
    land, water = fit_grade(orig)
    L, Wt = dense(land), dense(water)
    mask = water_mask(orig, W, H)[..., None]
    for mm in MONTHS or range(1, 13):
        src = Image.open(orig / ORIGINALS["bmng"].format(mm=f"{mm:02d}")).convert("RGB").resize((W, H), Image.LANCZOS)
        px = np.asarray(src)
        a = px >> 1
        r, g, b = a[..., 0], a[..., 1], a[..., 2]
        # Near a coast the pixel's own colour says which table. BMNG's coastline and the mask's
        # differ by a pixel here and there, and a dark half-water pixel run through the LAND table
        # comes out as bright "forest": blending the two tables by the mask alone painted a yellow
        # rim round every Greek island (2026-09-28). So within two pixels of any water, a pixel that
        # is dark and not redder than blue counts as water in proportion.
        m0 = mask[..., 0]
        near = m0 > 0.02
        for dy in (-2, -1, 0, 1, 2):
            for dx in (-2, -1, 0, 1, 2):
                near = near | np.roll(np.roll(m0 > 0.02, dy, 0), dx, 1)
        coast = near & (m0 < 0.98)
        f = px.astype(np.float32)
        lum = f @ np.array([0.2126, 0.7152, 0.0722], np.float32)
        waterlike = np.clip((40 - lum) / 20, 0, 1) * np.clip((f[..., 2] - f[..., 0] + 4) / 8, 0, 1)
        w = m0.copy()
        w[coast] = np.maximum(m0[coast], waterlike[coast])
        w = w[..., None]
        out = L[r, g, b] * (1 - w) + Wt[r, g, b] * w
        img = Image.fromarray(np.clip(out + 0.5, 0, 255).astype(np.uint8))
        name = f"earth_day_{mm:02d}.webp"
        report[name] = save_webp(img, OUT / name, Q["day"])


def build_earth_water(orig: Path, report: dict) -> None:
    m = water_mask(orig, W, H)
    img = Image.fromarray(np.clip(m * 255 + 0.5, 0, 255).astype(np.uint8)).convert("L")
    report["earth_water.webp"] = save_webp(img, OUT / "earth_water.webp", 100, lossless=True)


# --- earth night -----------------------------------------------------------------------------

def match_levels(src, ref, lo_keep: float = 0.0):
    """Monotone curve taking src's value distribution onto ref's, by quantile (both 0..255)."""
    qs = np.linspace(0, 100, 1001)
    s = np.percentile(src, qs)
    r = np.percentile(ref, qs)
    s, idx = np.unique(s, return_index=True)
    return lambda x: np.interp(x, s, r[idx])


def build_earth_night(orig: Path, report: dict) -> None:
    big = Image.open(orig / ORIGINALS["night"]).convert("L").resize((W, H), Image.LANCZOS)
    a = np.asarray(big, dtype=np.float32)
    ref = np.asarray(Image.open(ROOT / "site/textures/2k_earth_nightmap.webp").convert("L"), dtype=np.float32)
    small = np.asarray(big.resize((2048, 1024), Image.BOX), dtype=np.float32)
    curve = match_levels(small.ravel(), ref.ravel())
    img = Image.fromarray(np.clip(curve(a) + 0.5, 0, 255).astype(np.uint8)).convert("L")
    report["earth_night.webp"] = save_webp(img, OUT / "earth_night.webp", Q["night"])


# --- milky way --------------------------------------------------------------------------------

def build_milky_way(orig: Path, report: dict) -> None:
    import OpenEXR
    part = OpenEXR.File(str(orig / ORIGINALS["milky"])).parts[0]
    rgb = np.asarray(part.channels["RGB"].pixels, dtype=np.float32)
    if rgb.shape[:2] != (H, W):
        rgb = np.stack([np.asarray(Image.fromarray(rgb[..., k]).resize((W, H), Image.BOX)) for k in range(3)], -1)
    rgb = rgb[::-1]  # galactic north to the bottom: the 2k map's convention (scene/starfield.js)
    lum = rgb @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    ref = np.asarray(Image.open(ROOT / "scripts/data/sss_2k_stars_milky_way.webp").convert("RGB"), dtype=np.float32)  # the old 2k painting: the levels this map was matched to
    ref_lum = ref @ np.array([0.2126, 0.7152, 0.0722], np.float32)   # encoded 0..255
    small = np.asarray(Image.fromarray(lum).resize((2048, 1024), Image.BOX))
    curve = match_levels(small.ravel(), ref_lum.ravel())
    # Then lifted a little (exponent 0.85 on the encoded level): matched exactly, the faint glow off
    # the plane sits at 0-3 of 255 and lossy WebP flattens it to black, which was the 2k map's
    # softness all over again. p90 goes from 3 to about 5, p99 from 13 to about 20.
    target = 255.0 * (curve(lum) / 255.0) ** 0.85                      # encoded 0..255
    # Colour from the source, at 60 % saturation: Gaia's colours are "estimated by eye" (SVS), and
    # the 2k map it replaces is nearly grey-blue. The ratio is taken in linear light.
    chroma = rgb / np.maximum(lum, 1e-6)[..., None]
    chroma = 1 + (chroma - 1) * 0.6
    lin_target = (target / 255.0) ** 2.2
    out = np.clip(chroma * lin_target[..., None], 0, 1) ** (1 / 2.2) * 255
    img = Image.fromarray(np.clip(out + 0.5, 0, 255).astype(np.uint8))
    report["milky_way.webp"] = save_webp(img, OUT / "milky_way.webp", Q["milky"])
    # the 2k tier-0 map is this one box-filtered (the stars-next package): the background without the catalogue's stars
    small2k = img.resize((2048, 1024), Image.BOX)
    small2k.save(ROOT / "site/textures/2k_stars_milky_way.webp", "WEBP", quality=90, method=6)


# --- planets -----------------------------------------------------------------------------------

def build_planet(orig: Path, key: str, report: dict) -> None:
    img = Image.open(orig / ORIGINALS[key]).convert("RGB")
    if img.size != (W, H):
        img = img.resize((W, H), Image.LANCZOS)
    report[f"{key}.webp"] = save_webp(img, OUT / f"{key}.webp", Q["dense" if key in DENSE else "planet"])


# --- Mercury and Venus's ground, from USGS's mosaics (2026-10-06, public #404 and #417) ------------

MERCURY_ORIGINAL = "Mercury_MESSENGER_MDIS_Basemap_MD3Color_Mosaic_Global_665m.tif"
MERCURY_TINT = (0x84, 0x83, 0x83)   # scene/worlds.js `tint`: what Mercury is drawn in before its map arrives
MERCURY_SATURATION = 0.35
MERCURY_4K_MAX_BYTES = 1_400_000
VENUS_ORIGINAL = "Venus_Magellan_C3-MDIR_Global_Mosaic_2025m.tif"
VENUS_SURFACE_TINT = (0xd8, 0x92, 0x4c)
VENUS_SURFACE_MAX_BYTES = 300_000


def _to_linear(x):
    return np.where(x <= 0.04045, x / 12.92, ((x + 0.055) / 1.055) ** 2.4)


def _to_srgb8(x):
    x = np.clip(x, 0, 1)
    return np.clip(np.where(x <= 0.0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - 0.055) * 255 + 0.5, 0, 255).astype(np.uint8)


def _shrink(src, w, h):
    """A mosaic whose 0 is "no data", box-filtered to w x h in linear light without dragging the
    gaps' black into their edges. Returns (linear pixels, share of each pixel that has data)."""
    a = np.asarray(src)
    lum = a if a.ndim == 2 else a.max(axis=2)
    v = np.asarray(Image.fromarray(((lum > 0) * 255).astype(np.uint8)).resize((w, h), Image.BOX), dtype=np.float64) / 255
    small = np.asarray(src.resize((w, h), Image.BOX), dtype=np.float64) / 255
    if small.ndim == 2:
        small = small[..., None]
    return _to_linear(np.clip(small / np.maximum(v, 1e-3)[..., None], 0, 1)), v


def _fill_gaps(lin, v, radius):
    """Where there is no data, the data around it, blurred `radius` pixels (weighted by where there
    is data, wrapping in longitude). Nothing is invented: a gap becomes the average of its edges."""
    from PIL import ImageFilter

    def blur(x):
        # Three box passes each way: close to a Gaussian, and numpy only (PIL has no blur for reals).
        def box(z, axis):
            pad = [(0, 0), (0, 0)]
            pad[axis] = (radius + 1, radius)
            c = np.cumsum(np.pad(z, pad, mode="wrap" if axis == 1 else "edge"), axis=axis)
            n = z.shape[axis]
            return (np.take(c, np.arange(n) + 2 * radius + 1, axis=axis) - np.take(c, np.arange(n), axis=axis)) / (2 * radius + 1)
        for _ in range(3):
            x = box(box(x, 0), 1)
        return x
    den = blur(v)
    out = lin.copy()
    hard = Image.fromarray(((v > 0.98) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(2))
    keep = np.asarray(hard, dtype=np.float64) / 255
    for c in range(lin.shape[2]):
        num = blur(lin[..., c] * v)
        far = num / np.maximum(den, 1e-6)
        # A gap wider than the blur has no neighbours within reach: the map's own mean there.
        far = np.where(den > 1e-3, far, float((lin[..., c] * v).sum() / v.sum()))
        out[..., c] = lin[..., c] * keep + far * (1 - keep)
    return out


def build_mercury(orig: Path, report: dict) -> None:
    """MESSENGER's three-colour map (MDIS, 1000, 750 and 430 nm shown as red, green and blue; USGS).

    Those are not the eye's three colours and the mosaic's are far stronger than Mercury's, which
    is a grey-brown world: MERCURY_SATURATION of the saturation is kept. The mean is taken to the
    luminance of the colour the planet is drawn in before the map arrives, so the swap adds craters
    and not a jump in brightness. The 3 % of the map with no data (strips at the poles) is filled
    from its edges."""
    src = Image.open(orig / MERCURY_ORIGINAL).convert("RGB")
    lin, v = _shrink(src, W, H)
    coverage_w = np.cos((np.arange(H) + 0.5) / H * np.pi - np.pi / 2)[:, None] * np.ones((1, W))
    coverage = float((coverage_w * v).sum() / coverage_w.sum())
    lin = _fill_gaps(lin, v, 24)
    y = np.clip(lin @ np.array(LUMA), 1e-6, 1)
    rgb = np.maximum(y[..., None] + (lin - y[..., None]) * MERCURY_SATURATION, 0)
    target = float(_to_linear(np.array(MERCURY_TINT) / 255) @ np.array(LUMA))
    gain = target / float((y * coverage_w).sum() / coverage_w.sum())
    img = Image.fromarray(_to_srgb8(rgb * gain))
    clipped = float((rgb.max(axis=2) * gain > 1).mean())
    # No heavier than the 4k map it replaces (1 389 708 B): MESSENGER's map is sharp to the pixel,
    # so the quality comes down from the dense maps' 72 until it fits.
    import io
    q = Q["dense"]
    while q > 40:
        buf = io.BytesIO()
        img.save(buf, "WEBP", quality=q, method=4)
        if buf.tell() <= MERCURY_4K_MAX_BYTES:
            break
        q -= 4
    report["mercury.webp"] = save_webp(img, OUT / "mercury.webp", q)
    small = img.resize((2048, 1024), Image.LANCZOS)
    report["2k_mercury_messenger.webp"] = save_webp(small, ROOT / "site" / "textures" / "2k_mercury_messenger.webp", 78)
    print(f"  mercury: data over {coverage * 100:.1f} % of the sphere, gain {gain:.2f}, clipped {clipped * 100:.2f} %, 4k WebP {q}", flush=True)


# --- Mercury's relief (public #404, 2026-10-08) -------------------------------------------------
MERCURY_DEM = "Mercury_Messenger_USGS_DEM_Global_665m_v2.tif"
MERCURY_DEM_PX = (23040, 11520)      # the label's Samples and Lines; 64 px a degree
MERCURY_DEM_M_PER_DN = 0.5           # the label's Multiplier: metres above the 2439.4 km datum
MERCURY_RELIEF_PX = (2048, 1024)
MERCURY_RELIEF_BLUR_DEG = 6.0        # relief broader than this is taken out (see below)
MERCURY_RELIEF_RANGE_M = 2500.0      # +-: what the byte spans; scene/worlds.js `look.relief.rangeM`


def _local_relief(height, blur_deg: float):
    """A height map less its relief broader than `blur_deg`: a separable Gaussian of that width,
    wrapped east-west, its east-west width in pixels growing as 1 / cos(latitude), capped, so it is
    the same width on the ground at every latitude (Mercury's, 2026-10-08; Venus's, 2026-10-14)."""
    h, w = height.shape
    sigma = blur_deg / 360.0 * w
    def blur_rows(a, s):
        k = np.arange(-int(3 * s), int(3 * s) + 1)
        g = np.exp(-0.5 * (k / s) ** 2); g /= g.sum()
        pad = np.concatenate([a[:, -len(k):], a, a[:, :len(k)]], axis=1)
        return np.apply_along_axis(lambda r: np.convolve(r, g, mode="same"), 1, pad)[:, len(k):-len(k)]
    k = np.arange(-int(3 * sigma), int(3 * sigma) + 1)
    g = np.exp(-0.5 * (k / sigma) ** 2); g /= g.sum()
    vert = np.apply_along_axis(lambda c: np.convolve(np.pad(c, len(k), mode="edge"), g, mode="same")[len(k):-len(k)], 0, height)
    lat = (0.5 - (np.arange(h) + 0.5) / h) * np.pi
    broad = np.empty_like(vert)
    for band in range(0, h, 32):
        c = max(float(np.cos(lat[band:band + 32]).mean()), 0.12)
        # Capped so the kernel never wraps round more than half the world (Venus's poles at 12 degrees).
        broad[band:band + 32] = blur_rows(vert[band:band + 32], min(sigma / c, w / 6.5))
    return height - broad


def build_mercury_relief(orig: Path, report: dict) -> None:
    """MESSENGER's global elevation model (USGS Astrogeology; Becker et al. 2016) as one grey channel.

    The file is a 16-bit GeoTIFF of raw rows that PIL calls truncated, so it is read as what its
    ISIS label says it is: 23040 x 11520 little-endian signed words at the end of the file, half a
    metre a count, longitude 0 to 360 east from the left edge. The colour map this sits under is
    centred on longitude 0, so the columns are rolled by half the width.

    WHAT IS KEPT. The shader takes the SLOPE from this map (scene/worlds.js: two differences), and
    a byte has 256 steps. Mercury's heights span ten kilometres, most of it broad swells and basins
    a thousand kilometres across whose slopes are a fraction of a degree and light nothing; a byte
    spent on them leaves 40 m a step for the crater rims. So the relief broader than
    MERCURY_RELIEF_BLUR_DEG is taken out (a Gaussian of that width, wrapped in longitude, widened
    toward the poles as the pixels narrow) and what is left -- rims, central peaks, scarps, the
    walls of Caloris -- is clipped to +-MERCURY_RELIEF_RANGE_M and written with 128 as level
    ground. It is a map of LOCAL relief, and the registry row says so."""
    path = orig / MERCURY_DEM
    w0, h0 = MERCURY_DEM_PX
    dn = np.memmap(path, dtype="<i2", mode="r", offset=path.stat().st_size - w0 * h0 * 2, shape=(h0, w0))
    # 23040 -> 4608 by the mean of 5 x 5 blocks, then to 2048 x 1024 (Lanczos) as floats.
    mid = dn.reshape(h0 // 5, 5, w0 // 5, 5).mean(axis=(1, 3), dtype=np.float64).astype(np.float32) * MERCURY_DEM_M_PER_DN
    w, h = MERCURY_RELIEF_PX
    height = np.asarray(Image.fromarray(mid).resize((w, h), Image.LANCZOS), dtype=np.float32)
    height = np.roll(height, w // 2, axis=1)
    local = _local_relief(height, MERCURY_RELIEF_BLUR_DEG)
    clipped = float((np.abs(local) > MERCURY_RELIEF_RANGE_M).mean())
    byte = np.clip(np.round(128 + local / MERCURY_RELIEF_RANGE_M * 127), 1, 255).astype(np.uint8)
    out = ROOT / "site" / "textures" / "2k_mercury_relief.webp"
    report["2k_mercury_relief.webp"] = save_webp(Image.fromarray(byte), out, 80)
    print(f"  mercury relief: heights {height.min():.0f} to {height.max():.0f} m, local relief rms {local.std():.0f} m, "
          f"{clipped * 100:.2f} % beyond +-{MERCURY_RELIEF_RANGE_M:.0f} m, {report['2k_mercury_relief.webp']:,d} bytes", flush=True)


EARTH_RELIEF_MAX_M = 9000.0   # scene/earth.js EARTH_RELIEF.maxMetres: a byte holds sqrt(height / this)


def build_earth_relief(orig: Path, report: dict) -> None:
    """NOAA's ETOPO 2022 as one grey channel of height, for the Earth's relief (scene/earth.js).

    THE ORIGINAL is the 60 arc-second ice-surface grid read at every second point through NCEI's
    OPeNDAP server, which is 5400 x 10800 big-endian floats after a short text header (no netCDF
    library needed):
        curl -g -o etopo_s2.dods "https://www.ngdc.noaa.gov/thredds/dodsC/global/ETOPO2022/60s/\
60s_surface_elev_netcdf/ETOPO_2022_v1_60s_N90W180_surface.nc.dods?z.z[0:2:10799][0:2:21599]"
    Rows run south to north there; a picture has north at the top.

    WHAT IS KEPT. Heights above the sea only (the sea floor is clipped to 0: water is level, and
    the shader levels the lakes with the water mask), area-averaged to the map's size, and written
    as sqrt(height / 9000 m) in a byte: a step is under a metre near the sea and 60 m at the top of
    the Himalaya, where a slope is hundreds of metres a texel. Lossless: a lossy codec's blocks
    are slopes to a shader that reads differences (measured: a third of the slope's own rms at
    quality 82). 2048 wide for tier 2, 1024 for tier 1; a phone has none.
    """
    raw = (orig / "etopo_s2.dods").read_bytes()
    at = raw.index(b"Data:\n") + 6
    n = int.from_bytes(raw[at:at + 4], "big")
    if n != 5400 * 10800:
        raise SystemExit(f"etopo_s2.dods holds {n} values, not 5400 x 10800")
    z = np.frombuffer(raw, dtype=">f4", count=n, offset=at + 8).reshape(5400, 10800).astype(np.float32)
    if z[0].mean() > z[-1].mean():   # Antarctica's ice first: south to north
        z = z[::-1]
    z = np.clip(z, 0.0, EARTH_RELIEF_MAX_M)
    for width, name in ((2048, "2k_earth_relief.webp"), (1024, "1k_earth_relief.webp")):
        h = np.asarray(Image.fromarray(z).resize((width, width // 2), Image.BOX))
        byte = np.round(np.sqrt(np.clip(h, 0.0, EARTH_RELIEF_MAX_M) / EARTH_RELIEF_MAX_M) * 255).astype(np.uint8)
        report[name] = save_webp(Image.fromarray(byte), ROOT / "site" / "textures" / name, 100, lossless=True)
        print(f"  earth relief {width}: highest texel {h.max():.0f} m, mean land {h[h > 1].mean():.0f} m, {report[name]:,d} bytes", flush=True)


def build_venus_surface(orig: Path, report: dict) -> None:
    """Venus's ground as Magellan's radar saw it (C3-MIDR mosaic, USGS; 1990 to 1994).

    A radar picture: bright is rough or tilted towards the radar, dark is smooth, and none of it
    is colour. It is tinted the orange NASA's own renderings of it use, and the card says the
    colour is added. Magellan left gaps (7.7 % of this mosaic); they are filled from their edges."""
    import io
    src = Image.open(orig / VENUS_ORIGINAL).convert("L")
    w, h = 2048, 1024
    lin, v = _shrink(src, w, h)
    weight = np.cos((np.arange(h) + 0.5) / h * np.pi - np.pi / 2)[:, None] * np.ones((1, w))
    coverage = float((weight * v).sum() / weight.sum())
    y = _fill_gaps(lin, v, 12)[..., 0]
    y = y * (0.42 / float((y * weight).sum() / weight.sum()))
    # ONE CHANNEL since 2026-10-14: the echo, sRGB-encoded grey. The orange is added by the shader
    # (scene/worlds.js VENUS_GROUND.tint, VENUS_SURFACE_TINT over its largest channel in linear
    # light), so the ground looks as it did and is a quarter of the GPU memory.
    img = Image.fromarray(_to_srgb8(y))
    q = 84
    while q > 50:
        buf = io.BytesIO()
        img.save(buf, "WEBP", quality=q, method=4)
        if buf.tell() <= VENUS_SURFACE_MAX_BYTES:
            break
        q -= 4
    report["2k_venus_radar.webp"] = save_webp(img, ROOT / "site" / "textures" / "2k_venus_radar.webp", q)
    print(f"  venus surface: data over {coverage * 100:.1f} % of the sphere, WebP {q}", flush=True)


VENUS_TOPO = "Venus_Magellan_Topography_Global_4641m_v02.tif"
VENUS_TOPO_PX = (8192, 4096)        # the label's Samples and Lines: 22.76 px a degree
VENUS_TOPO_START = 33416            # the label's StartByte (1-based): the words begin a byte before
VENUS_RELIEF_BLUR_DEG = 12.0        # relief broader than this is taken out
VENUS_RELIEF_RANGE_M = 3000.0       # +-: what the byte spans; scene/worlds.js VENUS_GROUND.rangeM
VENUS_RELIEF_PX = (2048, 1024)


def build_venus_relief(orig: Path, report: dict) -> None:
    """Magellan's altimeter heights under the radar ground (USGS Astrogeology, Venus Magellan Global
    Topography 4641m, v2: the GTDR heights resampled to 22.76 pixels a degree), as one grey channel.

    The file is an ISIS cube in a .tif name: 8192 x 4096 little-endian signed words from byte
    VENUS_TOPO_START, metres from the 6051 km sphere, longitude -180 to 180 east (centred on 0,
    where the colour map has it), rows from 90 N. -32768 is no data (Magellan's altimeter missed
    a few per cent); it is filled from its edges before anything else.

    WHAT IS KEPT, and why, as Mercury's: the shader takes slopes from differences and shadows from
    a march, and a byte spent on the plateaus' thousand-kilometre swells leaves the scarps flat.
    Venus's mountains are broader than Mercury's craters (Maxwell Montes is some 800 km across), so
    the high-pass is VENUS_RELIEF_BLUR_DEG wide; the rest is clipped to +-VENUS_RELIEF_RANGE_M."""
    path = orig / VENUS_TOPO
    w0, h0 = VENUS_TOPO_PX
    dn = np.fromfile(path, dtype="<i2", count=w0 * h0, offset=VENUS_TOPO_START - 1).reshape(h0, w0).astype(np.float32)
    valid = dn > -32000
    # The gaps: from a pyramid of the valid heights' means, each level half the last, so a gap is
    # the mean of the data round it at the smallest scale that has any. Nothing is invented.
    def fill(a, ok):
        if ok.all() or min(a.shape) < 2:
            return np.where(ok, a, a[ok].mean() if ok.any() else 0.0)
        hh, ww = a.shape[0] // 2, a.shape[1] // 2
        s_ = (a * ok)[:hh * 2, :ww * 2].reshape(hh, 2, ww, 2).sum(axis=(1, 3))
        n_ = ok[:hh * 2, :ww * 2].reshape(hh, 2, ww, 2).sum(axis=(1, 3))
        coarse = fill(np.where(n_ > 0, s_ / np.maximum(n_, 1), 0.0), n_ > 0)
        return np.where(ok, a, np.repeat(np.repeat(coarse, 2, axis=0), 2, axis=1))
    height = fill(dn, valid).astype(np.float32)
    w, h = VENUS_RELIEF_PX
    height = np.asarray(Image.fromarray(height.reshape(h, h0 // h, w, w0 // w).mean(axis=(1, 3))), dtype=np.float32)
    local = _local_relief(height, VENUS_RELIEF_BLUR_DEG)
    clipped = float((np.abs(local) > VENUS_RELIEF_RANGE_M).mean())
    byte = np.clip(np.round(128 + local / VENUS_RELIEF_RANGE_M * 127), 1, 255).astype(np.uint8)
    report["2k_venus_relief.webp"] = save_webp(Image.fromarray(byte), ROOT / "site" / "textures" / "2k_venus_relief.webp", 80)
    print(f"  venus relief: {(1 - valid.mean()) * 100:.1f} % of the grid filled, heights {height.min():.0f} to {height.max():.0f} m, "
          f"local relief rms {local.std():.0f} m, {clipped * 100:.2f} % beyond +-{VENUS_RELIEF_RANGE_M:.0f} m, {report['2k_venus_relief.webp']:,d} bytes", flush=True)


# --- the moons and small worlds -------------------------------------------------------------------
#
# --- the four giants, from Hubble's OPAL maps (2026-10-07, public #401, #407, #411) ----------------
#
# OPAL (the Outer Planet Atmospheres Legacy programme; PI A. Simon; Simon et al. 2015, Wong et al.
# 2020; MAST, doi:10.17909/T9G593) maps each giant once a year with Hubble's WFC3/UVIS: one global
# cylindrical map per filter and rotation, as FITS. The files carry `LICENSE = 'CC BY 4.0'` and
# `LIC_ATTR = 'NASA, ESA, A.A. Simon, M.H. Wong'`. What each planet's README says, and what is done:
#
#   the numbers   FITS value x the README's "I/F scale factor" = the reflectivity I/F, with the limb
#                 darkening already taken out by a Minnaert law of exponent k (per filter, in the
#                 same table). A filter with a different k is normalised differently, so the three
#                 are not yet a colour: Saturn's 467 nm map read brighter than its 502 nm one. Each
#                 is therefore multiplied by 2 / (2k + 1), which is what a whole disc of that
#                 reflectivity and that limb law sends back at full phase (its geometric albedo).
#                 The means then come out at the planets' published albedos (Jupiter 0.50 here
#                 against the fact sheet's 0.538) with no gain chosen by us.
#   the colour    red, green and blue are the three filters OPAL's own colour maps use: 631, 502
#                 and 395 nm for Jupiter and Saturn (the "blue" is a violet, so their yellows and
#                 browns are stronger than the eye's), 657, 547 and 467 nm for Uranus and Neptune.
#   the latitudes the maps' rows are equal steps of PLANETOGRAPHIC latitude. scene/weather/flow.js
#                 reads the shipped map as equal steps of planetocentric latitude and moves each
#                 row at the published wind of that latitude, so the rows are resampled:
#                 tan(centric) = (1 - f)^2 tan(graphic), f from the README's radii.
#   the gaps      Hubble sees a planet from the Earth: the far pole is not in the map (6 % of
#                 Jupiter and Saturn, the 15 % of Neptune north of 40 N, and Uranus's whole southern
#                 half: the planet lies on its side, north pole towards us), and the rows nearest that edge are limb noise
#                 (`trim` degrees are dropped). Beyond the last good row the map is that row's mean
#                 colour, with the row's own pattern fading out over a few degrees. Saturn's rings,
#                 nearly edge-on in August 2025, hide a strip 4 degrees wide at the equator with
#                 their shadow: it is filled from the rows either side. Nothing is drawn there that
#                 Hubble did not see; `coverage` in the registry is the share that is data.
#   the longitude System III west, 360 at the left edge: rolled half a turn so that 0 is the middle
#                 of the map, where the mesh has it. The clouds drift in that system, so a spot is
#                 where it was on the day of the map and not today.
# key: (rotation, cycle folder, ((filter, I/F factor, Minnaert k) x 3 for R, G, B), flattening,
#       trim deg, (width, name, byte cap) per output)
GIANTS = {
    "jupiter": ("jupiter-2025a", (("f631n", .00383, .999), ("f502n", .00386, .95), ("f395n", .00365, .85)), 1 - 66854 / 71492, 1.5,
                ((2048, "2k_jupiter_opal_2025.webp", 498_976),)),   # Hubble's map is 3600 wide; add (3600, "4k/...", cap) here if it ever becomes a tier
    "saturn":  ("saturn-2025a", (("f631n", .00362, .80), ("f502n", .00285, .65), ("f395n", .00231, .40)), 1 - 54364 / 60268, 2.0,
                ((2048, "2k_saturn_opal_2025.webp", 199_916),)),
    "uranus":  ("uranus-2025a", (("f657n", .00440, .57), ("f547m", .00266, .80), ("f467m", .00317, .85)), 1 - 24973 / 25559, 9.0,
                ((1024, "1k_uranus_opal_2025.webp", 77_751),)),
    "neptune": ("neptune-2025b", (("f657n", .00413, .50), ("f547m", .00257, .80), ("f467m", .00496, .88)), 1 - 24341 / 24764, 17.0,
                ((1024, "1k_neptune_opal_2025.webp", 241_580),)),
}
GIANT_MAX_Q = 90
RING_STRIP = {"saturn": 0.93}


def read_fits(path: Path):
    """The primary image of a FITS file as float64, row 0 first as stored (OPAL: north first)."""
    raw = path.read_bytes()
    at, hdr = 0, {}
    while True:
        block = raw[at:at + 2880].decode("ascii", "replace")
        at += 2880
        cards = [block[i:i + 80] for i in range(0, 2880, 80)]
        for c in cards:
            if c[8:10] == "= ":
                hdr[c[:8].strip()] = c[10:].split("/")[0].strip()
        if any(c.startswith("END") for c in cards):
            break
    w, h = int(hdr["NAXIS1"]), int(hdr["NAXIS2"])
    if int(hdr["BITPIX"]) != -32:
        raise SystemExit(f"{path.name}: BITPIX {hdr['BITPIX']}, expected -32")
    return np.frombuffer(raw, dtype=">f4", count=w * h, offset=at).reshape(h, w).astype(np.float64), hdr


def giant_map(orig: Path, key: str):
    """(linear RGB, h x w x 3, rows in planetocentric latitude, longitude 0 in the middle; facts)."""
    rot, bands, f, trim, _ = GIANTS[key]
    chans, date = [], ""
    for filt, scale, k in bands:
        a, hdr = read_fits(orig / f"hlsp_opal_hst_wfc3-uvis_{rot}_{filt}_v1_globalmap.fits")
        date = date or hdr.get("DATE-OBS", "").strip("' ")[:10]
        chans.append(a * scale * 2 / (2 * k + 1))
    lin = np.stack(chans, 2)
    h, w, _ = lin.shape
    lat = 90 - 180 * (np.arange(h) + 0.5) / h
    lum = lin @ np.array(LUMA)
    full = (lin.min(axis=2) > 0).mean(axis=1) >= 0.995
    rows = np.nonzero(full)[0]
    top, bottom = rows[0], rows[-1]
    step = int(round(trim * h / 180))
    top = top + step if top > 0 else 0
    bottom = bottom - step if bottom < h - 1 else h - 1
    good = np.zeros(h, bool)
    good[top:bottom + 1] = True
    # A dark strip inside the data (Saturn's rings and their shadow, and only where RING_STRIP names
    # the planet: Jupiter's belts are dark too): rows whose mean falls under that share of the median
    # of the 30 degrees around them, within 15 degrees of the equator, widened by a degree.
    zl = lum.mean(axis=1)
    half = h // 12
    strip = np.zeros(h, bool)
    for r in range(top, bottom + 1) if key in RING_STRIP else ():
        strip[r] = zl[r] < RING_STRIP[key] * np.median(zl[max(top, r - half):min(bottom, r + half) + 1])
    grow = max(1, h // 180)
    strip = np.convolve(strip, np.ones(2 * grow + 1), "same") > 0
    strip &= good & (np.abs(lat) < 15)   # nearly edge-on rings cross the disc near the equator and nowhere else
    out = lin.copy()
    idx = np.arange(h)
    keep = good & ~strip
    if strip.any():
        for c in range(3):
            # Straight lines between the last clean row above and the first below, column by column.
            above = np.maximum.accumulate(np.where(keep, idx, -1))
            below = np.minimum.accumulate(np.where(keep, idx, h)[::-1])[::-1]
            for r in np.nonzero(strip)[0]:
                t = (r - above[r]) / (below[r] - above[r])
                out[r, :, c] = lin[above[r], :, c] * (1 - t) + lin[below[r], :, c] * t
    fade = 4.0 * h / 180   # the edge row's own pattern is gone 4 degrees past it (1/e)
    edge_rows = max(1, int(round(2.0 * h / 180)))
    for edge, sl, sign in ((top, slice(top, top + edge_rows), -1), (bottom, slice(bottom - edge_rows + 1, bottom + 1), 1)):
        if (sign < 0 and edge == 0) or (sign > 0 and edge == h - 1):
            continue
        mean = out[sl].mean(axis=(0, 1))
        pattern = out[sl].mean(axis=0) - mean
        beyond = np.arange(0, edge) if sign < 0 else np.arange(edge + 1, h)
        d = np.abs(beyond - edge)
        out[beyond] = mean[None, None, :] + pattern[None, :, :] * np.exp(-d / fade)[:, None, None]
    weight = np.cos(np.radians(lat))
    coverage = float(weight[keep].sum() / weight.sum())
    # Planetographic rows to planetocentric ones.
    centric = np.radians(np.clip(lat, -89.999, 89.999))
    graphic = np.degrees(np.arctan(np.tan(centric) / (1 - f) ** 2))
    src_row = (90 - graphic) / 180 * h - 0.5
    lo = np.clip(np.floor(src_row).astype(int), 0, h - 2)
    t = np.clip(src_row - lo, 0, 1)[:, None, None]
    out = out[lo] * (1 - t) + out[lo + 1] * t
    out = np.roll(np.clip(out, 0, None), w // 2, axis=1)
    wsum = weight.sum() * w
    mean = (out * weight[:, None, None]).sum(axis=(0, 1)) / wsum
    facts = {"date": date, "coverage": coverage, "mean": mean, "clipped": float((out.max(axis=2) > 1).mean()),
             "north_deg": float(lat[top]), "south_deg": float(lat[bottom]),
             "strip_deg": (float(lat[strip].max()), float(lat[strip].min())) if strip.any() else None}
    return out, facts


def build_giant(orig: Path, key: str, report: dict) -> None:
    import io
    lin, facts = giant_map(orig, key)
    full = Image.fromarray(_to_srgb8(lin))
    tint = _to_srgb8(facts["mean"])
    strip = facts["strip_deg"]
    print(f"  {key}: mapped {facts['date']}, data {facts['south_deg']:+.1f} to {facts['north_deg']:+.1f} deg planetographic"
          f"{'' if not strip else f', a strip {strip[1]:+.1f} to {strip[0]:+.1f} filled'}, coverage {facts['coverage']:.3f}, "
          f"mean colour #{tint[0]:02x}{tint[1]:02x}{tint[2]:02x} (albedo-scaled mean {float(facts['mean'] @ np.array(LUMA)):.3f}), clipped {facts['clipped'] * 100:.2f} %", flush=True)
    if key == "jupiter":
        # The Great Red Spot for registry/weather.yaml `spot`: the reddest oval between 10 and 30 S.
        h, w, _ = lin.shape
        band = slice(int(h * (90 + 10) / 180), int(h * (90 + 30) / 180))
        red = lin[band, :, 0] / np.maximum(lin[band, :, 2], 1e-3)
        sm = np.asarray(Image.fromarray((np.clip(red / red.max(), 0, 1) * 255).astype(np.uint8)).resize((w // 8, red.shape[0] // 8), Image.BOX), dtype=float)
        r, c = np.unravel_index(sm.argmax(), sm.shape)
        print(f"  jupiter: Great Red Spot at u {(c + 0.5) * 8 / w:.4f}, v {1 - (band.start + (r + 0.5) * 8) / h:.4f} (v from the south)", flush=True)
    for width, name, cap in GIANTS[key][4]:
        img = full if width == full.width else full.resize((width, width // 2), Image.LANCZOS)
        q = GIANT_MAX_Q
        while q > 40:
            buf = io.BytesIO()
            img.save(buf, "WEBP", quality=q, method=4)
            if buf.tell() <= cap * 0.985:   # method 6 below is a little smaller, never larger by this much
                break
            q -= 2
        size = save_webp(img, ROOT / "site" / "textures" / name, q)
        if size > cap:
            raise SystemExit(f"{name}: {size} B is over the {cap} B it replaces")
        report[name.split("/")[-1]] = size
        print(f"  {key}: {name} {img.width}x{img.height} WebP {q} {size:,d} B (the file it replaces: {cap:,d} B)", flush=True)


# key: (original's basename under --originals, output name, roll half a turn, saturation kept or
#       None for a grey mosaic that is tinted, contrast about the mean, nodata threshold)
MOONS = {
    "io":        ("Io_GalileoSSI-Voyager_Global_Mosaic_ClrMerge_1km.tif", "io_usgs.webp", False, 1.0, 1.0, 0),
    "europa":    ("Europa_Voyager_GalileoSSI_global_mosaic_500m.tif", "europa_usgs.webp", True, None, 1.0, 0),
    "ganymede":  ("Ganymede_Voyager_GalileoSSI_global_mosaic_1km.tif", "ganymede_usgs.webp", True, None, 1.0, 0),
    "callisto":  ("Callisto_Voyager_GalileoSSI_global_mosaic_1km.tif", "callisto_usgs.webp", True, None, 1.0, 0),
    "mimas":     ("commons_mimas.jpg", "mimas_cassini.webp", True, 0.35, 1.0, -1),
    "enceladus": ("commons_enceladus.jpg", "enceladus_cassini.webp", True, 0.35, 1.0, -1),
    "tethys":    ("commons_tethys.jpg", "tethys_cassini.webp", True, 0.35, 1.0, -1),
    "dione":     ("commons_dione.jpg", "dione_cassini.webp", True, 0.35, 1.0, -1),
    "rhea":      ("commons_rhea.jpg", "rhea_cassini.webp", True, 0.35, 1.0, -1),
    "iapetus":   ("commons_iapetus.jpg", "iapetus_cassini.webp", True, 0.35, 1.0, -1),
    # 938 nm, through the haze. Half the contrast: the picture is of a surface no eye has seen.
    # 2026-10-07 (internal #426): the 2018 mosaic (PIA22770, 9 873 pictures averaged, "a mosaic without
    # image seams" in its caption) instead of USGS's copy of the 2015 one (PIA19658), whose pictures'
    # outlines showed as arcs and steps of tone across the globe. Same layout: longitude 180 in the middle.
    "titan":     ("PIA22770.tif", "titan_cassini_2018.webp", True, None, 0.5, 0),
    "miranda":   ("commons_miranda.jpg", "miranda_voyager.webp", False, None, 1.0, 6),
    "ariel":     ("commons_ariel.jpg", "ariel_voyager.webp", False, None, 1.0, 6),
    "umbriel":   ("commons_umbriel.jpg", "umbriel_voyager.webp", False, None, 1.0, 6),
    "titania":   ("commons_titania.jpg", "titania_voyager.webp", False, None, 1.0, 6),
    "oberon":    ("commons_oberon.jpg", "oberon_voyager.webp", False, None, 1.0, 6),
    # New Horizons MVIC's colour mosaics (PDS Small Bodies Node, 2026-10-06): see pds_colour() below.
    # PLUTO'S MAP IS NO LONGER MADE HERE (2026-10-12): scripts/build_pluto_map.py makes it from NASA's
    # own global colour map, Photojournal PIA11707. Running this row would overwrite that file with
    # the mosaic whose strips met along straight edges; it is kept as the record of how Charon's
    # sibling was built, and `--only moons` must be followed by build_pluto_map.py.
    "pluto":     ("nh_pluto_color_mosaic.img", "pluto_nh_colour.webp", True, 1.5, 1.0, 0),
    "charon":    ("nh_charon_color_mosaic.img", "charon_nh_colour.webp", False, 1.5, 1.0, 0),
    # USGS's copy of P. Schenk's Voyager 2 map (PIA18668): orange, green and blue pictures with the
    # contrast raised, which gives the whole moon a green cast no eye would see. BALANCED, below.
    "triton":    ("Triton_Voyager2_ClrMosaic_GlobalFill_600m.tif", "triton_voyager.webp", False, 0.3, 1.0, 0),
    "phobos":    ("commons_phobos.jpg", "phobos_viking.webp", False, None, 1.0, -1),
    # 2026-10-07 (internal #382): Dawn's Framing Camera mosaics, made by DLR for the Dawn team and
    # hosted by USGS. Black-and-white photographs under a low Sun, so the craters' shadows are in
    # them. Ceres's has longitude 180 in the middle (rolled); Vesta's has 0 there already, on the
    # grid of longitudes of DLR's height model, from which site/models/asteroid-vesta.glb is made
    # (scripts/shape-to-glb.py --from-dtm). These two are not rows of registry/worlds.yaml: they are
    # drawn by scene/realmodels.js, on their shape models, and their tint is SMALL_BODY_TINT.
    "ceres":     ("Ceres_Dawn_FC_DLR_global_20ppd_Oct2015.tif", "ceres_dawn.webp", True, None, 1.0, 0),
    "vesta":     ("Vesta_Dawn_FC_HAMO_Mosaic_Global_74ppd.tif", "vesta_dawn.webp", False, None, 1.0, 0),
}
# The greys the two are tinted with: chosen by us, a neutral grey with the warmth of rock, Ceres the
# darker because it is (its albedo is about a fifth of Vesta's: 0.09 against 0.42 in JPL's Small-Body
# Database, as remembered -- the API did not answer on 2026-10-07, so the card gives no number and
# says only that the colour is chosen). Neither is as dark on screen as it is in space: at Ceres's
# true albedo the map would be coal on a black sky.
SMALL_BODY_TINT = {"ceres": "#8a8580", "vesta": "#b0aaa0"}
# A colour mosaic whose overall colour is the filters' and not the world's: its area-weighted mean
# colour is taken to the hue of `look.flat` by a gain per channel, in linear light, before anything
# else. The pattern of colour differences across the map is kept; the cast is not.
BALANCED = {"triton"}
# Where nobody has looked, these maps are filled with THEIR OWN mean colour instead of `look.flat`:
# the colour is measured now, and a band of the old hand-chosen colour across Pluto's south would
# be a seam that is not there.
FILL_OWN_MEAN = {"pluto", "charon"}
# New Horizons photographed more of Pluto and Charon in black and white (LORRI, on the way in) than
# in colour. Where the colour mosaic has nothing and USGS's black-and-white one has, that one fills
# the gap: scaled to the colour map's brightness where the two overlap, given the colour map's mean
# colour, and at PAN_FILL_CONTRAST of its own contrast -- those are the far-side pictures from
# hundreds of thousands of km, which USGS stretched hard and which read as blotches at full strength.
PAN_FILL = {
    "pluto": "Pluto_NewHorizons_Global_Mosaic_300m_Jul2017_8bit.tif",
    "charon": "Charon_NewHorizons_Global_Mosaic_300m_Jul2017_8bit.tif",
}
PAN_FILL_CONTRAST = 0.5
MOON_MAX_BYTES = 250_000
MOON_MIN_Q = 58
RELIEF_KEPT = 0.6


def pds_colour(path: Path):
    """A New Horizons MVIC colour mosaic (PDS3, four bands of 32-bit reals, band sequential, simple
    cylindrical: CH4 895 nm, NIR 870 nm, RED 625 nm, BLUE 475 nm) as an sRGB picture at most 4096 wide.

    MVIC has no green filter. Red is RED, blue is BLUE and green is the mean of the two: the nearest
    thing to what an eye would see that the instrument allows, and what the card says. The values
    are near I/F, linear; they are scaled so the 99.8th percentile is white and encoded as sRGB, and
    a pixel missing in either band is 0 (every valid pixel is at least 2, so 0 means only that)."""
    import re
    label = path.with_suffix(".lbl").read_text(encoding="latin-1")
    num = lambda k: int(re.search(r"^\s*%s\s*=\s*(\d+)" % k, label, re.M).group(1))
    lines, samples, bands = num("LINES"), num("LINE_SAMPLES"), num("BANDS")
    cube = np.memmap(path, dtype="<f4", mode="r", shape=(bands, lines, samples))
    f = -(-samples // 4096)
    hh, ww = lines // f, samples // f
    def band(i):
        b = np.asarray(cube[i, :hh * f, :ww * f], dtype=np.float64)
        ok = np.isfinite(b) & (b > -1e30) & (b < 1e30)
        b = np.where(ok, b, 0.0).reshape(hh, f, ww, f).sum(axis=(1, 3))
        n = ok.reshape(hh, f, ww, f).sum(axis=(1, 3))
        return b / np.maximum(n, 1), n == f * f
    red, ok_r = band(2)
    blue, ok_b = band(3)
    ok = ok_r & ok_b
    rgb = np.stack([red, (red + blue) / 2, blue], axis=-1)
    rgb = np.clip(rgb / np.percentile(rgb.max(axis=2)[ok], 99.8), 0, 1)
    enc = np.where(rgb <= 0.0031308, rgb * 12.92, 1.055 * rgb ** (1 / 2.4) - 0.055)
    out = np.clip(enc * 255 + 0.5, 2, 255).astype(np.uint8)
    out[~ok] = 0
    return Image.fromarray(out)


def flat_colour(world: str):
    """`look.flat` of a registry/worlds.yaml row, as linear-light RGB."""
    import re
    text = (ROOT / "registry" / "worlds.yaml").read_text(encoding="utf-8")
    m = re.search(r"^  - id: %s\n(?:(?!^  - id: ).*\n)*?    look: \{flat: \"#([0-9a-fA-F]{6})\"" % re.escape(world), text, re.M)
    if not m and world not in SMALL_BODY_TINT:
        raise SystemExit(f"registry/worlds.yaml: no `look.flat` for {world}")
    hexa = m.group(1) if m else SMALL_BODY_TINT[world][1:]
    srgb = np.array([int(hexa[i:i + 2], 16) for i in (0, 2, 4)], np.float64) / 255
    return np.where(srgb <= 0.04045, srgb / 12.92, ((srgb + 0.055) / 1.055) ** 2.4)


LUMA = (0.2126, 0.7152, 0.0722)


def build_moon(orig: Path, key: str, report: dict) -> None:
    name, out_name, roll, keep_sat, contrast, nodata = MOONS[key]
    src = pds_colour(orig / name) if name.endswith(".img") else Image.open(orig / name)
    src = src.convert("L" if keep_sat is None else "RGB")
    w = min(2048, src.width)
    h = w // 2
    a = np.asarray(src)
    # Where the original has data. Premultiplied before the resize, so no dark fringe at a gap's edge.
    lum = a if a.ndim == 2 else a.max(axis=2)
    valid = Image.fromarray(((lum > nodata) * 255).astype(np.uint8)).resize((w, h), Image.BOX)
    v = np.asarray(valid, dtype=np.float64) / 255
    small = np.asarray(src.resize((w, h), Image.LANCZOS if nodata < 0 else Image.BOX), dtype=np.float64) / 255
    if small.ndim == 2:
        small = small[..., None]
    small = small / np.maximum(v, 1e-3)[..., None] if nodata >= 0 else small
    small = np.clip(small, 0, 1)
    lin = np.where(small <= 0.04045, small / 12.92, ((small + 0.055) / 1.055) ** 2.4)
    if key in PAN_FILL:
        from PIL import ImageFilter
        pan = Image.open(orig / PAN_FILL[key]).convert("L")
        pv = np.asarray(Image.fromarray(((np.asarray(pan) > 0) * 255).astype(np.uint8)).resize((w, h), Image.BOX), dtype=np.float64) / 255
        ps = np.clip(np.asarray(pan.resize((w, h), Image.BOX), dtype=np.float64) / 255 / np.maximum(pv, 1e-3), 0, 1)
        pl = np.where(ps <= 0.04045, ps / 12.92, ((ps + 0.055) / 1.055) ** 2.4)
        both = (v > 0.99) & (pv > 0.99)
        ycol = lin @ np.array(LUMA)
        mean_y = float(ycol[both].mean())
        pl = mean_y + (pl * (mean_y / float(pl[both].mean())) - mean_y) * PAN_FILL_CONTRAST
        chroma = lin[v > 0.99].mean(axis=0)
        chroma = chroma / float(chroma @ np.array(LUMA))
        keep = Image.fromarray(((v > 0.98) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(w / 200))
        k = (np.asarray(keep, dtype=np.float64) / 255)[..., None]
        lin = np.clip(lin * k + np.clip(pl, 0, 1)[..., None] * chroma[None, None, :] * (1 - k), 0, 1)
        print(f"  {key}: colour over {float((v > 0.99).mean()) * 100:.1f} % of the map's pixels, black-and-white fill over {float(((pv > 0.99) & ~(v > 0.99)).mean()) * 100:.1f} %", flush=True)
        v = np.maximum(v * (k[..., 0] > 0), pv)
    tint = flat_colour(key)
    tint_y = float(tint @ np.array(LUMA))
    weight = np.cos((np.arange(h) + 0.5) / h * np.pi - np.pi / 2)[:, None] * np.ones((1, w))
    solid = v > 0.99
    coverage = float((weight * v).sum() / weight.sum())
    def smooth(x, radius):
        """A blur about `radius` pixels wide (three box passes), wrapping in longitude, weighted by
        where there is data, so a gap's edge is not dragged dark."""
        def box(z, r, axis):
            pad = [(0, 0), (0, 0)]
            pad[axis] = (r + 1, r)
            c = np.cumsum(np.pad(z, pad, mode="wrap" if axis == 1 else "edge"), axis=axis)
            n = z.shape[axis]
            return (np.take(c, np.arange(n) + 2 * r + 1, axis=axis) - np.take(c, np.arange(n), axis=axis)) / (2 * r + 1)
        num, den = x * v, v.copy()
        for _ in range(3):
            for axis in (0, 1):
                num, den = box(num, radius, axis), box(den, radius, axis)
        return num / np.maximum(den, 1e-6)

    def to_mean(y, target):
        """Take luminances in 0..1 to an area-weighted mean of `target`.

        A plain gain when that clips under 2 % of the map (Ganymede, Callisto: a dark world's bright
        craters may burn out, as they do in every picture of it). Otherwise the map is BRIGHT -- Tethys
        is 0.8 of white -- and a gain of 2.4 flattened 30 % of its pixels, while a power curve on
        every pixel left a white ball with no craters (both tried, 2026-10-05). So the map is split
        into its broad brightness (a blur 1/40 of the width) and the relief on top of it (the pixel
        over the blur: craters, cracks, mostly sunlight on slopes, which is not albedo). The broad
        brightness takes the power curve, to the target; RELIEF_KEPT of the relief is put back on it,
        darker by its share and brighter within what is left below white. The shadows take the mean
        a few per cent under the target, which is printed."""
        wsum = weight[solid].sum()
        mean_of = lambda z: float((z * weight)[solid].sum() / wsum)
        gain = target / mean_of(y)
        if gain <= 1 or float(((y * gain > 1) * weight)[solid].sum() / wsum) < 0.02:
            return np.clip(y * gain, 0, 1), f"gain {gain:.2f}"
        broad = np.clip(smooth(y, max(2, y.shape[1] // 80)), 1e-4, 1)
        relief = 1 + (np.clip(y / broad, 0.4, 1.6) - 1) * RELIEF_KEPT
        lo_g, hi_g = 0.02, 1.0
        for _ in range(30):
            g = (lo_g + hi_g) / 2
            if mean_of(broad ** g) > target:
                lo_g = g
            else:
                hi_g = g
        base = broad ** g
        # A slope facing away from the Sun darkens by its share. One facing it can only use what is
        # left below white, or 40 % of a white moon's pixels clip (measured on Enceladus).
        out = np.where(relief <= 1, base * relief, 1 - (1 - base) * (2 - relief))
        return out, f"power {g:.2f} on the broad brightness with {RELIEF_KEPT} of the relief, mean {mean_of(out) / target:.2f} of the flat colour's"

    if lin.shape[2] == 1:
        y = lin[..., 0]
        mean = float((y * weight)[solid].sum() / weight[solid].sum())
        y = np.clip(mean + (y - mean) * contrast, 0, 1)
        # The grey goes to the hue of `look.flat` at full strength (its brightest channel 1), so the
        # mean grey that gives the map the flat colour's luminance is that brightest channel.
        peak = float(tint.max())
        y2, how = to_mean(y, peak)
        rgb = y2[..., None] * (tint / peak)[None, None, :]
    else:
        if key in BALANCED:
            mean_rgb = (lin * (weight * solid)[..., None]).sum(axis=(0, 1)) / (weight * solid).sum()
            lin = np.clip(lin * (tint / tint.max() / (mean_rgb / mean_rgb.max()))[None, None, :], 0, 1)
        y = np.clip(lin @ np.array(LUMA), 1e-6, 1)
        rgb = np.maximum(y[..., None] + (lin - y[..., None]) * keep_sat, 0)
        y2, how = to_mean(y, tint_y)
        rgb = rgb * (y2 / y)[..., None]
    clipped = float((rgb.max(axis=2) > 1)[solid].mean())
    # The gaps: the flat colour, feathered. A box blur of the mask, three passes, about 1 % of the width.
    soft = Image.fromarray((v * 255).astype(np.uint8))
    if coverage < 0.9995:
        from PIL import ImageFilter
        hard = Image.fromarray(((v > 0.98) * 255).astype(np.uint8))
        soft = hard.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(w / (150 if key in FILL_OWN_MEAN else 400)))
    m = (np.asarray(soft, dtype=np.float64) / 255)[..., None]
    fill = tint
    if key in FILL_OWN_MEAN:
        fill = (np.clip(rgb, 0, 1) * (weight * solid)[..., None]).sum(axis=(0, 1)) / (weight * solid).sum()
    rgb = np.clip(rgb, 0, 1) * m + fill[None, None, :] * (1 - m)
    out = np.where(rgb <= 0.0031308, rgb * 12.92, 1.055 * rgb ** (1 / 2.4) - 0.055)
    if roll:
        out = np.roll(out, w // 2, axis=1)
    img = Image.fromarray(np.clip(out * 255 + 0.5, 0, 255).astype(np.uint8))
    # The size: no map over MOON_MAX_BYTES, since a phone fetches it the first time the moon is visited.
    # Quality first, down to MOON_MIN_Q; a crater field that is still too big at that (Tethys, Dione,
    # Rhea: Cassini's maps are sharp to the pixel) is made narrower, a quarter of 1024 at a time.
    import io

    def size_at(im, q):
        buf = io.BytesIO()
        im.save(buf, "WEBP", quality=q, method=4)
        return buf.tell()

    for width in (w, 1792, 1536, 1280, 1024):
        if width > w:
            continue
        cand = img if width == w else img.resize((width, width // 2), Image.LANCZOS)
        if size_at(cand, MOON_MIN_Q) <= MOON_MAX_BYTES or width == 1024:
            q = MOON_MIN_Q
            while q + 4 <= 84 and size_at(cand, q + 4) <= MOON_MAX_BYTES:
                q += 4
            break
    out_name = ("2k_" if width >= 1536 else "1k_") + out_name
    path = ROOT / "site" / "textures" / out_name
    size = save_webp(cand, path, q)
    report[out_name] = size
    print(f"  {key:10s} {out_name:28s} {width}x{width // 2} q{q} {size:>7,d} bytes  coverage {coverage * 100:5.1f} %  clipped {clipped * 100:.2f} %  {how}", flush=True)


STEPS = {
    "earth-day": build_earth_day,
    "earth-water": build_earth_water,
    "earth-night": build_earth_night,
    "milky-way": build_milky_way,
    "moon": lambda o, r: build_planet(o, "moon", r),
    "mars": lambda o, r: build_planet(o, "mars", r),
    "mercury": build_mercury,
    "mercury-relief": build_mercury_relief,
    "earth-relief": build_earth_relief,
    "venus-surface": build_venus_surface,
    "venus-relief": build_venus_relief,
    **{k: (lambda o, r, k=k: build_giant(o, k, r)) for k in GIANTS},
    **{f"moon-{k}": (lambda o, r, k=k: build_moon(o, k, r)) for k in MOONS},
}
TIER1 = [k for k in STEPS if not k.startswith("moon-") and k not in ("venus-surface", "venus-relief", "mercury-relief", "earth-relief") and k not in GIANTS]


# --- the 2k JPEGs as WebP (spec 0056 req 8, public #286) ----------------------------------------
# The nine boot-tier maps came as JPEGs from Solar System Scope's 2k downloads and were shipped as
# they came: 4.3 MB, the Moon alone over a megabyte. `--webp-2k DIR` re-encodes each JPEG in DIR at
# the LOWEST WebP quality whose picture is still the JPEG's by SSIM >= 0.98, and keeps the WebP only
# where it is smaller. Same pixels (2048 x 1024), no resampling, no grading.
#
# SSIM here: Wang et al. 2004 on BT.601 luma, 8-bit, K1 = 0.01, K2 = 0.03, a 7 x 7 uniform window at
# every pixel position (scikit-image's default window), mean over the picture. Luma, because lossy
# WebP stores colour at half resolution as the JPEGs themselves do, and a per-channel score mostly
# measures the two codecs' different chroma filters; the blue channel's own score is printed beside
# it so the choice is in the open.
WEBP_2K = ("earth_daymap", "moon", "mars", "jupiter", "sun", "venus_atmosphere", "saturn", "uranus", "neptune")
SSIM_FLOOR = 0.98


def ssim(a, b, k: int = 7) -> float:
    """Mean structural similarity of two 8-bit single-channel pictures of one size."""
    def box(x):
        c = np.cumsum(np.cumsum(x, axis=0, dtype=np.float64), axis=1)
        c = np.pad(c, ((1, 0), (1, 0)))
        return (c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]) / (k * k)
    a = np.asarray(a, dtype=np.float64)
    b = np.asarray(b, dtype=np.float64)
    ma, mb = box(a), box(b)
    va, vb, cab = box(a * a) - ma * ma, box(b * b) - mb * mb, box(a * b) - ma * mb
    c1, c2 = (0.01 * 255) ** 2, (0.03 * 255) ** 2
    return float((((2 * ma * mb + c1) * (2 * cab + c2)) / ((ma * ma + mb * mb + c1) * (va + vb + c2))).mean())


def webp_2k(src_dir: Path, out_dir: Path, only: list[str]) -> int:
    import io
    rows = []
    for key in only or WEBP_2K:
        src = src_dir / f"2k_{key}.jpg"
        if not src.exists():
            print(f"no {src}", file=sys.stderr)
            return 2
        orig = Image.open(src).convert("RGB")
        luma = orig.convert("L")

        def at(q):
            buf = io.BytesIO()
            orig.save(buf, "WEBP", quality=q, method=6)
            back = Image.open(io.BytesIO(buf.getvalue())).convert("RGB")
            return buf.getvalue(), ssim(luma, back.convert("L")), back

        lo, hi, best = 40, 96, None
        while lo <= hi:                      # SSIM rises with quality: the lowest that clears the floor
            q = (lo + hi) // 2
            data, score, back = at(q)
            if score >= SSIM_FLOOR:
                best = (q, data, score, back)
                hi = q - 1
            else:
                lo = q + 1
        before = src.stat().st_size
        if not best or len(best[1]) >= before:
            print(f"  2k_{key}.jpg {before:>9,d} B  kept: no WebP at SSIM >= {SSIM_FLOOR} is smaller")
            rows.append((key, before, before, None, None))
            continue
        q, data, score, back = best
        blue = ssim(np.asarray(orig)[..., 2], np.asarray(back)[..., 2])
        (out_dir / f"2k_{key}.webp").write_bytes(data)
        print(f"  2k_{key}.jpg {before:>9,d} B -> 2k_{key}.webp {len(data):>9,d} B  quality {q}  SSIM {score:.4f} (blue channel {blue:.4f})")
        rows.append((key, before, len(data), q, score))
    print(f"  total {sum(r[1] for r in rows):,d} B -> {sum(r[2] for r in rows):,d} B")
    return 0


# THE SUN'S MAP, WHITE (2026-11-14, internal #280). The Solar System Scope map is an artist's orange
# (mean linear colour 0.89, 0.30, 0.05) with large dark blotches (luminance 0.19 rms about 0.41): the
# owner's review saw an orange ball with dark patches. The Sun in visible light is white and, apart
# from its spots, nearly featureless, with limb darkening, which the shader draws (scene/sun.js).
# So the map keeps only the old file's large-scale luminance pattern, at SUN_MOTTLE of its strength
# (it is what the poles' and the far side's grain sits on), worn on one pale warm white,
# SUN_WHITE (linear light), which the shader's tonemapper-free path shows as sRGB (255, 246, 231).
SUN_WHITE = (1.0, 0.92, 0.80)
SUN_MOTTLE = 0.05


def sun_white(src: Path, out: Path) -> int:
    a = np.asarray(Image.open(src).convert("RGB"), dtype=np.float64) / 255.0
    lin = np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
    luma = lin @ np.array(LUMA)
    shade = 1.0 + SUN_MOTTLE * (luma / luma.mean() - 1.0)
    rgb = np.clip(shade[..., None] * np.array(SUN_WHITE), 0.0, 1.0)
    enc = np.where(rgb <= 0.0031308, rgb * 12.92, 1.055 * rgb ** (1 / 2.4) - 0.055)
    img = Image.fromarray(np.round(enc * 255).astype(np.uint8))
    img.save(out, "WEBP", quality=90, method=6)
    back = np.asarray(Image.open(out).convert("RGB"), dtype=np.float64) / 255.0
    bl = np.where(back <= 0.04045, back / 12.92, ((back + 0.055) / 1.055) ** 2.4)
    print(f"  {out.name}: {out.stat().st_size:,d} B; mean linear {bl.mean((0, 1)).round(3).tolist()}, luminance {float((bl @ np.array(LUMA)).mean()):.4f}")
    return 0


def ktx2_build(out_dir: Path) -> int:
    """spec 0056 task 2: the plan in scripts/_ktx2.py, encoded and validated; nothing is written into site/."""
    import json
    import shutil
    sys.path.insert(0, str(ROOT / "scripts"))
    import _ktx2

    if not shutil.which("ktx"):
        print("`ktx` (KTX-Software, pinned in .github/workflows/textures.yml) is not on PATH", file=sys.stderr)
        return 2

    def to_png(src: Path, dst: Path) -> None:
        im = Image.open(src).convert("RGB")
        im.save(dst)

    rows = _ktx2.encode_all(ROOT / "site" / "textures", out_dir, to_png)
    for r in rows:
        px = Image.open(ROOT / "site" / "textures" / next(p[1] for p in _ktx2.PLAN if p[0] == r["stem"])).size
        r["px"] = list(px)
        r["gpu_bytes"] = _ktx2.gpu_bytes(*px)
        print(f"  {r['stem']:14s} {r['kind']:6s} {px[0]}x{px[1]}  {r['bytes']:>9,d} B on disk  {r['gpu_bytes']:>11,d} B on the GPU  {r['sha256'][:16]}")
    (out_dir / "ktx2.json").write_text(json.dumps(rows, indent=1) + "\n", encoding="utf-8")
    return 0


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--originals", type=Path)
    ap.add_argument("--only", default="")
    ap.add_argument("--months", default="")
    ap.add_argument("--ktx2", type=Path, metavar="DIR",
                    help="encode the 4k maps of scripts/_ktx2.py PLAN as KTX2 into DIR with KTX-Software (needs `ktx` on PATH; "
                         "run by .github/workflows/textures.yml), and print each file's bytes, GPU bytes and SHA-256")
    ap.add_argument("--webp-2k", type=Path, metavar="DIR",
                    help="re-encode the 2k JPEGs in DIR (2k_<world>.jpg) as WebP at SSIM >= 0.98 into site/textures/")
    ap.add_argument("--sun-white", type=Path, metavar="OLD_MAP",
                    help="make site/textures/2k_sun.webp from the earlier orange map (internal #280): white, nearly flat")
    args = ap.parse_args(argv)
    lazy()
    if args.sun_white:
        return sun_white(args.sun_white, ROOT / "site" / "textures" / "2k_sun.webp")
    if args.ktx2:
        return ktx2_build(args.ktx2)
    if args.webp_2k:
        return webp_2k(args.webp_2k, ROOT / "site" / "textures", [s for s in args.only.split(",") if s])
    if not args.originals:
        ap.error("--originals is required (or --webp-2k DIR)")
    MONTHS[:] = [int(m) for m in args.months.split(",") if m]
    only = [s for s in args.only.split(",") if s] or TIER1   # the moons are asked for: --only moons
    only = [k for s in only for k in ([f"moon-{m}" for m in MOONS] if s == "moons" else list(GIANTS) if s == "giants" else [s])]
    report: dict[str, int] = {}
    for key in only:
        if key not in STEPS:
            print(f"unknown step {key!r}; one of {', '.join(STEPS)}", file=sys.stderr)
            return 2
        STEPS[key](args.originals, report)
        print(f"built {key}")
    for name, size in sorted(report.items()):
        print(f"  {'' if name[:3] in ('1k_', '2k_') else '4k/'}{name:28s} {size:>9,d} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
