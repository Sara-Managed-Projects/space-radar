"""RISING-2 / Raijin-2 (smallsat batch, 22 Dec 2026): Tohoku University's and Hokkaido University's 50 kg-class microsatellite for sprite and
cumulonimbus observation and 5 m Earth imaging (NORAD 39769, COSPAR 2014-029D, launched 24 May 2014 on H-IIA F24 with ALOS-2), on the part
library of tools/stage-builder/lib.py.

WHAT MAKES IT RISING-2 (written down before building, read off the two photographs below):
  1. a plain box, a little wider than it is tall, with bare aluminium corner rails and bright yellow faces;
  2. on each side face two big blocks of dark solar cells side by side, a yellow stripe between them;
  3. on the top face a bare aluminium deck with a big round disc mechanism in the middle, a short cylinder and a small box beside it, a small
     blue square window, and a strip of cells along each of two opposite edges;
  4. underneath, the black separation interface; no deployed panels and no long antennas.
Pictures looked at (nothing traced, nothing shipped): the flight unit on ALOS-2 before launch, 'RISING-2 launched on May 24, 2014' (credit JAXA,
on Tohoku University Space Robotics Laboratory's lab sheet https://www.mech.tohoku.ac.jp/labviewer/img/lab/pdf/4060_yoshida_e.pdf, all rights
reserved), and the front view on its stand, 'the outside of Raijin-2' (credit Tohoku University / Hokkaido University) in Mynavi News
17 Apr 2012, https://news.mynavi.jp/techplus/article/20120417-rising-2/ (all rights reserved). Both read 22 Dec 2026.
Sizes: '50-cm cube, about 43 kg', the High-Precision Telescope (Cassegrain, 100 mm aperture, 1000 mm focal length): J. Kurihara, Y. Takahashi,
Y. Sakamoto et al., 'HPT: A High Spatial Resolution Multispectral Sensor for Microsatellite Remote Sensing', Sensors 2018, 18(2), 619 (MDPI,
CC BY 4.0), section 2.1, https://www.mdpi.com/1424-8220/18/2/619 (read 22 Dec 2026); '500 mm x 500 mm x 500 mm, 43 kg': the Mynavi article above. GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026): 43 kg,
0.5 x 0.5 m, 'Box + Ant'.
WHAT IS OURS: the height. The front photograph shows a side face 0.77 as tall as it is wide, so we take 0.50 x 0.50 x 0.40 m (the 50 cm cube is
the envelope); which face looks at the Earth (we put the top deck, with the round disc we read as the telescope's aperture door, on +Z, and the
separation interface on -Z: not stated anywhere we read); the cell counts per block (4 x 5), the deck parts' sizes; GCAT's '+ Ant' antenna is not
seen in either photograph and is left out.
Metres, the app's axes: top deck (round disc) on +Z, separation interface on -Z, sides on +/-X and +/-Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "rising-2"

YELLOW = "#D8B524"      # the yellow faces
ALU = "#C3C7CB"         # corner rails, top deck, disc
ALU_D = "#8F959C"       # the disc's raised hub, small box
CELL = "#1C1E2A"        # dark cells
FRAME = "#B39421"       # the cell boards' edges (darker yellow)
BLUE = "#2D5D9C"        # the small blue window
DARK = "#202227"        # separation interface, patch

BX, BY, BZ = 0.50, 0.50, 0.40
RAIL = 0.02


def body(m):
    m.add("box", "body", YELLOW, lib.box((0, 0, 0), (BX - 0.004, BY - 0.004, BZ - 0.004)))
    rails = [lib.box((sx * (BX / 2 - RAIL / 2 + 0.003), sy * (BY / 2 - RAIL / 2 + 0.003), 0), (RAIL, RAIL, BZ + 0.004), faces="xXyY")
             for sx in (-1, 1) for sy in (-1, 1)]
    # rails round the top and bottom edges
    for z in (-1, 1):
        zc = z * (BZ / 2 - RAIL / 2 + 0.003)
        rails += [lib.box((0, sy * (BY / 2 - RAIL / 2 + 0.003), zc), (BX - 2 * RAIL + 0.012, RAIL, RAIL), faces="yYzZ") for sy in (-1, 1)]
        rails += [lib.box((sx * (BX / 2 - RAIL / 2 + 0.003), 0, zc), (RAIL, BY - 2 * RAIL + 0.012, RAIL), faces="xXzZ") for sx in (-1, 1)]
    m.add("rails", "body", ALU, lib.merge(rails))


def side_cells(m):
    """Two blocks of cells on each side face, a yellow stripe between them."""
    t = 0.006
    for n, u in ((V(1, 0, 0), V(0, 1, 0)), (V(-1, 0, 0), V(0, -1, 0)), (V(0, 1, 0), V(-1, 0, 0)), (V(0, -1, 0), V(1, 0, 0))):
        half = BX / 2 - 0.002
        v = np.cross(n, u)
        for k in (-1, 1):
            c = n * (half + t / 2) + u * (k * 0.105) + v * 0.0
            for role, col, mesh in lib.cell_panel(c, u, v, 0.18, 0.30, (4, 5), 0.004, FRAME, cell_col=CELL, thick=t, border=0.006, flush=True):
                m.add("cells", role, col, mesh)
    # a black square patch low on the +X face (the front photograph's small dark square)
    m.add("patch", "body", DARK, lib.box((BX / 2 + 0.003, -0.16, -0.165), (0.008, 0.035, 0.03)))


def top_deck(m):
    z = BZ / 2 - 0.002
    t = 0.006
    m.add("deck", "body", ALU, lib.box((0, 0.0, z + 0.004), (0.40, 0.25, 0.008)))
    # two strips of cells along the +/-Y edges of the top face
    for s in (-1, 1):
        for role, col, mesh in lib.cell_panel(V(0, s * 0.175, z + t / 2), V(1, 0, 0), V(0, 1, 0), 0.40, 0.08, (7, 1), 0.004, FRAME, cell_col=CELL,
                                             thick=t, border=0.006, flush=True):
            m.add("cells", role, col, mesh)
    zt = z + 0.008
    m.add("disc", "body", ALU, lib.frustum((0.02, 0.0, zt), (0.02, 0.0, zt + 0.03), 0.095, 0.092, 28))
    m.add("disc-hub", "body", ALU_D, lib.frustum((0.02, 0.0, zt + 0.03), (0.02, 0.0, zt + 0.045), 0.05, 0.045, 20))
    m.add("tracker", "body", ALU_D, lib.frustum((-0.14, 0.06, zt), (-0.14, 0.06, zt + 0.055), 0.035, 0.035, 16))
    m.add("tracker-eye", "body", DARK, lib.disc((-0.14, 0.06, zt + 0.059), (0, 0, 1), 0.026, 14))
    m.add("small-box", "body", ALU_D, lib.box((0.17, -0.07, zt + 0.02), (0.05, 0.045, 0.04)))
    m.add("window-frame", "body", DARK, lib.box((0.15, 0.085, zt + 0.004), (0.055, 0.045, 0.008)))
    m.add("window", "body", BLUE, lib.box((0.15, 0.085, zt + 0.0105), (0.045, 0.035, 0.005)))


def bottom(m):
    z = -BZ / 2 - 0.002
    m.add("sep-ring", "body", DARK, lib.merge([lib.frustum((0, 0, z), (0, 0, z - 0.035), 0.12, 0.12, 24, caps=False),
                                               lib.disc((0, 0, z - 0.035), (0, 0, -1), 0.12, 24, r_in=0.095)]))
    pads = [lib.box((sx * 0.19, sy * 0.19, z - 0.008), (0.05, 0.05, 0.016)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("pads", "body", ALU_D, lib.merge(pads))


def build():
    m = Model("rising-2")
    body(m)
    side_cells(m)
    top_deck(m)
    bottom(m)
    return m
