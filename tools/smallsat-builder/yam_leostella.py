"""Loft Orbital YAM, LeoStella generation (YAM-5, YAM-6, YAM-7 'VanZyl-1'): LeoStella's ESPA-class bus with Loft's payload hub on top, on the part
library of tools/stage-builder/lib.py.

WHAT MAKES IT A LEOSTELLA YAM (written down before building, read off the photograph of YAM-7 and Loft's render):
  1. an upright box in two stacked parts: the bus below in bare, riveted aluminium, the payload hub above wrapped in crinkled gold Kapton;
  2. two tall fixed solar panels flanking the box on the +/-X sides, hinged near the bottom and leaning out at the top, white on the inside with
     copper-coloured edges, the -X panel held by a long diagonal strut;
  3. on the Earth face (+Z) the payload's black rectangular window in the gold hub, and on the bus below two silver horn antennas, a connector
     cluster, a small 3 x 3 patch array and a dark sensor; a thin monopole antenna slanting off the bottom edge;
  4. a white radiator strip up one side of the hub with a star tracker at its top corner;
  5. the separation ring underneath (-Y).
References, looked at only (none is shipped, nothing is traced; copyright their owners, none under a free licence):
  - photograph of YAM-7 (VanZyl-1) on a turntable, Gunter's Space Page 'YAM 7 / VanZyl 1' (space.skyrocket.de/img_sat/vanzyl-1__1.jpg, a small image,
    photographer not named there): every feature above, the proportions;
  - Loft Orbital's render of its LeoStella YAM (Hydrosat's VanZyl-1 announcement, satnews.com 19 Aug 2024, credit Hydrosat; and Gunter's 'YAM 3, 5, 6'
    page): the canted side panel and its strut, the bus's side faces, the monopole;
  - Loft Orbital, 'YAM-6: the rise of the virtual mission' hero render (loftorbital.com, 2023): gold hub on a silver bus, panels at the sides.
Sizes: GCAT (McDowell, satcat.tsv, read 2026-12-21): YAM-5 and YAM-6 87 kg, 1.0 x 1.0 x 1.0 m (two of the three marked uncertain); YAM-7 91 kg,
length 0.9 m, diameter 0.7 m, span 0.9 m. Gunter's Space Page: 83 kg, fixed solar arrays, no propulsion.
The body (0.60 x 0.88 x 0.62 m) takes GCAT's YAM-7 length and diameter; the panels' lean is set so the span comes to GCAT's 1.0 m.
WHAT IS OURS: the split between bus and hub (0.46 / 0.42 m, read off the photograph), the panels' width and lean (12 degrees), the strut's ends, the
sizes and places of the horns, patches and window, the monopole's length, the ring's size (an ESPA-class 15-inch ring), the back (-Z) face (not seen:
plain aluminium with a radiator), and whether the +X panel also has a strut (not seen: given one).
Metres, the app's axes for a satellite: Earth face on +Z, panels out of the +/-X faces (their cells face outward along +/-X: the panels are fixed to
the body, not sun-tracking wings), the separation ring on -Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "yam-leostella"

ALU = "#C9CED4"       # bare aluminium bus panels
ALU_D = "#9198A1"
GOLD = "#C8862E"      # gold Kapton on the hub (a warmer orange-gold in the photograph)
WHITE = "#E8E9E6"     # panel backs, radiator strip
COPPER = "#B5703E"    # panel edges
CELL = "#1B2238"
DARK = "#1E2126"
RIVET = "#7F868F"

BX, BY, BZ = 0.60, 0.88, 0.62   # body: X width, Y height, Z depth
YB = 0.46                       # bus height (from the bottom); the hub takes the rest
Y0 = -BY / 2
YH = Y0 + YB                    # bus/hub split
PH, PWZ, PT = 0.86, 0.56, 0.028  # panel height (Y), width (Z), thickness
CANT = math.radians(12)


def bus(m):
    c = V(0, Y0 + YB / 2, 0)
    m.add("bus", "body", ALU, lib.box(c, (BX, YB, BZ)))
    # riveted edges and a seam band at mid-height, as the photograph shows on every bus face
    rivets = []
    for z in np.linspace(-BZ / 2 + 0.03, BZ / 2 - 0.03, 9):
        for y in (Y0 + 0.02, YH - 0.02):
            for sx in (-1, 1):
                rivets.append(lib.disc((sx * (BX / 2 + 0.004), y, z), (sx, 0, 0), 0.006, 5))
    for x in np.linspace(-BX / 2 + 0.03, BX / 2 - 0.03, 9):
        for y in (Y0 + 0.02, YH - 0.02):
            for sz in (-1, 1):
                rivets.append(lib.disc((x, y, sz * (BZ / 2 + 0.004)), (0, 0, sz), 0.006, 5))
    m.add("rivets", "body", RIVET, lib.merge(rivets))
    # rivets 4 mm proud of the panels; edge posts end 4 mm below the floor and inside the deck (no top face), never level with the bus's faces
    m.add("bus-edges", "body", ALU_D, lib.merge([lib.box((sx * BX / 2, Y0 + YB / 2 - 0.002, sz * BZ / 2), (0.022, YB + 0.004, 0.022), faces="xXyzZ") for sx in (-1, 1) for sz in (-1, 1)]))
    m.add("bus-deck", "body", ALU_D, lib.box((0, YH, 0), (BX + 0.01, 0.014, BZ + 0.01)))


def hub(m):
    """Loft's payload hub: gold Kapton on all four sides and the top, the black window on the Earth face, a white radiator strip on +X with a star tracker."""
    hh = BY - YB
    c = V(0, YH + hh / 2, 0)
    m.add("hub-frame", "body", DARK, lib.box(c, (BX - 0.05, hh - 0.04, BZ - 0.05)))
    for faces, seed in (("xX", 41), ("zZ", 43), ("Y", 47)):
        m.add("hub-foil", "foil", GOLD, lib.box(c, (BX - 0.004, hh, BZ - 0.004), crinkle=0.008, div=0.06, seed=seed, faces=faces))
    zf = BZ / 2 + 0.012  # the frame's face 16 mm above the flat foil, 10 mm above its highest wrinkle (6 mm broke up on the runner's sheet)
    # the window: a black rectangle in a pale frame, toward the hub's +X side as in the photograph
    wc = V(0.06, YH + hh * 0.52, zf)
    # the frame is four bars round the window, both 12 mm deep, so no face of one lies over a face of the other (a window 4 mm proud of a whole plate still broke up on the runner)
    fw, fh, ww, wh = 0.22, 0.29, 0.19, 0.26
    bars = [lib.box(wc + V(sx * (ww + fw) / 4, 0, 0), ((fw - ww) / 2, fh, 0.012)) for sx in (-1, 1)] + \
           [lib.box(wc + V(0, sy * (wh + fh) / 4, 0), (ww, (fh - wh) / 2, 0.012)) for sy in (-1, 1)]
    m.add("window-frame", "body", ALU, lib.merge(bars))
    m.add("window", "body", DARK, lib.box(wc, (ww, wh, 0.012)))
    # radiator strip on +X, star tracker at its top Earth-side corner
    m.add("radiator", "body", WHITE, lib.box((BX / 2 + 0.016, YH + hh / 2, 0.05), (0.01, hh - 0.04, 0.16)))  # its inner face 5 mm clear of the foil's highest wrinkle
    st = V(BX / 2 - 0.02, YH + hh - 0.02, BZ / 2 - 0.05)
    m.add("tracker", "body", WHITE, lib.frustum(st, st + V(0.04, 0.05, 0.03), 0.035, 0.04, 14, open_top=True))  # open: the eye disc closes it
    m.add("tracker-eye", "body", DARK, lib.disc(st + V(0.0405, 0.0505, 0.0305), (0.04, 0.05, 0.03), 0.03, 14))


def earth_face_bus(m):
    """The bus's Earth face (+Z): two horns, connectors, a 3 x 3 patch array, a dark sensor, a bracket, and the monopole off the bottom edge."""
    z = BZ / 2
    horns = []
    for p, d in ((V(-0.20, Y0 + 0.30, z), V(-0.5, 0.25, 1)), (V(-0.12, Y0 + 0.17, z), V(-0.2, -0.3, 1))):
        d = lib.unit(d)
        horns.append(lib.frustum(p + d * 0.01, p + d * 0.12, 0.018, 0.055, 14, open_top=True))
        horns.append(lib.frustum(p, p + d * 0.02, 0.025, 0.025, 10))
    m.add("horns", "body", ALU, lib.merge(horns))
    m.add("horn-mouths", "body", DARK, lib.merge([lib.disc(p + lib.unit(d) * 0.115, lib.unit(d), 0.05, 14) for p, d in ((V(-0.20, Y0 + 0.30, z), V(-0.5, 0.25, 1)), (V(-0.12, Y0 + 0.17, z), V(-0.2, -0.3, 1)))]))
    m.add("connectors", "body", ALU_D, lib.merge([lib.frustum((x, Y0 + 0.33, z), (x, Y0 + 0.33, z + 0.05), 0.014, 0.014, 8) for x in (0.0, 0.05)] +
                                                [lib.box((0.02, Y0 + 0.20, z + 0.015), (0.12, 0.13, 0.03))]))
    m.add("patch-array", "body", WHITE, lib.box((0.20, Y0 + 0.14, z + 0.01), (0.10, 0.11, 0.02)))
    m.add("patches", "body", ALU_D, lib.merge([lib.box((0.20 + 0.03 * i, Y0 + 0.14 + 0.033 * j, z + 0.026), (0.02, 0.022, 0.016)) for i in (-1, 0, 1) for j in (-1, 0, 1)]))
    m.add("sensor", "body", DARK, lib.box((0.10, Y0 + 0.09, z + 0.01), (0.07, 0.07, 0.02)))
    # monopole: from the bottom Earth-side edge, slanting down and out
    p = V(-0.05, Y0 + 0.04, z)
    m.add("monopole", "body", DARK, lib.rod(p, p + lib.unit(V(0.45, -0.6, 0.45)) * 0.55, 0.003, 5))


def panels(m):
    """Two fixed panels, hinged near the bottom of the +/-X faces and leaning out at the top; cells outward, white inside, copper edges, each with a diagonal strut."""
    for s in (-1, 1):
        hinge = V(s * (BX / 2 + 0.035), Y0 + 0.02, 0)
        up = V(s * math.sin(CANT), math.cos(CANT), 0)     # along the panel, bottom to top
        out = V(s * math.cos(CANT), -math.sin(CANT), 0)   # the cells' side
        c = hinge + up * (PH / 2)
        # cell_panel: u x v = n; u along Z, v along `up` gives n = z x up; pick the order so n points `out`
        u, v = (V(0, 0, 1), up) if np.dot(np.cross(V(0, 0, 1), up), out) > 0 else (up, V(0, 0, 1))
        su, sv = (PWZ, PH) if u[2] == 1 else (PH, PWZ)
        cells = (4, 7) if u[2] == 1 else (7, 4)
        for role, col, mesh in lib.cell_panel(c, u, v, su, sv, cells, 0.006, COPPER, cell_col=CELL, thick=PT, back_col=WHITE, border=0.02, flush=True):
            m.add("panel", role, col, mesh)
        # copper edge frame on the inner (white) side
        R = np.column_stack([out, up, np.cross(out, up)])  # right-handed on both sides (with +z the -X frame came out inside-out and lay on the white back)
        edge = [lib.box(c - out * (PT / 2 + 0.002) + up * (k * (PH / 2 - 0.01)), (0.004, 0.02, PWZ), R) for k in (-1, 1)]
        edge += [lib.box(c - out * (PT / 2 + 0.002) + V(0, 0, k * (PWZ / 2 - 0.01)), (0.004, PH, 0.02), R) for k in (-1, 1)]
        m.add("panel-edge", "body", COPPER, lib.merge(edge))
        # hinges at the bottom and the strut from the panel's top to the bus deck
        m.add("hinges", "body", ALU_D, lib.merge([lib.box(hinge + V(-s * 0.02, 0, z), (0.05, 0.03, 0.05)) for z in (-0.2, 0.2)]))
        top = c + up * (PH / 2 - 0.08) - out * (PT / 2)
        m.add("strut", "body", WHITE, lib.merge([lib.rod(top + V(0, 0, 0.12), V(s * BX / 2, YH - 0.03, 0.12), 0.009, 6),
                                                 lib.box(V(s * BX / 2, YH - 0.03, 0.12), (0.03, 0.04, 0.04))]))


def bottom_and_back(m):
    """-Y: the separation ring; -Z (not seen): a plain radiator panel."""
    m.add("sep-ring", "body", DARK, lib.frustum((0, Y0, 0), (0, Y0 - 0.035, 0), 0.19, 0.19, 24, open_top=True))  # open: the ring face closes it
    m.add("sep-ring-face", "body", ALU_D, lib.disc((0, Y0 - 0.036, 0), (0, -1, 0), 0.19, 24, r_in=0.15))
    m.add("back-radiator", "body", WHITE, lib.box((0, Y0 + YB / 2, -BZ / 2 - 0.004), (BX - 0.1, YB - 0.1, 0.006)))


def build():
    m = Model("yam_leostella")
    bus(m)
    hub(m)
    earth_face_bus(m)
    panels(m)
    bottom_and_back(m)
    return m
