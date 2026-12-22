"""LDPE-2 (S54219, 2022-144A), the Long Duration Propulsive ESPA of the US Space Force, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S54219: bus 'LDPE' (Northrop Grumman), 500 kg, 'Length' 0.6 m, 'Diameter' 1.6 m, 'Span' 3.6 m, shape 'Cyl+panel'.
WHAT IS A FORM, NOT A PICTURE: an ESPA ring with boxes on its ports and one cell panel standing off the ring on an arm.
WHAT IS OURS (ESTIMATED): the boxes, the panel's 1.0 x 2.0 m and its arm.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

def espa_ring(m, nbox, cols):
    m.add("ring", "body", "#B9BEC6", lib.frustum((0, 0, -0.3), (0, 0, 0.3), 0.8, 0.8, 24, caps=False))
    m.add("ring-in", "body", "#4A4F58", lib.frustum((0, 0, -0.28), (0, 0, 0.28), 0.72, 0.72, 24, caps=False))
    for z in (-0.3, 0.3):
        m.add("flange", "body", SILVER_D, lib.disc((0, 0, z), (0, 0, 1 if z > 0 else -1), 0.8, 24, r_in=0.72))
    for k in range(nbox):
        a = k * math.pi / 3 + math.pi / 6
        col = cols[k % 2]
        m.add("port-box", "foil" if col == GOLD else "body", col, lib.xf(lib.box((0, 0, 0), (0.4, 0.5, 0.5)), R=lib.rot((0, 0, 1), math.degrees(a)), t=(1.01 * math.cos(a), 1.01 * math.sin(a), 0)))

FILE_ID = "ldpe"


def build(wings=True):
    m = Model(FILE_ID)
    espa_ring(m, 5, ("#E3E5E9", BLANKET_BLACK))
    if wings:
        mast(m, (0, -0.8, 0), (0, -1.55, 0), r=0.03)
        m.add("panel-back", "body", BLACK, lib.box((0, -2.55, 0), (1.0, 2.0, 0.03)))
        el, st = flush_field((0, -2.55, 0.02), (1, 0, 0), (0, 1, 0), 1.0, 2.0, 4, 8, margin=0.03, gap=0.02)
        m.add("cells", "solar-panel", CELL, el)
        m.add("cell-frame", "body", SILVER_D, st)
    return palette(m, {**COMMON_FOLDS})
