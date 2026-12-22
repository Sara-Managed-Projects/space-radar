"""MKA-PN1 (S38711, 2012-039C), NPO Lavochkin's first Karat-platform small satellite of 2012, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S38711: 110 kg, 1.0 m, bus 'Karat', shape 'Box+ 3 pan'.
WHAT IS A FORM, NOT A PICTURE: a 0.8 x 0.8 x 0.9 m box in gold blanket, three panels of cells (two to the sides, one off the anti-Earth end), a patch antenna.
WHAT IS OURS (ESTIMATED): the box inside GCAT's 1.0 m, the panels' sizes and places, the patch.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "mka-pn1"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("structure", "body", BLACK, lib.box((0, 0, 0), (0.7, 0.7, 0.8)))
    m.add("blanket", "foil", GOLD, lib.box((0, 0, 0), (0.8, 0.8, 0.9), crinkle=0.01, seed=4))
    pad(m, (0, 0, 0.45), (0, 0, 1), (1, 0, 0), 0.35, 0.35, 0.03, WHITE, "patch", role="body")
    if wings:
        wing_set(m, 0.8, 3.6, 1, 0.8, z=0.0, yoke=0.55, kind="boom", sada=0.1, cells=(3, 4))
        m.add("panel-back", "body", BLACK, lib.box((0, 0, -0.95), (0.8, 0.03, 0.9), faces="xXyzZ"))
        el, st = flush_field((0, 0.015, -0.95), (0, 0, 1), (1, 0, 0), 0.9, 0.8, 4, 3, margin=0.03, gap=0.02)
        m.add("cells", "solar-panel", CELL, el)
        m.add("cell-frame", "body", SILVER_D, st)
        m.add("hinge", "body", GREY, lib.box((0, 0, -0.475), (0.3, 0.06, 0.05)))
    return palette(m, {**COMMON_FOLDS})
