"""Shared forms for lane B's small commercial craft that no open or reachable picture shows (redraw of 22 Dec 2026).

These are OUR OWN DRAWINGS, built from published figures only (GCAT's mass, bus, length, diameter and span, CC BY 4.0, cited in each
row): a small satellite of that size and role drawn the way such craft are commonly built, never read off any one picture. The card
names each as a kind ("a ..."), not as the exact craft.

Metres, the app's axes for a satellite: the payload face to the Earth (+Z), wings (if any) along X with their cells on +Y.
"""
import flib
from flib import *  # noqa: F401,F403
from lib import dome

FRAME = "#B9BEC4"      # anodised aluminium rails
FACE = "#D5D8DB"       # honeycomb face sheet
CELL = "#1F2A4A"
LINE = "#5A6378"
DARK = "#2A2D33"
PATCH = "#E0DCCB"      # a patch antenna's pale radome


def rails(m, BX, BY, BZ, w=0.018, z0=0.0, col=FRAME, label="rails"):
    """The twelve edge rails of a box frame, standing a little proud of its faces so no face shares a plane with them."""
    r = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            r.append(box((sx * BX / 2, sy * BY / 2, z0), (w, w, BZ + w)))
        for sz in (-1, 1):
            r.append(box((sx * BX / 2, 0, z0 + sz * BZ / 2), (w, BY - w, w)))
    for sy in (-1, 1):
        for sz in (-1, 1):
            r.append(box((0, sy * BY / 2, z0 + sz * BZ / 2), (BX - w, w, w)))
    m.add(label, "body", col, merge(r))


def body_cells(m, c, u, v, su, sv, cells, label="body-cells"):
    """A field of cells flush on a face (cells, lines and border in one plane, never overlapping)."""
    cl, ln, bd = flib.flush_cells(c, u, v, su, sv, cells, 0.006, 0.014)
    m.add(label, "solar-panel", CELL, cl)
    if ln is not None:
        m.add(label + "-lines", "body", LINE, ln)
    m.add(label + "-border", "body", FACE, bd)


def patch(m, c, n, s, label="patch"):
    """A square patch antenna: a pale radome tile on a thin dark ground plate, standing proud of the face along n."""
    c, n = V(c), unit(V(n))
    u = unit(np.cross(n, V(0, 0, 1) if abs(n[2]) < 0.9 else V(1, 0, 0)))
    v = np.cross(n, u)
    R = np.column_stack([u, v, n])
    m.add(label + "-ground", "body", DARK, box(c + n * 0.01, (s * 1.25, s * 1.25, 0.01), R))
    m.add(label, "body", PATCH, box(c + n * 0.022, (s, s, 0.014), R))


def iot_box(m, BX, BY, BZ, seed=1, whips=4, helix_len=0.22):
    """A small store-and-forward IoT satellite with no wings: a box of honeycomb faces in an aluminium frame, cells on its four long
    sides, a UHF helix and two patches on the Earth face, four tape-spring whips folded out at the sky end, sun sensors, a star tracker."""
    # the faces: the long sides carry cells, the two ends are bare face sheet with a gold blanket on the sky end
    for ax, n in ((0, 1), (0, -1), (1, 1), (1, -1)):
        if ax == 0:
            c, u, v, su = V(n * (BX / 2 + 0.001), 0, 0), V(0, n, 0), V(0, 0, 1), BY - 0.03
        else:
            c, u, v, su = V(0, n * (BY / 2 + 0.001), 0), V(-n, 0, 0), V(0, 0, 1), BX - 0.03
        body_cells(m, c, u, v, su, BZ - 0.03, (max(2, int(su / 0.075)), max(3, int(BZ / 0.07))))
    m.add("core", "body", FACE, box((0, 0, 0), (BX - 0.004, BY - 0.004, BZ - 0.004), faces="zZ"))
    flib.blanket(m, "sky-blanket", V(0, 0, -BZ / 2 - 0.012), V(1, 0, 0), V(0, -1, 0), BX - 0.05, BY - 0.05, FOIL_GOLD, seed=seed, panels=(1, 1), crinkle=0.006)
    rails(m, BX, BY, BZ)
    # the Earth face: the helix in the middle, two patches, a small horn for the downlink
    zE = BZ / 2
    flib.helix(m, (0, 0, zE + 0.002), (0, 0, 1), helix_len, 0.035, label="uhf-helix", radome=PATCH, band=LINE, cup_col=FRAME)
    for x in (-BX * 0.28, BX * 0.28):
        patch(m, (x, -BY * 0.2, zE), (0, 0, 1), min(BX, BY) * 0.22, label="patch")
    m.add("horn", "body", FRAME, frustum((BX * 0.25, BY * 0.25, zE + 0.003), (BX * 0.25, BY * 0.25, zE + 0.06), 0.018, 0.03, 10, caps=False))
    # four whips from the corners of the sky end, folded out to the sides
    zS = -BZ / 2
    wl = []
    for k in range(whips):
        a = np.pi / 4 + k * 2 * np.pi / whips
        b = V(np.cos(a) * BX * 0.42, np.sin(a) * BY * 0.42, zS - 0.012)
        wl.append(rod(b, b + V(np.cos(a) * 0.38, np.sin(a) * 0.38, -0.12), 0.005, 4))
        wl.append(box(b + V(0, 0, 0.004), (0.03, 0.03, 0.016)))
    m.add("whips", "body", PATCH, merge(wl))
    # sun sensors on two sides, a star tracker looking to the sky
    m.add("sun-sensors", "body", DARK, merge([box((BX / 2 + 0.012, 0, -BZ / 2 + 0.04), (0.012, 0.04, 0.03)), box((0, -BY / 2 - 0.012, -BZ / 2 + 0.04), (0.04, 0.012, 0.03))]))
    tb = V(BX * 0.22, -BY * 0.22, zS - 0.014)
    m.add("star-tracker", "body", DARK, merge([box(tb + V(0, 0, -0.02), (0.05, 0.05, 0.04)), frustum(tb + V(0, 0, -0.04), tb + V(0.01, -0.01, -0.09), 0.02, 0.03, 10, caps=False)]))


def nav_smallsat(m, BX, BY, BZ, wings=3, plen=0.5, pw=0.32, seed=1, laser=False, camera=False):
    """A small navigation-augmentation satellite: a box in a gold blanket in an aluminium frame, an L-band patch array and a GNSS
    choke-ring antenna on the Earth face, a GNSS receive patch on the sky end, two wings of `wings` panels on yokes; optional a laser
    terminal (a small gimballed telescope) and a camera barrel."""
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXyY", seed=seed, panels=(1, 2), crinkle=0.012)
    m.add("ends", "body", FACE, box((0, 0, 0), (BX - 0.01, BY - 0.01, BZ), faces="zZ"))
    rails(m, BX + 0.03, BY + 0.03, BZ, w=0.02)
    zE, zS = BZ / 2, -BZ / 2
    # the Earth face: a 2 x 2 L-band array of patches round a choke-ring antenna
    for x in (-1, 1):
        for y in (-1, 1):
            patch(m, (x * BX * 0.24, y * BY * 0.24, zE), (0, 0, 1), min(BX, BY) * 0.2, label="l-band")
    m.add("choke-ring", "body", "#9AA1AB", merge([frustum((0, 0, zE), (0, 0, zE + 0.03), r, r, 20, caps=False) for r in (0.05, 0.075, 0.1)] +
                                                [disc((0, 0, zE + 0.006), (0, 0, 1), 0.1, 20)]))
    m.add("choke-dome", "body", PATCH, dome((0, 0, zE + 0.03), 0.04, axis=(0, 0, 1), nlat=4, nlon=14))
    # the sky end: the GNSS receive patch on a short mast, an omni
    m.add("sky-mast", "body", FRAME, rod((0, 0, zS), (0, 0, zS - 0.08), 0.02, 8))
    patch(m, (0, 0, zS - 0.08), (0, 0, -1), 0.12, label="gnss-patch")
    m.add("omni", "body", PATCH, rod((BX * 0.35, BY * 0.3, zS), (BX * 0.35, BY * 0.3, zS - 0.16), 0.008, 5))
    flib.tracker(m, (-BX * 0.3, BY * 0.3, zS - 0.03), (-0.3, 0.3, -1), up=(1, 0, 0), r=0.03)
    if laser:
        b = V(0, -BY / 2 - 0.02, zE - 0.12)
        m.add("laser-fork", "body", DARK, merge([box(b + V(x, -0.04, 0), (0.015, 0.08, 0.06)) for x in (-0.06, 0.06)] + [box(b, (0.15, 0.02, 0.08))]))
        m.add("laser-tube", "body", "#E4E6E3", frustum(b + V(0, -0.08, -0.02), b + V(0, -0.1, 0.12), 0.045, 0.045, 14, caps=False))
        m.add("laser-lens", "mirror", "#1A2230", disc(b + V(0, -0.1, 0.12), (0, -0.1, 0.14), 0.04, 14))
    if camera:
        b = V(BX / 2 + 0.015, 0.0, zE - 0.15)
        m.add("camera", "body", "#E4E6E3", frustum(b, b + V(0.04, 0, 0.16), 0.045, 0.05, 14, caps=False))
        m.add("camera-lens", "mirror", "#1A2230", disc(b + V(0.035, 0, 0.14), (0.04, 0, 0.16), 0.04, 14))
    for s in (-1, 1):
        flib.array_wing(m, s, s * (BX / 2 + 0.015), wings, plen, pw, (6, 4), yoke=0.12, gap=0.03, cell_col=CELL, frame_col=FRAME, back_col="#3A3F48",
                        line_col=LINE, sada_col=DARK, z=0.0, thick=0.02, sada_r=0.035)


def sar_smallsat(m, BX, BY, BZ, ant=(0.9, 0.9), wings=2, plen=0.6, pw=0.7, seed=1, transmit=True):
    """A small X-band radar satellite: a box in a dark blanket in an aluminium frame, a flat radar antenna of tiles on the Earth face
    (all tiles active on a transmitter, a lighter receive-only array without the feed horn on a companion), a data-downlink horn,
    GNSS patches and a star tracker on the sky end, two wings."""
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), FOIL_BLACK, faces="xXyY", seed=seed, panels=(1, 1), crinkle=0.01)
    m.add("ends", "body", FACE, box((0, 0, 0), (BX - 0.01, BY - 0.01, BZ), faces="zZ"))
    rails(m, BX + 0.03, BY + 0.03, BZ, w=0.02)
    zE, zS = BZ / 2, -BZ / 2
    # the radar antenna: a tray on standoffs and a grid of tiles
    ax, ay = ant
    m.add("antenna-standoffs", "body", FRAME, merge([rod((x * ax * 0.4, y * ay * 0.4, zE), (x * ax * 0.4, y * ay * 0.4, zE + 0.05), 0.015, 6) for x in (-1, 1) for y in (-1, 1)]))
    m.add("antenna-tray", "body", "#3A3F48", box((0, 0, zE + 0.065), (ax, ay, 0.03)))
    nx, ny = (8, 8) if transmit else (6, 6)
    cl, ln, bd = flib.flush_cells((0, 0, zE + 0.086), (1, 0, 0), (0, 1, 0), ax - 0.02, ay - 0.02, (nx, ny), 0.01, 0.02)
    m.add("antenna-tiles", "body", "#E4E6E3" if transmit else "#C9CED4", cl)
    m.add("antenna-lines", "body", DARK, ln)
    m.add("antenna-border", "body", "#9AA1AB", bd)
    m.add("downlink-horn", "body", FRAME, frustum((BX * 0.5 + 0.02, BY * 0.3, zE - 0.08), (BX * 0.5 + 0.1, BY * 0.3, zE - 0.02), 0.025, 0.045, 10, caps=False))
    for x in (-1, 1):
        patch(m, (x * BX * 0.25, 0, zS), (0, 0, -1), 0.08, label="gnss-patch")
    tb = V(0, BY * 0.3, zS - 0.014)
    m.add("star-tracker", "body", DARK, merge([box(tb + V(0, 0, -0.02), (0.06, 0.06, 0.04)), frustum(tb + V(0, 0, -0.04), tb + V(0, 0.02, -0.11), 0.025, 0.035, 10, caps=False)]))
    for s in (-1, 1):
        flib.array_wing(m, s, s * (BX / 2 + 0.015), wings, plen, pw, (6, 5), yoke=0.15, gap=0.03, cell_col=CELL, frame_col=FRAME, back_col="#3A3F48",
                        line_col=LINE, sada_col=DARK, z=-0.05, thick=0.025, sada_r=0.04)


def eo_imager(m, BX, BY, BZ, barrel_r=0.3, barrel_len=0.7, wings=2, plen=0.9, pw=0.8, foil=FOIL_GOLD, seed=1, body_cells_faces=False):
    """An agile optical imager: a box in foil in an aluminium frame, a telescope barrel standing on the Earth face (+Z) with a sunshade
    cut on a slant and a dark baffle inside, two star trackers on the barrel, X-band downlink horns on gimbals, GNSS patches on the sky
    end; two wings (wings=0: cells on the body's two broad sides instead)."""
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), foil, faces="xXyY" if not body_cells_faces else "xX", seed=seed, panels=(2, 1), crinkle=0.014)
    m.add("ends", "body", FACE, box((0, 0, 0), (BX - 0.01, BY - 0.01, BZ), faces="zZ" if not body_cells_faces else "zZyY"))
    rails(m, BX + 0.03, BY + 0.03, BZ, w=0.024)
    if body_cells_faces:
        for n in (1, -1):
            body_cells(m, V(0, n * (BY / 2 + 0.008), 0), V(-n, 0, 0), V(0, 0, 1), BX - 0.06, BZ - 0.06, (max(4, int(BX / 0.12)), max(4, int(BZ / 0.12))))
    zE, zS = BZ / 2, -BZ / 2
    # the telescope: a stepped barrel in foil, a slanted sunshade, the dark baffle and the secondary's spider seen inside
    r, L = barrel_r, barrel_len
    m.add("barrel-base", "body", FRAME, frustum((0, 0, zE), (0, 0, zE + 0.06), r * 1.25, r * 1.2, 24))
    segs = 12
    for k in range(segs):
        a0, a1 = 2 * np.pi * k / segs, 2 * np.pi * (k + 1) / segs
        p0, p1 = V(np.cos(a0) * r, np.sin(a0) * r, zE + 0.06), V(np.cos(a1) * r, np.sin(a1) * r, zE + 0.06)
        h0, h1 = L * (1 + 0.25 * np.sin(a0)), L * (1 + 0.25 * np.sin(a1))   # the slant: longer on +Y
        m.add("barrel", "foil", foil[k % 3], quad(p0, p1, p1 + V(0, 0, h1), p0 + V(0, 0, h0), 1, 3, crinkle=0.008, seed=seed * 20 + k, outward=(p0 + p1) * V(1, 1, 0)))
        q0, q1 = p0 * V(0.92, 0.92, 1), p1 * V(0.92, 0.92, 1)
        m.add("baffle", "body", "#14171C", quad(q0 + V(0, 0, h0 * 0.98), q1 + V(0, 0, h1 * 0.98), q1 + V(0, 0, 0.1), q0 + V(0, 0, 0.1), 1, 1, outward=-(p0 + p1) * V(1, 1, 0)))
        m.add("barrel-rim", "body", FRAME, quad(q0 + V(0, 0, h0 * 0.98), q1 + V(0, 0, h1 * 0.98), p1 + V(0, 0, h1), p0 + V(0, 0, h0), 1, 1, outward=(0, 0, 1)))
    m.add("primary", "mirror", "#1A2230", disc((0, 0, zE + 0.16), (0, 0, 1), r * 0.88, 24))
    m.add("spider", "body", DARK, merge([box((0, 0, zE + 0.16 + L * 0.45), (r * 1.8, 0.012, 0.012)), box((0, 0, zE + 0.16 + L * 0.45), (0.012, r * 1.8, 0.012)),
                                          frustum((0, 0, zE + 0.16 + L * 0.4), (0, 0, zE + 0.16 + L * 0.5), r * 0.22, r * 0.22, 12)]))
    for a in (0.6, 2.5):
        c = V(np.cos(a) * (r + 0.05), np.sin(a) * (r + 0.05), zE + 0.06 + L * 0.35)
        m.add("star-trackers", "body", DARK, merge([box(c, (0.07, 0.07, 0.09)), frustum(c + V(0, 0, 0.045), c + V(np.cos(a) * 0.04, np.sin(a) * 0.04, 0.16), 0.03, 0.045, 10, caps=False)]))
    # two X-band downlink horns on short gimbal posts at the Earth face's corners
    for x, y in ((BX * 0.38, -BY * 0.36), (-BX * 0.38, -BY * 0.36)):
        m.add("x-band-post", "body", FRAME, rod((x, y, zE), (x, y, zE + 0.1), 0.02, 6))
        m.add("x-band-horn", "body", "#E4E6E3", frustum((x, y, zE + 0.1), (x, y, zE + 0.19), 0.03, 0.055, 10, caps=False))
    for x in (-1, 1):
        patch(m, (x * BX * 0.3, BY * 0.25, zS), (0, 0, -1), 0.09, label="gnss-patch")
    if wings:
        for s in (-1, 1):
            flib.array_wing(m, s, s * (BX / 2 + 0.015), wings, plen, pw, (7, 6), yoke=0.25, gap=0.035, cell_col=CELL, frame_col=FRAME, back_col="#3A3F48",
                            line_col=LINE, sada_col=DARK, z=-BZ * 0.15, thick=0.025, sada_r=0.05)


def small_cams(m, zE, spots, r=0.07, L=0.16, tilt=0.0, label="wide-cams"):
    """Small camera barrels on the Earth face: each a frame-coloured tube with a dark lens, tipped outward by `tilt` (radians) so a
    row of them can fan across the swath."""
    parts, lenses = [], []
    for x, y in spots:
        out = V(np.sign(x) * np.sin(tilt) if x else 0, 0, np.cos(tilt) if x else 1)
        b = V(x, y, zE)
        parts.append(frustum(b, b + out * L, r, r * 0.95, 12, caps=False))
        parts.append(box(b + V(0, 0, 0.025), (r * 2.4, r * 2.4, 0.04)))
        lenses.append(disc(b + out * (L - 0.02), out, r * 0.8, 12))
    m.add(label, "body", "#E4E6E3", merge(parts))
    m.add(label + "-lens", "mirror", "#1A2230", merge(lenses))
