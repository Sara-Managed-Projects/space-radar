"""Pakistan's PRSC-S1 (NORAD 65055, 2025), a remote-sensing satellite of SUPARCO, drawn in models/big-7 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S65055: 400 kg, Length 1.0 m, Diameter 1.0 m, Span 4.0 m (all flagged uncertain), bus 'PRSS', shape 'Box+2 pan'.
WHAT IS A FORM, NOT A PICTURE: A 1.0 m box in white panels and gold blanket with a radiator, a camera barrel, a data dish and an instrument box on its Earth deck, corner rails, two star trackers, two thruster pods, a GPS patch and a whip, and two wings of one panel with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "prsc-s1"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (1.0, 1.0, 1.0)), 'white': 'xXY', 'mli': ('y', '#C9A23A'), 'payload': [('camera', -0.1, 0.1, 0.2, 0.45), ('dish', 0.3, -0.3, 0.1), ('box', 0.3, 0.3, (0.2, 0.2, 0.15), '#C9A23A')], 'wings': ('side', 1.4, 0.9, 1, (6, 4))})
    return palette(m, {**COMMON_FOLDS})
