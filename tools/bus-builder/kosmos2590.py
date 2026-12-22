"""Kosmos-2590 (S64527, 2025-131B), the small satellite released by Kosmos-2589, drawn in models/highorbit-10 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S64527: bus '14F166-SS', 200 kg, 'Length', 'Diameter' and 'Span' 0.5 m, shape 'Box?'.
WHAT IS A FORM, NOT A PICTURE: a 0.5 m box in gold blanket with cells on two faces and a short antenna.
WHAT IS OURS (ESTIMATED): every proportion inside GCAT's 0.5 m.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "kosmos-2590"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, {"id": FILE_ID, "box": (0.5, 0.5, 0.5), "wall": GOLD, "tape": GOLD_D, "deck": SILVER_FOIL, "aft": GOLD, "rad_tiles": (1, 2)})
    for s in (-1, 1):
        m.add("panel-back", "body", BLACK, lib.box((0, s * 0.265, 0), (0.44, 0.02, 0.44)))
        el, st = flush_field((0, s * 0.28, 0), (1, 0, 0), (0, 0, 1), 0.42, 0.42, 3, 3, margin=0.02, gap=0.01)
        m.add("cells", "solar-panel", CELL, el)
        m.add("cell-frame", "body", SILVER_D, st)
    mast(m, (0.15, 0.15, 0.25), (0.15, 0.15, 0.55), r=0.012)
    return palette(m, {**COMMON_FOLDS})
