"""PCSat / Navy-OSCAR 44 (smallsat batch, 22 Dec 2026): the US Naval Academy's 10 kg amateur-radio (APRS) cube, launched 30 Sep 2001 on an Athena I from
Kodiak with Starshine 3 (GCAT 2001-043C, NORAD 26931), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT PCSAT (written down before building, read off the photographs):
  1. a bare 10-inch aluminium cube, no wings: each face a silver plate carrying four square solar-cell boards in a 2 x 2 field, the boards black with
     blue cell strings and bright bus bars, a silver cross of frame between them, screw heads at the board corners;
  2. long antennas cut from steel measuring tape: four yellow tapes (about half a metre) standing out and up from the top corners;
  3. four short tapes standing out sideways from the middle of the vertical edges, alternately white and black (the passive black/white
     solar-pressure spin vanes), each held in a small aluminium clamp;
  4. a plain aluminium bottom with the separation hardware (on Starshine 3's adapter at launch).
Photographs, looked at only (nothing traced or shipped): 'PCSat-1.jpg' (Wikimedia Commons, public domain, NASA: PCSat on its launch adapter in front of
Starshine 3, Kodiak 2001) and 'Bruninga-PCSat-Sept-2001.jpg' (Wikimedia Commons, public domain, US Navy: Bob Bruninga and midshipmen holding the flight
unit); the National Air and Space Museum's thermal/mass model A20040208000 (photographs NASM-SI-2004-51172 and NASM-A20040208000_AT_20210927_CU02,
airandspace.si.edu, Smithsonian: all rights reserved, looked at only).
Sizes: the bus 10 x 10 x 10 in (0.254 m) and the antennas, 'four at 6.5 in, four at 1 ft 7.5 in', made from measuring tape, are NASM's catalogue record of
the thermal/mass model (read 22 Dec 2026); GCAT (J. McDowell, planet4589.org, read 22 Dec 2026) gives 10 kg, 0.2 m, span 0.7 m, 'Box + Ant'.
WHAT IS OURS: which tape is which (NASM's long ones on the top corners and its short ones as the white/black spin vanes at mid-height, as the flight
photographs show them), the tapes' cant (35 degrees up from the face diagonal for the long ones, level for the vanes), the cell boards on the top face
(the model's top is bare electronics; the flight top is not seen in any photograph we found), the cell string count, the clamp sizes, and the bottom's
separation ring.
Metres, the app's axes: the top (long tapes) on -Z, the bottom with the separation ring on +Z (PCSat was not Earth-pointed: it spun), faces +/-X, +/-Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "pcsat"

ALU = "#C3C7CC"         # the bare aluminium cube and frame
ALU_D = "#8E949B"       # clamps, screw heads, separation ring
BOARD = "#15171C"       # the black cell boards
CELL = "#24407E"        # blue silicon cell strings
BAR = "#D4D6D8"         # the bright bus bars across the strings
TAPE = "#D9BE3E"        # yellow measuring tape
WHITE = "#ECECE6"       # the white spin vane
BLACK = "#1C1C1E"       # the black spin vane
BRASS = "#B08A3A"       # the gold resistor packs / connectors

S = 0.254               # the cube
H = S / 2
BD = 0.108              # one cell board, square
BT = 0.005              # its thickness (stands proud of the face)
LONG, SHORT = 0.495, 0.165
TW = 0.022              # tape width


def board(c, u, v, cells, bars):
    """One 2 x 2 field board: black board, the cell area cut into two columns of strings (each column a block, split by bus bars)."""
    n = np.cross(lib.unit(u), lib.unit(v))
    # front face: two blocks of cells (columns) separated by a bus bar gap, each block cut into 3 rows by bus bars (flush tiling)
    for role, col, mesh in lib.cell_panel(c + n * BT / 2, u, v, BD, BD, (2, 3), 0.005, BAR, cell_col=CELL, thick=BT, back_col=BOARD, border=0.007, flush=True):
        (cells if role == "solar-panel" else bars).append((role, col, mesh))


def faces(m):
    """The cube and its 2 x 2 boards on five faces; screw heads at the board corners."""
    m.add("cube", "body", ALU, lib.box((0, 0, 0), (S, S, S)))
    cells, rest, screws = [], [], []
    specs = [((1, 0, 0), (0, 1, 0), (0, 0, -1)), ((-1, 0, 0), (0, -1, 0), (0, 0, -1)),
             ((0, 1, 0), (-1, 0, 0), (0, 0, -1)), ((0, -1, 0), (1, 0, 0), (0, 0, -1)),
             ((0, 0, -1), (1, 0, 0), (0, 1, 0))]
    off = BD / 2 + 0.005
    for n, u, v in specs:
        n, u, v = V(n), V(u), V(v)
        if np.dot(np.cross(u, v), n) < 0:
            v = -v
        for a in (-1, 1):
            for b in (-1, 1):
                c = n * H + u * a * off + v * b * off
                board(c, u, v, cells, rest)
                for sa in (-1, 1):
                    for sb in (-1, 1):
                        q = c + u * sa * (BD / 2 + 0.004) + v * sb * (BD / 2 + 0.004) + n * BT
                        screws.append(lib.box(q + n * 0.001, (0.006, 0.006, 0.006)))
    for role, col, mesh in cells + rest:
        m.add("boards", role, col, mesh)
    m.add("screws", "body", ALU_D, lib.merge(screws))
    # corner rails: the frame's edges stand 3 mm proud of the faces
    rails = []
    for ax in range(3):
        for s1 in (-1, 1):
            for s2 in (-1, 1):
                c = [0, 0, 0]
                o = [i for i in range(3) if i != ax]
                c[o[0]], c[o[1]] = s1 * (H - 0.004), s2 * (H - 0.004)
                size = [0.014, 0.014, 0.014]
                size[ax] = S + 0.006
                rails.append(lib.box(c, size))
    m.add("rails", "body", ALU, lib.merge(rails))


def bottom(m):
    """The bottom (+Z): bare aluminium with a square interface plate, the separation ring and four small feet; gold resistor packs on the plate."""
    m.add("interface", "body", ALU_D, lib.box((0, 0, H + 0.004), (0.16, 0.16, 0.008)))
    m.add("sep-ring", "body", ALU_D, lib.frustum((0, 0, H + 0.008), (0, 0, H + 0.03), 0.06, 0.055, 20, open_top=True))
    m.add("sep-face", "body", BLACK, lib.disc((0, 0, H + 0.0305), (0, 0, 1), 0.045, 20))
    feet = [lib.box((sx * 0.1, sy * 0.1, H + 0.009), (0.018, 0.018, 0.018)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("feet", "body", ALU, lib.merge(feet))
    packs = [lib.box((x, y, H + 0.012), (0.03, 0.012, 0.008)) for x, y in ((-0.1, 0.0), (0.1, 0.0), (0.0, 0.1), (0.0, -0.1))]
    m.add("packs", "body", BRASS, lib.merge(packs))


def tape(a, d, L, w, curl=0.004):
    """A strip of measuring tape from a along d, width w, gently cupped (two thin slats at a shallow V across its width)."""
    d = lib.unit(d)
    side = lib.unit(np.cross(d, V(0, 0, 1))) if abs(d[2]) < 0.95 else V(1, 0, 0)
    nrm = np.cross(side, d)
    parts = []
    for s in (-1, 1):
        R = np.column_stack([d, side, nrm])
        c = a + d * L / 2 + side * s * w / 4 + nrm * curl / 2
        R2 = R @ lib.rot((1, 0, 0), s * 12)
        parts.append(lib.box(c, (L, w / 2, 0.0012), R2))
    return lib.merge(parts)


def antennas(m):
    """Four long yellow tapes from the top corners, out along the diagonals and 35 degrees up (-Z); four short vanes from the vertical edges at mid
    height, level, alternately white and black; an aluminium clamp at each root."""
    longs, whites, blacks, clamps = [], [], [], []
    el = math.radians(35)
    for k, (sx, sy) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))):
        diag = lib.unit(V(sx, sy, 0))
        root = V(sx * (H + 0.004), sy * (H + 0.004), -H - 0.004)
        d = diag * math.cos(el) + V(0, 0, -1) * math.sin(el)
        clamps.append(lib.box(root + diag * 0.006, (0.026, 0.026, 0.02), np.column_stack([diag, np.cross(V(0, 0, 1), diag), V(0, 0, 1)])))
        longs.append(tape(root + diag * 0.016 + d * 0.004, d, LONG, TW))
        root2 = V(sx * (H + 0.008), sy * (H + 0.008), 0.0)
        clamps.append(lib.box(root2 + diag * 0.004, (0.024, 0.036, 0.03), np.column_stack([diag, np.cross(V(0, 0, 1), diag), V(0, 0, 1)])))
        (whites if k % 2 == 0 else blacks).append(tape(root2 + diag * 0.010, diag, SHORT, TW * 1.2))
    m.add("tapes", "body", TAPE, lib.merge(longs))
    m.add("vane-white", "body", WHITE, lib.merge(whites))
    m.add("vane-black", "body", BLACK, lib.merge(blacks))
    m.add("clamps", "body", ALU_D, lib.merge(clamps))


def build():
    m = Model("pcsat")
    faces(m)
    bottom(m)
    antennas(m)
    return m
