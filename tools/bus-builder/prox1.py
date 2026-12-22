"""Prox-1 (S44339, 2019-036), Georgia Tech's proximity-operations satellite, drawn in models/usmil-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S44339: 70 kg, 'Length' 0.3 m, 'Diameter' 0.6 m, 'Span' 70 m (its deployed tether), bus 'Prox-1', shape 'Box+tether'.
WHAT IS A FORM, NOT A PICTURE: a 0.6 x 0.6 x 0.3 m box with cells on its faces, corner rails, a thermal camera and cold-gas thrusters, a short tether stub (the 70 m tether not drawn).
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "prox-1"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.6, 0.6, 0.3), "xXyY", "#C3C9D0", cells=(4, 2))
    smallsat_detail(m, (0.6, 0.6, 0.3), deck="#2F5D3A")
    m.add("thermal-camera", "body", "#2A2C31", lib.frustum((0.15, -0.15, 0.156), (0.15, -0.15, 0.25), 0.04, 0.05, 12, caps=False))
    for (x, y) in ((0.25, 0.25), (-0.25, 0.25), (0.25, -0.25), (-0.25, -0.25)):
        m.add("cold-gas", "body", "#5A606A", lib.frustum((x, y, -0.15), (x, y, -0.18), 0.008, 0.014, 8, caps=False))
    m.add("tether", "body", WHITE, lib.rod((0, 0.31, 0), (0, 1.2, -0.1), 0.004, 5))
    return palette(m, {**COMMON_FOLDS})
