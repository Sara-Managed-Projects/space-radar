"""Rassvet-2 (2024-092G, H and J; S59779 to S59781), Bureau 1440's second batch of low-orbit broadband test satellites of 2024, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S59779 to S59781: 120 kg, 'Length' 1.2 m, 'Diameter' 0.6 m, 'Span' 5.0 m, bus 'Rassvet-2', shape 'Box+2 pan'.
WHAT IS A FORM, NOT A PICTURE: a 0.6 x 0.6 x 1.2 m box in silver blanket with a flat phased-array panel on the Earth face, two wings of two panels, 5.0 m.
WHAT IS OURS (ESTIMATED): the array panel, the panels' sizes, the thruster.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "rassvet-2"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("structure", "body", BLACK, lib.box((0, 0, 0), (0.5, 0.5, 1.1)))
    m.add("blanket", "foil", "#C3C9D0", lib.box((0, 0, 0), (0.6, 0.6, 1.2), crinkle=0.01, seed=6))
    pad(m, (0, 0, 0.6), (0, 0, 1), (1, 0, 0), 0.5, 0.5, 0.04, "#2E3138", "phased-array", role="body")
    m.add("thruster", "body", GREY, lib.frustum((0, 0, -0.72), (0, 0, -0.6), 0.06, 0.04, 10, caps=False))
    if wings:
        wing_set(m, 0.6, 5.0, 2, 0.9, z=0.2, yoke=0.55, kind="boom", sada=0.15, cells=(3, 5))
    return palette(m, {**COMMON_FOLDS})
