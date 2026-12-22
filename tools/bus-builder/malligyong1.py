"""North Korea's MALLIGYONG-1 (NORAD 58400, 2023), its first reconnaissance satellite to reach orbit, drawn in models/big-3 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S58400: 200 kg, Length 1.2 m, Diameter 0.8 m, Span 1.2 m, bus 'TD Satellite', shape 'Box'.
WHAT IS A FORM, NOT A PICTURE: A 0.8 x 0.8 x 1.2 m box with cells on three long faces, white panels and a radiator on the fourth, a camera barrel with its baffle and an antenna on its Earth deck, corner rails, two star trackers, two thruster pods, a GPS patch and a whip.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "malligyong-1"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (0.8, 0.8, 1.2)), 'white': 'Y', 'cells': 'xXy', 'payload': [('camera', 0.0, 0.05, 0.2, 0.4), ('dish', 0.25, -0.25, 0.08)], 'wings': None})
    return palette(m, {**COMMON_FOLDS})
