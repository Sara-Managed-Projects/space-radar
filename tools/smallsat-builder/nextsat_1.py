"""NEXTSat-1 (smallsat batch, 22 Dec 2026): KAIST SaTReC's first 'next-generation small satellite' (GCAT 2018-099BF, NORAD 43811,
launched 3 Dec 2018 on Falcon 9 'SSO-A' from Vandenberg), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT NEXTSAT-1 (written down before building, read off the deployed-configuration drawing and the flight-model picture):
  1. a squat square bus (about 0.6 x 0.6 m) of bare aluminium panels with a grid of panel seams, a black torque bar standing off
     one side face and a small sun sensor on a bracket at a lower corner;
  2. ONE wing of two near-square panels, hinged on the edge of that side face and lying in its plane, running straight out
     to one side (no yoke);
  3. on top of the bus an open payload deck: the NISS infrared telescope as a tall silver-foil drum with a ring-shaped top cover
     round its dark aperture, beside it the ISSS plasma-instrument boxes wrapped in copper foil, with two square detector plates;
  4. on the same deck the core-technology parts: a black horn-shaped sun shade and a lens-barrel, and a white electronics box.
Pictures, looked at only (nothing traced, nothing shipped): Fig. 1 'Deployed configuration of NEXTSat-1' in Shin et al., 'Operational
Concept of the NEXTSat-1 for Science Mission and Space Core Technology Verification', J. Astron. Space Sci. 31(1), 67-72 (2014),
doi:10.5140/JASS.2014.31.1.67 (CC BY-NC 3.0); Figs. 5 and 8 (the NISS's box and baffle) in Jeong et al., 'Conceptual Design of the NISS
onboard NEXTSat-1', JASS 31(1), 83-90 (2014), doi:10.5140/JASS.2014.31.1.83 (CC BY-NC 3.0); Fig. 21 (the flight model, cut out and set
in an illustration with SPHEREx) and Fig. 19 (the NISS flight unit) in Jeong et al., 'Space Missions for Astronomy and Astrophysics in
Korea: Past, Present, and Future', arXiv:2012.01120 (2020). The flight-model picture decides the colours: bare aluminium bus (not the
drawing's orange), silver-foil NISS drum, copper-foil ISSS boxes, white panel backs.
Sizes: GCAT (planet4589.org satcat, read 22 Dec 2026): NEXTSat bus, 100 kg, length 0.923 m, diameter 0.598 m, span 2.0 m; Shin et al.
(2014): ~100 kg and 600 x 600 x 800 mm (the 2014 design); Wikipedia 'NEXTSat-1': 107 kg at launch.
WHAT IS OURS: the split of the 0.923 m between bus (0.62) and payload deck (0.30); the panels' 0.58 x 0.60 m (from the drawing's
proportion: each panel about as wide as the bus and as tall as its box, so the 2.0 m span); the cell count; the NISS drum's 0.17 m
radius and the ISSS boxes' sizes (from the drawing); the Earth face (never shown: a separation ring, two S-band patches and a GPS
patch, as on KAIST's other buses); which face is Earth (we put the bus's base, with the sun sensor and ring, on +Z and the telescope
looking to -Z, as the NISS observes the sky away from the Earth).
Metres, the app's axes: Earth face +Z, the wing out of +X in the plane of the +Y face, cells +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "nextsat-1"

ALU = "#C9CDD1"         # bare aluminium bus panels
SEAM = "#868C94"        # panel seams, deck edges
SILVERF = "#C4C8CC"     # the NISS drum's silver foil
COPPER = "#B8683A"      # the ISSS boxes' copper foil
GOLD = "#C9A044"        # tape patches, hinges, aperture ring
DARK = "#1F2228"        # torque bar, apertures, sun shade
WHITE = "#E5E7E8"       # electronics box, NISS cover, panel backs
CELL = "#1C2B57"        # dark-blue cells
FRAME = "#3B414A"       # panel frame
GREEN = "#5E7A52"       # ISSS detector plates

B = 0.598               # bus square
H = B / 2
ZB0, ZB1 = 0.4615, -0.1585   # bus: Earth face (+Z) to the payload deck (-Z), 0.62 m
ZTOP = -0.4615               # top of the NISS drum (0.923 m overall)


def bus(m):
    """The box: four side faces and the base as flush aluminium panels cut by seams (tiled_face), the deck a darker plate."""
    zc, hz = (ZB0 + ZB1) / 2, ZB0 - ZB1
    faces = [((H, 0, zc), V(0, 1, 0), V(0, 0, 1), B, hz),
             ((-H, 0, zc), V(0, 0, 1), V(0, 1, 0), hz, B),
             ((0, H, zc), V(0, 0, 1), V(1, 0, 0), hz, B),
             ((0, -H, zc), V(1, 0, 0), V(0, 0, 1), B, hz)]
    pan, seam = [], []
    for c, u, v, su, sv in faces:
        nu, nv = (3, 3) if abs(su - B) < 1e-6 else (3, 3)
        a, b = lib.tiled_face(c, u, v, su, sv, (nu, nv), 0.008, border=0.008)
        pan.append(a); seam.append(b)
    a, b = lib.tiled_face((0, 0, ZB0), V(1, 0, 0), V(0, 1, 0), B, B, (2, 2), 0.008, border=0.008)
    pan.append(a); seam.append(b)
    m.add("bus-panels", "body", ALU, lib.merge(pan))
    m.add("seams", "body", SEAM, lib.merge(seam))
    m.add("deck", "body", SEAM, lib.grid((0, 0, ZB1), V(0, 1, 0), V(1, 0, 0), B, B))
    # corner rails, 6 mm past the faces' ends
    rails = [lib.box((sx * H, sy * H, zc), (0.014, 0.014, hz + 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", SEAM, lib.merge(rails))
    # gold tape patches and connector brackets standing 6 mm proud on the -X and -Y faces (the flight picture's yellow tabs)
    tabs = []
    for (x, y, z, sx, sy, sz) in ((-H - 0.003, -0.12, 0.05, 0.006, 0.09, 0.05), (-H - 0.003, 0.1, 0.25, 0.006, 0.06, 0.08),
                                  (-0.15, -H - 0.003, 0.0, 0.08, 0.006, 0.05), (0.12, -H - 0.003, 0.3, 0.05, 0.006, 0.06),
                                  (-0.2, -H - 0.003, -0.1, 0.06, 0.006, 0.04)):
        tabs.append(lib.box((x, y, z), (sx, sy, sz)))
    m.add("tape", "body", GOLD, lib.merge(tabs))


def earth_face(m):
    """+Z: the separation ring, two S-band patches, a GPS patch (ours: never pictured)."""
    z = ZB0
    m.add("sep-ring", "body", DARK, lib.lathe((0, 0, z), (0, 0, 1), [(0.0, 0.2), (0.03, 0.2), (0.03, 0.17), (0.0, 0.17)], seg=32))
    pt = [lib.frustum((x, y, z), (x, y, z + 0.012), 0.045, 0.04, 14) for x, y in ((0.22, 0.22), (-0.22, -0.22), (0.22, -0.22))]
    m.add("patches", "body", WHITE, lib.merge(pt))


def torque_and_sun(m):
    """A black torque bar standing off the +Y face on two brackets; a sun sensor on a small bracket at the -X-Y lower corner."""
    y = H
    br = [lib.box((0.12, y + 0.015, z), (0.03, 0.03, 0.03)) for z in (-0.02, 0.32)]
    m.add("tb-brackets", "body", SEAM, lib.merge(br))
    m.add("torque-bar", "body", DARK, lib.rod((0.12, y + 0.04, -0.07), (0.12, y + 0.04, 0.37), 0.012, 8))
    p = V(-H - 0.03, -H + 0.04, ZB0 - 0.06)
    m.add("ss-arm", "body", SEAM, lib.box(p + V(0.02, 0, 0), (0.05, 0.02, 0.02)))
    m.add("sun-sensor", "body", GOLD, lib.box(p + V(-0.015, 0, 0), (0.04, 0.05, 0.05)))


def wing(m):
    """One wing of two panels in the plane of the +Y face, out of +X: cells +Y, white backs, gold hinges at the body edge and between."""
    y = H + 0.012
    pw, ph, gap = 0.58, 0.60, 0.02
    zc = (ZB0 + ZB1) / 2 + 0.005
    hinges = []
    for k in range(2):
        xc = H + 0.03 + pw / 2 + k * (pw + gap)
        for role, col, mesh in lib.cell_panel((xc, y, zc), (0, 0, 1), (1, 0, 0), ph, pw, (9, 8), 0.005, FRAME, cell_col=CELL, thick=0.022,
                                              back_col=WHITE, border=0.014, flush=True):
            m.add("panel", role, col, mesh)
        # 4 mm proud of both panel faces; the root hinge starts 2 mm clear of the corner rail
        xh, wh = (H + 0.022, 0.026) if k == 0 else (H + 0.03 + pw + gap / 2, gap + 0.02)
        for dz in (-0.2, 0.2):
            hinges.append(lib.box((xh, y, zc + dz), (wh, 0.03, 0.05)))
    m.add("hinges", "body", GOLD, lib.merge(hinges))


def payload(m):
    """The deck at ZB1 (z falls toward space): NISS drum, ISSS boxes, the core-technology sun shade and lens, an electronics box."""
    z0 = ZB1
    # NISS: a silver-foil drum at the -X+Y quarter, its top a white ring cover round a dark aperture with a gold rim
    nc = V(-0.1, 0.1, 0)
    r = 0.17
    hgt = z0 - ZTOP
    m.add("niss-drum", "foil", SILVERF, lib.lathe(nc + V(0, 0, z0), (0, 0, -1),
                                                [(0.0, r), (hgt * 0.33, r + 0.004), (hgt * 0.66, r - 0.003), (hgt - 0.004, r)], seg=28))
    m.add("niss-cover", "body", WHITE, lib.disc(nc + V(0, 0, ZTOP), (0, 0, -1), r, 28, r_in=0.085))
    m.add("niss-rim", "body", GOLD, lib.frustum(nc + V(0, 0, ZTOP), nc + V(0, 0, ZTOP - 0.012), 0.088, 0.085, 24, caps=False))
    m.add("niss-eye", "body", DARK, lib.disc(nc + V(0, 0, ZTOP + 0.03), (0, 0, -1), 0.086, 24))
    # ISSS: copper-foil boxes on the -Y side (+X end), two square detector plates on posts facing -Y
    ib = [lib.box((0.08, -0.17, z0 - 0.09), (0.30, 0.2, 0.18), crinkle=0.004, seed=5, div=0.06),
          lib.box((-0.17, -0.19, z0 - 0.06), (0.2, 0.16, 0.12), crinkle=0.004, seed=9, div=0.06)]
    m.add("isss", "foil", COPPER, lib.merge(ib))
    det = [lib.box((x, -0.275, z0 - 0.13), (0.07, 0.012, 0.07)) for x in (0.0, 0.16)]
    m.add("isss-det", "body", GREEN, lib.merge(det))
    # core technology: a black horn sun shade looking up and out, a lens barrel facing +X, a white box
    sc = V(0.17, 0.14, z0 - 0.08)
    m.add("sct-box", "body", WHITE, lib.box(sc, (0.11, 0.12, 0.16)))
    m.add("lens", "body", DARK, lib.frustum(sc + V(0.055, 0, -0.02), sc + V(0.13, 0, -0.02), 0.045, 0.055, 16, caps=False))
    m.add("lens-ring", "body", SEAM, lib.frustum(sc + V(0.055, 0, -0.02), sc + V(0.075, 0, -0.02), 0.058, 0.058, 16))
    hp = V(0.05, 0.2, z0 - 0.16)
    m.add("horn", "body", DARK, lib.frustum(hp, hp + V(0.03, 0.03, -0.12), 0.035, 0.075, 4, caps=False))
    m.add("horn-base", "body", GREEN, lib.box(hp + V(0, 0, 0.07), (0.09, 0.08, 0.12)))


def build():
    m = Model("nextsat-1")
    bus(m)
    earth_face(m)
    torque_and_sun(m)
    wing(m)
    payload(m)
    return m
