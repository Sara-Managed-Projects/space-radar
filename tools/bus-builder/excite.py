"""NovaWurks' HiSat cell satellites flown for DARPA and the Space Test Program: EXCITE (S43819, 2018) and ATHENA EPIC (S64871, 2025), drawn in models/usmil-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S43819: 155 kg, 1.0 m, bus 'HISat', shape 'Box'; S64871: 110 kg, 0.5 m, bus 'HiSat', shape 'Cyl + 2 pan'.
WHAT IS A FORM, NOT A PICTURE: a 1.0 m stack of 2 x 2 x 2 HiSat cells, each a 0.48 m box with cells on its outer faces and a silver edge frame, deck sensors and whips.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "hisat"


def build(wings=True):
    m = Model(FILE_ID)
    for ix in (-1, 1):
        for iy in (-1, 1):
            for iz in (-1, 1):
                c = (ix * 0.25, iy * 0.25, iz * 0.25)
                faces = ("X" if ix > 0 else "x") + ("Y" if iy > 0 else "y")
                cellbox(m, c, (0.48, 0.48, 0.48), faces, "#C3C9D0", cells=(3, 3), label="hisat")
    smallsat_detail(m, (1.0, 1.0, 1.0), deck="#8F97A3")
    return palette(m, {**COMMON_FOLDS})
