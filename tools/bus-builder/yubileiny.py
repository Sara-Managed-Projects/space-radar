"""Yubileiny (RS-30, S32953, 2008-025B), Reshetnev's and the Siberian aerospace university's small satellite of 2008, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S32953: 48 kg, 'Length' 1.0 m, 'Diameter' 0.4 m, 'Span' 1.0 m, bus 'Yubilyeniy', shape 'Hex Cyl + Ant'.
WHAT IS A FORM, NOT A PICTURE: a hexagonal prism 0.4 m across and 1.0 m long, cells on its sides, silver end decks, four whip antennas off the Earth end.
WHAT IS OURS (ESTIMATED): the cells, the four whips and their tilt.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "yubileiny"


def build(wings=True):
    m = Model(FILE_ID)
    drum(m, 6, 0.4 / 2 / math.cos(math.pi / 6), 1.0, z0=0.0, cells=(1, 5), top=SILVER_FOIL, bottom=SILVER_FOIL)
    for k in range(4):
        a = k * math.pi / 2
        whip(m, (0.12 * math.cos(a), 0.12 * math.sin(a), 0.5), (0.5 * math.cos(a), 0.5 * math.sin(a), 0.9), r=0.005)
    m.add("separation-ring", "body", GREY, lib.frustum((0, 0, -0.56), (0, 0, -0.5), 0.13, 0.13, 12))
    return palette(m, {**COMMON_FOLDS})
