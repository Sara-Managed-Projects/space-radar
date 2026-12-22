"""The Space Development Agency's 'BB' demonstration satellites of 2023 (BB 1 to BB 4), which GCAT gives as SpaceX Starshield and Leidos craft ('Starshield?'), drawn in models/usmil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S56170, S56171, S57757, S57760: 800 kg, 'Length' 0.3 m, 'Diameter' 3.0 m, 'Span' 9.0 m, bus 'Starshield?', shape 'Box + pan'.
WHAT IS A FORM, NOT A PICTURE: a flat body 3.0 x 1.4 x 0.3 m, dark on its Earth face with four flat antenna panels and two laser terminals, star trackers aft, a thruster, and one long array of cells on a short arm, 9.0 m.
WHAT IS OURS (ESTIMATED): the body's 1.4 m width, the antenna panels, the array's 6.0 x 1.4 m.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "starshield-bb"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("structure", "body", BLACK, lib.box((0, 0, 0), (1.3, 2.9, 0.2)))
    m.add("chassis", "body", "#C3C9D0", lib.box((0, 0, 0), (1.4, 3.0, 0.3), faces="xXyYz"))
    m.add("earth-face", "body", "#2A2C31", lib.box((0, 0, 0), (1.4, 3.0, 0.3), faces="Z"))
    for k in range(4):
        pad(m, (0, -1.1 + k * 0.73, 0.15), (0, 0, 1), (1, 0, 0), 1.1, 0.6, 0.025, "#E6E9EE", "antenna-panel", role="body")
    for y in (-1.2, 1.2):
        m.add("laser-terminal", "body", "#2A2C31", lib.frustum((0.45, y, 0.15), (0.45, y, 0.3), 0.09, 0.09, 14))
        m.add("laser-window", "body", "#3A4A6A", lib.disc((0.45, y, 0.303), (0, 0, 1), 0.075, 14))
    for y in (-0.6, 0.6):
        m.add("star-tracker", "body", "#2A2C31", lib.box((-0.5, y, -0.18), (0.12, 0.12, 0.06)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((-0.5, y, -0.21), (-0.5, y, -0.33), 0.04, 0.07, 12, caps=False))
    m.add("thruster", "body", "#5A606A", lib.frustum((0, -1.5, 0), (0, -1.62, 0), 0.06, 0.1, 12, caps=False))
    for k in range(6):
        m.add("edge-rail", "body", "#9AA1AC", lib.box((-0.709 if k % 2 else 0.709, -1.25 + (k // 2) * 1.25, 0), (0.008, 0.5, 0.26)))
    if wings:
        m.add("array-arm", "body", GREY, lib.rod((0.7, 0, 0), (1.3, 0, 0), 0.05, 8))
        m.add("panel-back", "body", BLACK, lib.box((4.3, 0, 0), (6.0, 0.03, 1.4), faces="xXyzZ"))
        el, st = flush_field((4.3, 0.015, 0), (0, 0, 1), (1, 0, 0), 1.4, 6.0, 6, 24, margin=0.03, gap=0.02)
        m.add("cells", "solar-panel", "#1F2A55", el)
        m.add("cell-frame", "body", SILVER_D, st)
    return palette(m, {**COMMON_FOLDS})
