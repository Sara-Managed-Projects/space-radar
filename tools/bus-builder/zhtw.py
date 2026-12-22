"""Zhihui Tianwang-1 01A and 01B (S59705, S59706, 2024-087A/B), SAST's pair of GEO communications satellites, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S59705, S59706: maker 'SAST', bus 'ZHTW', 2 000 kg, 'Length' 3.0 m, 'Diameter' 2.0 m, 'Span' 20 m, shape 'Box + 2 Pan'.
WHAT IS A FORM, NOT A PICTURE: a box in silver blanket with white radiators, one reflector off the east wall, a flat array on the Earth deck, two wings of three panels.
WHAT IS OURS (ESTIMATED): the box's 1.8 x 2.0 x 2.6 m, the reflector's 1.8 m, the array, the 2.0 m panel width.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "zhihui-tianwang"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, {"id": FILE_ID, "box": (1.8, 2.0, 2.6), "wall": SILVER_FOIL, "tape": SILVER_D, "deck": "#B9BEC6", "aft": SILVER_FOIL, "rad_tiles": (3, 5)})
    odish(m, "reflector", (0.0, 1.9, 0.7), (0, 0.6, 0.8), 0.9, 0.9, arm_from=(0, 1.0, 0.4), ribs=8)
    m.add("array", "body", WHITE, lib.box((0, -0.3, 1.34), (1.2, 0.9, 0.08)))
    aft(m, {"box": (1.8, 2.0, 2.6), "ring": 0.5})
    if wings:
        wing_set(m, 1.8, 20.0, 3, 2.0, kind="v", yoke=1.0, cells=(4, 5))
    return palette(m, {**COMMON_FOLDS})
