"""CAST's technology test satellite TECMS (NORAD 53346, 2022), drawn in models/big-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S53346: 1 500 kg, Length 1.0 m, Diameter 1.0 m, Span 4.0 m, bus 'CAST-968?', shape 'Box + 2 Pan'.
WHAT IS A FORM, NOT A PICTURE: A 1.0 m box in white panels and gold blanket with a radiator, a data dish, a radome and an instrument box on its Earth deck, corner rails, two star trackers, two thruster pods, a GPS patch and a whip, and two panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "tecms"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (1.0, 1.0, 1.0)), 'white': 'xXY', 'mli': ('y', '#C9A23A'), 'payload': [('dish', 0.25, 0.25, 0.22), ('dome', -0.25, 0.25, 0.13), ('box', 0.0, -0.25, (0.4, 0.3, 0.2), '#C9A23A')], 'wings': ('side', 1.4, 0.9, 1, (5, 3))})
    return palette(m, {**COMMON_FOLDS})
