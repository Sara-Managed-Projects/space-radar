"""SAST's experimental satellite 2023-048A (NORAD 56157, 2023), drawn in models/big-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S56157: 500 kg, Length 0.5 m, Diameter 0.5 m, Span 1.0 m, maker SAST, shape 'Box + 2 Pan'.
WHAT IS A FORM, NOT A PICTURE: A 0.5 m box in white panels and gold blanket with a radiator, a camera barrel and an instrument box on its Earth deck, corner rails, two star trackers, two thruster pods, a GPS patch and a whip, and two small panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "sast-test-500"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (0.5, 0.5, 0.5)), 'white': 'xXY', 'mli': ('y', '#C9A23A'), 'tile': 0.17, 'payload': [('camera', 0.08, 0.0, 0.1, 0.2), ('box', -0.12, 0.1, (0.12, 0.12, 0.08), '#C9A23A')], 'wings': ('side', 0.22, 0.4, 1, (2, 3))})
    return palette(m, {**COMMON_FOLDS})
