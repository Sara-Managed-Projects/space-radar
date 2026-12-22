"""China's SDGSAT-1 (NORAD 49387, 2021), the CAS science satellite for the UN sustainable-development goals, with thermal, low-light and multispectral imagers, drawn in models/big-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S49387: 500 kg, Length 2.0 m, Diameter 1.0 m, Span 3.0 m, bus 'SDGSAT', shape 'Box+pan'.
WHAT IS A FORM, NOT A PICTURE: A 1.0 x 1.0 x 2.0 m box in white panels and gold blanket with a radiator, three imager barrels with baffles on its Earth deck, corner rails, two star trackers, two thruster pods, a GPS patch and a whip, and one wing of one panel with a framed back.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "sdgsat-1"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (1.0, 1.0, 2.0)), 'white': 'xXY', 'mli': ('y', '#C9A23A'), 'payload': [('camera', -0.25, 0.15, 0.17, 0.4), ('camera', 0.2, 0.2, 0.14, 0.35), ('camera', 0.15, -0.25, 0.12, 0.3)], 'wings': ('side', 1.9, 1.2, 1, (6, 4), (-1,))})
    return palette(m, {**COMMON_FOLDS})
