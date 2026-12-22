"""Dummy Sat 3 (S59479, 2024-069A), the mass simulator Khrunichev flew on an Angara-A5 test, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S59479: bus 'GVM' (a mass-and-size model, not a working satellite), 2 400 kg, 'Length' 4.0 m, 'Diameter' 2.0 m, shape 'Flared cyl'.
WHAT IS A FORM, NOT A PICTURE: a cylinder that widens to a flared skirt at its base, in grey with a darker adapter ring; no wings, no antennas.
WHAT IS OURS (ESTIMATED): the flare's 2.6 m base, the ring's depth, the colours.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "dummy-sat"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("adapter", "body", "#4A4F58", lib.frustum((0, 0, -2.0), (0, 0, -1.8), 0.9, 0.9, 32))
    m.add("flare", "body", "#9AA1AC", lib.frustum((0, 0, -1.8), (0, 0, -0.6), 1.3, 1.0, 32, caps=False))
    m.add("cylinder", "body", "#B9BEC6", lib.frustum((0, 0, -0.6), (0, 0, 1.8), 1.0, 1.0, 32, caps=False))
    m.add("top", "body", "#9AA1AC", lib.dome((0, 0, 1.8), 1.0, axis=(0, 0, 1), height=0.3, nlon=32))
    for k in range(4):
        a = k * math.pi / 2
        m.add("lug", "body", "#4A4F58", lib.box((0.98 * math.cos(a), 0.98 * math.sin(a), 1.2), (0.12, 0.12, 0.25)))
    return palette(m, {**COMMON_FOLDS})
