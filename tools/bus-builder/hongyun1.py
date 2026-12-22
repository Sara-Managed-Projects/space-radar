"""CASIC's HONGYUN 1 (NORAD 43871, 2018), the test satellite of its Hongyun LEO broadband constellation, drawn in models/big-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S43871: 250 kg, Length 1.5 m, Diameter 0.5 m, Span 4.0 m, bus 'Hongyun', shape 'Box+2 pan'.
WHAT IS A FORM, NOT A PICTURE: A 0.5 x 0.5 x 1.5 m box in white panels and gold blanket with a radiator, a phased array of 16 tiles and a data dish on its Earth deck, corner rails, two star trackers, two thruster pods, a GPS patch and a whip, and two wings of two panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "hongyun-1"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (0.5, 0.5, 1.5)), 'white': 'xXY', 'mli': ('y', '#C9A23A'), 'payload': [('array', 0.46, 0.46, 4, 4)], 'wings': ('side', 0.8, 0.9, 2, (4, 4))})
    return palette(m, {**COMMON_FOLDS})
