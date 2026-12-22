"""STPSat-6 (S49817, 2021-118A), the Space Test Program satellite that carries NASA's laser relay demonstration, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S49817: bus 'A-500' (Northrop Grumman), 1 000 kg, 'Length' 2.0 m, 'Diameter' 1.0 m, 'Span' 2.0 m, shape 'Box+panels'.
WHAT IS A FORM, NOT A PICTURE: a box in white and black blanket with two fixed cell panels on its north and south faces, an optical head and a small dish on the Earth deck.
WHAT IS OURS (ESTIMATED): the box's 1.2 x 1.0 x 2.0 m, the panels, the optical head.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "stpsat-6"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, {"id": FILE_ID, "box": (1.2, 1.0, 2.0), "wall": "#E3E5E9", "tape": BLANKET_BLACK, "deck": BLANKET_BLACK, "aft": "#E3E5E9", "rad_tiles": (2, 4)})
    for s in (-1, 1):
        m.add("panel-back", "body", BLACK, lib.box((s * 0.66, 0, 0), (0.04, 0.95, 1.9)))
        el, st = flush_field((s * 0.69, 0, 0), (0, 1, 0), (0, 0, 1), 0.9, 1.8, 4, 7, margin=0.03, gap=0.02)
        m.add("cells", "solar-panel", CELL, el)
        m.add("cell-frame", "body", SILVER_D, st)
    m.add("optical-base", "body", SILVER_D, lib.frustum((0.25, 0.1, 1.0), (0.25, 0.1, 1.25), 0.18, 0.18, 16))
    m.add("optical-head", "body", WHITE, lib.sphere((0.25, 0.1, 1.4), 0.16, axis=(0, 0, 1)))
    odish(m, "dish", (-0.3, -0.2, 1.3), (0, 0, 1), 0.25, 0.25, arm_from=(-0.3, -0.2, 1.0), ribs=4)
    return palette(m, {**COMMON_FOLDS})
