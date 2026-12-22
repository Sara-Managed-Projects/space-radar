"""NTS-3 (S65160, 2025-173A), AFRL's Navigation Technology Satellite 3, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S65160: bus 'ESPAStar' (Northrop Grumman), 1 250 kg, 'Length' 2.0 m, 'Diameter' 2.0 m, 'Span' 5 m, shape 'Box + 2 pan'.
WHAT IS A FORM, NOT A PICTURE: a box on a ring with a large flat phased-array antenna on its Earth deck, a helix antenna, two short wings of one panel.
WHAT IS OURS (ESTIMATED): the array's 1.6 m square, the helix, the ring's depth, the 1.4 m panels.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "nts-3"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, {"id": FILE_ID, "box": (1.6, 1.6, 1.4), "wall": BLANKET_BLACK, "tape": SILVER_D, "deck": "#B9BEC6", "aft": BLANKET_BLACK, "rad_tiles": (2, 3)})
    m.add("ring", "body", "#B9BEC6", lib.frustum((0, 0, -1.0), (0, 0, -0.7), 0.7, 0.7, 24))
    m.add("array", "body", WHITE, lib.box((0, 0, 0.79), (1.7, 1.7, 0.08)))
    for i in range(4):
        for j in range(4):
            m.add("array-tile", "body", "#C9CDD3", lib.box((-0.6 + i * 0.4, -0.6 + j * 0.4, 0.84), (0.32, 0.32, 0.02)))
    helix(m, (0.65, 0.65, 0.85), (0.65, 0.65, 1.4), 0.06, 5)
    if wings:
        wing_set(m, 1.6, 5.0, 1, 1.4, kind="v", yoke=0.25, cells=(4, 4))
    return palette(m, {**COMMON_FOLDS})
