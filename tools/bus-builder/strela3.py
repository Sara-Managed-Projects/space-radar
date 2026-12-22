"""Strela-3 (S37153, 2010-043D), ISS Reshetnev's store-and-forward military communications satellite of 2010, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S37153: 225 kg, 'Length' 1.6 m, 'Diameter' 0.8 m, 'Span' 7.0 m, bus 'Strela-3', shape 'Cyl + Ant'.
WHAT IS A FORM, NOT A PICTURE: a 12-sided cylinder 0.8 m across and 1.6 m long with cells round it, a dome and antenna on the Earth end, and a gravity-gradient boom 5 m long to a tip mass away from the Earth.
WHAT IS OURS (ESTIMATED): the dome, the antenna, the boom's 5 m and the tip mass.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "strela-3"


def build(wings=True):
    m = Model(FILE_ID)
    drum(m, 12, 0.4, 1.6, z0=0.0, cells=(1, 6), top="#8F97A3", bottom="#5A606A")
    m.add("dome", "body", WHITE, lib.sphere((0, 0, 0.8), 0.22, 6, 12, top=90.0, axis=(0, 0, 1)))
    for k in range(4):
        a = k * math.pi / 2 + math.pi / 4
        whip(m, (0.3 * math.cos(a), 0.3 * math.sin(a), 0.8), (0.3 * math.cos(a), 0.3 * math.sin(a), 1.3), r=0.01)
    mast(m, (0, 0, -0.8), (0, 0, -5.6), r=0.02)
    m.add("tip-mass", "body", GREY, lib.sphere((0, 0, -5.7), 0.1, 6, 10))
    return palette(m, {**COMMON_FOLDS})
