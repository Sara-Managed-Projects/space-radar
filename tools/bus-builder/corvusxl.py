"""Astro Digital's Corvus-XL bus and the satellites on it: MANDRAKE 2 ABLE and BAKER (S48907, S48908, 2021), DEMO8 (TENZING, S48951, 2021) and LYRA-1, -3, -4 (S62664, S64577, S64691, 2025), drawn in models/transfer-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S48907: 23 kg, 0.5 m cube, bus 'Corvus-XL', shape 'Box + pan'; S62664: 74 kg, Length 0.6 m, Diameter 0.5 m, Span 2.0 m, shape 'Box'.
WHAT IS A FORM, NOT A PICTURE: a 0.5 x 0.5 x 0.6 m box with cells on two faces, corner rails, a deck with a GPS patch, sun sensors and a whip, a star tracker, a thruster, a magnetometer and one deployed panel.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "corvus-xl"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.5, 0.5, 0.6), "xX", "#C3C9D0", cells=(3, 4))
    pad(m, (0, -0.25, 0), (0, -1, 0), (1, 0, 0), 0.44, 0.54, 0.004, "#2B2E35", "side-blanket", role="foil")
    smallsat_detail(m, (0.5, 0.5, 0.6), deck="#8F97A3")
    m.add("payload-aperture", "body", "#2A2C31", lib.frustum((0.1, 0.1, 0.31), (0.1, 0.1, 0.38), 0.06, 0.07, 14, caps=False))
    if wings:
        side_panels(m, (0.5, 0.5, 0.6), 0.6, 0.55, n=1, cells=(3, 3), sides=(1,))
    return palette(m, {**COMMON_FOLDS})
