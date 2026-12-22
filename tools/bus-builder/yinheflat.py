"""Galaxy Space's flat-panel broadband test satellite 2023-104A (NORAD 57424, 2023), drawn in models/big-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S57424: 300 kg, Length 0.6 m, Diameter 3.4 m, Span 10.0 m, owner YINHE, shape 'Box + Pan'.
WHAT IS A FORM, NOT A PICTURE: A flat 3.4 x 1.4 x 0.6 m box in white panels and dark blanket with a radiator, a phased array of 96 tiles over its Earth face, corner rails, two star trackers, two thruster pods, a GPS patch and a whip, and one wing of two long panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "yinhe-flat"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (3.4, 1.4, 0.6)), 'white': 'xXY', 'mli': ('y', '#2B2E35'), 'tile': 0.3, 'payload': [('array', 3.3, 1.3, 16, 6)], 'wings': ('side', 3.2, 1.2, 2, (8, 3), (-1,))})
    return palette(m, {**COMMON_FOLDS})
