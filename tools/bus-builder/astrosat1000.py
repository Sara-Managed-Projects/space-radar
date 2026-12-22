"""Airbus' Astrosat-1000 imaging satellites MOHAMMED VI-A (2017) and -B (2018) for Morocco and FALCON EYE 2 (2020) for the UAE, drawn in models/big-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S43005: 1 110 kg, 'Length' 4.0 m, 'Diameter' 2.0 m, 'Span' 8.0 m, bus 'Astrosat-1000', shape 'Hex-cyl+3 panels'.
WHAT IS A FORM, NOT A PICTURE: a hexagonal body 2.0 m across in white panels and gold blanket with the telescope's baffle tube on its Earth end, four control-moment-gyro bumps, trackers, a data dish and thruster pods, and three panels fanned round its far end with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "astrosat-1000"


def build(wings=True):
    m = Model(FILE_ID)
    prism(m, 6, 0.9, 2.2, z0=-0.6, mli="#C9A23A", tile=0.55)
    m.add("telescope-tube", "body", "#E9EBEE", lib.frustum((0, 0, 0.504), (0, 0, 1.3), 0.62, 0.62, 18))
    m.add("telescope-baffle", "body", BLACK, lib.frustum((0, 0, 1.3), (0, 0, 1.4), 0.62, 0.66, 18, caps=False))
    m.add("baffle-ring", "body", "#9AA1AC", lib.torus((0, 0, 0.9), (0, 0, 1), 0.625, 0.018, 18, 4))
    for k in range(4):
        a = math.pi / 2 * k + math.pi / 4
        m.add("cmg", "body", "#C3C9D0", lib.sphere((0.72 * math.cos(a), 0.72 * math.sin(a), 0.6), 0.12, 6, 10))
    for (x, y) in ((0.4, 0.3), (-0.4, 0.3)):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, y, -1.76), (0.12, 0.12, 0.12)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, y, -1.82), (x, y, -1.95), 0.04, 0.07, 10, caps=False))
    for (x, y) in ((0.55, -0.35), (-0.55, -0.35)):
        pod(m, (x, y, -1.75), (0, 0, -1), w=0.09)
    m.add("dish-boom", "body", "#9AA1AC", lib.rod((0.0, -0.6, 0.5), (0.0, -0.6, 0.8), 0.02, 6))
    m.add("data-dish", "body", WHITE, lib.frustum((0.0, -0.6, 0.8), (0.0, -0.6, 0.86), 0.04, 0.18, 14, caps=False))
    whip(m, (0.0, 0.5, -1.71), (0.0, 0.5, -2.2), r=0.004)
    if wings:
        star_wings(m, 3, -1.3, 1.0, 2.0, 1.0, cells=(6, 3))
    return palette(m, {**COMMON_FOLDS})
