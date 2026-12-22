"""SBSS Block 10 (USA 216, S37168, 2010-048A), the Space Force's Space-Based Space Surveillance satellite on Ball's BCP-2000 bus, drawn in models/usmil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S37168: 1 031 kg, 'Length' 3.0 m, 'Diameter' 2.0 m, 'Span' 10 m, bus 'BCP-2000', shape 'Box + 2 Pan'; the Space Force: a visible telescope on a two-axis gimbal.
WHAT IS A FORM, NOT A PICTURE: a box 1.6 x 1.6 x 2.0 m in black blanket, a telescope barrel with a sunshade on a two-axis gimbal on the anti-Earth deck, two wings of two panels, 10 m.
WHAT IS OURS (ESTIMATED): the box's shape, the gimbal and telescope, the panels' sizes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "sbss"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("structure", "body", BLACK, lib.box((0, 0, 0), (1.5, 1.5, 1.9)))
    m.add("blanket", "foil", "#2B2E35", lib.box((0, 0, 0), (1.6, 1.6, 2.0), crinkle=0.02, seed=12))
    m.add("gimbal-base", "body", "#9AA1AC", lib.frustum((0, 0, -1.0), (0, 0, -1.3), 0.35, 0.35, 16))
    for s in (-1, 1):
        m.add("gimbal-arm", "body", "#C3C9D0", lib.box((s * 0.42, 0, -1.6), (0.08, 0.2, 0.6)))
    m.add("telescope", "body", "#E6E9EE", lib.frustum((0, -0.3, -1.65), (0, 0.6, -2.05), 0.34, 0.34, 20))
    m.add("sunshade", "body", "#2A2C31", lib.frustum((0, 0.6, -2.05), (0, 0.9, -2.18), 0.34, 0.4, 20, caps=False))
    omni(m, (0.5, 0.5, 1.0), (0, 0, 1), 0.3)
    if wings:
        wing_set(m, 1.6, 10.0, 2, 1.5, z=0.2, yoke=0.6, kind="boom", cells=(5, 6))
    return palette(m, {**COMMON_FOLDS})
