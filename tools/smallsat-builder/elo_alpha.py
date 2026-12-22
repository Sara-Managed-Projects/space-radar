"""ELO ALPHA, catalogued as TYVAK-182A (smallsat batch 6, 22 Dec 2026): Eutelsat's first low-Earth-orbit Internet-of-Things prototype ('Eutelsat
LEO for Objects'), a 6U CubeSat built and operated by Tyvak International (Turin), launched 29 Apr 2021 on Vega VV18 (GCAT 2021-034D, NORAD 48271;
GCAT owner 'TYVI/EUTSA', i.e. Tyvak International for Eutelsat). On the part library of tools/stage-builder/lib.py, with the face helpers of
tools/smallsat-builder/canx_2.py.

WHAT MAKES IT ELO ALPHA (written down before building, read off Tyvak International's two pictures below):
  1. a black-anodised 6U box standing on its long axis, its broad face (2 x 3 units) almost filled by a round gold-Kapton antenna lid (about three
     quarters of the face's width) in a black ring, with Kapton tape, a small gold patch above it and a white ceramic GPS patch below;
  2. two wings, one hinged on each long edge of the broad face, each a 4 x 4 grid of near-square black cells on a WHITE substrate with a white
     band across the middle, swept a little back;
  3. a grey square patch antenna (S-band) and gold tape on the top end, silver rail ends and stand-offs at the corners;
  4. in orbit the lid opens and a helical antenna springs out of the broad face (GCAT's shape 'Box + helix').
Pictures, looked at only (nothing traced, nothing shipped; Tyvak International, all rights reserved): 'ELOAlpha.png', the flight unit with its
wings open, on https://tyvak.eu/missions/elo-alpha/ (read 2026-12-22), and the mission illustration on the same page (the craft over the Earth).
Sizes: 6U is 100 x 226.3 x 366 mm (CubeSat Design Specification rev. 14.1); GCAT (planet4589.org, read 2026-12-22): 10 kg, 'Cubesat 6U',
'Box + helix', span 0.6 m. Tyvak's page: '6U NanoSatellite', Vega VV18, operated from Torino, data to Svalbard.
WHAT IS OURS: the helix as deployed (0.35 m long, 0.15 m across, five turns, no mast, the gold lid carried at its tip) -- no picture of it deployed was
found, only the stowed lid; the wings' size (0.22 x 0.34 m each, from the photograph's proportions, so a 0.70 m span against GCAT's round 0.6 m)
and their lying flat (cells +Y; the photograph sweeps them back about 15 degrees); every small part's size.
Metres, the app's axes: long axis Z, the broad face with the antenna and the wings' cells +Y, wings out of +/-X. The helix points +Y, out of the
broad face, as the hardware has it (the lid is on the same face as the cells).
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
import canx_2 as cx  # noqa: E402
import cube  # noqa: E402

FILE = "elo-alpha"

BLACK = "#1C1E23"       # anodised body
RING = "#34373E"
GOLD = "#C99A45"        # Kapton lid and tape
GOLD_D = "#A8762E"
CELL = "#14161D"
WHITE = "#E3E5E8"       # the wings' substrate
SILVER = "#B9BEC6"      # rail ends, stand-offs, S-band patch
CERAMIC = "#D9D4C4"     # the GPS patch
WIRE = "#C7A25A"        # the helix wire (gold-coloured)


def build():
    X, Y, Z = 0.2263, 0.1, 0.366
    RW = cube.RW
    m = Model("elo-alpha")
    m.add("frame", "body", BLACK, lib.box((0, 0, 0), (X - 0.02, Y - 0.02, Z - 0.02)))
    for ex in (-1, 1):
        for ey in (-1, 1):
            m.add("rail", "body", BLACK, lib.box((ex * (X / 2 - RW / 2), ey * (Y / 2 - RW / 2), 0), (RW, RW, Z)))
            for ez in (-1, 1):
                m.add("rail-end", "body", SILVER, lib.box((ex * (X / 2 - RW / 2), ey * (Y / 2 - RW / 2), ez * (Z / 2 + 0.003)), (RW, RW, 0.006)))
    for ez in (-1, 1):
        m.add("end-plate", "body", BLACK, lib.box((0, 0, ez * (Z / 2 - 0.001)), (X - 2 * RW, Y - 2 * RW, 0.004), faces="zZ"))
    for n in ((1, 0, 0), (-1, 0, 0), (0, -1, 0)):
        cx.side_face(m, X, Y, Z, n, [(1, "plain", BLACK)], name="face")
    off = cx.side_face(m, X, Y, Z, (0, 1, 0), [(1, "plain", BLACK)], name="broad")
    # the broad face: the ring, the lid's cup, tape, patches, stand-offs
    zc = 0.02
    m.add("ring", "body", RING, lib.frustum((0, off - 0.002, zc), (0, off + 0.004, zc), 0.098, 0.098, 32))
    m.add("cup", "body", GOLD, lib.frustum((0, off + 0.002, zc), (0, off + 0.009, zc), 0.082, 0.082, 32))
    tape = [lib.box((0, off + 0.006, zc - 0.098), (0.06, 0.008, 0.016)), lib.box((-0.03, off + 0.006, 0.15), (0.05, 0.008, 0.012))]
    m.add("tape", "body", GOLD_D, lib.merge(tape))
    cx.patch(m, (0.07, off, 0.125), (0, 1, 0), 0.024, GOLD, name="gold-patch")
    cx.patch(m, (0.065, off, -0.12), (0, 1, 0), 0.026, CERAMIC, SILVER, name="gps-patch")
    so = [lib.frustum((sx * 0.085, off - 0.001, sz), (sx * 0.085, off + 0.007, sz), 0.004, 0.004, 8) for sx in (-1, 1) for sz in (-0.16, -0.06, 0.08, 0.16)]
    m.add("standoffs", "body", SILVER, lib.merge(so))
    # the top end: S-band patch and tape
    zt = Z / 2 + 0.001
    cx.patch(m, (0.04, 0, zt), (0, 0, 1), 0.06, SILVER, BLACK, name="s-patch")
    m.add("top-tape", "body", GOLD, lib.box((-0.055, 0, zt + 0.004), (0.05, 0.05, 0.008)))
    # the deployed helix: six turns of wire from the cup to the lid
    L, R, turns, seg = 0.35, 0.075, 5, 14
    pts = []
    y0 = off + 0.009
    for k in range(turns * seg + 1):
        t = k / seg * 2 * math.pi
        pts.append(V(R * math.cos(t), y0 + L * k / (turns * seg), zc + R * math.sin(t)))
    m.add("helix", "body", WIRE, lib.merge([lib.rod(pts[k], pts[k + 1], 0.0022, 4) for k in range(len(pts) - 1)]))
    m.add("lid", "body", GOLD, lib.frustum((0, y0 + L, zc), (0, y0 + L + 0.006, zc), 0.082, 0.082, 32))
    # the wings, hinged on the broad face's long edges, cells +Y
    PW, PL = 0.22, 0.34
    yw = off - 0.012
    for s in (-1, 1):
        m.add("wing-hinge", "body", SILVER, lib.box((s * (X / 2 + 0.004), yw, 0), (0.008, 0.014, PL * 0.8)))
        xc = s * (X / 2 + 0.008 + PW / 2)
        for role, col, mesh in lib.cell_panel((xc, yw, 0), (0, 0, 1), (1, 0, 0), PL, PW, (4, 4), 0.006, WHITE, cell_col=CELL, thick=0.004, back_col=WHITE, border=0.008, flush=True):
            m.add("wing", role, col, mesh)
    return m
