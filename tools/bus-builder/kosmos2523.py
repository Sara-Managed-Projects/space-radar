"""Kosmos-2523 (S42986, 2017-037D), a small Russian military satellite of 2017, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S42986: 47 kg, 'Length' 0.4 m, 'Diameter' 0.2 m, 'Span' 0.4 m, bus 'Naprazheniye?', shape 'Box'.
WHAT IS A FORM, NOT A PICTURE: a 0.4 x 0.2 x 0.4 m box with cells on its two broad faces, gold and white side blankets, corner rails, a deck with GPS and S-band patches, a whip and sun sensors, a star tracker, a thruster and a magnetometer boom aft.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the deck and its sensors, the aft parts, the finishes.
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
    cellbox(m, (0, 0, 0), (0.4, 0.2, 0.4), "yY", "#5A606A", cells=(4, 4))
    for s in (-1, 1):
        pad(m, (s * 0.2, 0, 0), (s, 0, 0), (0, 1, 0), 0.16, 0.34, 0.004, GOLD if s > 0 else "#E6E9EE", "side-blanket", role="foil")
    smallsat_detail(m, (0.4, 0.2, 0.4), deck="#3A3F48")
    pad(m, (0.1, 0.0, 0.206), (0, 0, 1), (1, 0, 0), 0.1, 0.1, 0.01, "#E6E2D8", "s-band-patch", role="body")
    return palette(m, {**COMMON_FOLDS})
