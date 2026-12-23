"""K2 Space's Gravitas (NORAD 68495, 2026), a 2 t demonstration satellite, drawn in models/big-7 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S68495: 2 000 kg, Length 3.0 m, Diameter 3.0 m, Span 40.0 m, bus 'Gravitas', shape 'Box + 2 pan'.
WHAT IS A FORM, NOT A PICTURE: A 3.0 m box in white panels and gold blanket with a radiator, a phased array, a dish and an instrument box on its Earth deck, corner rails, two star trackers, two thruster pods, an engine, a GPS patch and a whip, and two long wings of four panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "gravitas"


def build(wings=True):
    m = Model(FILE_ID)
    standard(m, {'body': ('box', (3.0, 3.0, 3.0)), 'white': 'xXY', 'mli': ('y', '#C9A23A'), 'tile': 0.75, 'payload': [('array', 1.6, 1.6, 6, 6), ('dish', -1.05, 1.0, 0.35), ('box', 1.0, -1.05, (0.6, 0.5, 0.4), '#C9A23A')], 'wings': ('side', 4.6, 2.8, 4, (10, 6)), 'engine': True})
    # the big blanket's crinkle reaches the core 3 cm under it; draw the core 12 cm in
    m.parts = [(l, r, c, lib.box((0, 0, 0), (2.88, 2.88, 2.88))) if l == "core" else (l, r, c, mesh) for (l, r, c, mesh) in m.parts]
    return palette(m, {**COMMON_FOLDS})
