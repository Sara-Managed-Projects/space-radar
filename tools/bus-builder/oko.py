"""COSMOS 2084 (S20663, 1990), a satellite of the Soviet Oko early-warning system (US-KS) built by Lavochkin, drawn in models/old-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S20663: 1 250 kg, 'Length' 4.0 m, 'Diameter' 2.0 m, 'Span' 5.0 m, bus 'Oko', shape 'Cyl + 2 Pan'.
WHAT IS A FORM, NOT A PICTURE: a pressurised cylinder 1.8 m across, a telescope with its long sunshade and sun baffles at its Earth end, an engine section aft, two panels.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "oko"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("hull", "body", "#C3C9D0", lib.frustum((0, 0, -1.6), (0, 0, 0.6), 0.9, 0.9, 24))
    m.add("blanket", "foil", "#2B2E35", lib.frustum((0, 0, -1.4), (0, 0, 0.4), 0.91, 0.91, 24, caps=False))
    for z in (-1.45, 0.45):
        m.add("ring", "body", "#8F97A3", lib.torus((0, 0, z), (0, 0, 1), 0.92, 0.02, 24, 4))
    m.add("telescope", "body", "#E6E9EE", lib.frustum((0, 0, 0.6), (0, 0, 1.4), 0.45, 0.45, 20))
    m.add("sunshade", "body", "#2A2C31", lib.frustum((0, 0, 1.4), (0, 0, 2.4), 0.45, 0.5, 20, caps=False))
    for z in (1.7, 2.1):
        m.add("baffle", "body", "#C3C9D0", lib.torus((0, 0, z), (0, 0, 1), 0.47, 0.015, 20, 4))
    m.add("engine-section", "body", "#8F97A3", lib.frustum((0, 0, -1.6), (0, 0, -2.0), 0.8, 0.6, 16))
    for (x, y) in ((0.4, 0.4), (-0.4, -0.4), (0.4, -0.4), (-0.4, 0.4)):
        m.add("thruster", "body", "#5A606A", lib.frustum((x, y, -2.0), (x, y, -2.15), 0.04, 0.08, 10, caps=False))
    for (x, y) in ((0.7, 0.0), (-0.7, 0.0)):
        m.add("antenna", "body", "#E6E9EE", lib.frustum((x, y, 0.6), (x, y, 0.85), 0.08, 0.03, 10))
    if wings:
        for s in (-1, 1):
            m.add("panel-arm", "body", GREY, lib.rod((s * 0.9, 0, -0.5), (s * 1.1, 0, -0.5), 0.03, 6))
            c = (s * 1.75, 0, -0.5)
            m.add("panel-back", "body", BLACK, lib.box(c, (1.3, 0.03, 1.8), faces="xXyzZ"))
            el, st = flush_field((c[0], 0.015, -0.5), (0, 0, 1), (1, 0, 0), 1.8, 1.3, 5, 4, margin=0.03, gap=0.015)
            m.add("cells", "solar-panel", CELL, el)
            m.add("cell-frame", "body", SILVER_D, st)
            panel_back(m, c, (0, 1, 0), (0, 0, 1), (1, 0, 0), 1.8, 1.3, 0.03, 2, 2)
    return palette(m, {**COMMON_FOLDS})
