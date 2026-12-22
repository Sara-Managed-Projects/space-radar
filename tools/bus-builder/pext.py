"""PEXT (BARD, S64874, 2025), the Johns Hopkins APL and NASA Polar Experiment on York Space Systems' S-Class bus, drawn in models/usmil-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S64874: 140 kg, 'Length' 1.0 m, 'Diameter' 0.6 m, 'Span' 2.0 m, bus 'S-Class', shape 'Box +4 pan'.
WHAT IS A FORM, NOT A PICTURE: a 0.6 x 0.6 x 1.0 m box in black blanket, corner rails, deck sensors, four panels hinged at its upper edges.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "pext"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (0.59, 0.59, 0.99)))
    m.add("blanket", "foil", "#2B2E35", lib.box((0, 0, 0), (0.6, 0.6, 1.0), crinkle=0.01, seed=23))
    smallsat_detail(m, (0.6, 0.6, 1.0), deck=GOLD)
    if wings:
        side_panels(m, (0.6, 0.6, 1.0), 0.65, 0.9, n=2, cells=(4, 5))
    return palette(m, {**COMMON_FOLDS})
