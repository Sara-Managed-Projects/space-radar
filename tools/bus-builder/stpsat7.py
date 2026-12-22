"""STPSat-7 (S68630, 2026), the Space Test Program's satellite of 2026, drawn in models/usmil-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S68630: 100 kg, 'Length' 2.0 m, 'Diameter' 1.0 m, 'Span' 5.0 m, bus 'STPSat7', shape 'Box + 2 Pan'.
WHAT IS A FORM, NOT A PICTURE: a 0.8 x 0.8 x 1.0 m box in silver blanket with experiments on its Earth deck, corner rails, two wings of two panels, 5.0 m.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "stpsat-7"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (0.79, 0.79, 0.99)))
    m.add("blanket", "foil", "#C3C9D0", lib.box((0, 0, 0), (0.8, 0.8, 1.0), crinkle=0.01, seed=22))
    smallsat_detail(m, (0.8, 0.8, 1.0), deck=GOLD)
    for (x, y, h) in ((0.2, -0.05, 0.15), (-0.15, 0.2, 0.1)):
        m.add("experiment", "body", "#E6E9EE", lib.box((x, y, 0.513 + h / 2), (0.18, 0.16, h)))
    if wings:
        side_panels(m, (0.8, 0.8, 1.0), 0.95, 0.9, n=2, cells=(4, 4))
    return palette(m, {**COMMON_FOLDS})
