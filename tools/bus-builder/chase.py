"""China's CHASE (Xihe) solar H-alpha spectroscopic telescope satellite 2021-091B (NORAD 49316, 2021), for Nanjing University on SAST's bus, drawn in models/big-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S49316: 500 kg, Length 2.0 m, Diameter 1.0 m, Span 5.0 m, bus 'CHASE', shape 'Box+2 pan?'.
WHAT IS A FORM, NOT A PICTURE: A 1.0 x 1.0 x 2.0 m box in white panels and gold blanket with a radiator, the telescope's barrel and baffle with a guide camera on its Sun deck, corner rails, two star trackers, two thruster pods, a GPS patch and a whip, and two panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "chase"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (1.0, 1.0, 2.0)), 'white': 'xXY', 'mli': ('y', '#C9A23A'), 'payload': [('camera', 0.0, 0.05, 0.3, 0.7), ('camera', 0.33, -0.33, 0.07, 0.3)], 'wings': ('side', 1.9, 1.2, 1, (6, 4))})
    return palette(m, {**COMMON_FOLDS})
