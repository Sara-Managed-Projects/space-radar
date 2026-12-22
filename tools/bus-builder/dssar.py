"""Singapore's DS-SAR (NORAD 57481, 2023), a radar imaging satellite of DSTA and ST Engineering, drawn in models/big-7 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S57481: 352 kg, Length 2.0 m, Diameter 2.0 m (both flagged uncertain), Span 2.0 m, bus 'DS-EO', shape 'Box+2 pan+ dish'.
WHAT IS A FORM, NOT A PICTURE: A 1.4 x 1.4 x 1.8 m box with cells on two faces, white panels and a radiator on the others, a large radar dish on a mast on its Earth deck and a small data dish, corner rails, two star trackers, two thruster pods, a GPS patch and a whip.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "ds-sar"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (1.4, 1.4, 1.8)), 'white': 'yY', 'cells': 'xX', 'payload': [('dish', 0.0, 0.0, 0.85), ('dish', 0.5, -0.5, 0.1)], 'wings': None})
    return palette(m, {**COMMON_FOLDS})
