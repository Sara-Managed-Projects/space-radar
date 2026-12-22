"""SKRL-756 (Kosmos-2493, S39490; Kosmos-2494, S39491), radar calibration spheres of 2013, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S39490 and S39491: 50 kg, 0.8 m, bus 'SKRL', shape 'Sphere'.
WHAT IS A FORM, NOT A PICTURE: a plain aluminium sphere 0.8 m across.
WHAT IS OURS (ESTIMATED): the finish.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "skrl-756"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("sphere", "body", "#C3C9D0", lib.sphere((0, 0, 0), 0.4, 14, 24))
    return palette(m, {**COMMON_FOLDS})
