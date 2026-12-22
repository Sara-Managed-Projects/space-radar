"""Starfish Space's OTTER PUP 2 (S64537, 2025), its rendezvous and docking demonstrator, drawn in models/transfer-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S64537: 40 kg, 'Length' 0.9 m, 'Diameter' 0.4 m, 'Span' 1.1 m, bus 'Otter', shape 'Box+2 pan'; Starfish: electric propulsion only.
WHAT IS A FORM, NOT A PICTURE: a 0.4 x 0.4 x 0.9 m box in gold anodised panels with seams, a capture probe and its cameras at the front, an electric thruster aft, rails and sensors, two short panels.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "otter-pup"


def build(wings=True):
    m = Model(FILE_ID)
    import numpy as np
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (0.39, 0.89, 0.39)))
    for f in "xXzZ":
        n, u, v = (V(a) for a in AX[f])
        half = abs(n @ V((0.4, 0.9, 0.4))) / 2
        su, sv = abs(u @ V((0.4, 0.9, 0.4))), abs(v @ V((0.4, 0.9, 0.4)))
        el, st = flush_field(tuple(n * half), tuple(u), tuple(v), su, sv, max(1, round(su / 0.2)), max(1, round(sv / 0.2)), margin=0.01, gap=0.012)
        m.add("gold-panels", "body", "#C9A23A", el)
        m.add("panel-seams", "body", "#5A4A20", st)
    m.add("front-deck", "body", "#2A2C31", lib.box((0, 0.452, 0), (0.38, 0.01, 0.38)))
    m.add("capture-probe", "body", "#C3C9D0", lib.frustum((0, 0.452, 0), (0, 0.65, 0), 0.06, 0.03, 12))
    m.add("probe-tip", "body", "#E6E9EE", lib.sphere((0, 0.66, 0), 0.035, 6, 10))
    for x in (-0.12, 0.12):
        m.add("camera", "body", "#2A2C31", lib.frustum((x, 0.452, 0.12), (x, 0.52, 0.12), 0.03, 0.03, 10))
        m.add("light", "body", WHITE, lib.box((x, 0.47, -0.12), (0.05, 0.012, 0.05)))
    m.add("aft-deck", "body", "#8F97A3", lib.box((0, -0.452, 0), (0.38, 0.01, 0.38)))
    m.add("ep-thruster", "body", "#6C737E", lib.frustum((0, -0.452, 0), (0, -0.53, 0), 0.05, 0.05, 12))
    m.add("ep-face", "body", "#2A2C31", lib.disc((0, -0.536, 0), (0, -1, 0), 0.045, 12))
    for (x, z) in ((0.205, 0.205), (-0.205, 0.205), (0.205, -0.205), (-0.205, -0.205)):
        m.add("corner-rail", "body", "#B9BEC6", lib.box((x, 0, z), (0.014, 0.92, 0.014)))
    m.add("star-tracker", "body", "#2A2C31", lib.box((0.1, -0.2, -0.23), (0.08, 0.08, 0.06)))
    whip(m, (-0.1, -0.3, 0.2), (-0.1, -0.3, 0.55), r=0.003)
    if wings:
        for s in (-1, 1):
            c = (s * 0.47, 0, 0.0)
            m.add("panel-back", "body", BLACK, lib.box(c, (0.5, 0.8, 0.02), faces="xXyYz"))
            el, st = flush_field((c[0], 0, 0.01), (1, 0, 0), (0, 1, 0), 0.5, 0.8, 2, 4, margin=0.02, gap=0.012)
            m.add("cells", "solar-panel", CELL, el)
            m.add("cell-frame", "body", SILVER_D, st)
            panel_back(m, c, (0, 0, 1), (1, 0, 0), (0, 1, 0), 0.5, 0.8, 0.02, 1, 2)
            for y in (-0.25, 0.25):
                m.add("hinge", "body", "#9AA1AC", lib.box((s * 0.212, y, 0.0), (0.012, 0.05, 0.03)))
    return palette(m, {**COMMON_FOLDS})
