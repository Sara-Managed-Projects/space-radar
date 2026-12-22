"""VICTUS HAZE PUMA (S69646, 2026), Rocket Lab's satellite for the Space Force's Victus Haze exercise on its Photon bus, drawn in models/usmil-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S69646: 100 kg, 0.4 m, bus 'Photon', shape 'Box'.
WHAT IS A FORM, NOT A PICTURE: a 0.4 m box with cells on its faces, corner rails, deck sensors and a proximity sensor head.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "photon-puma"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.4, 0.4, 0.4), "xXy", "#C3C9D0", cells=(3, 3))
    pad(m, (0, 0.2, 0), (0, 1, 0), (1, 0, 0), 0.34, 0.34, 0.004, GOLD, "side-blanket", role="foil")
    smallsat_detail(m, (0.4, 0.4, 0.4), deck="#2B2E35")
    m.add("sensor-head", "body", "#E6E9EE", lib.box((0, 0.24, 0.1), (0.12, 0.06, 0.1)))
    m.add("sensor-lens", "body", "#3A4A6A", lib.disc((0, 0.277, 0.1), (0, 1, 0), 0.035, 12))
    return palette(m, {**COMMON_FOLDS})
