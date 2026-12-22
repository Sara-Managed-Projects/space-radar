"""Kosmos-2595 (Mozhaets-6, S65589, 2025-206), the Mozhaysky Military Space Academy's small satellite, drawn in models/highorbit-10 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S65589: maker 'NPOPMR', bus 'Cubesat?', 20 kg, 'Length' 0.3 m, 'Diameter' 0.1 m, 'Span' 0.3 m, shape 'Box?'. GCAT's question marks keep it off the CubeSat table (registry/cubesats.yaml).
WHAT IS A FORM, NOT A PICTURE: a 0.1 x 0.1 x 0.3 m box with cells on its long faces and a short whip antenna.
WHAT IS OURS (ESTIMATED): the faces' cells, the antenna.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "mozhaets-6"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("core", "body", "#2A2C31", lib.box((0, 0, 0), (0.09, 0.09, 0.3)))
    for k in range(4):
        a = k * math.pi / 2
        c, s = math.cos(a), math.sin(a)
        el, st = flush_field((0.052 * c, 0.052 * s, 0), (-s, c, 0), (0, 0, 1), 0.08, 0.28, 1, 3, margin=0.005, gap=0.005)
        m.add("cells", "solar-panel", CELL, el)
        m.add("cell-frame", "body", SILVER_D, st)
    mast(m, (0.0, 0.0, 0.15), (0.0, 0.0, 0.45), r=0.004)
    return palette(m, {**COMMON_FOLDS})
