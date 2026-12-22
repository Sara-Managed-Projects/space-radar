"""DSX (S44344, 2019-036F), AFRL's Demonstration and Science Experiments satellite, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S44344: bus 'ESPA', 668 kg, 'Length' 0.6 m, 'Diameter' 2.6 m, 'Span' 80 m, shape 'Annulus+antennae'.
WHAT IS A FORM, NOT A PICTURE: an ESPA ring (a short wide cylinder) carrying boxes on its ports, with one long thin antenna boom each way along X to 80 m tip to tip and a shorter crossed pair.
WHAT IS OURS (ESTIMATED): the ring's 1.6 m and the boxes, the shorter booms' 16 m, the colours.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

def espa_ring(m, nbox, cols):
    m.add("ring", "body", "#B9BEC6", lib.frustum((0, 0, -0.3), (0, 0, 0.3), 0.8, 0.8, 24, caps=False))
    m.add("ring-in", "body", "#4A4F58", lib.frustum((0, 0, -0.28), (0, 0, 0.28), 0.72, 0.72, 24, caps=False))
    for z in (-0.3, 0.3):
        m.add("flange", "body", SILVER_D, lib.disc((0, 0, z), (0, 0, 1 if z > 0 else -1), 0.8, 24, r_in=0.72))
    for k in range(nbox):
        a = k * math.pi / 3 + math.pi / 6
        col = cols[k % 2]
        m.add("port-box", "foil" if col == GOLD else "body", col, lib.xf(lib.box((0, 0, 0), (0.4, 0.5, 0.5)), R=lib.rot((0, 0, 1), math.degrees(a)), t=(1.01 * math.cos(a), 1.01 * math.sin(a), 0)))

FILE_ID = "dsx"


def build(wings=True):
    m = Model(FILE_ID)
    espa_ring(m, 6, ("#E3E5E9", GOLD))
    if wings:
        for s in (-1, 1):
            mast(m, (s * 0.8, 0, 0.0), (s * 40.0, 0, 0.0), r=0.02, col="#D9B85A")
            mast(m, (0, s * 1.25, 0.2), (0, s * 8.0, 0.2), r=0.015, col=SILVER_D)
    return palette(m, {**COMMON_FOLDS})
