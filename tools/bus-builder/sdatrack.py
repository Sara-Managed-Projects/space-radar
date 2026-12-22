"""The Missile Defense Agency's HBTSS and the Space Development Agency's Tranche 0 tracking demonstrators built by L3Harris and Northrop Grumman (HBTSS-SV1, -SV2, RAPTOR1 to 4, launched 14 Feb 2024), drawn in models/usmil-1 (2026-12-22) as one ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S58955 to S58960: 1 000 kg, 'Length' 1.0 m, 'Diameter' 0.6 m, 'Span' 2.0 m, buses 'HBT-NG', 'HBT-L3H', 'TPL0-L3H', shape 'Box + panels'.
WHAT IS A FORM, NOT A PICTURE: a box 1.0 x 1.0 x 1.2 m in silver blanket with an infrared sensor barrel and sunshade on the Earth face, two panels of cells, 4.0 m.
WHAT IS OURS (ESTIMATED): the box inside GCAT's sizes, the sensor, the panels' 1.2 x 1.0 m.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "sda-tracking-t0"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("structure", "body", BLACK, lib.box((0, 0, 0), (0.9, 0.9, 1.1)))
    m.add("blanket", "foil", "#C3C9D0", lib.box((0, 0, 0), (1.0, 1.0, 1.2), crinkle=0.015, seed=13))
    m.add("sensor-mount", "body", "#2A2C31", lib.box((0.15, 0, 0.7), (0.5, 0.5, 0.2)))
    m.add("sensor-barrel", "body", "#2A2C31", lib.frustum((0.15, 0, 0.8), (0.15, 0, 1.2), 0.18, 0.18, 16, caps=False))
    m.add("sensor-shade", "body", "#E6E9EE", lib.frustum((0.15, 0, 1.2), (0.15, 0, 1.4), 0.18, 0.24, 16, caps=False))
    m.add("sensor-window", "body", "#3A4A6A", lib.disc((0.15, 0, 1.0), (0, 0, 1), 0.16, 16))
    omni(m, (-0.3, 0.3, 0.6), (0, 0, 1), 0.25)
    if wings:
        wing_set(m, 1.0, 4.0, 1, 1.0, z=0.0, yoke=0.55, kind="boom", sada=0.15, cells=(4, 4))
    return palette(m, {**COMMON_FOLDS})
