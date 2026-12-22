"""Marafon-IoT (Marafon-D GVM, S59072, 2024; 2025-313B and D, S67249 and S67251), ISS Reshetnev's Internet-of-Things satellites, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT: 50-67 kg, 'Length' 0.7 m, 'Diameter' 0.3 m, 'Span' 0.7 m, bus 'Marafon', shape 'Box'.
WHAT IS A FORM, NOT A PICTURE: a 0.7 x 0.3 x 0.7 m box with cells on its two broad faces, a patch antenna on the Earth face and two whips.
WHAT IS OURS (ESTIMATED): the cells, the patch, the whips.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "marafon"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.7, 0.3, 0.7), "yY", "#C3C9D0", cells=(3, 3))
    pad(m, (0, 0, 0.35), (0, 0, 1), (1, 0, 0), 0.3, 0.2, 0.02, WHITE, "patch", role="body")
    for s in (-1, 1):
        whip(m, (s * 0.3, 0, 0.35), (s * 0.3, 0, 0.75), r=0.006)
    return palette(m, {**COMMON_FOLDS})
