"""Russia's stereo imaging satellites AIST-2T 1 and 2 (2025), built by Samara's SNIU and Progress, drawn in models/big-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S67253: 670 kg, 'Length' 2.0 m, 'Diameter' 1.1 m, 'Span' 7.0 m, bus 'AIST', shape 'Box+2 pan'.
WHAT IS A FORM, NOT A PICTURE: a 1.1 x 1.1 x 2.0 m box in white panels and dark blanket with two cameras tilted fore and aft on its Earth deck for stereo, a radiator, a data dish, trackers, a thruster pod and a whip, and two wings of two panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "aist-2t"


def build(wings=True):
    m = Model(FILE_ID)
    S = (1.1, 1.1, 2.0)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (1.04, 1.04, 1.94)))
    panelled(m, S, "yY", "#E9EBEE", tile=0.37, label="white-panels")
    quilt(m, S, "xX", "#2B2E35", "#5A606A", cushion=0.37, crinkle=0.012, seed=17, label="dark-blanket")
    radiator(m, (0, 0.556, 0.3), (0, 1, 0), (0, 0, 1), (1, 0, 0), 1.0, 0.9, nu=4, pipes=4)
    m.add("earth-deck", "body", "#8F97A3", lib.box((0, 0, 1.006), (1.1, 1.1, 0.012)))
    for s in (-1, 1):
        y = s * 0.25
        m.add("camera-barrel", "body", "#C3C9D0", lib.frustum((0, y, 1.012), (0, y + s * 0.1, 1.42), 0.16, 0.16, 16))
        m.add("camera-baffle", "body", BLACK, lib.frustum((0, y + s * 0.1, 1.42), (0, y + s * 0.13, 1.54), 0.16, 0.19, 16, caps=False))
    m.add("dish-boom", "body", "#9AA1AC", lib.rod((0.4, 0.4, -1.0), (0.4, 0.4, -1.25), 0.02, 6))
    m.add("data-dish", "body", WHITE, lib.frustum((0.4, 0.4, -1.25), (0.4, 0.4, -1.31), 0.04, 0.18, 14, caps=False))
    for x in (-0.3, 0.0):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, -0.35, -1.06), (0.1, 0.1, 0.1)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, -0.35, -1.11), (x, -0.35, -1.21), 0.035, 0.06, 10, caps=False))
    pod(m, (-0.4, 0.3, -1.05), (0, 0, -1), w=0.08)
    whip(m, (0.4, -0.4, -1.0), (0.4, -0.4, -1.45), r=0.004)
    if wings:
        side_panels(m, S, 1.4, 1.0, n=2, cells=(5, 4))
    return palette(m, {**COMMON_FOLDS})
