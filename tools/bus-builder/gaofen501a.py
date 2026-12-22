"""China's hyperspectral Earth-observation satellite GAOFEN-5 01A (NORAD 54640, 2022), built by SAST, drawn in models/big-3 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S54640: 2 000 kg, Length 2.0 m, Diameter 2.0 m, Span 8.0 m, bus 'SAST-1000', shape 'Box + 1 Pan'.
WHAT IS A FORM, NOT A PICTURE: A 2.0 m box in white panels and gold blanket with a radiator, four imager barrels with baffles and a data dish on its Earth deck, corner rails, two star trackers, two thruster pods, an engine, a GPS patch and a whip, and one wing of two panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "gaofen-5-01a"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (2.0, 2.0, 2.0)), 'white': 'xY', 'mli': ('Xy', '#C9A23A'), 'payload': [('camera', -0.45, 0.4, 0.3, 0.6), ('camera', 0.35, 0.45, 0.22, 0.5), ('camera', 0.4, -0.3, 0.2, 0.4), ('camera', -0.4, -0.4, 0.17, 0.35), ('dish', 0.0, -0.7, 0.2)], 'wings': ('side', 2.9, 1.8, 2, (8, 5), (-1,)), 'engine': True})
    return palette(m, {**COMMON_FOLDS})
