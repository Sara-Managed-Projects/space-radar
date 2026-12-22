"""TechnoSat (TUBSAT-12; smallsat batch, 22 Dec 2026): TU Berlin's 18 to 20 kg technology-demonstration satellite, the first flight of the TUBiX20 bus,
launched 14 Jul 2017 on a Soyuz-2.1a / Fregat from Baikonur with Kanopus-V-IK (GCAT 2017-042E, NORAD 42829), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT TECHNOSAT (written down before building, read off TU Berlin's flight-model render and two photographs of the flight model):
  1. a squat regular octagonal prism of bare machined aluminium, about half as tall as it is wide;
  2. every side face carries two body-mounted cell panels, one above the other, split by a silver belt round the middle; the panels have gold
     (PCB) borders and 2 x 3 dark cells with clipped corners, small orange triangles where the corners meet;
  3. one side face is bare aluminium in its upper half, with a black, slanted conical baffle (the camera / star-sensor hood) and a slot;
  4. four thin black UHF whips standing out from the belt;
  5. on the top deck two small cell panels near opposite edges, a salmon-coloured window, a dark central opening and small brackets; a smaller
     square adapter plate under the bottom.
References, looked at only (nothing traced or shipped): DLR image gallery 2017/3, all credited 'TU Berlin', no licence stated: 'The TechnoSat flight model'
(render, 27573), 'Tests on the TechnoSat flight model' (thermal-vacuum chamber photograph, DLR Berlin, 27519) and 'The TechnoSat team' (flight and engineering
models, 27518), dlr.de, read 22 Dec 2026. Text: TU Berlin's past-projects page (tu.berlin/en/go176983) and German Wikipedia 'TechnoSat'.
Sizes: 'about 305 x 465 x 465 mm without antennas' and about 20 kg: TU Berlin's past-projects page and German Wikipedia (read 22 Dec 2026); 'the octagonal
prism structure ... about 465 x 465 x 305 mm' is also in Wang et al., 'Laser ranging to TechnoSat', ILRS workshop 2018 (Session 6 paper, ilrs.cddis.eosdis.
nasa.gov). GCAT (J. McDowell, read 22 Dec 2026): 18 kg, TUBiX20 bus, 0.3 m long, 0.45 m across. Seventeen solar panels and 14 retroreflectors of 10 mm:
TU Berlin's TUBiX20 paper abstract (IAC-18-B4.6A.4) and Wang et al. 2018.
WHAT IS OURS: 465 mm read as across the flats of a regular octagon (each face 0.193 m, two cell columns as the render shows), the row and belt heights
(from the render's proportions), which face is the camera face, the whips' length (0.22 m) and droop, the retroreflectors' places on the belt, the top
deck's layout (from the render), and which end faces the Earth: we put the top deck at -Z and the adapter at +Z.
Metres, the app's axes: octagon axis Z, top deck -Z, adapter plate +Z, the camera face +X.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
from aprizesat import flat_face, clipped_cell, ring  # noqa: E402  (the shared flush cell-face helpers)

FILE = "technosat"

ALU = "#C8CCD1"         # machined aluminium structure
ALU_D = "#979DA5"       # adapter, brackets
GOLD = "#B8923C"        # panel PCB borders
CELL = "#2B2027"        # the dark (plum-black) cells
ORANGE = "#D9772F"      # substrate showing at the clipped corners
BLACK = "#16171A"       # whips, baffle, central opening
WINDOW = "#E08A72"      # the salmon window on the top deck
GLASS = "#3A4660"       # retroreflectors

AF = 0.465              # across the flats
FW = AF * math.tan(math.pi / 8)   # one face, 0.193 m
Z0, Z1 = -0.1525, 0.1325          # top deck, bottom of the octagon
ROW_H, BELT = 0.124, 0.029
ZU = Z0 + 0.004 + ROW_H / 2       # centre of the upper row
ZB = Z0 + 0.004 + ROW_H + BELT / 2  # centre of the belt
ZL = ZB + BELT / 2 + ROW_H / 2    # centre of the lower row
PW = 0.180              # panel width
PT = 0.006              # panel stands this far proud of the face
CW, CH, CG = 0.082, 0.036, 0.004  # one cell, gap
CAM_FACE = 0


def face_frame(k):
    a = k * math.pi / 4
    n = V(math.cos(a), math.sin(a), 0)
    v = V(0, 0, -1)                   # up on the face = toward the top deck
    u = np.cross(v, n)
    return n, u, v


def panel(c, u, v, n, cols, rows, cw, ch, w, h, bits):
    """A board standing PT proud (its box without the front face), the front one plane: clipped cells, orange corners, gold border."""
    R = np.column_stack([u, v, n])
    bits["board"].append(lib.box(c - n * PT / 2, (w, h, PT), R, faces="xXyYz"))
    rects = []
    for i in range(cols):
        for j in range(rows):
            x = (i - (cols - 1) / 2) * (cw + CG)
            y = (j - (rows - 1) / 2) * (ch + CG)
            rects.append((x - cw / 2, x + cw / 2, y - ch / 2, y + ch / 2, "cell"))
            clipped_cell(c + u * x + v * y, u, v, cw, ch, 0.007, bits["cells"], bits["orange"])
    for kind, ms in flat_face(c, u, v, w / 2, h / 2, rects).items():
        bits["gold"] += ms


def body(m):
    m.add("octagon", "body", ALU, lib.prism((0, 0, Z0), (0, 0, 1), 8, AF, Z1 - Z0, start=(1, 0, 0)))
    bits = {"board": [], "cells": [], "orange": [], "gold": []}
    for k in range(8):
        n, u, v = face_frame(k)
        for zc in (ZU, ZL):
            if k == CAM_FACE and zc == ZU:
                continue
            c = n * (AF / 2 + PT) + V(0, 0, zc)
            panel(c, u, v, n, 2, 3, CW, CH, PW, ROW_H, bits)
    # the top deck (-Z): two small panels near opposite edges (2 x 2 long cells)
    nt, ut = V(0, 0, -1), V(1, 0, 0)
    vt = np.cross(nt, ut)
    for y in (-0.135, 0.135):
        c = V(0, y, Z0 - PT)
        panel(c, ut, vt, nt, 2, 2, 0.088, 0.03, 0.19, 0.074, bits)
    m.add("boards", "body", GOLD, lib.merge(bits["board"]))
    m.add("cells", "solar-panel", CELL, lib.merge(bits["cells"]))
    m.add("cell-corners", "body", ORANGE, lib.merge(bits["orange"]))
    m.add("cell-borders", "body", GOLD, lib.merge(bits["gold"]))


def details(m):
    """The camera face, the belt's sensors and retroreflectors, the top deck's window, opening and brackets, the adapter."""
    n, u, v = face_frame(CAM_FACE)
    fc = n * (AF / 2) + V(0, 0, ZU)
    d = lib.unit(n * 0.8 + V(0, 0, -0.45) + u * 0.25)
    a = fc + u * 0.03
    blk = [lib.frustum(a - d * 0.004, a + d * 0.045, 0.026, 0.03, 18, open_top=True),
           lib.box(fc - u * 0.05 + n * 0.004 + V(0, 0, -0.02), (0.008, 0.014, 0.045), np.column_stack([n, u, np.cross(n, u)]))]
    m.add("baffle", "body", BLACK, lib.merge(blk))
    m.add("baffle-eye", "body", GLASS, lib.disc(a + d * 0.03, d, 0.02, 16))
    # belt: small dark sensor blocks and retroreflectors on every other face, raised clear of the belt
    sens, retro = [], []
    for k in range(8):
        n, u, v = face_frame(k)
        c = n * (AF / 2) + V(0, 0, ZB)
        R = np.column_stack([u, np.cross(n, u), n])
        if k % 2 == 0:
            sens.append(lib.box(c + n * 0.004 + u * 0.05, (0.04, 0.014, 0.008), R))
        else:
            retro.append(lib.frustum(c - u * 0.06, c - u * 0.06 + n * 0.006, 0.006, 0.006, 8))
            retro.append(lib.frustum(c + u * 0.06, c + u * 0.06 + n * 0.006, 0.006, 0.006, 8))
    m.add("belt-sensors", "body", ALU_D, lib.merge(sens))
    m.add("retroreflectors", "body", GLASS, lib.merge(retro))
    # whips: four, from the belt of the diagonal faces, radial with a little droop
    whips, bases = [], []
    for k in (1, 3, 5, 7):
        n, u, v = face_frame(k)
        p0 = n * (AF / 2) + V(0, 0, ZB)
        dd = lib.unit(n + V(0, 0, 0.18))
        bases.append(lib.frustum(p0 - dd * 0.004, p0 + dd * 0.032, 0.007, 0.005, 10))
        whips.append(lib.rod(p0 + dd * 0.03, p0 + dd * 0.25, 0.0022, 6))
    m.add("whips", "body", BLACK, lib.merge(whips + bases))
    # top deck: salmon window, dark opening, brackets
    m.add("window", "body", WINDOW, lib.box((-0.115, 0.04, Z0 - 0.006), (0.06, 0.036, 0.008)))
    m.add("window-rim", "body", ALU_D, lib.box((-0.115, 0.04, Z0 - 0.002), (0.072, 0.048, 0.004), faces="xXyYz"))
    m.add("opening", "body", BLACK, lib.frustum((0, 0, Z0 + 0.002), (0, 0, Z0 - 0.005), 0.014, 0.014, 14))
    br = [lib.box((x, y, Z0 - 0.008), s) for x, y, s in ((0.13, 0.05, (0.03, 0.02, 0.016)), (0.15, 0.03, (0.02, 0.012, 0.01)),
                                                       (-0.14, -0.06, (0.04, 0.014, 0.012)), (0.05, -0.07, (0.03, 0.03, 0.012)))]
    m.add("brackets", "body", ALU_D, lib.merge(br))
    # adapter plate under the bottom (+Z): a square, smaller than the octagon
    m.add("adapter", "body", ALU_D, lib.box((0, 0, Z1 + 0.01), (0.30, 0.30, 0.02)))


def build():
    m = Model("technosat")
    body(m)
    details(m)
    return m
