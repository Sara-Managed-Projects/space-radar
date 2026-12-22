"""LES-5 (S02866, 1967-066E), MIT Lincoln Laboratory's UHF experimental satellite, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S02866: bus 'LES', 102 kg, 'Length' 1.7 m, 'Diameter' 1.2 m, shape 'Cyl'.
WHAT IS A FORM, NOT A PICTURE: a 24-sided drum covered in cells, a band of short UHF dipoles round its middle, dark end decks.
WHAT IS OURS (ESTIMATED): the side count, the dipoles' number and length.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "les-5"


def build(wings=True):
    m = Model(FILE_ID)
    drum(m, 24, 0.6, 1.7, cells=(2, 6), top=BLANKET_BLACK, bottom=BLANKET_BLACK)
    for k in range(8):
        a = (k + 0.5) * math.pi / 4
        c, s = math.cos(a), math.sin(a)
        mast(m, (0.6 * c, 0.6 * s, 0.0), (0.95 * c, 0.95 * s, 0.0), r=0.012, col=SILVER_D)
        mast(m, (0.95 * c, 0.95 * s, -0.3), (0.95 * c, 0.95 * s, 0.3), r=0.01, col=SILVER_D, label="dipole")
    return palette(m, {**COMMON_FOLDS})
