"""Marafon-IoT (Marafon-D GVM, S59072, 2024; 2025-313B and D, S67249 and S67251), ISS Reshetnev's Internet-of-Things satellites, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT: 50-67 kg, 'Length' 0.7 m, 'Diameter' 0.3 m, 'Span' 0.7 m, bus 'Marafon', shape 'Box'.
WHAT IS A FORM, NOT A PICTURE: a 0.7 x 0.3 x 0.7 m box with cells on its two broad faces, a white and a gold side radiator, corner rails, a deck with a patch antenna, two whips on bases and sun sensors, a star tracker, a thruster and a magnetometer boom aft.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the deck and its sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "marafon"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.7, 0.3, 0.7), "yY", "#C3C9D0", cells=(4, 4))
    for s in (-1, 1):
        pad(m, (s * 0.35, 0, 0), (s, 0, 0), (0, 1, 0), 0.26, 0.6, 0.004, "#E6E9EE" if s > 0 else GOLD, "side-radiator", role="body")
    smallsat_detail(m, (0.7, 0.3, 0.7), deck="#8F97A3", gps=False)
    pad(m, (0.12, -0.02, 0.356), (0, 0, 1), (1, 0, 0), 0.3, 0.16, 0.012, WHITE, "patch", role="body")
    for s in (-1, 1):
        m.add("whip-base", "body", GREY, lib.frustum((s * 0.3, 0.08, 0.35), (s * 0.3, 0.08, 0.37), 0.012, 0.01, 8))
        whip(m, (s * 0.3, 0.08, 0.37), (s * 0.34, 0.08, 0.75), r=0.005)
    return palette(m, {**COMMON_FOLDS})
