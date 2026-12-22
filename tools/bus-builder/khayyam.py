"""Iran's Khayyam (NORAD 53370, 2022), an imaging satellite built in Russia by VNIIEM, drawn in models/big-7 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S53370: 650 kg, Length 1.0 m, Diameter 0.6 m, Span 6.0 m, bus 'Kanopus?', shape 'Box+ 2 pan'.
WHAT IS A FORM, NOT A PICTURE: A 0.7 x 0.6 x 1.0 m box in white panels and gold blanket with a radiator, a camera barrel with its baffle and a small dish on its Earth deck, corner rails, two star trackers, two thruster pods, a GPS patch and a whip, and two wings of two panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "khayyam"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (0.7, 0.6, 1.0)), 'white': 'xXY', 'mli': ('y', '#C9A23A'), 'payload': [('camera', 0.0, 0.05, 0.2, 0.4), ('dish', 0.22, -0.2, 0.06)], 'wings': ('side', 1.2, 0.8, 2, (5, 3))})
    return palette(m, {**COMMON_FOLDS})
