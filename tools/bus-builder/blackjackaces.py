"""DARPA's Blackjack Aces demonstration satellites (BLACKJACK ACES-1 to -3, 2023) on Blue Canyon Technologies' X-SAT bus, drawn in models/usmil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S56950, S56955, S56956: 200 kg, 'Length' 1.5 m, 'Diameter' 0.5 m, 'Span' 1.5 m, bus 'X-SAT', shape 'Box'.
WHAT IS A FORM, NOT A PICTURE: a box 0.5 x 1.5 x 1.5 m (thin across +X) with cells on its two broad faces, corner rails, a patch array, a laser terminal and two whips on the Earth face, gold and white end blankets, a star tracker, a thruster and a magnetometer boom aft.
WHAT IS OURS (ESTIMATED): every proportion inside GCAT's envelope.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "blackjack-aces"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.5, 1.5, 1.5), "xX", "#C3C9D0", cells=(6, 6))
    smallsat_detail(m, (0.5, 1.5, 1.5), deck="#C3C9D0", gps=False)
    pad(m, (0, 0.1, 0.756), (0, 0, 1), (1, 0, 0), 0.36, 0.8, 0.03, "#E6E9EE", "patch-array", role="body")
    for s in (-1, 1):
        pad(m, (0, s * 0.75, 0), (0, s, 0), (1, 0, 0), 0.4, 1.3, 0.006, GOLD if s > 0 else "#E6E9EE", "end-blanket", role="foil")
    m.add("laser-terminal", "body", "#2A2C31", lib.frustum((0.0, -0.5, 0.756), (0.0, -0.5, 0.86), 0.07, 0.07, 14))
    m.add("laser-window", "body", "#3A4A6A", lib.disc((0.0, -0.5, 0.863), (0, 0, 1), 0.06, 14))
    for s in (-1, 1):
        whip(m, (0.0, s * 0.7, 0.75), (0.0, s * 0.7, 1.2), r=0.006)
    return palette(m, {**COMMON_FOLDS})
