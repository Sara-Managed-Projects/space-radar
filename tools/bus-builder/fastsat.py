"""FASTSAT-HSV01 (USA 220, S37225, 2010-062A), NASA Marshall's and Dynetics' Fast, Affordable, Science and Technology Satellite flown for the Space Test
Program; built in models/usmil-2 (2026-12-22).

Metres, the app's axes: +Z the Earth deck, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), S37225: 148 kg, 'Length' 1.0 m, 'Diameter' 0.7 m, 'Span' 5.0 m
(with its antennas), bus 'FASTSAT', shape 'Box + Ant'.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): NASA/MSFC's illustration of FASTSAT on Wikimedia Commons (public domain): a gold
anodised frame box with each side carrying a 2 x 2 grid of cell panels, a black star camera on the top deck, and on the Earth deck a polished instrument
barrel with a gold base, smaller silver cylinders, a copper-coloured box and a white plate, with harness and whips at the edges.
WHAT IS OURS (ESTIMATED): the box's 0.7 x 0.7 x 1.0 m, every instrument's size, the 2.5 m whips.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402

FILE_ID = "fastsat"
AN = "#C9A23A"


def build(wings=True):
    m = Model(FILE_ID)
    S = (0.7, 0.7, 1.0)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (0.69, 0.69, 0.99)))
    m.add("decks", "body", AN, lib.box((0, 0, 0), S, faces="zZ"))
    for f in "xXyY":
        n, u, v = (V(a) for a in AX[f])
        su, sv = abs(u @ V(S)), abs(v @ V(S))
        el, st = flush_field(tuple(n * 0.35), tuple(u), tuple(v), su, sv, 2 * 3, 2 * 4, margin=0.03, gap=0.012, div=1)
        m.add("cells", "solar-panel", "#1A1D2E", el)
        m.add("frame", "body", AN, st)
    for ex in (-1, 1):
        for ey in (-1, 1):
            m.add("frame-rail", "body", AN, lib.box((ex * 0.362, ey * 0.362, 0), (0.02, 0.02, 1.04)))
    # top deck: the star camera
    m.add("star-camera", "body", "#2A2C31", lib.box((0.1, 0.15, -0.56), (0.16, 0.12, 0.12)))
    m.add("camera-baffle", "body", BLACK, lib.frustum((0.1, 0.15, -0.62), (0.1, 0.22, -0.72), 0.05, 0.07, 12, caps=False))
    # Earth deck: the instruments
    m.add("instrument-base", "body", GOLD, lib.frustum((0.15, -0.1, 0.5), (0.15, -0.1, 0.56), 0.14, 0.14, 20))
    m.add("instrument-barrel", "body", "#D9DCE0", lib.frustum((0.15, -0.1, 0.56), (0.15, -0.1, 0.78), 0.12, 0.12, 20))
    m.add("instrument-lens", "body", "#3A4A6A", lib.disc((0.15, -0.1, 0.783), (0, 0, 1), 0.09, 20))
    for (x, y, r, h) in ((-0.12, -0.2, 0.06, 0.14), (-0.05, 0.15, 0.05, 0.1), (0.2, 0.2, 0.04, 0.08)):
        m.add("cylinder", "body", "#C3C9D0", lib.frustum((x, y, 0.5), (x, y, 0.5 + h), r, r, 14))
    m.add("copper-box", "body", "#B8733A", lib.box((-0.2, 0.05, 0.56), (0.14, 0.12, 0.12)))
    m.add("white-plate", "body", WHITE, lib.box((-0.15, -0.22, 0.527), (0.2, 0.12, 0.04)))
    for s in (-1, 1):
        whip(m, (s * 0.37, 0.3, 0.45), (s * 2.5, 0.3, 0.6), r=0.005)
    m.add("harness", "body", "#E6E2D8", lib.rod((-0.36, -0.25, -0.3), (-0.36, -0.25, 0.45), 0.008, 5))
    return palette(m, {**COMMON_FOLDS})
