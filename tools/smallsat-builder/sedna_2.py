"""Sedna (smallsat batch 10, brief 6, 22 Dec 2026): AAC Clyde Space's 4U maritime-data (AIS) CubeSats Sedna-1 (2024) and Sedna-2 (Transporter-12,
14 Jan 2025), built and operated by its US subsidiary AAC SpaceQuest (GCAT owner 'CLAAC', 'Cubesat 1x4U', 'Box'), on the part library of
tools/stage-builder/lib.py.

IDENTIFICATION: SEDNA-2 (63153) is AAC Clyde Space's Sedna-2: the company's own release lists it among its satellites in orbit ('Sedna-2 (in
commissioning)', 20 Oct 2025), nanosats.eu gives Sedna as 4U, AAC SpaceQuest, AIS, Sedna 2 on Transporter-12 with D-Orbit's ION.

WHAT MAKES IT SEDNA (written down before building, read off the clean-room photographs):
  1. a tall 4U stick with no wings, black anodised corner rails, every long face covered edge to edge by one column of eight wide dark cells (thin bright
     interconnect lines between them, small orange tabs at the top cells);
  2. bright machined aluminium end brackets at both ends, a salmon-coloured plate and a small black knob on the top end.
Pictures, looked at only (nothing traced, nothing shipped): nanosats.eu's Sedna page photographs 'Sedna-2.jpeg' (one flight unit standing on a bench, the
D-Orbit ION damping fixture behind) and 'Sedna-2_2.jpeg', 'Sedna.jpeg', 'Sedna_2.jpeg', 'Sedna_3.jpeg' (pairs of units on stands with the AAC SpaceQuest
team), all from AAC Clyde Space / AAC SpaceQuest; AAC Clyde Space's 'Sedna3_4_web.png' (two units, aac-clyde.space, Dec 2026). All rights reserved.
Sizes: 4U is nanosats.eu's and GCAT's ('Cubesat 1x4U', 10 kg?, 0.4 m long, 0.1 m across, read 22 Dec 2026); the body is four 1U pitches, 100 x 100 x 454 mm
(cube.py's '4u', ours: the specification does not draw a 4U).
WHAT IS OURS: the antennas. No photograph shows them deployed (they are stowed flush in every picture), so the AIS monopole (0.46 m, a quarter wave at
162 MHz, as SpaceQuest's AprizeSat carries) out of the top end and the two short UHF tapes are a guess at what an AIS CubeSat must carry; the end
brackets' height; the knob's and plate's sizes.
Metres, the app's axes: the long axis Z, the photographs' top end (plate, knob, monopole) on +Z, cell faces +/-X and +/-Y.
FITS: SEDNA-2 (63153) and Sedna-1 (2024-149, same build). Does NOT fit AAC's 8U Lusiada / EPIC craft (two units wide) or the 25 cm AprizeSat cubes.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "sedna"

CELL = "#1A1714"       # dark brown-black cells
LINE = "#8C8478"       # thin bright interconnect lines / board edge
RAIL = "#1B1C20"       # black rails
ALU = "#C4C8CD"        # end brackets
SALMON = "#E3A48A"
TAB = "#C9733A"        # orange tabs
DARK = "#24262B"
ROD = "#C3C6CA"

BX, BY, BZ = 0.100, 0.100, 0.454
RW = 0.0085
END = 0.022            # end bracket height


def faces(m):
    for n in (V(1, 0, 0), V(-1, 0, 0), V(0, 1, 0), V(0, -1, 0)):
        t = np.cross(V(0, 0, 1), n)
        u, v = V(0, 0, 1), (t if np.dot(np.cross(V(0, 0, 1), t), n) > 0 else -t)
        c = n * (BX / 2 - 0.002)
        cm, gm = lib.tiled_face(c, u, v, BZ - 2 * END, BX - 2 * RW, (8, 1), 0.003, border=0.003)
        m.add("cells", "solar-panel", CELL, cm)
        m.add("lines", "body", LINE, gm)
        tabs = [lib.box(c + n * 0.002 + u * (BZ / 2 - END - 0.012) + v * dv, (0.005 + abs(n[0]) * 0, 0.005, 0.005)) for dv in (-0.025, 0.0, 0.025)]
        m.add("tabs", "body", TAB, lib.merge(tabs))


def frame(m):
    # the end brackets: aluminium collars at each end, the full width, between the rails (their side faces flush with the cell planes but beside, not over, them)
    for s in (-1, 1):
        zc = s * (BZ / 2 - END / 2)
        m.add("bracket", "body", ALU, lib.box((0, 0, zc), (BX - 0.004, BY - 0.004, END)))
    rails = [lib.box((sx * (BX / 2 - RW / 2), sy * (BY / 2 - RW / 2), 0), (RW, RW, BZ + 0.010)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))
    # screw heads on the brackets, 4 mm proud
    sc = []
    for n in (V(1, 0, 0), V(-1, 0, 0), V(0, 1, 0), V(0, -1, 0)):
        t = np.abs(np.cross(V(0, 0, 1), n))
        for s in (-1, 1):
            for k in (-1, 1):
                p = n * (BX / 2 - 0.002) + t * (k * 0.022) + V(0, 0, s * (BZ / 2 - END / 2))
                sc.append(lib.frustum(p, p + n * 0.004, 0.0035, 0.0035, 8))
    m.add("screws", "body", DARK, lib.merge(sc))


def top(m):
    z = BZ / 2
    m.add("plate", "body", SALMON, lib.box((0.0, 0.010, z + 0.003), (0.040, 0.030, 0.006)))
    m.add("knob", "body", DARK, lib.frustum((-0.024, -0.012, z), (-0.024, -0.012, z + 0.014), 0.009, 0.008, 14))
    # the AIS monopole and two short UHF tapes (ours: see the docstring)
    m.add("ant-base", "body", DARK, lib.frustum((0.024, -0.024, z), (0.024, -0.024, z + 0.010), 0.006, 0.005, 10))
    m.add("monopole", "body", ROD, lib.rod((0.024, -0.024, z + 0.010), (0.024, -0.024, z + 0.47), 0.0018, 6))
    tapes = []
    for s in (-1, 1):
        p = V(s * 0.03, 0.03 * s, -BZ / 2)
        d = lib.unit(V(s, -s, -0.3))
        tapes.append(lib.rod(p, p + d * 0.17, 0.0012, 4))
    m.add("uhf", "body", ROD, lib.merge(tapes))


def build():
    m = Model("sedna")
    faces(m)
    frame(m)
    top(m)
    return m
