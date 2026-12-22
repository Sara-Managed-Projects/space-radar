"""OKEAN-3 (S21397, 1991), the Soviet ocean-observation satellite of the Okean series built by Yuzhnoye, drawn in models/old-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S21397: 1 907 kg, 'Length' 5.0 m, 'Diameter' 2.4 m, 'Span' 21.5 m, bus 'Okean', shape 'Cyl + 2 Pan + Ant'.
WHAT IS A FORM, NOT A PICTURE: a pressurised cylinder 1.6 m across and 3.0 m long with radiator bands, an instrument frame at its front, a long side-looking radar antenna along it, two panels.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "okean-oe"


def build(wings=True):
    m = Model(FILE_ID)
    R = 0.8
    m.add("hull", "body", "#C3C9D0", lib.frustum((0, -1.5, 0), (0, 1.5, 0), R, R, 24))
    m.add("radiator-band", "foil", "#E6E9EE", lib.frustum((0, -0.8, 0), (0, 0.8, 0), R + 0.01, R + 0.01, 24, caps=False))
    for y in (-1.3, -0.8, 0.8, 1.3):
        m.add("band", "body", "#8F97A3", lib.torus((0, y, 0), (0, 1, 0), R + 0.015, 0.02, 24, 4))
    m.add("aft-dome", "foil", "#2B2E35", lib.sphere((0, -1.5, 0), 0.75, 6, 16, top=90.0, axis=(0, -1, 0)))
    m.add("instrument-frame", "body", "#C9A24A", lib.box((0, 2.0, 0.2), (1.4, 1.0, 1.2)))
    for (x, z) in ((-0.35, 0.85), (0.35, 0.85)):
        m.add("scanner", "body", "#E6E9EE", lib.box((x, 2.0, z), (0.5, 0.6, 0.1)))
    m.add("radar-beam", "body", "#3A3F48", lib.box((-1.0, 0.5, 0.5), (0.12, 9.0, 0.35)))
    el, st = flush_field((-1.066, 0.5, 0.5), (0, 0, 1), (0, 1, 0), 0.31, 8.9, 1, 18, margin=0.01, gap=0.02)
    m.add("radar-slots", "body", "#6C737E", el)
    for y in (-1.0, 0.5, 2.0):
        m.add("outrigger", "body", "#C3C9D0", lib.rod((-0.7, y, 0.35), (-0.94, y, 0.45), 0.03, 6))
    whip(m, (0.5, 2.4, 0.6), (0.7, 4.0, 0.8), r=0.01)
    if wings:
        for s in (-1, 1):
            m.add("panel-arm", "body", GREY, lib.rod((s * R, -0.3, -0.2), (s * 1.1, -0.3, -0.2), 0.03, 6))
            c = (s * 5.9, -0.3, -0.2)
            m.add("panel-back", "body", BLACK, lib.box(c, (9.6, 0.03, 1.6), faces="xXyzZ"))
            el, st = flush_field((c[0], -0.285, -0.2), (0, 0, 1), (1, 0, 0), 1.6, 9.6, 4, 24, margin=0.03, gap=0.015)
            m.add("cells", "solar-panel", CELL, el)
            m.add("cell-frame", "body", SILVER_D, st)
            panel_back(m, c, (0, 1, 0), (0, 0, 1), (1, 0, 0), 1.6, 9.6, 0.03, 2, 8)
    return palette(m, {**COMMON_FOLDS})
