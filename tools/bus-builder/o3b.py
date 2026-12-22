"""O3b FM1 to FM20 (Thales Alenia Space ELiTeBus-1000, 2013 to 2019): the first-generation medium-orbit Ka-band craft, a box with twelve
steerable dishes on its Earth face and two small wings, 12 m tip to tip. Routed by catalogue number from site/js/scene/realmodels.js; the
O3b mPOWER craft are another shape. A new builder of the redraw lane (22 Dec 2026, the owner's licence rule): the file it replaces was made
from a render on a source this repository no longer uses.

Metres, the app's axes: +Z the Earth face (the dishes), +X the wing axis, +Y the box's long axis and the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0): 'Length 4.0, Diameter 2.0, Span 12.0' m, 'Box trap + 2 pan', 700 kg,
maker Thales Alenia Space; Wikipedia 'O3b': twelve fully steerable Ka-band antennas (two beams for gateways, ten for remotes), about 700 kg;
two solar arrays and a lithium-ion battery (SES and Thales Alenia Space, as Wikipedia cites them).
THE PICTURE, LOOKED AT ONLY (all rights reserved; nothing of it is in the file): O3b Networks' illustration of the constellation as Space
Safety Magazine printed it (2013): each craft a small GOLD box with two short wings. No open picture and no close view was found (Wikimedia
Commons, NASA, the operator's and maker's pages, searched 2026-12-22). THE REST OF THE LAYOUT IS OURS: the box 4.0 m long; the twelve dishes in two rows of six on the Earth face, each on a gimbal post and leaning a little outward (a steerable
dish is pointed somewhere); a wing of two panels on each long side's end.
WHAT IS OURS (ESTIMATED): the box's 1.7 x 1.3 m section (GCAT's 2.0 m read as the box with its drives), the dishes' 0.55 m and their
lean, the panels' 1.8 m width (their length follows from the span), the yokes, the thrusters and the telemetry antenna.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "o3b"
SX, SY, SZ = 1.7, 4.0, 1.3
P = {"id": FILE_ID, "box": (SX, SY, SZ), "wall": GOLD, "tape": GOLD_D, "deck": GOLD_L, "aft": GOLD, "rad_tiles": (3, 3), "crinkle": 0.04}


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf = SZ / 2
    for i in range(6):
        y = -1.6 + i * 0.64
        for sx in (-1, 1):
            x = sx * 0.42
            odish(m, "ka-dish", (x, y, zf + 0.42), unit((sx * 0.25, 0.08 * (i - 2.5), 1)), 0.275, 0.275, arm_from=(x, y, zf + 0.002),
                  front=WHITE, depth=0.06, ribs=3, seg=16)
    m.add("ttc-mast", "body", SILVER_D, lib.rod((0.0, 1.8, -zf - 0.002), (0.0, 1.8, -zf - 0.4), 0.02, 6))
    m.add("ttc-antenna", "body", WHITE, lib.frustum((0.0, 1.8, -zf - 0.4), (0.0, 1.8, -zf - 0.55), 0.06, 0.02, 10))
    thr = [lib.frustum((sx * 0.7, sy * 1.85, -zf - 0.002), (sx * 0.7, sy * 1.85, -zf - 0.12), 0.03, 0.05, 8, caps=False) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("thruster", "body", SILVER_D, lib.merge(thr))
    if wings:
        wing_set(m, SX, 12.0, 2, 1.8, kind="v", yoke=0.6, cells=(4, 5), cell_col=CELL)
    return palette(m, {**COMMON_FOLDS})
