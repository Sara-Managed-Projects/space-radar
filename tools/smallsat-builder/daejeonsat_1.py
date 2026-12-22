"""DaejeonSat-1 (대전샛-1호; smallsat batch 10, brief 6, 22 Dec 2026): Daejeon Metropolitan City's 16U-class observation CubeSat, built by local space firms
with STEP-Lab as system integrator to fly four Korean payloads (one of them STEP-Lab's 'selfie' camera), launched 7 Oct 2026 on Nuri's fifth flight
(KSLV-II No. 5, 2026-229), on the part library of tools/stage-builder/lib.py.

IDENTIFICATION: the catalogue object 100967 is named DAEJEONSAT-1 with the designator 2026-229N. GCAT (J. McDowell, read 22 Dec 2026) lists DaejonSat-1
at 2026-229L (owner STEPL, 'Cubesat 16U', 25 kg, 'Box', payload name 'SD-1-Sat') and 'Command v1' (PERI, 3U) at 2026-229N, both identifications marked
'?'. Two Korean sources keep them apart: the Ministry's briefing (korea.kr, 14 Oct 2026) names DaejeonSat-1 (Daejeon City) and SD-1 SAT (Space&Bin)
as different craft, and reports DaejeonSat-1's two-way contact on 8 Oct with its solar panels deployed. We build the craft the catalogue NAME gives.
If the identification is swapped, 100967 is a 3U and this model does not fit it.

WHAT MAKES IT DAEJEONSAT-1 (written down before building, read off the Ministry's / KASA's drawing and the clean-room photograph):
  1. a big square-section 16U box, pale aluminium walls, a long pale-grey radiator strip down the middle of the top face;
  2. two wings, each of two hinged panels, opening level with the top face out of both long sides: gold boards with two columns of black cells, pale
     hinge blocks;
  3. a round silver camera barrel standing out of one end (the observation camera).
Pictures, looked at only (nothing traced, nothing shipped): KASA / korea.kr 'Nuri 5th launch: all nine secondary satellites in contact' card news (14 Oct
2026, newsId 148973452; the DaejeonSat-1 drawing, deployed), its overview map card, and the Money Today table 'Nuri 5th: which satellites' (mt.co.kr,
15 Sep 2026; the DaejeonSat-1 flight unit in the clean room, one stowed panel showing two columns of eight cells on a gold board). All rights reserved
(KOGL type 4 for the text only).
Sizes: '16U-class', 'about 23.6 kg', a high-damping deployable solar panel module and a selfie camera are Special Times (specialtimes.co.kr, Oct 2026) and
Money Today (read 22 Dec 2026); the body is the 16U's 226.3 x 226.3 mm section by four 1U pitches, 454 mm (cube.py's '16u' uses 488 mm, the cubesat-specs
community figure; the 16U dispensers take 454 mm bodies -- either is a CubeSat-standard guess, not a published DaejeonSat-1 number).
WHAT IS OURS: the wing panels' size (each the body's 226 mm by 0.43 m, from the drawing's proportions), the cell count (two by eight a panel, from the
photograph's stowed panel), the camera barrel's size (0.08 m across, 0.07 m out), the radiator strip's width, which end is which. The selfie camera is not
drawn (no picture shows where it sits).
Metres, the app's axes: the long axis Z, the camera end +Z (Earth), the wings out of +/-X level with the +Y face, cells +Y.
FITS: DAEJEONSAT-1 (100967 by the catalogue's name). Does NOT fit Command v1 / PERI's 3U nor Space&Bin's SD-1 SAT.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "daejeonsat-1"

ALU = "#C8CCD1"        # pale aluminium walls
RAD = "#A9B3BC"        # the pale grey radiator strip
BOARD = "#B8964A"      # gold panel boards
CELL = "#1A1716"
HINGE = "#E1E2DE"
GOLD = "#C9A246"       # hold-down bushes
RAIL = "#9DA3AA"
DARK = "#1E2024"
GLASS = "#22304A"

BX, BY, BZ = 0.2263, 0.2263, 0.454
RW = 0.0085
PW, PL, PT = 0.2263, 0.43, 0.004
GAP = 0.006


def body(m):
    m.add("walls", "body", ALU, lib.box((0, 0, 0), (BX, BY, BZ), faces="xXyzZ"))
    # the top (+Y): aluminium with the radiator strip down the middle, cut flush (u = Z, v = X)
    strip = 0.09
    m.add("top", "body", ALU, lib.merge([lib.grid((s * (strip / 2 + (BX - strip) / 4), BY / 2, 0), (0, 0, 1), (1, 0, 0), BZ, (BX - strip) / 2) for s in (-1, 1)]))
    m.add("radiator", "body", RAD, lib.grid((0, BY / 2, 0), (0, 0, 1), (1, 0, 0), BZ - 0.03, strip))
    m.add("top-ends", "body", ALU, lib.merge([lib.grid((0, BY / 2, s * (BZ / 2 - 0.0075)), (0, 0, 1), (1, 0, 0), 0.015, strip) for s in (-1, 1)]))
    rails = [lib.box((sx * (BX / 2 - RW / 2 + 0.004), sy * (BY / 2 - RW / 2 + 0.004), 0), (RW, RW, BZ + 0.010)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))
    # panel seams on the walls: bolt heads, 4 mm proud
    bolts = []
    for n in (V(1, 0, 0), V(-1, 0, 0), V(0, -1, 0)):
        t = np.abs(np.cross(V(0, 0, 1), n))
        for z in np.linspace(-0.18, 0.18, 4):
            for k in (-1, 1):
                p = n * (BX / 2) + t * k * 0.09 + V(0, 0, z)
                bolts.append(lib.frustum(p, p + n * 0.004, 0.004, 0.004, 6))
    m.add("bolts", "body", RAIL, lib.merge(bolts))


def wings(m):
    """Two wings of two panels, out of +/-X, level with the top face (their cell faces 6 mm above its plane, beside it), cells +Y."""
    y = BY / 2 - PT / 2 + 0.006
    for s in (-1, 1):
        bushes, hinges = [], []
        for k in range(2):
            xc = s * (BX / 2 + GAP + PW / 2 + k * (PW + GAP))
            for role, col, mesh in lib.cell_panel((xc, y, 0), (0, 0, 1), (1, 0, 0), PL, PW, (8, 2), 0.004, BOARD, cell_col=CELL, thick=PT, back_col=BOARD,
                                                  border=0.012, flush=True):
                m.add("panel", role, col, mesh)
            for dz in (-1, 1):
                q = V(xc, y + PT / 2, dz * (PL / 2 - 0.006))
                bushes.append(lib.frustum(q, q + V(0, 0.005, 0), 0.007, 0.006, 10))
            # the hinge blocks: at the root just outside the rail (x from 10 to 22 mm off the wall, standing on the panel's root), between the panels across the gap
            xh = s * (BX / 2 + 0.016) if k == 0 else s * (BX / 2 + GAP / 2 + k * (PW + GAP))
            hinges += [lib.box((xh, y, dz * 0.14), (0.012 if k == 0 else GAP + 0.014, 0.012, 0.03)) for dz in (-1, 1)]
        m.add("bushes", "body", GOLD, lib.merge(bushes))
        m.add("hinges", "body", HINGE, lib.merge(hinges))


def camera(m):
    z = BZ / 2
    x, y = 0.0, 0.04
    # an open barrel: its mouth a dark ring, the glass 8 mm down inside it (nothing lies on anything)
    m.add("cam-barrel", "body", ALU, lib.frustum((x, y, z), (x, y, z + 0.07), 0.040, 0.040, 24, caps=False))
    m.add("cam-ring", "body", DARK, lib.disc((x, y, z + 0.07), (0, 0, 1), 0.040, 24, r_in=0.032))
    m.add("cam-glass", "body", GLASS, lib.disc((x, y, z + 0.062), (0, 0, 1), 0.0325, 24))
    # the S-band / UHF parts on the end (small, 4 mm proud)
    m.add("end-parts", "body", DARK, lib.merge([lib.box((-0.07, -0.06, z + 0.004), (0.03, 0.03, 0.008)), lib.box((0.07, -0.07, z + 0.004), (0.02, 0.02, 0.008))]))


def build():
    m = Model("daejeonsat-1")
    body(m)
    wings(m)
    camera(m)
    return m
