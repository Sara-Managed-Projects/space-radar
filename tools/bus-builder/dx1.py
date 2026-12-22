"""DX1 (S40071, 2014-037H), Dauria Aerospace's demonstration microsatellite of 2014, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S40071: 21 kg, 0.2 m, bus 'DX-1', shape 'Box'.
WHAT IS A FORM, NOT A PICTURE: a 0.2 m cube with cells on four faces and a whip.
WHAT IS OURS (ESTIMATED): the cells and the whip.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "dx-1"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.2, 0.2, 0.2), "xXyY", "#8F97A3", cells=(2, 2))
    whip(m, (0.06, 0.06, 0.1), (0.06, 0.06, 0.4), r=0.004)
    return palette(m, {**COMMON_FOLDS})
