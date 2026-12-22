"""The Chinese satellite-internet technology test satellites HULIANWANG JISHU SHIYAN 1A to 10D (2023 to 2026), drawn in models/big-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S57288: 300 kg, 'Length' 2.5 m, 'Diameter' 0.8 m, 'Span' 2.5 m, bus '-', shape 'Box + 2 Pan' (the 2026 8A: 1 000 kg).
WHAT IS A FORM, NOT A PICTURE: a 0.8 x 0.8 x 1.2 m box in white panels and gold blanket with a phased-array face of dark tiles towards the Earth, a radiator with heat pipes, a Ka-band dish, trackers, a thruster pod, a GPS patch and a whip, and two panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "hlw-jss"


def build(wings=True):
    m = Model(FILE_ID)
    S = (0.8, 0.8, 1.2)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (0.78, 0.78, 1.18)))
    panelled(m, S, "xXz", "#E9EBEE", tile=0.27, label="white-panels")
    quilt(m, S, "y", "#C9A23A", "#7A5E22", cushion=0.27, crinkle=0.012, seed=3, label="mli")
    radiator(m, (0, 0.406, 0), (0, 1, 0), (0, 0, 1), (1, 0, 0), 1.0, 0.6, nu=4, pipes=4)
    # the phased-array face (+Z): 6 x 6 dark tiles in a frame
    el, st = flush_field((0, 0, 0.606), (1, 0, 0), (0, 1, 0), 0.74, 0.74, 6, 6, margin=0.02, gap=0.012)
    m.add("array-tiles", "body", "#2A2C31", el)
    m.add("array-frame", "body", "#9AA1AC", st)
    m.add("ka-dish-mast", "body", "#9AA1AC", lib.rod((0.25, 0.25, -0.6), (0.25, 0.25, -0.75), 0.015, 6))
    m.add("ka-dish", "body", WHITE, lib.frustum((0.25, 0.25, -0.75), (0.25, 0.25, -0.8), 0.04, 0.15, 14, caps=False))
    for x in (-0.2, 0.2):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, -0.25, -0.64), (0.08, 0.08, 0.08)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, -0.25, -0.68), (x, -0.25, -0.75), 0.03, 0.05, 10, caps=False))
    pod(m, (-0.25, 0.25, -0.64), (0, 0, -1), w=0.07)
    m.add("gps-patch", "body", WHITE, lib.box((0.0, 0.0, -0.61), (0.08, 0.08, 0.012)))
    whip(m, (-0.3, -0.3, 0.6), (-0.3, -0.3, 0.95), r=0.004)
    for (x, y) in ((0.41, 0.41), (-0.41, 0.41), (0.41, -0.41), (-0.41, -0.41)):
        m.add("corner-rail", "body", "#B9BEC6", lib.box((x, y, 0), (0.02, 0.02, 1.2)))
    if wings:
        side_panels(m, S, 0.8, 0.9, n=1, cells=(4, 4))
    return palette(m, {**COMMON_FOLDS})
