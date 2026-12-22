"""Jam-e Jam 1 (S67757, 2026-028B), Iran's small communications satellite, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S67757: maker 'RESH?', bus unknown, 150 kg, 'Length' and 'Diameter' 0.5 m, 'Span' 2 m, shape 'Box + 2 pan?'.
WHAT IS A FORM, NOT A PICTURE: a 0.5 m box in gold blanket with a small dish on its Earth deck and two wings of one panel.
WHAT IS OURS (ESTIMATED): everything but GCAT's sizes: the dish, the panels' 0.5 x 0.7 m.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "jam-e-jam-1"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, {"id": FILE_ID, "box": (0.5, 0.5, 0.5), "wall": GOLD, "tape": GOLD_D, "deck": SILVER_FOIL, "aft": GOLD, "rad_tiles": (1, 2)})
    odish(m, "dish", (0.0, 0.05, 0.42), (0, 0.2, 0.98), 0.18, 0.18, arm_from=(0, 0.05, 0.25), ribs=4)
    if wings:
        wing_set(m, 0.5, 2.0, 1, 0.5, kind="v", yoke=0.12, cells=(2, 3))
    return palette(m, {**COMMON_FOLDS})
