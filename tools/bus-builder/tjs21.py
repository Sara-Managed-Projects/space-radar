"""TJS-21 (Tongxin Jishu Shiyan 21, S66586, 2025-269A), a Chinese communications technology test satellite, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S66586: maker 'SAST', bus 'TJS11', 4 000 kg, 'Length' 7.0 m, 'Diameter' 4.0 m, 'Span' 30 m, shape 'Box+ 2 pan+dish?'.
WHAT IS A FORM, NOT A PICTURE: a long box in black blanket with a big dish on the Earth deck, smaller reflectors off the walls, two wings of four panels.
WHAT IS OURS (ESTIMATED): the box's 2.5 x 2.5 x 5.0 m inside GCAT's sizes (the 7 m read as with the dish), the dish's 4.0 m, the 2.4 m panel width.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "tjs-21"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, {"id": FILE_ID, "box": (2.5, 2.5, 5.0), "wall": BLANKET_BLACK, "tape": GOLD, "deck": BLANKET_BLACK, "aft": BLANKET_BLACK, "rad_tiles": (4, 9)})
    odish(m, "big-dish", (0.0, 0.0, 4.2), (0, 0.15, 0.99), 2.0, 2.0, arm_from=(0, 0, 2.5), ribs=12)
    for s in (-1, 1):
        odish(m, "reflector-e" if s > 0 else "reflector-w", (0.0, s * 2.1, 1.0), (0, s * 0.6, 0.8), 0.9, 0.9, arm_from=(0, s * 1.25, 0.6), ribs=6)
    aft(m, {"box": (2.5, 2.5, 5.0), "ring": 0.6})
    if wings:
        wing_set(m, 2.5, 30.0, 4, 2.4, kind="v", yoke=1.4, cells=(5, 6))
    return palette(m, {**COMMON_FOLDS})
