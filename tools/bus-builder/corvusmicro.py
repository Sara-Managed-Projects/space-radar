"""Astro Digital's Corvus-Micro bus and the satellites on it: M-SEL/CORTEZ and SPHINX/FRAZIER (S63231, S63232, 2025), STARCLOUD-1 (S66303, 2025), KITA-53 and KITA-36 (S69904, S69909, 2026), drawn in models/transfer-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S63231: 32 kg, 'Length' 0.8 m, 'Diameter' 0.4 m, 'Span' 0.4 m, bus 'Corvus-Micro', shape 'Box'; S66303: 50 kg, Length 0.6 m, Diameter 0.3 m, Span 0.6 m.
WHAT IS A FORM, NOT A PICTURE: a 0.35 x 0.35 x 0.7 m box with cells on its four long faces, corner rails, a deck with a GPS patch, sun sensors and a whip, a star tracker, a thruster and a payload aperture.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "corvus-micro"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.35, 0.35, 0.7), "xXyY", "#C3C9D0", cells=(2, 5))
    smallsat_detail(m, (0.35, 0.35, 0.7), deck="#2B2E35")
    m.add("payload-aperture", "body", "#2A2C31", lib.frustum((-0.06, 0.06, 0.36), (-0.06, 0.06, 0.43), 0.05, 0.06, 14, caps=False))
    m.add("lens", "body", "#3A4A6A", lib.disc((-0.06, 0.06, 0.37), (0, 0, 1), 0.045, 14))
    return palette(m, {**COMMON_FOLDS})
