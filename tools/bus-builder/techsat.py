"""Gurwin TechSat 1B (Gurwin-OSCAR 32, S25397, 1998), the Technion's small satellite, drawn in models/old-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S25397: 50 kg, 0.5 m, bus 'Techsat 1', shape 'Cube'.
WHAT IS A FORM, NOT A PICTURE: a 0.45 m box with cells on its sides, corner rails, deck sensors, a camera and a whip.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "techsat"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.45, 0.45, 0.45), "xXyY", "#C3C9D0", cells=(3, 3))
    smallsat_detail(m, (0.45, 0.45, 0.45), deck="#2F5D3A", thruster=False)
    m.add("camera", "body", "#2A2C31", lib.frustum((-0.1, -0.1, 0.235), (-0.1, -0.1, 0.3), 0.04, 0.045, 12))
    m.add("lens", "body", "#3A4A6A", lib.disc((-0.1, -0.1, 0.303), (0, 0, 1), 0.035, 12))
    return palette(m, {**COMMON_FOLDS})
