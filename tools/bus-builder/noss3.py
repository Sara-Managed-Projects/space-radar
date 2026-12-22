"""USA 119 (S23893, 1996-029A), a third-generation Naval Ocean Surveillance System satellite of the National Reconnaissance Office, drawn in models/usmil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S23893: 3 000 kg, 'Length' 3.0 m, 'Diameter' 4.0 m, 'Span' 4.0 m, bus 'NOSS B', shape 'Cyl'.
WHAT IS A FORM, NOT A PICTURE: a 16-sided cylinder 4.0 m across and 3.0 m long in dark blanket with a band of cells, an Earth deck with a ring of antenna stubs and a central dish.
WHAT IS OURS (ESTIMATED): the cell band, the deck's antennas and dish.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "noss-3"


def build(wings=True):
    m = Model(FILE_ID)
    drum(m, 16, 2.0, 1.2, z0=-0.6, cells=(1, 3), top="#3A3F48", bottom="#3A3F48")
    m.add("upper-hull", "foil", "#2E3138", lib.frustum((0, 0, 0.0), (0, 0, 1.5), 2.0, 2.0, 16, caps=False))
    m.add("earth-deck", "body", "#8F97A3", lib.disc((0, 0, 1.5), (0, 0, 1), 2.0, 16))
    m.add("lower-hull", "foil", "#2E3138", lib.frustum((0, 0, -1.5), (0, 0, -1.2), 2.0, 2.0, 16, caps=False))
    m.add("aft-deck", "body", "#5A606A", lib.disc((0, 0, -1.5), (0, 0, -1), 2.0, 16))
    for k in range(8):
        a = 2 * math.pi * k / 8
        m.add("antenna-stub", "body", WHITE, lib.frustum((1.5 * math.cos(a), 1.5 * math.sin(a), 1.5), (1.5 * math.cos(a), 1.5 * math.sin(a), 1.9), 0.08, 0.05, 8))
    odish(m, "dish", (0, 0, 1.9), (0, 0, 1), 0.6, 0.6, arm_from=(0, 0, 1.5), ribs=8, depth=0.15)
    return palette(m, {**COMMON_FOLDS})
