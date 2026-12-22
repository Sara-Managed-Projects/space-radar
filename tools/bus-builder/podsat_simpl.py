# models/usmil-2's PODSAT builder, renamed from podsat.py in merge train batch 9 because highorbit-9's S5 builder had the name first.
"""PODSAT (S43229, 2018-023), DARPA's small satellite flown with NovaWurks' SIMPL, drawn in models/usmil-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S43229: 90 kg, 0.3 m, bus 'SIMPL', shape 'Box'.
WHAT IS A FORM, NOT A PICTURE: a 0.3 m box with cells on four faces, corner rails, deck sensors, a GPS patch and a whip.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "podsat"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.3, 0.3, 0.3), "xXyY", "#C3C9D0", cells=(3, 3))
    smallsat_detail(m, (0.3, 0.3, 0.3), deck=GOLD)
    return palette(m, {**COMMON_FOLDS})
