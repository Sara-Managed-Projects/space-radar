"""Launcher's ORBITER SN3 (S56960, 2023), its orbital transfer vehicle, drawn in models/transfer-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S56960: 200 kg, 'Length' 0.3 m, 'Diameter' 1.0 m, 'Span' 1.0 m, bus 'LaOrb1', shape 'Oct cyl'.
WHAT IS A FORM, NOT A PICTURE: an octagonal carrier 1.0 m across and 0.3 m deep with cells on its sides, a deck of cubesat dispensers and hosted payloads, a propulsion module with its nozzle underneath.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "launcher-orbiter"


def build(wings=True):
    m = Model(FILE_ID)
    drum(m, 8, 0.5, 0.3, z0=0.0, cells=(2, 1), top="#8F97A3", bottom="#C3C9D0")
    for (x, y, s) in ((-0.2, -0.15, (0.12, 0.36, 0.12)), (0.0, -0.15, (0.12, 0.36, 0.12)), (0.2, -0.15, (0.12, 0.36, 0.12)), (0.05, 0.22, (0.4, 0.2, 0.2))):
        m.add("dispenser", "body", "#2A2C31", lib.box((x, y, -0.15 - s[2] / 2 - 0.005), s))
    m.add("hosted-payload", "body", "#C9A23A", lib.box((-0.25, 0.22, -0.23), (0.16, 0.16, 0.15)))
    m.add("prop-module", "body", "#E6E9EE", lib.frustum((0, 0, 0.155), (0, 0, 0.3), 0.25, 0.2, 16))
    m.add("nozzle", "body", "#3A3F48", lib.frustum((0, 0, 0.3), (0, 0, 0.42), 0.04, 0.09, 12, caps=False))
    for k in range(4):
        a = math.pi / 2 * k + math.pi / 4
        m.add("rcs", "body", "#5A606A", lib.frustum((0.42 * math.cos(a), 0.42 * math.sin(a), 0.15), (0.42 * math.cos(a), 0.42 * math.sin(a), 0.19), 0.015, 0.025, 8, caps=False))
    for (x, y) in ((0.3, -0.3), (-0.3, 0.05)):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, y, -0.2), (0.08, 0.08, 0.09)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, y, -0.245), (x, y, -0.32), 0.03, 0.05, 10, caps=False))
    for k in range(8):
        a = math.pi / 4 * k + math.pi / 8
        m.add("sun-sensor", "body", "#C9A23A", lib.box((0.4 * math.cos(a), 0.4 * math.sin(a), -0.158), (0.03, 0.03, 0.01)))
    m.add("deck-seam", "body", "#7C838E", lib.torus((0, 0, 0.152), (0, 0, 1), 0.33, 0.008, 16, 4))
    whip(m, (0.35, 0, -0.15), (0.35, 0, -0.55), r=0.004)
    m.add("gps-patch", "body", WHITE, lib.box((-0.3, -0.2, -0.162), (0.07, 0.07, 0.012)))
    return palette(m, {**COMMON_FOLDS})
