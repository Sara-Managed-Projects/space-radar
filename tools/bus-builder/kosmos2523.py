"""Kosmos-2523 (S42986, 2017-037D), a small Russian military satellite of 2017, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S42986: 47 kg, 'Length' 0.4 m, 'Diameter' 0.2 m, 'Span' 0.4 m, bus 'Naprazheniye?', shape 'Box'.
WHAT IS A FORM, NOT A PICTURE: a 0.4 x 0.2 x 0.4 m box with cells on its two broad faces and a whip.
WHAT IS OURS (ESTIMATED): the cells and the whip.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "kosmos-2523"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.4, 0.2, 0.4), "yY", "#5A606A", cells=(2, 2))
    whip(m, (0.15, 0, 0.2), (0.15, 0, 0.55), r=0.005)
    return palette(m, {**COMMON_FOLDS})
