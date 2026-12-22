"""Brazil's INPE data-collection satellites SCD 1 (S22490, 1993) and SCD 2 (S25504, 1998), drawn in models/old-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S22490: 115 kg, 'Length' 0.7 m, 'Diameter' 1.0 m, 'Span' 1.0 m, bus 'SCD', shape 'Oct Cyl'; S25504 the same.
WHAT IS A FORM, NOT A PICTURE: an octagonal prism 1.0 m across and 0.7 m tall with cells on its eight sides, a mast with a UHF antenna on top, patches and a magnetometer below.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "scd"


def build(wings=True):
    m = Model(FILE_ID)
    drum(m, 8, 0.5, 0.6, z0=0.0, cells=(2, 3), top="#8F97A3", bottom="#C9A24A")
    mast(m, (0, 0, -0.3), (0, 0, -1.1), r=0.02, col="#B9BEC6")
    m.add("uhf-antenna", "body", "#E6E9EE", lib.frustum((0, 0, -1.1), (0, 0, -1.3), 0.08, 0.02, 10))
    for (x, y) in ((0.2, 0.15), (-0.2, -0.15)):
        m.add("patch", "body", WHITE, lib.box((x, y, 0.31), (0.12, 0.12, 0.02)))
    m.add("sun-sensor", "body", "#2A2C31", lib.box((0.0, 0.3, -0.32), (0.06, 0.06, 0.04)))
    mast(m, (0.3, 0, 0.3), (0.3, 0, 0.9), r=0.01, col="#B9BEC6")
    m.add("magnetometer", "body", "#C3C9D0", lib.box((0.3, 0, 0.93), (0.06, 0.06, 0.06)))
    return palette(m, {**COMMON_FOLDS})
