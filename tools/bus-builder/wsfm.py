"""WSF-M (USSF-M1, S59481, 2024-073A), the Space Force's Weather System Follow-on - Microwave satellite built by Ball (BAE Systems), drawn in models/usmil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S59481: 1 200 kg, 'Length' 2.5 m, 'Diameter' 1.4 m, 'Span' 5.2 m, bus 'WSF', shape 'Cyl+panel+dish'; the Space Force: a conically scanning microwave imager.
WHAT IS A FORM, NOT A PICTURE: a box 1.4 x 1.4 x 2.5 m in black blanket, a spinning drum on its anti-Earth end carrying a 1.8 m offset reflector tilted to the Earth, one panel of cells off one side, 5.2 m.
WHAT IS OURS (ESTIMATED): the box's shape, the drum, the reflector's 1.8 m and tilt, the panel's 3.0 x 1.6 m.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "wsf-m"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("structure", "body", BLACK, lib.box((0, 0, 0), (1.3, 1.3, 2.4)))
    m.add("blanket", "foil", "#2B2E35", lib.box((0, 0, 0), (1.4, 1.4, 2.5), faces="xXYzZ", crinkle=0.02, seed=11))
    m.add("radiator-wall", "foil", "#2B2E35", lib.box((0, 0, 0), (1.4, 1.4, 2.5), faces="y"))
    pad(m, (0, -0.7, 0.2), (0, -1, 0), (1, 0, 0), 1.2, 1.6, 0.012, "#E6E9EE", "radiator", role="body")
    m.add("spin-drum", "body", "#C3C9D0", lib.frustum((0, 0, -1.25), (0, 0, -1.75), 0.55, 0.55, 20))
    odish(m, "imager", (0.5, 0, -2.6), (-0.45, 0, 1), 0.9, 0.9, arm_from=(0.3, 0, -1.75), ribs=10, depth=0.2, front="#E6E9EE", back="#9AA1AC")
    m.add("feed", "body", "#2A2C31", lib.box((-0.4, 0, -1.95), (0.25, 0.25, 0.4)))
    omni(m, (0.5, 0.5, 1.25), (0, 0, 1), 0.3)
    if wings:
        m.add("panel-arm", "body", GREY, lib.rod((0.7, 0, 0.3), (1.1, 0, 0.3), 0.04, 8))
        m.add("panel-back", "body", BLACK, lib.box((2.6, 0, 0.3), (3.0, 0.03, 1.6), faces="xXyzZ"))
        el, st = flush_field((2.6, 0.015, 0.3), (0, 0, 1), (1, 0, 0), 1.6, 3.0, 5, 9, margin=0.03, gap=0.02)
        m.add("cells", "solar-panel", CELL, el)
        m.add("cell-frame", "body", SILVER_D, st)
    return palette(m, {**COMMON_FOLDS})
