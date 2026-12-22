"""NPSAT1 (S44340, 2019-036), the Naval Postgraduate School's satellite carrying NRL's ionospheric experiments, drawn in models/usmil-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S44340: 83 kg, 'Length' 0.8 m, 'Diameter' 0.4 m, 'Span' 0.8 m, bus 'NPSAT', shape 'Cyl + 2 booms'.
WHAT IS A FORM, NOT A PICTURE: a 12-sided cylinder 0.8 m across and 0.4 m tall with cells round it, two 1.2 m sensor booms with probes, deck sensors.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "npsat1"


def build(wings=True):
    m = Model(FILE_ID)
    drum(m, 12, 0.4, 0.4, z0=0.0, cells=(1, 2), top="#8F97A3", bottom="#5A606A")
    for s in (-1, 1):
        mast(m, (s * 0.39, 0, 0.0), (s * 1.6, 0, 0.0), r=0.012)
        m.add("probe", "body", "#C9A23A", lib.sphere((s * 1.66, 0, 0.0), 0.05, 6, 10))
    m.add("camera", "body", "#2A2C31", lib.frustum((0.1, 0.1, 0.206), (0.1, 0.1, 0.3), 0.05, 0.05, 12))
    m.add("lens", "body", "#3A4A6A", lib.disc((0.1, 0.1, 0.303), (0, 0, 1), 0.04, 12))
    m.add("beacon", "body", WHITE, lib.box((-0.15, -0.1, 0.236), (0.1, 0.08, 0.06)))
    whip(m, (0.2, -0.2, -0.2), (0.2, -0.2, -0.6), r=0.004)
    return palette(m, {**COMMON_FOLDS})
