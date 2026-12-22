"""Apex Space's Aries bus: APEX ARIES 1 (2024) and ANDURIL-216 (2026), drawn in models/big-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S59129: 200 kg, 'Length' 0.6 m, 'Diameter' 1.1 m, 'Span' 3.5 m, bus 'Aries', shape 'Box + 2 pan'.
WHAT IS A FORM, NOT A PICTURE: a 1.1 x 0.9 x 0.6 m box in white panels with a dark-blanketed side, a payload deck with a hosted payload box, an aperture and a port with its bolt ring, a radiator, corner rails, trackers, a thruster pod, a GPS patch and a whip, and two panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "apex-aries"


def build(wings=True):
    m = Model(FILE_ID)
    S = (1.1, 0.9, 0.6)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (1.06, 0.86, 0.56)))
    panelled(m, S, "xXYz", "#E9EBEE", tile=0.22, label="white-panels")
    quilt(m, S, "y", "#2B2E35", "#5A606A", cushion=0.22, crinkle=0.01, seed=9, label="dark-blanket")
    radiator(m, (0, 0.456, 0), (0, 1, 0), (0, 0, 1), (1, 0, 0), 0.5, 0.9, nu=4, pipes=3)
    m.add("payload-deck", "body", "#8F97A3", lib.box((0, 0, 0.306), (1.1, 0.9, 0.012)))
    m.add("payload-box", "foil", "#C9A23A", lib.box((-0.25, 0.1, 0.42), (0.36, 0.3, 0.22), crinkle=0.008, seed=2))
    m.add("aperture", "body", "#2A2C31", lib.frustum((0.2, 0.15, 0.312), (0.2, 0.15, 0.42), 0.09, 0.1, 14, caps=False))
    port(m, (0.25, -0.2, 0.312), (0, 0, 1), 0.08)
    for (x, y) in ((0.555, 0.455), (-0.555, 0.455), (0.555, -0.455), (-0.555, -0.455)):
        m.add("corner-rail", "body", "#B9BEC6", lib.box((x, y, 0), (0.02, 0.02, 0.59)))
    m.add("star-tracker", "body", "#2A2C31", lib.box((0.3, 0.2, -0.34), (0.08, 0.08, 0.08)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((0.3, 0.2, -0.38), (0.3, 0.2, -0.45), 0.03, 0.05, 10, caps=False))
    pod(m, (-0.3, -0.2, -0.34), (0, 0, -1), w=0.07)
    m.add("gps-patch", "body", WHITE, lib.box((-0.3, 0.2, -0.307), (0.08, 0.08, 0.012)))
    whip(m, (0.4, -0.3, -0.3), (0.4, -0.3, -0.7), r=0.004)
    if wings:
        side_panels(m, S, 1.1, 0.55, n=1, cells=(5, 3))
    return palette(m, {**COMMON_FOLDS})
