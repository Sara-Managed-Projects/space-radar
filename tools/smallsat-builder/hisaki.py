"""HISAKI / SPRINT-A (smallsat batch, 22 Dec 2026): JAXA/ISAS's extreme-ultraviolet planetary-spectroscope space telescope (NORAD 39253, COSPAR
2013-049A, launched 14 Sep 2013 on the first Epsilon; NEC's NEXTAR NX-300L bus, the EXCEED spectroscope), on the part library of
tools/stage-builder/lib.py.

WHAT MAKES IT HISAKI (written down before building, read off the 1:1 display model, the mission-part model and the artist's view below):
  1. a tall column: a square bus box at the bottom, on it a long gold-foil mission section that TAPERS upward, then a narrower box on top;
  2. beside that top box a round telescope tube whose mouth is cut on a slant, a black lid in the slanted opening;
  3. two long wings of two panels each, straight out of the bus's sides near its top edge;
  4. on the bus faces white radiator plates and a mirror-like (OSR) face set in gold foil; a black sensor tube and a small white sun sensor on
     the front; a wide bare-metal adapter ring under the bus.
Pictures looked at (nothing traced, nothing shipped), all on Wikimedia Commons:
  - 'SPIRINT-A 'Hisaki' Model.jpg' (JAXA's 1:1 model hanging in a hall), by テレストレラッソ, CC BY-SA 4.0,
    https://commons.wikimedia.org/wiki/File:SPIRINT-A_%27Hisaki%27_Model.jpg
  - 'SPRINT-A 'Hisaki' MissionPart.jpg' (the mission part's structure model), by テレストレラッソ, CC BY-SA 4.0,
    https://commons.wikimedia.org/wiki/File:SPRINT-A_%27Hisaki%27_MissionPart.jpg
  - 'Hisaki-sprint-a-artistconcept2013.png' (an artist's view, deployed), by Nesnad, CC BY-SA 3.0,
    https://commons.wikimedia.org/wiki/File:Hisaki-sprint-a-artistconcept2013.png   (all read 22 Dec 2026)
Sizes: '4 x 1 x 1 m', '348 kg', 900 W, NEXTAR NX-300L bus by NEC: Wikipedia 'Hisaki (satellite)', https://en.wikipedia.org/wiki/Hisaki_(satellite)
(read 22 Dec 2026). GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026): 340 kg, length 4.0 m, diameter 1.0 m, span 6.0 m, 'Box+2 pan'.
WHAT IS OURS: every proportion inside the 4 x 1 x 1 m and 6 m span: the bus 0.95 x 0.95 x 0.90 m, the taper 1.6 m tall from 0.95 to 0.62 x 0.80 m,
the top box 0.38 x 0.42 x 0.72 m, the tube (0.13 m radius, its slant mouth up to 0.32 m above the box), all read as ratios off the two model
photographs; the panels (1.17 x 0.80 m each, so 2.0 m^2 a wing and the 6.0 m span); the cell grid; where the radiators, the OSR face, the
sensor tube and the sun sensor sit; the adapter ring's size. The 1:1 model's gold upper box is followed, not the structure model's white tape.
Metres, the app's axes: the telescope end (tube mouth) on +Z, the bus and adapter ring at -Z, wings out of +/-X, cells facing +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "hisaki"

GOLD = "#C99A3E"        # the foil
GOLD_D = "#A07A2C"      # hinges, seams
WHITE = "#E4E6E6"       # radiators, sun sensor
OSR = "#8FA3B5"         # the mirror-like face
SILVER = "#BFC3C8"      # adapter ring, yokes' ends
DARK = "#1D2026"        # sensor tube, the tube's lid, yokes
CELL = "#1F3463"        # blue cells
BACK = "#C8CCD0"        # panel backs and frames (silver in the model)
FRAME = "#5A6069"

Z0 = -1.75                         # bus bottom
BW, BH = 0.95, 0.90                # bus width, height
ZT0 = Z0 + BH                      # taper starts
TH = 1.60
TOPX, TOPY = 0.62, 0.80            # taper top
ZT1 = ZT0 + TH
BOXX, BOXY, BOXH = 0.38, 0.42, 0.72
BOXC = (0.10, -0.08)
TUBE_R, TUBE_C = 0.13, (-0.16, 0.20)
PW, PL, PGAP, YOKE = 0.80, 1.17, 0.035, 0.15   # panel width (Z), length (X), gap, yoke
ZW = ZT0 - 0.28                    # wing axis height


def bus(m):
    zc = Z0 + BH / 2
    m.add("bus-foil", "foil", GOLD, lib.box((0, 0, zc), (BW - 0.002, BW - 0.002, BH - 0.002), crinkle=0.006, seed=5, div=0.16))
    # -Y (front): two white radiators, a black sensor tube, a white sun sensor; +Y: the OSR face; edge rails
    y = -BW / 2
    m.add("radiators", "body", WHITE, lib.merge([lib.box((-0.30, y - 0.004, zc - 0.12), (0.18, 0.008, 0.50)),
                                                 lib.box((0.12, y - 0.004, zc - 0.10), (0.48, 0.008, 0.55))]))
    d = V(0, -1, 0)
    a = V(-0.30, y, zc + 0.27)
    m.add("sensor-tube", "body", DARK, lib.frustum(a, a + d * 0.12, 0.06, 0.065, 18))
    m.add("sun-sensor", "body", WHITE, lib.frustum(V(-0.42, y, zc + 0.27), V(-0.42, y - 0.03, zc + 0.27), 0.035, 0.03, 12))
    m.add("osr", "body", OSR, lib.box((0, BW / 2 + 0.004, zc), (BW - 0.10, 0.008, BH - 0.12)))
    rails = [lib.box((sx * BW / 2, sy * BW / 2, zc), (0.025, 0.025, BH + 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", GOLD_D, lib.merge(rails))
    # the adapter ring under the bus, and two small S-band antenna stubs beside it
    m.add("adapter", "body", SILVER, lib.merge([lib.frustum((0, 0, Z0), (0, 0, Z0 - 0.10), 0.33, 0.33, 32, caps=False),
                                                lib.disc((0, 0, Z0 - 0.10), (0, 0, -1), 0.33, 32, r_in=0.29),
                                                lib.frustum((0, 0, Z0 - 0.045), (0, 0, Z0 - 0.06), 0.335, 0.335, 32, caps=False)]))
    stubs = [lib.frustum((sx * 0.40, sy * 0.40, Z0), (sx * 0.40, sy * 0.40, Z0 - 0.07), 0.025, 0.018, 10) for sx, sy in ((1, 1), (-1, -1))]
    m.add("s-band", "body", WHITE, lib.merge(stubs))


def taper(m):
    """The mission section: four foil faces from the bus's top square to the narrower top, closed on top by a foil deck."""
    b = [V(sx * BW / 2, sy * BW / 2, ZT0) for sx, sy in ((1, -1), (1, 1), (-1, 1), (-1, -1))]
    t = [V(sx * TOPX / 2, sy * TOPY / 2, ZT1) for sx, sy in ((1, -1), (1, 1), (-1, 1), (-1, -1))]
    faces = []
    for i in range(4):
        j = (i + 1) % 4
        c = (b[i] + b[j] + t[i] + t[j]) / 4
        out = V(c[0], c[1], 0)
        faces.append(lib.quad(b[i], b[j], t[j], t[i], 4, 10, crinkle=0.008, seed=11 + i, outward=out))
    faces.append(lib.quad(t[0], t[1], t[2], t[3], 3, 3, crinkle=0.004, seed=19, outward=V(0, 0, 1)))
    m.add("taper-foil", "foil", GOLD, lib.merge(faces))
    # seam bands across the taper (the model's horizontal foil seams), slightly proud
    seams = []
    for f in (0.0, 0.5):
        z = ZT0 + f * TH + 0.012
        w = BW + (np.array([TOPX, TOPY]) - BW) * (f + 0.012 / TH)
        seams.append(lib.box((0, 0, z), (w[0] + 0.012, w[1] + 0.012, 0.024), faces="xXyY"))
    m.add("seams", "body", GOLD_D, lib.merge(seams))
    # on the front (-Y) face, low: two white plates and a dark slot (the model's two white squares and the strip between them)
    k = (TOPY - BW) / 2 / TH                # the front face: y = -BW/2 - k (z - ZT0)
    up = lib.unit(V(0, -k, 1))
    u = V(1, 0, 0)
    n = np.cross(u, up)                     # outward, -Y and a little +Z
    R = np.column_stack([u, up, n])
    for x, w, h, col, lab in ((-0.17, 0.16, 0.13, WHITE, "plates"), (0.03, 0.16, 0.13, WHITE, "plates"), (-0.07, 0.035, 0.12, DARK, "slot")):
        zc = ZT0 + 0.30
        c = V(x, -BW / 2 - k * (zc - ZT0), zc) + n * 0.012   # 6 mm clear of the foil's 8 mm crinkle
        m.add(lab, "body", col, lib.box(c, (w, h, 0.012), R))


def top(m):
    cx, cy = BOXC
    m.add("box-foil", "foil", GOLD, lib.box((cx, cy, ZT1 + BOXH / 2 + 0.001), (BOXX, BOXY, BOXH), crinkle=0.005, seed=23, div=0.12, faces="xXyYZ"))
    # the telescope tube: a gold cylinder from the deck, its mouth cut on a slant (low at -X, high at +X), a black lid in the cut
    tx, ty = TUBE_C
    seg = 24
    z_lo, z_hi = ZT1 + BOXH + 0.06, ZT1 + BOXH + 0.32
    ring_b, ring_t = [], []
    for k in range(seg):
        a = 2 * math.pi * k / seg
        x, y = math.cos(a), math.sin(a)
        ring_b.append(V(tx + TUBE_R * x, ty + TUBE_R * y, ZT1 + 0.002))
        ring_t.append(V(tx + TUBE_R * x, ty + TUBE_R * y, (z_lo + z_hi) / 2 + (z_hi - z_lo) / 2 * x))
    P = np.array(ring_b + ring_t)
    F = []
    for i in range(seg):
        j = (i + 1) % seg
        F += [[i, j, seg + j], [i, seg + j, seg + i]]
    m.add("tube", "body", GOLD_D, (P, np.array(F, dtype=np.int64)))
    # the lid: the slant ellipse, set 6 mm down inside the tube
    c = np.mean(ring_t, axis=0)
    nrm = lib.unit(np.cross(ring_t[seg // 4] - c, ring_t[0] - c))
    if nrm[2] < 0:
        nrm = -nrm
    lid = [c + (p - c) * 0.97 - nrm * 0.006 for p in ring_t]
    Vl = np.vstack([np.array(lid), c - nrm * 0.006])
    Fl = np.array([[seg, i, (i + 1) % seg] for i in range(seg)], dtype=np.int64)
    if np.dot(np.cross(lid[1] - lid[0], lid[2] - lid[0]), nrm) < 0:
        Fl = Fl[:, ::-1]
    m.add("lid", "body", DARK, (Vl, Fl))
    # a rim band round the mouth (the black ring of the 1:1 model)
    rim = []
    for i in range(seg):
        j = (i + 1) % seg
        a0, a1 = ring_t[i], ring_t[j]
        rim.append(lib.rod(a0, a1, 0.008, 4))
    m.add("rim", "body", DARK, lib.merge(rim))


def wings(m):
    """Two wings of two panels each in the X-Z plane, cells +Y, on a short yoke from a hinge near the bus's top edge."""
    for s in (-1, 1):
        x0 = s * BW / 2
        hinge = V(x0 + s * 0.03, 0, ZW)
        m.add("hinge", "body", GOLD_D, lib.box(hinge, (0.06, 0.08, 0.10)))
        xin = s * (BW / 2 + YOKE)
        yokes = [lib.rod(hinge, V(xin, 0, ZW + dz * PW * 0.38), 0.012, 6) for dz in (-1, 1)]
        m.add("yokes", "body", DARK, lib.merge(yokes))
        for k in range(2):
            xc = s * (BW / 2 + YOKE + PL / 2 + k * (PL + PGAP))
            for role, col, mesh in lib.cell_panel(V(xc, 0, ZW), V(0, 0, 1), V(1, 0, 0), PW, PL, (4, 8), 0.008, FRAME, cell_col=CELL,
                                                 thick=0.025, back_col=BACK, border=0.02, flush=True):
                m.add("panel", role, col, mesh)
        xh = s * (BW / 2 + YOKE + PL + PGAP / 2)
        m.add("panel-hinges", "body", GOLD_D, lib.merge([lib.box(V(xh, 0, dz * PW * 0.3 + ZW), (PGAP + 0.03, 0.033, 0.05)) for dz in (-1, 1)]))


def build():
    m = Model("hisaki")
    bus(m)
    taper(m)
    top(m)
    wings(m)
    return m
