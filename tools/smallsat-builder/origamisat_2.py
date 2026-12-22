"""OrigamiSat-2 (smallsat batch 10, brief 6, 22 Dec 2026): the 3U CubeSat of the Institute of Science Tokyo (formerly Tokyo Tech; Sakamoto laboratory) that
unfolds a 50 x 50 cm two-layer origami membrane, half of it a 5.8 GHz reflectarray antenna, on shape-memory booms, and stands on a 1 m gravity-gradient
mast; launched 2026 (GCAT 2026-088D, 'Cubesat 3U', 'Box+boom+sail', span 1.3 m), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT ORIGAMISAT-2 (written down before building, read off the team's render and test photographs):
  1. a 3U CubeSat, silver frame, dark cells on its sides, and on one side a green printed patch-array (the beam-tilting primary radiator) under a small
     camera eye;
  2. at one end, square across the body's axis, a big gold textile membrane folded flat in the flasher pattern: four diagonal booms out to black corner
     tips, the fold lines running in a herringbone between them;
  3. on the membrane's far side, on the body's axis, the 1 m mast with a grey tip box (the 'cap lid');
  4. two thin copper tape antennas out of the body's other end.
Pictures, looked at only (nothing traced, nothing shipped): JAXA CubeSat launch-opportunity briefing 2024, presentation 8-4 (K. Sakamoto et al., Tokyo
Tech, aerospacebiz.jaxa.jp/expansion/cubesatlv2024/pdf/8-4.pdf) page 2 (the render of OrigamiSat-2 deployed, and the four photographs of the membrane
deploying on the ground); the Institute of Science Tokyo / EurekAlert! release of Apr 2026 ('Researchers develop and test a 5.8-GHz origami reflectarray
for CubeSat communications', the infographic: 'Deployed state in space', 50 cm x 50 cm, cap lid, extendable mast; credit Institute of Science Tokyo).
All rights reserved.
Sizes: 3U, 10 x 10 x 34 cm, the antenna 64 g stowing in 10 x 10 x 6 cm (Science Tokyo release, Apr 2026); 4 kg, the 50 cm x 50 cm two-layer membrane, of which
50 x 20 cm is the reflectarray and the rest a thin-film solar-cell deployment experiment, the 300 g deployable stowing in 1U (JAXA 8-4, page 1); the
'1-m length deployable gravity gradient mast' (IAC-24 C2.2.3 abstract, iafastro.directory); GCAT (J. McDowell, read 22 Dec 2026): 4 kg, span 1.3 m.
WHAT IS OURS: the gap between the body end and the membrane (10 mm), the fold-line pattern (a herringbone of five lines a quadrant, read off the render),
which strip of the membrane is the reflectarray (the half toward +Y), the cell layout, the tip box's size (6 x 6 x 4 cm), the tape antennas' lengths
(0.5 and 0.2 m, as the render shows them against the 50 cm membrane).
Metres, the app's axes: the long axis Z, the body's free end (tape antennas) on +Z (Earth), the membrane square in the X-Y plane at the -Z end, its
reflectarray face toward +Z (toward the radiator and the Earth), the mast on to -Z (zenith: gravity gradient).
FITS: ORIGAMISAT-2 (68795). Does NOT fit OrigamiSat-1 (FO-98, 2019: a 1 x 1 m single-layer membrane on a different 3U).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "origamisat-2"

SILVER = "#BFC3C8"
CELL = "#191B2A"
PCB = "#3E8A4A"        # the green radiator board
PATCH = "#D2A048"      # its copper patches
GOLD = "#B99A52"       # the textile membrane
GOLD_RA = "#D7B45A"    # the reflectarray strip, brighter
FOLD = "#6B5A30"       # fold lines
BOOM = "#202226"
MAST = "#3A3D43"
TIPBOX = "#C9CCD0"
COPPER = "#B5542E"
GLASS = "#1E2A3E"

BX, BY, BZ = 0.100, 0.100, 0.3405
RW = 0.0085
S = 0.50               # membrane side
ZM = -BZ / 2 - 0.010   # membrane plane


def body(m):
    m.add("ends", "body", SILVER, lib.box((0, 0, 0), (BX - 0.004, BY - 0.004, BZ), faces="zZ"))
    for n in (V(1, 0, 0), V(-1, 0, 0), V(0, 1, 0), V(0, -1, 0)):
        t = np.cross(V(0, 0, 1), n)
        u, v = V(0, 0, 1), (t if np.dot(np.cross(V(0, 0, 1), t), n) > 0 else -t)
        c = n * (BX / 2 - 0.002)
        if n[1] < -0.5:
            # the radiator face (-Y): silver plate, the green board low (toward +Z), its patches 4 mm proud, the camera eye high
            m.add("rad-plate", "body", SILVER, lib.grid(c, u, v, BZ - 0.006, BX - 2 * RW))
            m.add("rad-board", "body", PCB, lib.box(c + n * 0.002 + V(0, 0, 0.07), (0.060, 0.004, 0.110)))
            pt = [lib.box(c + n * 0.006 + V(dx, 0, 0.07 + dz), (0.010, 0.004, 0.010)) for dx in (-0.015, 0.015) for dz in (-0.04, -0.013, 0.013, 0.04)]
            m.add("rad-patches", "body", PATCH, lib.merge(pt))
            m.add("eye-ring", "body", BOOM, lib.frustum(c + V(0, 0, -0.08), c + V(0, 0, -0.08) + n * 0.008, 0.014, 0.012, 16))
            m.add("eye", "body", GLASS, lib.frustum(c + V(0, 0, -0.08) + n * 0.006, c + V(0, 0, -0.08) + n * 0.012, 0.008, 0.008, 16))
            continue
        cm, gm = lib.tiled_face(c, u, v, BZ - 0.006, BX - 2 * RW, (6, 2), 0.004, border=0.005)
        m.add("cells", "solar-panel", CELL, cm)
        m.add("board", "body", SILVER, gm)
    rails = [lib.box((sx * (BX / 2 - RW / 2), sy * (BY / 2 - RW / 2), 0), (RW, RW, BZ + 0.010)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", SILVER, lib.merge(rails))
    # the stowage canister at the -Z end, between body and membrane
    m.add("canister", "body", BOOM, lib.box((0, 0, -BZ / 2 - 0.005), (0.07, 0.07, 0.010), faces="xXyY"))


def membrane(m):
    """The 50 x 50 cm membrane in the plane z = ZM: two-sided, the reflectarray strip (50 x 20 cm, +Y side) brighter on the front, the rest gold;
    fold lines 6 mm in front of it, booms 10 mm behind it."""
    yr0 = S / 2 - 0.20
    front = [lib.grid((0, (-S / 2 + yr0) / 2, ZM), (1, 0, 0), (0, 1, 0), S, yr0 + S / 2, 6, 6)]
    m.add("membrane", "body", GOLD, lib.merge(front))
    m.add("reflectarray", "body", GOLD_RA, lib.grid((0, (yr0 + S / 2) / 2, ZM), (1, 0, 0), (0, 1, 0), S, S / 2 - yr0, 6, 3))
    m.add("membrane-back", "body", "#8E7A46", lib.grid((0, 0, ZM), (0, 1, 0), (1, 0, 0), S, S, 6, 6))
    # fold lines on the front (+Z side): in each quadrant five lines parallel to one diagonal, turned with the quadrant (a herringbone)
    zf = ZM + 0.006
    lines = []
    h = S / 2
    for q in range(4):
        a = math.radians(90 * q)
        R = np.array([[math.cos(a), -math.sin(a), 0], [math.sin(a), math.cos(a), 0], [0, 0, 1]])
        # quadrant toward +X: the triangle (0,0), (h,-h), (h,h); lines parallel to the (0,0)-(h,h) diagonal, from the other diagonal to the edge x = h
        for k in range(1, 6):
            t = k / 6
            p0 = np.array([h * t, -h * t, 0.0])
            p1 = np.array([h, -h * t + (h - h * t), 0.0])
            lines.append(lib.rod(R @ p0 + V(0, 0, zf), R @ p1 + V(0, 0, zf), 0.0012, 4))
    m.add("folds", "body", FOLD, lib.merge(lines))
    # the booms: four diagonals on the back, black tips at the corners
    zb = ZM - 0.010
    booms, tips = [], []
    for k in range(4):
        a = math.radians(45 + 90 * k)
        d = V(math.cos(a), math.sin(a), 0)
        L = h * math.sqrt(2)
        booms.append(lib.rod(V(0, 0, zb) + d * 0.03, V(0, 0, zb) + d * L, 0.004, 6))
        tips.append(lib.box(V(0, 0, zb) + d * L, (0.016, 0.016, 0.030)))
    m.add("booms", "body", BOOM, lib.merge(booms))
    m.add("boom-tips", "body", BOOM, lib.merge(tips))
    m.add("boom-hub", "body", BOOM, lib.box((0, 0, zb - 0.002), (0.06, 0.06, 0.008)))


def mast(m):
    z0 = ZM - 0.016
    m.add("mast", "body", MAST, lib.rod((0, 0, z0), (0, 0, z0 - 1.0), 0.008, 10))
    zt = z0 - 1.0
    m.add("tip-box", "body", TIPBOX, lib.box((0, 0, zt - 0.02), (0.06, 0.06, 0.04)))
    m.add("tip-ears", "body", TIPBOX, lib.merge([lib.box((0, 0, zt - 0.02), (0.085, 0.022, 0.03)), lib.box((0, 0, zt - 0.02), (0.022, 0.085, 0.03))]))


def tapes(m):
    z = BZ / 2
    t = [lib.rod(V(0.045, 0.02, z - 0.01), V(0.045 + 0.50, 0.02 + 0.02, z - 0.01), 0.0013, 4),
         lib.rod(V(0.0, -0.045, z + 0.005), V(0.02, -0.045 - 0.06, z + 0.19), 0.0013, 4)]
    m.add("tape-antennas", "body", COPPER, lib.merge(t))


def build():
    m = Model("origamisat-2")
    body(m)
    membrane(m)
    mast(m)
    tapes(m)
    return m
