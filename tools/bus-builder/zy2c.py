"""JB-3 3 (ZY-2C, NORAD 28470, 2004), the third of CAST's ZY-2 (Jianbing-3) imaging satellites, drawn in models/big-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S28470: 1 450 kg, Length 1.8 m, Diameter 2.0 m, Span 9.8 m, bus 'ZY', shape 'Box + Pan'.
WHAT IS A FORM, NOT A PICTURE: A 2.0 x 1.8 x 1.8 m box in white panels and gold blanket with a radiator, the camera's barrel and baffle and a data dish on its Earth deck, corner rails, two star trackers, two thruster pods, an engine, a GPS patch and a whip, and one wing of two panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "zy-2c"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (2.0, 1.8, 1.8)), 'white': 'xY', 'mli': ('Xy', '#C9A23A'), 'payload': [('camera', 0.2, 0.0, 0.45, 0.8), ('dish', -0.6, -0.5, 0.25)], 'wings': ('side', 3.8, 1.5, 2, (8, 4), (-1,)), 'engine': True})
    return palette(m, {**COMMON_FOLDS})
