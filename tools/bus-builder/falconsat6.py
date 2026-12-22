"""FalconSAT-6 (S43815, 2018-099AN), the US Air Force Academy's satellite carrying a Hall-effect thruster experiment, drawn in models/usmil-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S43815: 181 kg, 'Length' 0.8 m, 'Diameter' 0.4 m, 'Span' 4.0 m (with antennas), bus 'Falconsat', shape 'Box + Ant'.
WHAT IS A FORM, NOT A PICTURE: a 0.8 x 0.4 x 0.8 m box with cells on its broad faces, corner rails, a Hall thruster aft, deck sensors, two whips 1.6 m long.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "falconsat-6"


def build(wings=True):
    m = Model(FILE_ID)
    cellbox(m, (0, 0, 0), (0.8, 0.4, 0.8), "yY", "#C3C9D0", cells=(4, 4))
    for s in (-1, 1):
        pad(m, (s * 0.4, 0, 0), (s, 0, 0), (0, 1, 0), 0.32, 0.7, 0.004, GOLD if s > 0 else "#E6E9EE", "side-blanket", role="foil")
    smallsat_detail(m, (0.8, 0.4, 0.8), deck="#3A3F48", thruster=False)
    m.add("hall-thruster", "body", "#8F97A3", lib.frustum((0.15, 0, -0.41), (0.15, 0, -0.5), 0.08, 0.08, 16))
    m.add("hall-face", "body", "#2A2C31", lib.disc((0.15, 0, -0.503), (0, 0, -1), 0.07, 16))
    for s in (-1, 1):
        whip(m, (s * 0.4, 0.1, 0.3), (s * 2.0, 0.1, 0.3), r=0.004)
    return palette(m, {**COMMON_FOLDS})
