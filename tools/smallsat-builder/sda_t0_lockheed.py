"""SDA Tranche 0 Transport Layer, Lockheed Martin (catalogue: WILDFIRE 1-10, 2023-133; smallsat batch, 21 Dec 2026): the ten Transport Layer satellites Lockheed Martin built
for the Space Development Agency on Terran Orbital (Tyvak) buses, seven A-class (optical mesh nodes) and three B-class (the same plus Link 16), all launched together on 2 Sep 2023.
On the part library of tools/stage-builder/lib.py.

WHAT MAKES IT THE LOCKHEED T0 TRANSPORT SATELLITE (read off the photograph and the makers' renders before building):
  1. an upright box body painted white, its walls cut into a grid of square radiator/stiffener panels (Lockheed's packing photograph);
  2. gold-foil-wrapped gimballed optical terminal heads with round apertures at the corners of the top end (the photograph; SDA: two optical terminals per satellite);
  3. a white open bowl antenna standing on the top end (the photograph);
  4. two long wings of THREE square panels each, hinged edge to edge on a short yoke, dark blue cells in a copper-coloured frame with copper hold-down pads
     (Terran Orbital's two renders; the black stowed panel stacks in the photograph);
  5. a lower bus section with exposed avionics boxes and harness on one face (the photograph).
References, looked at only (nothing traced or shipped): Lockheed Martin's press photograph 'Lockheed Martin-built Tranche 0 Transport Layer small satellites are seen being packed for
shipment' (PR Newswire, 2 Sep 2023); Terran Orbital's WILDFIRE mission page renders 'WildFire.png' (the deployed craft, CAD style) and '0133_TO_Tranche_0_Graphic_1.jpg' (artwork in orbit).
Sizes: body length 1.0 m and mass 300 kg from GCAT (McDowell, 2026-12-20); 'under 500 kg' on Terran Orbital's mission page. WHAT IS OURS: the body's cross-section (0.45 x 0.60 m,
from the photograph's proportions against GCAT's 1.0 m), the panel size (0.55 x 0.62 m, from the renders, where one panel is about one body face; this gives a 3.9 m span, NOT GCAT's 2.5 m,
which the renders do not support), the cell count, which top corners hold the terminals, the bowl's size, and the small antennas, star trackers and separation ring.
Metres, the app's axes for a satellite: the long axis is Z with the top end (bowl, terminals) on +Z as the Earth end, the wings out of the +/-X faces, cells facing +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "sda-t0-lockheed"

WHITE = "#E4E6E8"      # white-painted radiator walls
SEAM = "#A9AFB6"       # the grid between the wall panels
GOLD = "#C99B45"       # the terminals' gold foil
SILVER = "#B4BAC2"
DARK = "#24272D"       # avionics boxes, apertures
CU = "#B5663A"         # the panels' copper-coloured frame and pads
CELL = "#1B2650"
BACK = "#3A3E46"
BOWL = "#F1F0EA"
BLUE = "#3B6FB0"       # harness and connector colours in the open bus bay
RED = "#B0362E"

BX, BY, BZ = 0.45, 0.60, 1.00
PX, PZ, GAP = 0.55, 0.62, 0.012   # one panel (along X, along Z), the gap between panels
ZW = -0.22                         # the wings' centre line, on the bus section


def body(m):
    m.add("walls", "body", WHITE, lib.box((0, 0, 0), (BX, BY, BZ), div=0.25))
    # the grid of square panels on every wall, and the line between the payload and bus sections
    seams = []
    for n, u, su, sv, nu, nv in (((1, 0, 0), (0, 1, 0), BY, BZ, 4, 7), ((-1, 0, 0), (0, 1, 0), BY, BZ, 4, 7),
                                 ((0, 1, 0), (1, 0, 0), BX, BZ, 3, 7), ((0, -1, 0), (1, 0, 0), BX, BZ, 3, 7)):
        c = V(*n) * np.array([BX / 2, BY / 2, 0])
        seams.append(lib.seams_on_face(c, n, u, su, sv, nu, nv, width=0.008, lift=0.002))
    m.add("wall-seams", "body", SEAM, lib.merge(seams))
    # 9 mm proud of the walls, 4 mm over the seams' 5 mm (a 6 mm band fought the seams where they cross it)
    m.add("deck-line", "body", SILVER, lib.box((0, 0, 0.02), (BX + 0.018, BY + 0.018, 0.018)))
    # the open bus bay on -Y, lower half: dark avionics boxes with harness and red/blue connectors
    y = -BY / 2
    # (the boxes' back faces, on the wall under the seams, are left out: they fought the seams' hidden undersides)
    m.add("bay", "body", DARK, lib.merge([lib.box((-0.09, y - 0.03, -0.22), (0.16, 0.06, 0.22), faces="xXyzZ"), lib.box((0.11, y - 0.025, -0.3), (0.13, 0.05, 0.16), faces="xXyzZ"),
                                          lib.box((0.1, y - 0.02, -0.12), (0.14, 0.04, 0.07), faces="xXyzZ")]))
    m.add("bay-harness", "body", BLUE, lib.merge([lib.rod((-0.17, y - 0.04, -0.1), (0.15, y - 0.05, -0.36), 0.006, 5), lib.rod((-0.16, y - 0.05, -0.33), (0.17, y - 0.03, -0.08), 0.006, 5)]))
    m.add("bay-tags", "body", RED, lib.merge([lib.box((x, y - 0.062, z), (0.03, 0.012, 0.018)) for x, z in ((-0.12, -0.125), (-0.04, -0.3), (0.06, -0.2))]))
    # star trackers: two black baffles on the -X/-Y corner of the bus, angled away from the wings
    st = []
    for z, a in ((-0.36, 200), (-0.1, 235)):
        d = V(math.cos(math.radians(a)), math.sin(math.radians(a)) * 0.6, -0.35)
        d = d / np.linalg.norm(d)
        p = V(-BX / 2 + 0.03, -BY / 2 + 0.06, z)
        st.append(lib.frustum(p, p + d * 0.09, 0.03, 0.04, 12))
    m.add("star-trackers", "body", DARK, lib.merge(st))
    # the bottom (-Z) end: separation ring and a GPS patch
    zb = -BZ / 2
    # the ring's open tube, its bottom a silver annulus round the dark plate in one plane (a dark disc over a full cap fought it)
    m.add("sep-ring", "body", SILVER, lib.merge([lib.frustum((0, 0, zb), (0, 0, zb - 0.03), 0.19, 0.19, 24, caps=False),
                                                 lib.disc((0, 0, zb - 0.03), (0, 0, -1), 0.19, 24, r_in=0.175)]))
    m.add("sep-plate", "body", DARK, lib.disc((0, 0, zb - 0.03), (0, 0, -1), 0.175, 24))


def top_end(m):
    """The +Z end: the white bowl antenna, two gold-foil terminals, and the small Link 16 / S-band blades."""
    zt = BZ / 2
    m.add("top-deck", "body", SILVER, lib.box((0, 0, zt + 0.006), (BX - 0.02, BY - 0.02, 0.012)))
    # the bowl: a short white cone opening toward +Z on a pedestal
    m.add("bowl-post", "body", SILVER, lib.frustum((0.02, 0.06, zt + 0.012), (0.02, 0.06, zt + 0.07), 0.035, 0.03, 12))
    m.add("bowl", "body", BOWL, lib.lathe((0.02, 0.06, zt + 0.07), (0, 0, 1), [(0.0, 0.03), (0.07, 0.11), (0.074, 0.107), (0.012, 0.026)], seg=24, closed=True))
    # terminals: gold-foil drums on silver gimbal forks at two corners of the top end, apertures out to +Y and -Y
    for sx, sy in ((1, 1), (-1, -1)):
        base = V(sx * (BX / 2 - 0.07), sy * (BY / 2 - 0.02), zt - 0.04)
        out = V(0, sy, 0)
        # the fork's arms stand 4 mm outside the drum's widest facets (flush with them they fought the foil)
        m.add("oct-fork", "body", SILVER, lib.merge([lib.box(base + V(dx, sy * 0.05, 0), (0.016, 0.1, 0.11)) for dx in (-0.08, 0.08)] +
                                                    [lib.box(base + V(0, sy * 0.005, 0), (0.18, 0.02, 0.1))]))
        drum_a, drum_b = base + out * 0.035, base + out * 0.17
        # the drum's mouth: a gold annulus round the dark aperture in one plane (no cap under the aperture)
        m.add("oct-foil", "foil", GOLD, lib.merge([lib.frustum(drum_a, drum_b, 0.085, 0.085, 18, open_top=True), lib.disc(drum_b, out, 0.085, 18, r_in=0.058),
                                                   lib.box(base + V(0, sy * 0.06, -0.08), (0.12, 0.12, 0.08), crinkle=0.006, seed=5, div=0.04,
                                                           faces="xXYzZ" if sy > 0 else "xXyzZ")]))  # its face inside the wall left out
        m.add("oct-ring", "body", SILVER, lib.torus(drum_b, out, 0.065, 0.009, 18, 5))
        m.add("oct-aperture", "body", DARK, lib.disc(drum_b, out, 0.058, 18))
    # Link 16 (B-class) and S-band: two short white blades and two patches on the deck
    m.add("blades", "body", BOWL, lib.merge([lib.box((x, -0.17, zt + 0.06), (0.012, 0.05, 0.11)) for x in (-0.14, 0.14)]))
    m.add("patches", "body", DARK, lib.merge([lib.box((x, 0.2, zt + 0.016), (0.07, 0.07, 0.008)) for x in (-0.14, 0.14)]))


def wings(m):
    """Two wings of three square panels, hinged edge to edge, on a two-rod yoke at the bus section; cells face +Y."""
    for sgn in (-1, 1):
        x0 = sgn * BX / 2
        root = x0 + sgn * 0.09
        m.add("yoke", "body", SILVER, lib.merge([lib.rod((x0, 0, ZW + dz), (root, 0, ZW + dz * 0.4), 0.012, 6) for dz in (-0.12, 0.12)] +
                                                 [lib.box((x0 + sgn * 0.012, 0, ZW), (0.024, 0.06, 0.27), faces="XyYzZ" if sgn > 0 else "xyYzZ")]))  # no face on the wall
        pads, hinges = [], []
        for k in range(3):
            xc = root + sgn * (PX / 2 + k * (PX + GAP))
            c = V(xc, 0, ZW)
            # u = Z (panel height), v = X so that n = u x v = +Y
            for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), PZ, PX, (10, 9), 0.006, CU, cell_col=CELL, thick=0.022, back_col=BACK, border=0.02, flush=True):
                m.add("panel", role, col, mesh)
            # the two copper hold-down pads with a silver bolt, on the cell face
            for dz, dx in ((0.15, -0.1), (-0.15, 0.1)):
                p = c + V(sgn * dx, 0.017, dz)
                pads.append(lib.box(p, (0.05, 0.006, 0.05)))
                hinges.append(lib.frustum(p + V(0, 0.003, 0), p + V(0, 0.01, 0), 0.01, 0.01, 8))
            xh = root + sgn * (k * (PX + GAP) - GAP / 2) if k else root
            for dz in (-0.2, 0.2):
                hinges.append(lib.box((xh, 0, ZW + dz), (0.03, 0.03, 0.05)))
        m.add("pads", "body", CU, lib.merge(pads))
        m.add("hinges", "body", SILVER, lib.merge(hinges))


def build():
    m = Model("sda_t0_lockheed")
    body(m)
    top_end(m)
    wings(m)
    return m
