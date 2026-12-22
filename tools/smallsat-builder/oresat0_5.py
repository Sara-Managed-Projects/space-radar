"""OreSat0.5 (smallsat batch 10, brief 6, 22 Dec 2026): the Portland State Aerospace Society's 1.5U CubeSat on the open OreSat bus (Portland State University,
Oregon; launched 16 Aug 2024 on Transporter-11; GCAT 'Cubesat 1.5U', 'Box +antenna'), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT ORESAT (written down before building, read off PSAS's CAD views and the OreSat0 flight-unit photographs):
  1. purple printed-circuit-board walls (PSAS's OSH Park purple) carrying dark solar cells, held by black anodised corner rails;
  2. on the +Z end cap a black cross-shaped holder from which the four steel tape-measure blades of the tri-band turnstile spring out along the diagonals;
  3. on the -Z end the round lens of the camera / star tracker in a silver ring;
  4. grey card-clamp wedges between the cells on the side panels.
Pictures, looked at only (nothing traced, nothing shipped): 'OreSat CubeSat System Overview' (A. Greenberg, PSAS, Open Source CubeSat Workshop 2021,
events.libre.space): slide 43 'OreSat0.5' (the 1.5U CAD with its turnstile deployed), slides 15-16 (the 1U-3U family and the exploded 1U), slide 35
(the deployable tri-band turnstile) and slide 41 (OreSat0 flight unit, black rails, purple boards); PSU News 'PSU students prep Oregon's first satellite'
(pdx.edu, the OreSat0 photograph with its tapes out). All PSAS / Portland State University, all rights reserved.
Sizes: 1.5U is the deck's slide 43 and GCAT (J. McDowell, read 22 Dec 2026: 2 kg, 0.2 m long, 0.1 m across, span 0.6 m); the 1.5U body is the CubeSat
Design Specification rev. 14.1's 100 x 100 x 170.25 mm; the turnstile's bands (436 MHz UHF, 1.265 and 1.575 GHz L) are slide 35's.
WHAT IS OURS: the cell layout (three cells along each long face, read off the slide-43 CAD), the tapes' length (0.20 m, so the 0.6 m span of GCAT across
the tips) and splay, the lens's size, the clamps' places.
Metres, the app's axes: the long axis Z, the turnstile on the +Z end (the Earth end), the lens on -Z; the cell faces +/-X and +/-Y.
FITS: ORESAT0.5 (60525). Does NOT fit OreSat0 (1U, 2022) or OreSat1 (2U with a long deployable boom, 2025).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "oresat0-5"

PURPLE = "#5B2A86"     # the boards
CELL = "#1E1B3A"       # dark blue-black cells
RAIL = "#1D1E22"       # black anodised rails
CLAMP = "#9EA3AA"      # card clamps
TAPE = "#DEDDD5"       # steel tape blades (white-painted)
HOLD = "#2A2B30"       # the black cross holder
SILVER = "#B8BCC2"
GLASS = "#20283A"

BX, BY, BZ = 0.100, 0.100, 0.17025
RW = 0.0085


def body(m):
    m.add("core", "body", PURPLE, lib.box((0, 0, 0), (BX - 0.004, BY - 0.004, BZ), faces="zZ"))
    for axis, s in (("x", 1), ("x", -1), ("y", 1), ("y", -1)):
        if axis == "x":
            n, c = V(s, 0, 0), V(s * (BX / 2 - 0.002), 0, 0)
            u, v = (V(0, 0, 1), V(0, 1, 0)) if s < 0 else (V(0, 1, 0), V(0, 0, 1))
        else:
            n, c = V(0, s, 0), V(0, s * (BY / 2 - 0.002), 0)
            u, v = (V(0, 0, 1), V(1, 0, 0)) if s > 0 else (V(1, 0, 0), V(0, 0, 1))
        assert np.dot(np.cross(u, v), n) > 0
        sz = BZ - 0.006
        sw = BX - 2 * RW
        su, sv = (sz, sw) if abs(u[2]) > 0.5 else (sw, sz)
        cells = (3, 1) if abs(u[2]) > 0.5 else (1, 3)
        cm, gm = lib.tiled_face(c, u, v, su, sv, cells, 0.012, border=0.008)
        m.add("cells", "solar-panel", CELL, cm)
        m.add("board", "body", PURPLE, gm)
        # two grey card-clamp wedges between the cells, 4 mm proud
        t = np.cross(n, V(0, 0, 1))
        for zc in (-sz / 6, sz / 6):
            m.add("clamp", "body", CLAMP, lib.box(c + n * 0.002 + V(0, 0, zc), (abs(t[0]) * 0.012 + abs(n[0]) * 0.004 + 0.0, abs(t[1]) * 0.012 + abs(n[1]) * 0.004, 0.008)))
    rails = [lib.box((sx * (BX / 2 - RW / 2), sy * (BY / 2 - RW / 2), 0), (RW, RW, BZ + 0.010)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))


def turnstile(m):
    """+Z end: the black cross holder, four tapes out along the diagonals, leaning a little forward (+Z), as the CAD shows."""
    z = BZ / 2
    arms = [lib.box((0, 0, z + 0.006), (0.075, 0.022, 0.012)), lib.box((0, 0, z + 0.006), (0.022, 0.075, 0.012))]
    m.add("holder", "body", HOLD, lib.merge(arms))
    m.add("holder-hub", "body", "#7FA64A", lib.box((0, 0, z + 0.014), (0.010, 0.010, 0.004)))
    tapes = []
    for k in range(4):
        az = math.radians(45 + 90 * k)
        d = lib.unit(V(math.cos(az), math.sin(az), 0.35))
        p = V(0.028 * math.cos(az), 0.028 * math.sin(az), z + 0.010)
        side = lib.unit(np.cross(d, V(0, 0, 1)))
        L = 0.20
        R = np.column_stack([d, side, np.cross(d, side)])
        tapes.append(lib.box(p + d * (L / 2), (L, 0.009, 0.0008), R))
    m.add("tapes", "body", TAPE, lib.merge(tapes))


def lens(m):
    z = -BZ / 2
    m.add("lens-ring", "body", SILVER, lib.merge([lib.frustum((0.012, -0.01, z), (0.012, -0.01, z - 0.012), 0.024, 0.022, 20, caps=False),
                                                   lib.disc((0.012, -0.01, z - 0.012), (0, 0, -1), 0.022, 20, r_in=0.016)]))
    m.add("lens-glass", "body", GLASS, lib.disc((0.012, -0.01, z - 0.012), (0, 0, -1), 0.016, 20))
    m.add("port", "body", HOLD, lib.box((-0.03, 0.03, z - 0.003), (0.014, 0.008, 0.006)))


def build():
    m = Model("oresat0-5")
    body(m)
    turnstile(m)
    lens(m)
    return m
