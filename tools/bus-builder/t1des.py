"""T1DES 1 (DRAGOON 1, S64542, 2025), a Space Development Agency demonstration satellite on York Space Systems' bus, drawn in models/usmil-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S64542: 100 kg, 0.5 m, bus 'York', shape 'Box+2 pan'.
WHAT IS A FORM, NOT A PICTURE: a 0.5 m box in silver blanket with corner rails, deck sensors, an optical terminal and two panels.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "york-s-class"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (0.49, 0.49, 0.49)))
    m.add("blanket", "foil", "#C3C9D0", lib.box((0, 0, 0), (0.5, 0.5, 0.5), crinkle=0.008, seed=24))
    smallsat_detail(m, (0.5, 0.5, 0.5), deck="#2B2E35")
    m.add("laser-terminal", "body", "#2A2C31", lib.frustum((0.0, 0.0, 0.262), (0.0, 0.0, 0.33), 0.05, 0.05, 14))
    m.add("laser-window", "body", "#3A4A6A", lib.disc((0.0, 0.0, 0.333), (0, 0, 1), 0.04, 14))
    if wings:
        side_panels(m, (0.5, 0.5, 0.5), 0.6, 0.45, n=2, cells=(3, 3))
    return palette(m, {**COMMON_FOLDS})
