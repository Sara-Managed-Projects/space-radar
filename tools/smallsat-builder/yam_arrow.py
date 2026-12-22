"""Loft Orbital YAM, Longbow generation (YAM-8 to YAM-17; YAM-10 to YAM-17 are EarthDaily's EDC-01 to EDC-08): Airbus Arrow 150 bus (derived from the OneWeb satellite)
with Loft's payload hub, on the part library of tools/stage-builder/lib.py. Built as the EarthDaily craft (8 of the 10 objects); YAM-8 and YAM-9 carry other payloads on the same bus.

WHAT MAKES IT A LONGBOW / ARROW YAM (written down before building, read off the photographs and Loft's renders):
  1. a trapezoid body: the two broad faces (+/-Y) are trapezoids, narrow at the separation end (-Z) and wide at the Earth end (+Z), so the two
     side faces (+/-X) lean outward; the stowed solar panels lie against those leaning faces in the flight photographs;
  2. two long single-panel wings on thin booms, the booms' roots on the broad faces near the narrow end, one on each face (the wings point opposite
     ways, so the craft is two-fold symmetric about Z), span about 5 m;
  3. the broad faces in white beta cloth with a grid of stitch dots and taped seams, two star trackers angled apart, a chevron of blanket between
     them and a gold Kapton radiator low down; the side faces in silver;
  4. at the Earth end the payload: for EarthDaily a cluster of cylindrical imagers between four tall wrapped corner posts;
  5. at the Earth end's edge a slim tapered antenna mast pointing at the Earth (the Orbitworks/Loft render).
References, looked at only (none is shipped, nothing is traced; all copyright their owners, none under a free licence):
  - Loft Orbital / EarthDaily: YAC-1 (EDC-01) in thermal test at Loft's Golden, Colorado facility (spaceq.ca and satellitetoday.com, April 2025, credit Loft Orbital):
    the trapezoid front face, the stowed panels on the leaning sides, star trackers, the gold radiator, the imagers and the corner posts;
  - Loft Orbital: YAM-9 on its cart and YAM-8 in its shipping container (loftorbital.com newsroom, 2025): the same body, a grey mesh panel where EDC has gold;
  - Orbitworks / Loft Orbital: render of the Altair craft on the same Longbow bus (loftorbital.com newsroom, 2026): deployed wings and booms, the boom roots,
    the silver side faces, the payload cylinders and the antenna mast on the Earth end;
  - EarthDaily Analytics: constellation render (spaceq.ca, 2025); Gunter's Space Page renders of YAM-8 and EarthDaily 1 (space.skyrocket.de): wing shape and span.
Sizes: GCAT (McDowell, satcat.tsv, read 2026-12-21) for every ARROW YAM: 150 kg, length 1.3 m, diameter 1.0 m, span 5.0 m ('Trapezoid+2 pan').
The body's proportions (height 0.98, wide end 1.04 x 0.84, narrow end 0.72) are read off the thermal-test photograph against GCAT's 1.0 m.
WHAT IS OURS: the depth (0.84 m), the narrow end's width, the panel size (1.45 x 0.84 m) and boom length (from GCAT's span), the cell count, the number
and size of the imagers (8 barrels; EarthDaily publishes 16 sensors, ABB's layout is not public), the back face's layout (not seen: given a silver radiator),
the separation end (an interface plate, a thruster and small boxes, not seen in any picture), the mast's length.
Metres, the app's axes for a satellite: Earth end (imagers, mast) on +Z, wings out along +/-X, cells facing +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "yam-arrow"

BETA = "#E4E5E1"      # white beta-cloth blankets
SEAM = "#C4C7C4"      # taped seams and stitch dots
SILVER = "#BFC4CA"    # side faces, aluminised blanket
GOLD = "#C8963A"      # Kapton radiator, bands
CELL = "#1B2238"
FRAME = "#2B2F36"     # panel substrate and frames
DARK = "#202328"
BOOM = "#9AA1AA"
TUBE = "#A9B6C2"      # imager barrels (wrapped, bluish silver)
TUBE_D = "#6F8496"
LENS = "#111318"
DECK = "#D2D4D2"

H = 0.98               # body height along Z
Z0, Z1 = -H / 2, H / 2  # narrow (separation) end, wide (Earth) end
XN, XW = 0.36, 0.52    # half-widths at the narrow and wide ends
D = 0.84               # depth along Y
PL, PW = 1.45, 0.84    # one wing panel: length along X, width along Z
ZH = -0.30             # height of the boom roots and the wings' centre line


def hw(z):
    """Half-width of the body along X at height z."""
    return XN + (XW - XN) * (z - Z0) / (Z1 - Z0)


def body(m):
    yf = D / 2
    # broad faces: white blankets, slightly rumpled
    faces = []
    for s, seed in ((1, 3), (-1, 5)):
        y = s * yf
        a, b, c, d = V(-XN, y, Z0), V(XN, y, Z0), V(XW, y, Z1), V(-XW, y, Z1)
        faces.append(lib.quad(a, b, c, d, 8, 8, crinkle=0.004, seed=seed, outward=(0, s, 0)))
    m.add("beta-faces", "body", BETA, lib.merge(faces))
    # leaning side faces: silver blanket
    sides = []
    for s, seed in ((1, 7), (-1, 9)):
        a, b, c, d = V(s * XN, -yf, Z0), V(s * XN, yf, Z0), V(s * XW, yf, Z1), V(s * XW, -yf, Z1)
        sides.append(lib.quad(a, b, c, d, 8, 7, crinkle=0.009, seed=seed, outward=(s, 0, 0)))
    m.add("side-foil", "foil", SILVER, lib.merge(sides))
    # edge frames: the trapezoid's corner rails
    rails = []

    def rail(p0, p1):  # open-ended: the rails meet at the corners, and a cap there lay on the blankets' and the deck's faces
        return lib.frustum(p0, p1, 0.012, 0.012, 4, caps=False)
    for sx in (-1, 1):
        for sy in (-1, 1):
            rails.append(rail(V(sx * XN, sy * yf, Z0), V(sx * XW, sy * yf, Z1)))
        rails.append(rail(V(sx * XN, -yf, Z0), V(sx * XN, yf, Z0)))
        rails.append(rail(V(sx * XW, -yf, Z1), V(sx * XW, yf, Z1)))
    for sy in (-1, 1):
        rails.append(rail(V(-XN, sy * yf, Z0), V(XN, sy * yf, Z0)))
        rails.append(rail(V(-XW, sy * yf, Z1), V(XW, sy * yf, Z1)))
    m.add("rails", "body", BOOM, lib.merge(rails))
    # seams and stitch dots on the broad faces (two horizontal seams, two seams following the leaning edges)
    seams, dots = [], []
    for s in (-1, 1):
        # seams stand 15 mm proud (the blanket crinkles up to 4 mm; at 10 mm coplanar.py still caught tilted blanket triangles): no seam face near the blanket
        y = s * (yf + 0.008)
        for zc in (-0.12, 0.27):
            w = 2 * hw(zc) - 0.02
            seams.append(lib.box((0, s * (yf + 0.0075), zc), (w, 0.015, 0.016)))
        for sx in (-1, 1):
            for f in (0.55,):
                p0, p1 = V(sx * XN * f, y, Z0 + 0.01), V(sx * XW * f, y, Z1 - 0.01)
                seams.append(lib.rod(p0, p1, 0.007, 4))
        for i in range(6):
            zc = Z0 + 0.06 + i * (H - 0.12) / 5
            for k in range(5):
                xc = (-0.84 + 0.42 * k) * hw(zc)
                dots.append(lib.disc((xc, s * (yf + 0.015), zc), (0, s, 0), 0.008, 5))
    m.add("seams", "body", SEAM, lib.merge(seams + dots))
    # the Earth deck and the separation end
    m.add("earth-deck", "body", DECK, lib.box((0, 0, Z1 + 0.008), (2 * XW, D, 0.016)))
    m.add("sep-plate", "body", DARK, lib.box((0, 0, Z0 - 0.01), (2 * XN - 0.02, D - 0.04, 0.02)))


def front_face(m):
    """+Y face as in the thermal-test photograph: two angled star trackers, a blanket chevron between them, a gold radiator low down."""
    y = D / 2
    # gold Kapton radiator, 25 mm proud: clear of the crinkled blanket and of the seam and dots under it (15 mm)
    yr = y + 0.025
    m.add("radiator", "foil", GOLD, lib.quad(V(-0.15, yr, -0.36), V(0.15, yr, -0.36), V(0.15, yr, -0.05), V(-0.15, yr, -0.05), 4, 4, crinkle=0.004, seed=21, outward=(0, 1, 0)))
    # chevron of blanket over the trackers' bracket
    chev = []
    for sx in (-1, 1):
        chev.append(lib.plate([V(0, y + 0.03, 0.30), V(sx * 0.24, y + 0.03, 0.16), V(sx * 0.24, y + 0.03, 0.06), V(0, y + 0.03, 0.19)], 0.05, n=(0, 1, 0)))
    m.add("chevron", "body", SEAM, lib.merge(chev))
    trackers, baffles = [], []
    for sx in (-1, 1):
        base = V(sx * 0.21, y + 0.06, 0.10)
        d = lib.unit(V(sx * 0.7, 0.6, -0.25))
        trackers.append(lib.box(base, (0.07, 0.05, 0.07)))
        baffles.append(lib.frustum(base + d * 0.02, base + d * 0.11, 0.032, 0.042, 12))
        baffles.append(lib.disc(base + d * 0.111, d, 0.036, 12))
    m.add("trackers", "body", SILVER, lib.merge(trackers))
    m.add("tracker-baffles", "body", LENS, lib.merge(baffles))


def back_face(m):
    """-Y face: not seen in any picture; a silver radiator panel and a sun sensor (ours)."""
    y = -D / 2
    # no inner (+Y) face: it would lie on the seams' inner faces; the outer face stands 10 mm clear of the seams
    m.add("back-radiator", "body", SILVER, lib.box((0, y - 0.019, -0.05), (0.42, 0.012, 0.46), faces="xXyzZ"))
    m.add("back-sensor", "body", DARK, lib.box((0.0, y - 0.02, 0.32), (0.06, 0.02, 0.06)))


def wings(m):
    """Two panels on booms: the boom roots on the broad faces near the narrow end; +Y face's boom goes to -X, -Y face's to +X (the render)."""
    for s in (1, -1):
        sx = -s                       # the wing's side
        yb = s * (D / 2 + 0.05)
        x_root = sx * (hw(ZH) - 0.10)  # the hub near the face's edge on the wing's side (ours: the render puts it nearer the middle, where the photograph has the radiator)
        root = V(x_root, yb, ZH)
        x_in = sx * (hw(ZH) + 0.65)  # the panel's inner end
        m.add("boom-hub", "body", DARK, lib.frustum(V(x_root, s * D / 2, ZH), root + V(0, s * 0.01, 0), 0.045, 0.04, 12))
        m.add("boom", "body", BOOM, lib.rod(root, V(x_in, yb, ZH), 0.013, 8))
        m.add("boom-yoke", "body", BOOM, lib.merge([lib.rod(V(x_in - sx * 0.12, yb, ZH), V(x_in, yb, ZH + dz), 0.008, 6) for dz in (-0.3, 0.3)]))
        xc = x_in + sx * PL / 2
        c = V(xc, yb, ZH)
        # 6 x 16 cells (ours; was 8 x 26): the flush cell face cuts the gaps into pieces, and 8 x 26 took the model past 5000 triangles
        for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), PW, PL, (6, 16), 0.004, FRAME, cell_col=CELL, thick=0.022, border=0.02, flush=True):
            m.add("panel", role, col, mesh)
        # the panel's spine (a seam along its length) and the root bracket
        m.add("panel-spine", "body", BOOM, lib.box(c + V(0, 0.016, 0), (PL - 0.02, 0.004, 0.012)))
        m.add("panel-root", "body", DARK, lib.box(V(x_in, yb, ZH), (0.05, 0.05, PW - 0.1)))
        # stowage brackets left on the leaning face
        br = [lib.box(V(sx * (hw(z) + 0.015), dy, z), (0.03, 0.05, 0.05)) for z in (-0.3, 0.3) for dy in (-0.3, 0.3)]
        m.add("stow-brackets", "body", DARK, lib.merge(br))


def payload(m):
    """EarthDaily's imagers at the Earth end: two rows of four barrels between four wrapped corner posts, and the antenna mast."""
    zb = Z1 + 0.016
    barrels, bands, lenses, hoods = [], [], [], []
    for row, yr in ((0, 0.15), (1, -0.15)):
        for k in range(4):
            x = -0.285 + 0.19 * k
            r = 0.075 if row == 0 else 0.07
            L = 0.24 if row == 0 else 0.21
            barrels.append(lib.frustum((x, yr, zb + 0.02), (x, yr, zb + L), r, r, 14))  # foot inside the bench, not on its underside
            bands.append(lib.frustum((x, yr, zb + L * 0.55), (x, yr, zb + L * 0.62), r + 0.004, r + 0.004, 14, caps=False))
            hoods.append(lib.frustum((x, yr, zb + L), (x, yr, zb + L + 0.03), r * 0.9, r * 0.9, 14, caps=False))
            lenses.append(lib.disc((x, yr, zb + L + 0.005), (0, 0, 1), r * 0.82, 14))
    m.add("imagers", "body", TUBE, lib.merge(barrels))
    m.add("imager-bands", "body", GOLD, lib.merge(bands))
    m.add("imager-hoods", "body", TUBE_D, lib.merge(hoods))
    m.add("imager-lenses", "body", LENS, lib.merge(lenses))
    m.add("imager-bench", "body", DARK, lib.box((0, 0, zb + 0.015), (0.82, 0.62, 0.03)))
    posts = [lib.box((sx * (XW - 0.05), sy * (D / 2 - 0.05), Z1 - 0.10 + 0.2), (0.08, 0.08, 0.42), crinkle=0.003, div=0.1, seed=31) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("corner-posts", "body", BETA, lib.merge(posts))
    # the antenna mast on the Earth end's edge (the render)
    p = V(XW - 0.08, -D / 2 + 0.08, zb)
    m.add("mast", "body", DARK, lib.merge([lib.frustum(p, p + V(0, 0, 0.36), 0.022, 0.008, 8),
                                           lib.box(p + V(0, 0, 0.3), (0.004, 0.06, 0.08))]))


def separation_end(m):
    """-Z (narrow) end: not seen in any picture; an interface plate with four hold-down feet, a Hall thruster and two small boxes (ours)."""
    z = Z0 - 0.02
    m.add("hold-downs", "body", BOOM, lib.merge([lib.frustum((sx * 0.22, sy * 0.28, z), (sx * 0.22, sy * 0.28, z - 0.03), 0.03, 0.025, 10) for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("thruster", "body", BOOM, lib.frustum((0, 0, z), (0, 0, z - 0.05), 0.05, 0.055, 16, open_top=True))  # open: the exit disc closes it
    m.add("thruster-exit", "body", LENS, lib.disc((0, 0, z - 0.051), (0, 0, -1), 0.045, 16, r_in=0.02))
    m.add("top-boxes", "body", SILVER, lib.merge([lib.box((0.18, -0.05, z - 0.03), (0.1, 0.14, 0.06)), lib.box((-0.2, 0.08, z - 0.025), (0.08, 0.08, 0.05))]))


def build():
    m = Model("yam_arrow")
    body(m)
    front_face(m)
    back_face(m)
    wings(m)
    payload(m)
    separation_end(m)
    return m
