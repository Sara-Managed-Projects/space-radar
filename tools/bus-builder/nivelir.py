"""Nivelir (Kosmos-2504, S40555; Kosmos-2538, S44424; 2022-089C, S64627), TsNIIKhM's small inspector satellites in low orbit, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT: 100 kg, 'Length' 1.0 m, 'Diameter' 0.4 m, 'Span' 1.0 m, bus 'Nivelir', shape 'Hex Cyl + Ant'.
WHAT IS A FORM, NOT A PICTURE: a hexagonal prism 0.4 m across and 1.0 m long, cells on its six sides, dark end decks, an antenna mast and two whips.
WHAT IS OURS (ESTIMATED): the cell layout, the mast and whips, the small nozzle.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "nivelir"


def build(wings=True):
    m = Model(FILE_ID)
    drum(m, 6, 0.4 / 2 / math.cos(math.pi / 6), 1.0, z0=0.0, cells=(1, 4), top="#3A3F48", bottom="#3A3F48")
    mast(m, (0, 0, 0.5), (0, 0, 0.94), r=0.012)
    m.add("antenna-cap", "body", WHITE, lib.disc((0, 0, 0.95), (0, 0, 1), 0.05, 10))
    for s in (-1, 1):
        whip(m, (s * 0.1, 0.05, -0.5), (s * 0.35, 0.05, -0.85), r=0.005)
    m.add("nozzle", "body", GREY, lib.frustum((0, 0, -0.6), (0, 0, -0.5), 0.04, 0.025, 8, caps=False))
    return palette(m, {**COMMON_FOLDS})
