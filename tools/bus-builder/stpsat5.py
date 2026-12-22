"""STPSat-5 (S43762, 2018-099AH), the Space Test Program's satellite built by Sierra Nevada Corporation on its SN-50 bus, drawn in models/usmil-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S43762: 110 kg, 'Length' 1.0 m, 'Diameter' 0.4 m, 'Span' 2.0 m, bus 'SN-50', shape 'Oct cyl+ 2 pan'.
WHAT IS A FORM, NOT A PICTURE: an octagonal prism 0.8 m across and 0.6 m tall with cells on its sides, a deck of experiments, two panels, 2.0 m.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "stpsat-5"


def build(wings=True):
    m = Model(FILE_ID)
    drum(m, 8, 0.43, 0.6, z0=0.0, cells=(1, 3), top="#8F97A3", bottom="#5A606A")
    for (x, y, h) in ((0.15, 0.1, 0.12), (-0.15, -0.1, 0.08), (0.0, -0.2, 0.1)):
        m.add("experiment", "body", "#C3C9D0", lib.box((x, y, 0.306 + h / 2), (0.14, 0.12, h)))
    m.add("star-tracker", "body", "#2A2C31", lib.frustum((-0.2, 0.15, 0.306), (-0.2, 0.15, 0.4), 0.04, 0.05, 12, caps=False))
    whip(m, (0.25, -0.2, 0.3), (0.25, -0.2, 0.7), r=0.004)
    m.add("thruster", "body", "#5A606A", lib.frustum((0, 0, -0.3), (0, 0, -0.36), 0.02, 0.04, 10, caps=False))
    if wings:
        side_panels(m, (0.8, 0.8, 0.6), 0.55, 0.55, n=1, cells=(3, 3))
    return palette(m, {**COMMON_FOLDS})
