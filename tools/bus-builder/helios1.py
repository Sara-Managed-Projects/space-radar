"""HELIOS 1B (S25977, 1999-064A), France's military reconnaissance satellite on the SPOT 4 platform built by Matra Marconi Space, built in models/old-1 (2026-12-22) to the public-domain picture of Helios 1.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S25977: 2 544 kg, 'Length' 3.5 m, 'Diameter' 2.0 m, 'Span' 4.0 m, bus 'Spot 4', shape 'Box + Pan'.
WHAT IS READ OFF A PICTURE (LOOKED AT ONLY, nothing of it is in the file): the Helios 1 picture on Wikimedia Commons ('Helios-1 sat.gif', public domain): a long box in gold-tan blanket, the instrument module at its front with a white baffled box, a mast and small parts on top, and one wing of five violet panels.
WHAT IS OURS (ESTIMATED): the box's 2.0 x 3.5 x 2.0 m, the instrument module and its boxes, the wing's five panels 0.9 x 1.7 m and its yoke.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "helios-1"


def build(wings=True):
    m = Model(FILE_ID)
    SX, SY, SZ = 2.0, 3.5, 2.0
    m.add("structure", "body", BLACK, lib.box((0, 0, 0), (SX - 0.1, SY - 0.1, SZ - 0.1)))
    quilt(m, (SX, SY, SZ), "xXzZy", "#C9A860", "#8C7440", cushion=0.6, crinkle=0.015, seed=40, label="blanket")
    # the instrument module at the front (+Y): white baffled boxes and the camera windows on the Earth side
    m.add("instrument-deck", "body", "#C3C9D0", lib.box((0, SY / 2 + 0.05, 0), (SX, 0.1, SZ)))
    m.add("camera-box", "body", "#E6E9EE", lib.box((0.45, SY / 2 + 0.55, 0.3), (0.8, 0.9, 1.0)))
    m.add("camera-box", "body", "#E6E9EE", lib.box((-0.5, SY / 2 + 0.45, 0.3), (0.7, 0.7, 0.9)))
    m.add("baffle", "body", "#2A2C31", lib.box((0.45, SY / 2 + 0.55, 0.81), (0.5, 0.5, 0.02)))
    m.add("baffle", "body", "#2A2C31", lib.box((-0.5, SY / 2 + 0.45, 0.76), (0.4, 0.4, 0.02)))
    m.add("radiator", "body", "#E6E9EE", lib.box((0.0, SY / 2 + 0.7, -0.6), (1.2, 0.04, 0.6)))
    m.add("mast", "body", "#C3C9D0", lib.rod((0.6, 1.2, -SZ / 2), (0.6, 1.2, -1.6), 0.03, 6))
    m.add("mast-head", "body", WHITE, lib.box((0.6, 1.2, -1.65), (0.12, 0.12, 0.1)))
    for (x, y) in ((-0.6, -1.2), (0.6, -1.2)):
        m.add("thruster", "body", "#5A606A", lib.frustum((x, y, -SZ / 2 - 0.0), (x, y, -SZ / 2 - 0.12), 0.03, 0.06, 10, caps=False))
    omni(m, (-0.6, 1.4, SZ / 2), (0, 0, 1), 0.2)
    m.add("star-tracker", "body", "#2A2C31", lib.box((-0.7, 0.0, -SZ / 2 - 0.08), (0.15, 0.15, 0.15)))
    if wings:
        m.add("wing-yoke", "body", GREY, lib.rod((SX / 2, -0.8, 0), (SX / 2 + 0.6, -0.8, 0), 0.05, 8))
        for i in range(5):
            c = (SX / 2 + 0.65 + 0.45 + i * 0.92, -0.8, 0)
            m.add("panel-back", "body", BLACK, lib.box(c, (0.9, 0.03, 1.7), faces="xXyzZ"))
            el, st = flush_field((c[0], -0.785, 0), (0, 0, 1), (1, 0, 0), 1.7, 0.9, 5, 3, margin=0.03, gap=0.015)
            m.add("cells", "solar-panel", "#3B3A8C", el)
            m.add("cell-frame", "body", SILVER_D, st)
            panel_back(m, c, (0, 1, 0), (0, 0, 1), (1, 0, 0), 1.7, 0.9, 0.03, 2, 2)
    return palette(m, {**COMMON_FOLDS})
