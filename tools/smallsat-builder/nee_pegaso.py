"""NEE-01 PEGASO and NEE-02 KRYSAOR (smallsat batch 6, 22 Dec 2026): the Ecuadorian Civilian Space Agency's (EXA) 1U CubeSats with two long
deployed wings, Pegaso launched 26 Apr 2013 on a Long March 2D (GCAT 2013-018B, NORAD 39151), its twin Krysaor 21 Nov 2013 on a Dnepr (GCAT
2013-066AB, NORAD 39441). On the part library of tools/stage-builder/lib.py, with the face helpers of tools/smallsat-builder/canx_2.py.

WHAT MAKES IT PEGASO (written down before building, read off the two exhibition photographs below):
  1. a small 1U cube in a copper-gold frame, each side face a column of four wide black cells;
  2. two very long, narrow wings out of opposite sides, each a straight strip of three square panels on a thin gold (Kapton) substrate, every
     panel carrying four wide black cells across it, so the deployed craft is about seven body-widths from tip to tip;
  3. on one side face an open bay with a small red-and-yellow board and a coil of copper wire (the memory-metal antenna, stowed), and on another
     face the dark camera window with its lens.
Pictures, looked at only (nothing traced, nothing shipped): 'NEE-01 Pegaso - 01.JPG' and 'NEE-01 Pegaso - 02.JPG' (the flight-model twin in its
exhibition case, April 2011), BorisAirwolf, Wikimedia Commons, CC0 (https://commons.wikimedia.org/wiki/File:NEE-01_Pegaso_-_02.JPG).
Sizes: 1U (100 x 100 x 113.5 mm, CubeSat Design Specification rev. 14.1); Wikipedia 'NEE-01 Pegaso' (read 2026-12-22) gives the deployed craft as
10 x 10 x 75 cm, 1.266 kg, wings 1.5 mm thick, 57 cells, 14.25 W; GCAT (planet4589.org, read 2026-12-22) gives 1 kg, 'Box+2 pan' for both craft.
Wikipedia's 75 cm tip to tip makes each wing 0.32 m: three 0.1 m panels with 8 mm hinges and a 6 mm root.
WHAT IS OURS: where the wings hinge (we put them out of the +/-X faces in the craft's mid-plane; the case shows them leaving at opposite top and
bottom edges, swung diagonally), their lying flat (cells +Y), the deployed antenna (one copper whip of 0.25 m from the -Z end; the photographs show
only the stowed coil), the camera's size and the cell layout on the faces. NEE-02 KRYSAOR is drawn the same: EXA called it Pegaso's twin (the
Spanish source title Wikipedia cites); no picture of Krysaor itself was looked at.
Metres, the app's axes: the camera (Earth) end +Z, wings out of +/-X, cells +Y.
"""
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

FILE = "nee-pegaso"

GOLD = "#C0823C"        # copper-gold Kapton and frame
GOLD_D = "#8E5A2A"      # hinges, darker copper
CELL = "#15171F"
RAIL = "#B7A07A"        # the frame's rails, gold-anodised in the photographs
RED = "#B33A3A"
YELLOW = "#D8B640"
DARK = "#22252C"
COIL = "#B8733A"


def build():
    X, Y, Z = cube.DIMS["1u"]
    RW = cube.RW
    m = Model("nee-pegaso")
    # the frame: rails and two end plates in the craft's gold
    m.add("frame", "body", DARK, lib.box((0, 0, 0), (X - 0.02, Y - 0.02, Z - 0.02)))
    for ex in (-1, 1):
        for ey in (-1, 1):
            m.add("rail", "body", RAIL, lib.box((ex * (X / 2 - RW / 2), ey * (Y / 2 - RW / 2), 0), (RW, RW, Z + 0.004)))
    for ez in (-1, 1):
        m.add("end-plate", "body", GOLD, lib.box((0, 0, ez * (Z / 2 - 0.001)), (X - 2 * RW, Y - 2 * RW, 0.004), faces="zZ"))
    # side faces: four wide cells on a copper board; the -Y face is the open bay
    for n in ((1, 0, 0), (-1, 0, 0), (0, 1, 0)):
        cx.side_face(m, X, Y, Z, n, [(1, "cells", 4)], gap=0.004, cell=CELL, board=GOLD, name="face")
    off = cx.side_face(m, X, Y, Z, (0, -1, 0), [(1, "plain", DARK)], name="bay")
    # the bay: a small red board and a yellow part standing out of it, the copper coil of the stowed antenna
    m.add("bay-board", "body", RED, lib.box((-0.02, -off - 0.004, 0.015), (0.022, 0.010, 0.018)))
    m.add("bay-part", "body", YELLOW, lib.box((0.005, -off - 0.004, 0.018), (0.012, 0.010, 0.012)))
    m.add("coil", "body", COIL, lib.torus((0.005, -off - 0.003, -0.022), (0, 1, 0), 0.022, 0.0025, 18, 4))
    m.add("coil2", "body", COIL, lib.torus((0.005, -off - 0.008, -0.022), (0, 1, 0), 0.018, 0.0025, 18, 4))
    # +Z: the camera window and lens; -Z: the deployed antenna
    zt = Z / 2 + 0.001
    m.add("cam-housing", "body", DARK, lib.box((0, 0, zt + 0.005), (0.04, 0.04, 0.01)))
    m.add("cam-lens", "body", "#2B3A55", lib.frustum((0, 0, zt + 0.006), (0, 0, zt + 0.014), 0.011, 0.009, 14))
    cx.whip(m, (0.025, 0.025, -zt), (0.3, 0.2, -1.0), 0.25, col=COIL, name="antenna")
    # the wings: three 0.1 m panels a side, 2 mm substrate, four wide cells a panel (cells +Y)
    PW, HG, ROOT = 0.1, 0.008, 0.006
    PL = Z * 0.9
    for s in (-1, 1):
        x0 = s * (X / 2 + ROOT)
        m.add("wing-root", "body", GOLD_D, lib.box((s * (X / 2 + ROOT / 2), 0, 0), (ROOT + 0.002, 0.012, PL * 0.5)))
        for k in range(3):
            xc = x0 + s * (PW / 2 + k * (PW + HG))
            for role, col, mesh in lib.cell_panel((xc, 0, 0), (0, 0, 1), (1, 0, 0), PL, PW, (1, 4), 0.004, GOLD, cell_col=CELL, thick=0.002, back_col=GOLD, border=0.006, flush=True):
                m.add("wing", role, col, mesh)
            if k < 2:
                xh = x0 + s * ((k + 1) * (PW + HG) - HG / 2)
                m.add("wing-hinge", "body", GOLD_D, lib.box((xh, 0, 0), (HG + 0.004, 0.012, PL * 0.6)))
    return m
