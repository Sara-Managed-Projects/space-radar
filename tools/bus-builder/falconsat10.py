"""FalconSAT-10 (S58291, 2023), the US Air Force Academy's satellite of 2023, drawn in models/usmil-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S58291: 140 kg, 'Length' 1.0 m, 'Diameter' 0.6 m, 'Span' 1.0 m, bus 'Falconsat', shape 'Box'.
WHAT IS A FORM, NOT A PICTURE: a 1.0 x 0.6 x 1.0 m box with cells on three faces, corner rails, deck sensors, a GPS patch and whips.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "falconsat-10"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (1.0, 0.6, 1.0), "yYX", "#C3C9D0", cells=(5, 5))
    pad(m, (-0.5, 0, 0), (-1, 0, 0), (0, 1, 0), 0.5, 0.9, 0.004, GOLD, "side-blanket", role="foil")
    smallsat_detail(m, (1.0, 0.6, 1.0), deck="#8F97A3")
    return palette(m, {**COMMON_FOLDS})
