"""Strela-1M class small satellites flown as amateur radio craft (Radio-ROSTO / RS-15, S23439, 1994; Mozhaets-4 / RS-22, S27939, 2003), drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S23439: 70 kg, 0.8 m, shape 'Poly'; S27939: 64 kg, 1.0 m, shape 'Poly'; bus 'Strela-1M' for both.
WHAT IS A FORM, NOT A PICTURE: a faceted ball 0.9 m across covered in cells, four whips and a short boom.
WHAT IS OURS (ESTIMATED): the facets' count, the whips, the boom.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "strela-1m"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("core", "body", BLACK, lib.sphere((0, 0, 0), 0.43, 5, 10))
    m.add("facets", "solar-panel", CELL, lib.sphere((0, 0, 0), 0.45, 5, 10))
    for k in range(4):
        a = k * math.pi / 2
        whip(m, (0.3 * math.cos(a), 0.3 * math.sin(a), 0.33), (0.75 * math.cos(a), 0.75 * math.sin(a), 0.65), r=0.006)
    mast(m, (0, 0, -0.45), (0, 0, -1.2), r=0.015)
    return palette(m, {**COMMON_FOLDS})
