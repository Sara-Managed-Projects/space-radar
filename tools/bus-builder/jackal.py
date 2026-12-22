"""True Anomaly's Jackal autonomous orbital vehicles JACKAL X-1L-001 and -002 (2024), TANSTAAFL-2 (2024) and JACKAL-004 (2026), drawn in models/big-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S59127: 275 kg, 'Length' 0.7 m, 'Diameter' 0.6 m, 'Span' 4.5 m, bus 'Jackal', shape 'Box + 2 pan'.
WHAT IS A FORM, NOT A PICTURE: a 0.6 x 0.6 x 0.7 m box in dark anodised panels with panel lines, a sensor head of cameras and a radar dome on one end, thruster pods on four corners, a main thruster, trackers and a whip, and two wings of two panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "jackal"


def build(wings=True):
    m = Model(FILE_ID)
    S = (0.6, 0.6, 0.7)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (0.58, 0.58, 0.68)))
    panelled(m, S, "xXyYz", "#3A3F48", seam="#1F2227", tile=0.2, label="anodised-panels")
    m.add("sensor-deck", "body", "#8F97A3", lib.box((0, 0, 0.355), (0.6, 0.6, 0.012)))
    for (x, y, r) in ((-0.15, 0.12, 0.07), (0.0, 0.12, 0.05), (0.15, 0.12, 0.04)):
        m.add("camera", "body", "#C3C9D0", lib.frustum((x, y, 0.362), (x, y, 0.45), r, r, 12))
        m.add("lens", "body", "#3A4A6A", lib.disc((x, y, 0.455), (0, 0, 1), r * 0.8, 12))
    m.add("radar-dome", "body", WHITE, lib.sphere((0.1, -0.13, 0.362), 0.11, 6, 12))
    for (x, y) in ((0.26, 0.26), (-0.26, 0.26), (0.26, -0.26), (-0.26, -0.26)):
        pod(m, (x, y, -0.39), (0, 0, -1), w=0.06)
    m.add("main-thruster", "body", "#6C737E", lib.frustum((0, 0, -0.355), (0, 0, -0.43), 0.05, 0.05, 12))
    m.add("main-nozzle", "body", "#3A3F48", lib.frustum((0, 0, -0.43), (0, 0, -0.5), 0.04, 0.07, 12, caps=False))
    m.add("star-tracker", "body", "#2A2C31", lib.box((-0.15, -0.306, 0.2), (0.08, 0.06, 0.08)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((-0.15, -0.34, 0.2), (-0.15, -0.4, 0.2), 0.025, 0.045, 10, caps=False))
    m.add("gps-patch", "body", WHITE, lib.box((0.15, -0.31, -0.2), (0.07, 0.012, 0.07)))
    whip(m, (0.2, 0.31, -0.2), (0.2, 0.65, -0.2), r=0.003)
    if wings:
        side_panels(m, S, 0.95, 0.65, n=2, cells=(4, 3))
    return palette(m, {**COMMON_FOLDS})
