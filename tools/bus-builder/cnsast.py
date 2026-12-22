"""The large Chinese geostationary satellites GCAT puts on SAST's (Shanghai) bus with a question mark: ZhongXing-3A, ZhongXing-3B, ZhongXing-4A, TJS-12, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S60179, S60606, S62374, S64062: maker 'SISE', bus 'FY-4?', 5 000 kg, 'Length' 5.0 m, 'Diameter' 2.5 m, 'Span' 30 m, shape 'Box + 2 Pan'.
WHAT IS A FORM, NOT A PICTURE: a tall box in gold and black blanket with white radiators, a reflector off each of the east and west walls, a deck dish, two wings of four panels. One form for the four; the card says the kind of thing.
WHAT IS OURS (ESTIMATED): the box's 2.4 x 2.5 x 4.0 m inside GCAT's sizes, the reflectors' 2.4 m, the deck dish, the 2.6 m panel width.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "cn-geo-sast"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, {"id": FILE_ID, "box": (2.4, 2.5, 4.0), "wall": GOLD, "tape": BLANKET_BLACK, "deck": GOLD_L, "aft": BLANKET_BLACK, "rad_tiles": (4, 8), "crinkle": 0.03})
    for s in (-1, 1):
        odish(m, "reflector-e" if s > 0 else "reflector-w", (0.0, s * 2.3, 1.2), (0, s * 0.6, 0.8), 1.2, 1.2, arm_from=(0, s * 1.25, 0.8), ribs=8)
    odish(m, "deck-dish", (0.4, 0.0, 2.6), (0, 0, 1), 0.6, 0.6, arm_from=(0.4, 0.0, 2.0), ribs=6)
    horn_array(m, "horns", (-0.6, 0.0, 2.0), (0, 0, 1), (0, 1, 0), 2, 3, 0.2, 0.08, 0.22, plate_col=GOLD_D, horn_col=WHITE)
    aft(m, {"box": (2.4, 2.5, 4.0), "ring": 0.6})
    if wings:
        wing_set(m, 2.4, 30.0, 4, 2.6, kind="v", yoke=1.4, cells=(5, 6))
    return palette(m, {**COMMON_FOLDS})
