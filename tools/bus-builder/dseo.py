"""Singapore's DS-EO (NORAD 52935, 2022), an Earth-imaging satellite of DSTA and ST Engineering, drawn in models/big-7 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S52935: 365 kg, Length 2.0 m, Diameter 2.0 m (both flagged uncertain), Span 2.0 m, bus 'DS-EO', shape 'Box+pan?'.
WHAT IS A FORM, NOT A PICTURE: A 1.6 x 1.6 x 2.0 m box with cells on two faces, white panels and a radiator on the others, a large camera barrel with its baffle and a data dish on its Earth deck, corner rails, two star trackers, two thruster pods, a GPS patch and a whip.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "ds-eo"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (1.6, 1.6, 2.0)), 'white': 'yY', 'cells': 'xX', 'payload': [('camera', 0.0, 0.1, 0.4, 0.7), ('dish', 0.55, -0.55, 0.12)], 'wings': None})
    return palette(m, {**COMMON_FOLDS})
