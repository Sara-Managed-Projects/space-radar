"""ORS-5 SensorSat (S42921, 2017-050A), the Operationally Responsive Space Office's space-surveillance satellite built by MIT Lincoln Laboratory, drawn in models/usmil-2 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S42921: 110 kg, 'Length' 1.5 m, 'Diameter' 0.6 m, 'Span' 0.6 m, bus 'ORS-5', shape 'Box+2 pan'.
WHAT IS A FORM, NOT A PICTURE: a 0.6 x 0.6 x 1.5 m box in black blanket with a telescope barrel and sunshade along its length, corner rails, deck sensors, two body-hugging panels.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "ors-5"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (0.59, 0.59, 1.49)))
    m.add("blanket", "foil", "#2B2E35", lib.box((0, 0, 0), (0.6, 0.6, 1.5), crinkle=0.01, seed=21))
    smallsat_detail(m, (0.6, 0.6, 1.5), deck="#8F97A3")
    m.add("telescope", "body", "#E6E9EE", lib.frustum((0, -0.42, -0.4), (0, -0.42, 0.55), 0.11, 0.11, 18))
    m.add("sunshade", "body", "#2A2C31", lib.frustum((0, -0.42, 0.55), (0, -0.42, 0.75), 0.11, 0.15, 18, caps=False))
    m.add("tele-mount", "body", GREY, lib.box((0, -0.3375, 0.0), (0.12, 0.035, 0.6)))
    if wings:
        side_panels(m, (0.6, 0.6, 1.5), 0.6, 1.3, n=1, cells=(3, 7))
    return palette(m, {**COMMON_FOLDS})
