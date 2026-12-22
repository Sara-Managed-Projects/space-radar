"""the CAST-3000E experimental satellite 2021-050D (NORAD 48843, 2021), released by DFH Satellite, drawn in models/big-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S48843: 3 000 kg, Length 2.0 m, Diameter 2.0 m, Span 2.0 m, bus 'CAST-3000E', shape 'Box + 2 pan?'.
WHAT IS A FORM, NOT A PICTURE: A 2.0 m box in white panels and gold blanket with a radiator, a phased array, a data dish and an instrument box on its Earth deck, corner rails, two star trackers, two thruster pods, an engine, a GPS patch and a whip, and two short panels folded at its sides with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "cast3000e-test"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (2.0, 2.0, 2.0)), 'white': 'xXY', 'mli': ('y', '#C9A23A'), 'payload': [('array', 1.0, 1.0, 6, 6), ('dish', 0.7, 0.7, 0.25), ('box', -0.65, -0.6, (0.4, 0.4, 0.3), '#C9A23A')], 'wings': None, 'engine': True})
    return palette(m, {**COMMON_FOLDS})
