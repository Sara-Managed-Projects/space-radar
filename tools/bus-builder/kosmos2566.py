"""Kosmos-2566 (S54383, 2022) and Kosmos-2571 (S58172, 2023), small Russian military satellites, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S54383 and S58172: 10 kg, 'Length' 0.3 m, 'Diameter' 0.2 m, 'Span' 0.3 m, bus unknown, shape 'Box?'.
WHAT IS A FORM, NOT A PICTURE: a 0.3 x 0.2 x 0.3 m box with cells on its two broad faces and a whip.
WHAT IS OURS (ESTIMATED): every proportion inside GCAT's envelope.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "kosmos-2566"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.3, 0.2, 0.3), "yY", "#3A3F48", cells=(2, 2))
    whip(m, (0.1, 0, 0.15), (0.1, 0, 0.45), r=0.004)
    return palette(m, {**COMMON_FOLDS})
