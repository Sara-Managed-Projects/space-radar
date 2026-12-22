"""21AT's high-resolution imaging satellite BEIJING-3B (NORAD 53587, 2022), built by DFH Satellite, drawn in models/big-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S53587: 4 000 kg, Length 3.0 m, Diameter 2.0 m, Span 8.0 m, bus 'BJ3B', shape 'Hex cyl + 3 pan'.
WHAT IS A FORM, NOT A PICTURE: A hexagonal body 2.0 m across in white panels and gold blanket with the telescope's barrel and baffle on its Earth end, two star trackers, two thruster pods, a GPS patch and a whip at the other, and three panels fanned round it with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "beijing-3b"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('prism', 6, 0.95, 3.0), 'mli': ('', '#C9A23A'), 'payload': [('camera', 0.0, 0.0, 0.6, 1.0), ('dish', 0.0, -0.75, 0.18)], 'wings': ('star', 3, 2.6, 1.2)})
    return palette(m, {**COMMON_FOLDS})
