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
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "corvus-xl"


def build(wings=True):
    m = Model(FILE_ID)
    S = (0.5, 0.5, 0.6)
    cellbox(m, (0, 0, 0), S, "xX", "#C3C9D0", cells=(3, 4))
    panelled(m, S, "Y", "#E9EBEE", tile=0.2, out=0.006, label="white-panels")
    quilt(m, S, "y", "#2B2E35", "#5A606A", cushion=0.2, crinkle=0.01, seed=21, c=(0, -0.008, 0), label="side-blanket")
    radiator(m, (0, 0.264, 0), (0, 1, 0), (1, 0, 0), (0, 0, 1), 0.36, 0.3, nu=3, pipes=3)
    smallsat_detail(m, S, deck="#8F97A3")
    m.add("payload-aperture", "body", "#2A2C31", lib.frustum((0.1, 0.1, 0.31), (0.1, 0.1, 0.4), 0.065, 0.075, 14, caps=False))
    m.add("lens", "body", "#3A4A6A", lib.disc((0.1, 0.1, 0.32), (0, 0, 1), 0.058, 14))
    m.add("payload-mli", "foil", "#C9A23A", lib.box((-0.02, -0.14, 0.34), (0.14, 0.14, 0.07), crinkle=0.008, seed=5))
    pod(m, (0.18, -0.18, -0.335), (0, 0, -1), w=0.06)
    if wings:
        side_panels(m, S, 0.6, 0.55, n=1, cells=(3, 3), sides=(1,))
    return palette(m, {**COMMON_FOLDS})
