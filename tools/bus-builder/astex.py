"""ASTEX 1 (S5560, 1971), the Space Test Program's experiment carrier on an Agena stage built by Lockheed, drawn in models/old-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S5560: 800 kg, 'Length' 8.0 m, 'Diameter' 1.5 m, 'Span' 11.3 m, bus 'ASTEX', shape 'Cyl + Pan'.
WHAT IS A FORM, NOT A PICTURE: an Agena-like cylinder 1.5 m across and 6.3 m long with an equipment section, a forward payload section of experiments, an engine bell aft and two panels.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "astex"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("tank", "body", "#C3C9D0", lib.frustum((0, -3.2, 0), (0, 1.5, 0), 0.75, 0.75, 24))
    for y in (-2.0, -0.5, 1.0):
        m.add("ring", "body", "#8F97A3", lib.torus((0, y, 0), (0, 1, 0), 0.76, 0.02, 24, 4))
    m.add("equipment-section", "foil", "#2B2E35", lib.frustum((0, 1.5, 0), (0, 2.6, 0), 0.76, 0.76, 24, caps=False))
    m.add("payload", "body", "#E6E9EE", lib.frustum((0, 2.6, 0), (0, 3.8, 0), 0.7, 0.55, 16))
    for (x, z, s) in ((0.45, 0.45, 0.2), (-0.45, 0.45, 0.25), (0.0, -0.6, 0.2)):
        m.add("experiment", "body", "#C9A24A", lib.box((x, 3.2, z), (s, 0.4, s)))
    m.add("engine", "body", "#3A3F48", lib.frustum((0, -3.2, 0), (0, -4.0, 0), 0.2, 0.45, 16, caps=False))
    m.add("nozzle-throat", "body", "#2A2C31", lib.frustum((0, -3.15, 0), (0, -3.3, 0), 0.28, 0.2, 12))
    whip(m, (0.5, 2.0, 0.55), (1.0, 3.0, 1.5), r=0.008)
    if wings:
        for s in (-1, 1):
            m.add("panel-arm", "body", GREY, lib.rod((s * 0.76, 2.0, 0), (s * 1.0, 2.0, 0), 0.03, 6))
            c = (s * 3.25, 2.0, 0)
            m.add("panel-back", "body", BLACK, lib.box(c, (4.5, 0.03, 1.0), faces="xXyzZ"))
            el, st = flush_field((c[0], 2.015, 0), (0, 0, 1), (1, 0, 0), 1.0, 4.5, 3, 12, margin=0.03, gap=0.015)
            m.add("cells", "solar-panel", CELL, el)
            m.add("cell-frame", "body", SILVER_D, st)
            panel_back(m, c, (0, 1, 0), (0, 0, 1), (1, 0, 0), 1.0, 4.5, 0.03, 2, 4)
    return palette(m, {**COMMON_FOLDS})
