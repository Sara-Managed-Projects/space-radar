"""RANGE-A (smallsat batch 6, 22 Dec 2026): one of Georgia Tech Space Systems Design Lab's twin 1.5U CubeSats of the Ranging And Nanosatellite
Guidance Experiment, launched 3 Dec 2018 on Falcon 9 SSO-A (GCAT 2018-099R, NORAD 43773; its twin RANGE-B is 2018-099S). On the part library
of tools/stage-builder/lib.py, with the face helpers of tools/smallsat-builder/canx_2.py and the rails of tools/cubesat-builder/cube.py.

WHAT MAKES IT RANGE (written down before building, read off the operator's mission illustration and the ILRS mission page):
  1. a short 1.5U body in bare aluminium (silver faces, no body-mounted cells), small fittings on its faces;
  2. two single deployed solar panels, one out of each of two opposite sides, each as long as the body and about as wide;
  3. a gold GPS patch antenna on the zenith end, and thin UHF/VHF whips out of the other end;
  4. on the nadir (Earth) end four laser retroreflectors canted in a pyramid, and a fifth on a flip-out mount on one side.
Pictures and facts, looked at only (nothing traced, nothing shipped): the RANGE mission illustration 'Courtesy of Georgia Institute of
Technology' on the ILRS mission page (https://ilrs.gsfc.nasa.gov/missions/satellite_missions/future_missions/rng1_general.html, read
2026-12-22: five retroreflectors a craft, four 'Nadir Canted Pyramid', one 'Nadir Canted on Flip-Out Mount'; GPS; 1550 nm intersatellite laser);
B. Gunter and J. Griffiths, 'Precise orbit determination of the Ranging And Nanosatellite Guidance Experiment (RANGE)', abstract, 21st
International Workshop on Laser Ranging, 2018 (https://ilrs.cddis.eosdis.nasa.gov/lw21/docs/2018/abstracts/03_abstract_Griffiths.pdf: 'twin 1.5U
satellites', 'four retroreflectors on the nadir-facing panel, as well as a pop-out retroreflector').
Sizes: 1.5U is 100 x 100 x 170.25 mm (CubeSat Design Specification rev. 14.1); GCAT (planet4589.org, read 2026-12-22): 2 kg, 'Cubesat 1.5U',
'Box+2 pan', span 0.2 m.
WHAT IS OURS: the panels' size (0.095 m out by 0.16 m, so a 0.30 m span against GCAT's round 0.2 m: the illustration draws each panel about as wide
as the body), their lying flat in one plane (cells +Y; the illustration swings them partly), the cell colour (dark: the illustration's orange is a
drawing colour), the whips' count (four, 0.17 m), the laser terminal's lens on the -Y face, every small part's size.
Metres, the app's axes: nadir (retroreflectors) +Z, GPS patch -Z, panels out of +/-X, cells +Y.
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

FILE = "range-cubesat"

ALU = "#BFC4CB"         # bare aluminium faces
RAIL = "#9EA5AF"
GOLD = "#C9A24A"        # GPS patch
CELL = "#1C2440"
SUBST = "#B4773A"       # the panels' copper substrate (the illustration's orange)
DARK = "#24272E"
GLASS = "#5D7FA6"       # retroreflector faces
WIRE = "#D3D6DB"
RED = "#B33A3A"


def retro(m, c, d, r=0.0075, name="retro"):
    """A retroreflector: a dark cup with a blue glass face, canted along d."""
    d = lib.unit(V(d))
    c = V(c)
    m.add(name + "-cup", "body", DARK, lib.frustum(c - d * 0.002, c + d * 0.008, r + 0.004, r + 0.004, 10))
    m.add(name + "-glass", "body", GLASS, lib.frustum(c + d * 0.006, c + d * 0.012, r, r, 10))


def build():
    X, Y, Z = cube.DIMS["1.5u"]
    RW = cube.RW
    m = Model("range")
    m.add("frame", "body", DARK, lib.box((0, 0, 0), (X - 0.02, Y - 0.02, Z - 0.02)))
    for ex in (-1, 1):
        for ey in (-1, 1):
            m.add("rail", "body", RAIL, lib.box((ex * (X / 2 - RW / 2), ey * (Y / 2 - RW / 2), 0), (RW, RW, Z + 0.004)))
    for ez in (-1, 1):
        m.add("end-plate", "body", ALU, lib.box((0, 0, ez * (Z / 2 - 0.001)), (X - 2 * RW, Y - 2 * RW, 0.004), faces="zZ"))
    offs = {}
    for k, n in enumerate(((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0))):
        offs[k] = cx.side_face(m, X, Y, Z, n, [(1, "plain", ALU)], name="face")
    off = offs[0]
    zt = Z / 2 + 0.001
    # nadir: four retroreflectors canted outward in a pyramid, the whips at the corners
    for sx in (-1, 1):
        for sy in (-1, 1):
            retro(m, (sx * 0.02, sy * 0.02, zt), (sx * 0.35, sy * 0.35, 1.0))
    for k in range(4):
        a = math.radians(90 * k)
        p = V(0.036 * math.cos(a), 0.036 * math.sin(a), zt)
        cx.whip(m, p, (math.cos(a) * 0.5, math.sin(a) * 0.5, 1.0), 0.17, col=WIRE, name="whip")
    # zenith: the GPS patch and a sun sensor
    cx.patch(m, (0, 0, -zt), (0, 0, -1), 0.045, GOLD, DARK, name="gps-patch")
    m.add("sun-sensor", "body", DARK, lib.box((0.03, -0.03, -zt - 0.006), (0.012, 0.012, 0.008)))
    # -Y face: the laser terminal's lens; +Y face: the flip-out retroreflector on its arm, a red status lamp
    m.add("laser-barrel", "body", DARK, lib.frustum((0, -off + 0.001, 0.02), (0, -off - 0.012, 0.02), 0.014, 0.014, 14))
    m.add("laser-glass", "body", GLASS, lib.frustum((0, -off - 0.010, 0.02), (0, -off - 0.016, 0.02), 0.010, 0.010, 14))
    arm0 = V(0.02, off - 0.001, -0.04)
    arm1 = V(0.02, off + 0.035, -0.015)
    m.add("flip-arm", "body", RAIL, lib.rod(arm0, arm1, 0.002, 6))
    m.add("flip-hinge", "body", RAIL, lib.box((0.02, off + 0.002, -0.04), (0.016, 0.008, 0.008)))
    retro(m, arm1, (0, 0.4, 1.0), r=0.007, name="flip-retro")
    m.add("lamp", "body", RED, lib.box((-0.025, off + 0.002, 0.05), (0.006, 0.008, 0.006)))
    # the two panels, cells +Y
    PW, PL = 0.095, 0.16
    for s in (-1, 1):
        m.add("panel-hinge", "body", RAIL, lib.box((s * (X / 2 + 0.005), 0, 0), (0.008, 0.012, PL * 0.7)))
        xc = s * (X / 2 + 0.008 + PW / 2)
        for role, col, mesh in lib.cell_panel((xc, 0, 0), (0, 0, 1), (1, 0, 0), PL, PW, (4, 2), 0.004, SUBST, cell_col=CELL, thick=0.003, back_col=SUBST, border=0.005, flush=True):
            m.add("panel", role, col, mesh)
    return m
