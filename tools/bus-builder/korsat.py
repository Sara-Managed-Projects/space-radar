"""South Korea's military reconnaissance satellites KORSAT-7 (2023) and KORSAT-1 to -4 (2024 to 2025), drawn in models/big-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S59452: 800 kg, 'Length' 2.9 m, 'Diameter' 1.9 m, 'Span' 6.0 m, bus 'CAS500?', shape 'Hex+3 pan'; the others the same.
WHAT IS A FORM, NOT A PICTURE: a hexagonal body 1.9 m across and 2.9 m long in white panels and gold blanket, a flat radar antenna on its Earth deck, three panels fanned round its far end with framed backs, trackers, thruster pods, a data dish and a whip.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "korsat"


def build(wings=True):
    m = Model(FILE_ID)
    prism(m, 6, 0.85, 2.0, z0=-0.25, mli="#C9A23A", tile=0.5)
    m.add("antenna-back", "body", "#3A3F48", lib.box((0, 0, 0.85), (1.6, 1.2, 0.18)))
    el, st = flush_field((0, 0, 0.945), (1, 0, 0), (0, 1, 0), 1.56, 1.16, 8, 6, margin=0.02, gap=0.01)
    m.add("antenna-tiles", "body", "#C3C9D0", el)
    m.add("antenna-lines", "body", "#5A606A", st)
    m.add("antenna-mount", "body", "#9AA1AC", lib.frustum((0, 0, 0.756), (0, 0, 0.76), 0.5, 0.5, 6))
    radiator(m, (0, 0, -1.26), (0, 0, -1), (0, 1, 0), (1, 0, 0), 0.8, 0.6, nu=3, pipes=3)
    for (x, y) in ((0.4, 0.4), (-0.4, 0.4)):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, y, -1.31), (0.1, 0.1, 0.1)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, y, -1.36), (x, y, -1.46), 0.035, 0.06, 10, caps=False))
    for (x, y) in ((0.55, -0.3), (-0.55, -0.3)):
        pod(m, (x, y, -1.3), (0, 0, -1), w=0.08)
    m.add("dish-boom", "body", "#9AA1AC", lib.rod((0.0, -0.75, 0.758), (0.0, -0.75, 1.1), 0.02, 6))
    m.add("data-dish", "body", WHITE, lib.frustum((0.0, -0.75, 1.1), (0.0, -0.75, 1.17), 0.04, 0.2, 14, caps=False))
    whip(m, (0.5, 0.0, -1.26), (0.5, 0.0, -1.7), r=0.004)
    if wings:
        star_wings(m, 3, -1.0, 0.95, 1.9, 1.1, cells=(6, 4))
    return palette(m, {**COMMON_FOLDS})
