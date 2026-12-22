"""UmKA-1 (RS40S; smallsat batch, 22 Dec 2026): a 3U CubeSat of the Russian Space-Pi (Space-pi) school programme, built on Sputnix's
OrbiCraft-Pro 3U platform with a small telescope for sky imaging (NORAD 57172, launched 27 Jun 2023 on Soyuz-2.1b / Fregat from
Vostochny), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT UMKA-1 (written down before building, and read off the operator's photograph of the flight-type craft):
  1. a 3U CubeSat with black anodised rails and spring plungers at the rail ends;
  2. on each long face body-mounted cells on green-edged boards: three boards per face, each a 2 x 4 grid of cells (one cut short by
     a gap at the payload end);
  3. at the payload end a bare machined-aluminium bay about 0.6U long, out of whose end face a GOLD square telescope box with a black
     round lens hood stands about 8 cm proud of the rails;
  4. on the side of the gold box a gold-plated board carrying a white square GNSS patch;
  5. a gold tape antenna folded diagonally across one face (deployed in orbit; drawn folded as photographed, the in-orbit form is not
     published).
Pictures, looked at only (Space-Pi / Sputnix, rights as stated by the site; nothing traced, nothing shipped): the photograph
'umka_ff21cdb151.jpg' on the Space-Pi project page https://en.spacepi.space/satellites/um-ka-1/ (read 22 Dec 2026).
Sizes: 3U, 3 kg, 0.3 x 0.1 m: GCAT satcat.tsv row S57172 ('UmKA-1', alias RS40S, 'Cubesat 3U', maker SPUT, read 22 Dec 2026); the 3U
outer size 100 x 100 x 340.5 mm is the CubeSat standard (Cal Poly CubeSat Design Specification rev. 14); the telescope (Leptonar-20955K
and a PlayerOne Saturn-C camera) from the SatNOGS/LibreSpace community thread 'UmKA-1 telescope satellite mission' (read 22 Dec 2026).
WHAT IS OURS: the telescope box's size (64 mm square, 80 mm proud) and hood, the bay's length, the cell boards' exact sizes, the patch
size, the tape antenna's line.
Metres, the app's axes: the long axis is Y with the telescope end on -Y (its attitude in orbit is not published); cell faces on +/-X
and +/-Z.
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "umka-1"
KIND = "built-from-dimensions"

RAIL = "#1E2024"      # black anodised rails
ALU = "#BFC4CA"       # machined bay and end plates
CELL = "#1B2438"      # cells
PCB = "#8E9A52"       # the boards' green-olive edge
GOLD = "#C6A04C"      # telescope box, patch board, tape
BLACK = "#101114"     # lens hood
WHITE = "#E6E3DA"     # GNSS patch
PLUNGER = "#D2D5D9"

S = 0.100             # cross-section
L = 0.3405            # length
BAY = 0.065           # bare bay at the -Y end
TEL = 0.064           # telescope box side
TEL_OUT = 0.080       # how far the box stands out of the end face


def frame(m):
    r = 0.0085
    rails = [lib.box((sx * (S / 2 - r / 2), 0, sz * (S / 2 - r / 2)), (r, L, r)) for sx in (-1, 1) for sz in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))
    # the structure under the panels: four side faces just inside the rails, the end plates
    m.add("core", "body", RAIL, lib.box((0, BAY / 2, 0), (S - 0.02, L - BAY, S - 0.02), faces="xXYzZ"))
    m.add("bay", "body", ALU, lib.box((0, -L / 2 + BAY / 2, 0), (S - 0.018, BAY, S - 0.018), faces="xXyzZ"))
    pl = [lib.frustum((sx * (S / 2 - 0.004), sy * L / 2, sz * (S / 2 - 0.004)), (sx * (S / 2 - 0.004), sy * (L / 2 + 0.012), sz * (S / 2 - 0.004)), 0.003, 0.003, 8)
          for sx in (-1, 1) for sz in (-1, 1) for sy in (-1, 1) if sx * sz > 0]
    m.add("plungers", "body", PLUNGER, lib.merge(pl))


def cells(m):
    """Three boards per long face, each 2 x 4 cells, on the part of the face between the rails outside the bay."""
    span = L - BAY - 0.01
    yc0 = -L / 2 + BAY + 0.005
    bw = (span - 2 * 0.006) / 3
    for n, u in ((V(1, 0, 0), V(0, 0, -1)), (V(-1, 0, 0), V(0, 0, 1)), (V(0, 0, 1), V(1, 0, 0)), (V(0, 0, -1), V(-1, 0, 0))):
        v = V(0, 1, 0)
        if np.dot(np.cross(u, v), n) < 0:
            u = -u
        for k in range(3):
            yc = yc0 + bw / 2 + k * (bw + 0.006)
            c = n * (S / 2 - 0.0025) + V(0, yc, 0)
            for role, col, mesh in lib.cell_panel(c, u, v, S - 0.02, bw, (2, 4), 0.0025, PCB, cell_col=CELL, thick=0.003,
                                                  back_col=PCB, border=0.004, flush=True):
                m.add("cell-board", role, col, mesh)


def telescope(m):
    y0 = -L / 2
    cx, cz = 0.006, -0.004
    m.add("tel-box", "body", GOLD, lib.box((cx, y0 - TEL_OUT / 2 + 0.01, cz), (TEL, TEL_OUT + 0.02, TEL)))
    m.add("hood", "body", BLACK, lib.frustum((cx, y0 - TEL_OUT + 0.012, cz), (cx, y0 - TEL_OUT - 0.008, cz), 0.026, 0.026, 18, caps=False))
    m.add("lens", "body", BLACK, lib.disc((cx, y0 - TEL_OUT - 0.008, cz), (0, -1, 0), 0.026, 18))
    # the gold board with the white GNSS patch on the box's +X side
    xb = cx + TEL / 2
    m.add("patch-board", "body", GOLD, lib.box((xb + 0.002, y0 - 0.035, cz), (0.004, 0.06, TEL + 0.01)))
    m.add("gnss-patch", "body", WHITE, lib.box((xb + 0.0015, y0 - 0.035, cz + 0.004), (0.015, 0.025, 0.025)))


def tape(m):
    """The folded tape antenna running diagonally over the -X face near the far (+Y) end."""
    x = -S / 2 - 0.0015
    a, b = V(x, L / 2 - 0.09, S / 2 - 0.01), V(x, L / 2 - 0.01, -S / 2 + 0.01)
    m.add("tape", "body", GOLD, lib.rod(a, b, 0.0012, 4))


def build():
    m = Model("umka-1")
    frame(m)
    cells(m)
    telescope(m)
    tape(m)
    return m
