"""DLR-TUBSAT (S25757, 1999), the Technical University of Berlin's small satellite flown for DLR, drawn in models/old-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S25757: 45 kg, 0.32 m, bus 'TUBSAT', shape 'Box'.
WHAT IS A FORM, NOT A PICTURE: a 0.32 m box with cells on its sides, corner rails, a camera with its lens hood on the Earth deck and whips.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "dlr-tubsat"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.32, 0.32, 0.32), "xXyY", "#C3C9D0", cells=(2, 2))
    smallsat_detail(m, (0.32, 0.32, 0.32), deck="#8F97A3", thruster=False)
    m.add("camera", "body", "#2A2C31", lib.frustum((0.06, 0.06, 0.17), (0.06, 0.06, 0.29), 0.04, 0.05, 12, caps=False))
    for (x, y) in ((-0.16, 0.1), (0.16, -0.1)):
        whip(m, (x, y, -0.1), (x * 4, y, -0.5), r=0.003)
    m.add("separation-ring", "body", "#8F97A3", lib.torus((0, 0, -0.17), (0, 0, 1), 0.08, 0.008, 16, 4))
    m.add("lens", "body", "#3A4A6A", lib.disc((0.06, 0.06, 0.2), (0, 0, 1), 0.035, 12))
    return palette(m, {**COMMON_FOLDS})
