"""S5 (S44065, 2019-009D), AFRL's small GEO experiment, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S44065: bus 'Podsat', 61 kg, 'Length', 'Diameter' and 'Span' 0.5 m, shape 'Box+cyl+panel'.
WHAT IS A FORM, NOT A PICTURE: a 0.5 m box with a short cylinder on its Earth deck and one panel of cells on a face.
WHAT IS OURS (ESTIMATED): every proportion inside the 0.5 m envelope.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "s5-podsat"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, {"id": FILE_ID, "box": (0.45, 0.45, 0.4), "wall": GOLD, "tape": GOLD_D, "deck": SILVER_FOIL, "aft": GOLD, "rad_tiles": (1, 2)})
    m.add("cylinder", "body", SILVER_D, lib.frustum((0, 0, 0.2), (0, 0, 0.34), 0.12, 0.12, 16))
    m.add("panel-back", "body", BLACK, lib.box((0, 0.245, 0), (0.42, 0.02, 0.36)))
    el, st = flush_field((0, 0.255, 0), (1, 0, 0), (0, 0, 1), 0.4, 0.34, 3, 3, margin=0.02, gap=0.01)
    m.add("cells", "solar-panel", CELL, el)
    m.add("cell-frame", "body", SILVER_D, st)
    return palette(m, {**COMMON_FOLDS})
