"""SKRL-756 (Kosmos-2493, S39490; Kosmos-2494, S39491), radar calibration spheres of 2013, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S39490 and S39491: 50 kg, 0.8 m, bus 'SKRL', shape 'Sphere'.
WHAT IS A FORM, NOT A PICTURE: an aluminium sphere 0.8 m across with its hemispheres' weld seam, two meridian seams, a separation fitting and a lifting lug.
WHAT IS OURS (ESTIMATED): the finish, the seams, the fitting and the lug.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "skrl-756"


def build(wings=True):
    m = Model(FILE_ID)
    AL = "#CFCFC8"
    m.add("sphere", "body", AL, lib.sphere((0, 0, 0), 0.4, 18, 36, axis=(0, 0, 1)))
    # the two hemispheres' weld seam, two meridian seams, the separation fitting and a lifting lug
    m.add("seam", "body", "#9A9C98", lib.torus((0, 0, 0), (0, 0, 1), 0.4, 0.005, 48, 4))
    for a in (0.0, math.pi / 2):
        m.add("meridian-seam", "body", "#A9AAA5", lib.torus((0, 0, 0), (math.cos(a), math.sin(a), 0), 0.4, 0.003, 48, 4))
    m.add("separation-fitting", "body", "#8F97A3", lib.frustum((0, 0, -0.395), (0, 0, -0.45), 0.07, 0.06, 16))
    m.add("fitting-ring", "body", "#6C737E", lib.torus((0, 0, -0.45), (0, 0, 1), 0.06, 0.008, 16, 4))
    m.add("lug-base", "body", "#8F97A3", lib.frustum((0, 0, 0.395), (0, 0, 0.42), 0.03, 0.025, 10))
    m.add("lug", "body", "#8F97A3", lib.torus((0, 0, 0.445), (1, 0, 0), 0.02, 0.005, 12, 4))
    return palette(m, {**COMMON_FOLDS})
