"""Aerospacelab's Versatile Satellite Platform (VSP) craft VSP ROSE and VSP RF A1, B1 and C1 (2024) and NAHLA (2025), drawn in models/big-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S59124: 200 kg, 'Length' 1.0 m, 'Diameter' 0.5 m, 'Span' 3.0 m, bus 'Aerosp', shape 'Box + 2 pan'; S66764 (bus 'VSP-150') the same size.
WHAT IS A FORM, NOT A PICTURE: a 0.5 x 0.5 x 1.0 m box in white panels with a gold-blanketed side, a radiator, a camera barrel with its baffle and an RF patch array on the Earth deck, corner rails, trackers, a thruster pod, a GPS patch and a whip, and two panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "aerospacelab-vsp"


def build(wings=True):
    m = Model(FILE_ID)
    S = (0.5, 0.5, 1.0)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (0.46, 0.46, 0.96)))
    panelled(m, S, "xXY", "#E9EBEE", tile=0.25, label="white-panels")
    quilt(m, S, "y", "#C9A23A", "#7A5E22", cushion=0.25, crinkle=0.01, seed=7, label="mli")
    radiator(m, (0.256, 0, 0.1), (1, 0, 0), (0, 1, 0), (0, 0, 1), 0.4, 0.6, nu=2, pipes=2)
    m.add("earth-deck", "body", "#8F97A3", lib.box((0, 0, 0.505), (0.5, 0.5, 0.01)))
    m.add("camera", "body", "#C3C9D0", lib.frustum((0.1, 0.0, 0.51), (0.1, 0.0, 0.66), 0.1, 0.1, 14))
    m.add("camera-baffle", "body", BLACK, lib.frustum((0.1, 0.0, 0.66), (0.1, 0.0, 0.76), 0.1, 0.12, 14, caps=False))
    el, st = flush_field((-0.12, 0.0, 0.514), (1, 0, 0), (0, 1, 0), 0.2, 0.4, 2, 4, margin=0.01, gap=0.01)
    m.add("rf-patches", "body", "#C9A23A", el)
    m.add("rf-board", "body", "#2B2E35", st)
    for (x, y) in ((0.255, 0.255), (-0.255, 0.255), (0.255, -0.255), (-0.255, -0.255)):
        m.add("corner-rail", "body", "#B9BEC6", lib.box((x, y, 0), (0.015, 0.015, 1.0)))
    m.add("star-tracker", "body", "#2A2C31", lib.box((0.12, 0.12, -0.54), (0.07, 0.07, 0.07)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((0.12, 0.12, -0.575), (0.12, 0.12, -0.64), 0.025, 0.045, 10, caps=False))
    pod(m, (-0.12, -0.12, -0.54), (0, 0, -1), w=0.06)
    m.add("gps-patch", "body", WHITE, lib.box((-0.12, 0.12, -0.507), (0.06, 0.06, 0.012)))
    whip(m, (0.15, -0.15, -0.5), (0.15, -0.15, -0.85), r=0.003)
    if wings:
        side_panels(m, S, 1.1, 0.8, n=1, cells=(5, 3))
    return palette(m, {**COMMON_FOLDS})
