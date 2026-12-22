"""MONOLITH (smallsat batch 6, 22 Dec 2026): the US Space Force Space Test Program's STP-27RM, an Air Force Research Laboratory experiment built by
the Space Dynamics Laboratory (Utah State University), launched 29 Jul 2021 on Rocket Lab's Electron 'It's a Little Chile Up Here' (GCAT
2021-068A, NORAD 49052). On the part library of tools/stage-builder/lib.py, with the face helpers of tools/smallsat-builder/canx_2.py.

ILLUSTRATIVE: a 12U CubeSat with a deployed sensor on a truss. No picture of Monolith was found (searches of SDL's media pages and the news
coverage gave only the launch photograph), so this is an honest form at the published size, not a likeness.
WHAT THE SOURCES SAY, AND WE DRAW:
  1. the experiment asks whether a 6U (2x3x1) or 12U (2x3x2) bus can carry 'a large deployable sensor' installed in one of its 2x3x1 side
     faces, the sensor being a large share of the craft's mass (SpaceNews and C4ISRNet, 29 Jul 2021); GCAT reads it as 'Cubesat 12U?', 20 kg '?',
     'Box+truss';
  2. so: a 12U box (226.3 x 226.3 x 366 mm), a lattice truss standing out of one 2 x 3 face, and a heavy sensor head at its end.
Sources (facts only, read 2026-12-22): C4ISRNet / Defense News, 'Space Force launches small satellite to test new sensor possibilities' (N. Strout,
2021-07-29; 6U 10 x 20 x 30 cm, 12U 20 x 20 x 30 cm, deployable weather sensors, built by SDL, Electron); SpaceNews (2021-07-29, same facts);
GCAT (planet4589.org): 20 kg '?', length 0.3 '?', diameter 0.2, span 0.3 '?', 'Box+truss', maker AFRL. Size: CubeSat Design Specification rev. 14.1.
WHAT IS OURS: everything about the look -- the truss (four longerons, 0.26 m long, 0.14 m square, battens and diagonals), the sensor head (a
0.20 m square white box with a dark round aperture), the body-mounted cells on the other faces, the small fittings and all colours.
Metres, the app's axes: the sensor (Earth) side +Z, the body's long axis along Y, the 2 x 3 faces +-Z and +-X; cells on +-X, -Z and the ends.
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
import canx_2  # noqa: E402,F401  (puts tools/cubesat-builder on the path)
import cube  # noqa: E402

FILE = "monolith"

FRAME = "#3A3F48"
RAIL = cube.RAIL
CELL = "#1F3366"
BOARD = "#454B55"
PLATE = "#C9CDD3"
TRUSS = "#2B2E35"       # composite tubes
JOINT = "#9EA5AF"
WHITE = "#E3E5E8"       # the sensor head's white paint
DARK = "#1C1E24"
GOLD = "#C9A24A"


def face_cells(m, c, n, u, su, sv, cells, name):
    n, u = V(n), V(u)
    v = np.cross(n, u)
    cm, gm = lib.tiled_face(c, u, v, su, sv, cells, 0.004, border=0.006)
    m.add(name + "-cells", "solar-panel", CELL, cm)
    m.add(name + "-board", "body", BOARD, gm)


def build():
    X, Y, Z = 0.2263, 0.366, 0.2263
    RW = cube.RW
    m = Model("monolith")
    m.add("frame", "body", FRAME, lib.box((0, 0, 0), (X - 0.02, Y - 0.02, Z - 0.02)))
    for ex in (-1, 1):
        for ez in (-1, 1):
            m.add("rail", "body", RAIL, lib.box((ex * (X / 2 - RW / 2), 0, ez * (Z / 2 - RW / 2)), (RW, Y + 0.004, RW)))
    L = 0.002
    # cells: +-X and -Z (the 2 x 3 faces), the two ends (2 x 2)
    for s in (-1, 1):
        face_cells(m, V(s * (X / 2 + L), 0, 0), (s, 0, 0), (0, 1, 0), Y - 2 * RW, Z - 2 * RW, (8, 4), "side")
        face_cells(m, V(0, s * (Y / 2 + L), 0), (0, s, 0), (1, 0, 0), X - 2 * RW, Z - 2 * RW, (4, 4), "end")
    face_cells(m, V(0, 0, -(Z / 2 + L)), (0, 0, -1), (0, 1, 0), Y - 2 * RW, X - 2 * RW, (8, 4), "zenith")
    # the sensor face (+Z): a plain plate, the truss's base frame, a GPS patch and a star tracker
    zf = Z / 2 + L
    m.add("sensor-face", "body", PLATE, lib.grid((0, 0, zf), (1, 0, 0), (0, 1, 0), X - 2 * RW, Y - 2 * RW))
    m.add("gps-patch", "body", GOLD, lib.box((0.07, 0.14, zf + 0.002), (0.035, 0.035, 0.008)))
    m.add("star-tracker", "body", DARK, lib.frustum((-0.07, 0.14, zf - 0.001), (-0.07, 0.14, zf + 0.03), 0.018, 0.024, 12, caps=False))
    m.add("st-base", "body", JOINT, lib.box((-0.07, 0.14, zf + 0.002), (0.05, 0.05, 0.008)))
    # the truss: four longerons from a 0.14 m square base to the head, battens every quarter, one diagonal a bay a side
    H, A = 0.26, 0.07
    z0 = zf
    corners = [V(sx * A, sy * A, 0) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    tubes, joints = [], []
    for c in corners:
        tubes.append(lib.rod(c + V(0, 0, z0 + 0.004), c + V(0, 0, z0 + H), 0.004, 6))
    nb = 4
    for k in range(nb + 1):
        z = z0 + H * k / nb
        for i in range(4):
            a, b = corners[i] + V(0, 0, z), corners[(i + 1) % 4] + V(0, 0, z)
            if 0 < k < nb:
                tubes.append(lib.rod(a, b, 0.0025, 4))
            joints.append(lib.box(a, (0.012, 0.012, 0.012)))
        if k < nb:
            for i in range(4):
                a = corners[i] + V(0, 0, z)
                b = corners[(i + 1) % 4] + V(0, 0, z + H / nb)
                tubes.append(lib.rod(a, b, 0.002, 4))
    m.add("truss", "body", TRUSS, lib.merge(tubes))
    m.add("truss-joints", "body", JOINT, lib.merge(joints))
    m.add("truss-base", "body", JOINT, lib.box((0, 0, z0 + 0.002), (2 * A + 0.03, 2 * A + 0.03, 0.008)))
    # the sensor head: a white box, a dark aperture ring and its face, on the truss's end
    zh = z0 + H + 0.006
    m.add("head", "body", WHITE, lib.box((0, 0, zh + 0.04), (0.20, 0.20, 0.08)))
    m.add("aperture-ring", "body", JOINT, lib.frustum((0, 0, zh + 0.078), (0, 0, zh + 0.092), 0.085, 0.085, 28))
    m.add("aperture", "body", DARK, lib.frustum((0, 0, zh + 0.085), (0, 0, zh + 0.097), 0.075, 0.075, 28))
    return m
