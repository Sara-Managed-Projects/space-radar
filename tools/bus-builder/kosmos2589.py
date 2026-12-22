"""Kosmos-2589 (S64467, 2025-131A), a Russian military satellite in geostationary orbit, drawn in models/highorbit-10 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S64467: maker 'RESH/TSKHM', bus '14F166', 3 200 kg, 'Length' 4.0 m, 'Diameter' 2.0 m, 'Span' 4 m, shape 'Flared cyl' (no wings in the shape line).
WHAT IS A FORM, NOT A PICTURE: a cylinder in dark blanket that flares to a wider base, body-mounted cells round its upper half, a small dish and an antenna mast on the Earth end.
WHAT IS OURS (ESTIMATED): the flare's 2.4 m, the cell band, the dish and the mast.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "kosmos-2589"


def build(wings=True):
    m = Model(FILE_ID)
    drum(m, 16, 1.0, 1.6, z0=0.9, cells=(2, 5), top="#3A3F48", bottom="#3A3F48")
    m.add("lower", "body", "#3A3F48", lib.frustum((0, 0, -1.1), (0, 0, 0.1), 1.0, 1.0, 16, caps=False))
    m.add("flare", "body", "#4A4F58", lib.frustum((0, 0, -2.0), (0, 0, -1.1), 1.2, 1.0, 16, caps=False))
    m.add("base", "body", "#2A2C31", lib.disc((0, 0, -2.0), (0, 0, -1), 1.2, 16))
    odish(m, "dish", (0.3, 0.2, 2.1), (0, 0.2, 0.98), 0.45, 0.45, arm_from=(0.3, 0.2, 1.7), ribs=6, depth=0.14)
    mast(m, (-0.4, -0.3, 1.7), (-0.4, -0.3, 2.6), r=0.03)
    return palette(m, {**COMMON_FOLDS})
