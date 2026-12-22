"""WSF-M (USSF-M1, S59481, 2024-073A), the Space Force's Weather System Follow-on - Microwave satellite built by Ball (BAE Systems), drawn in models/usmil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S59481: 1 200 kg, 'Length' 2.5 m, 'Diameter' 1.4 m, 'Span' 5.2 m, bus 'WSF', shape 'Cyl+panel+dish'; the Space Force: a conically scanning microwave imager.
WHAT IS A FORM, NOT A PICTURE: a box 1.4 x 1.4 x 2.5 m in quilted black blanket with silver end decks, a white radiator wall of framed tiles, corner rails, equipment boxes, harness, thrusters and star trackers, a spinning drum on its anti-Earth end carrying a 1.8 m offset reflector tilted to the Earth, one panel of cells off one side, 5.2 m.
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
    # black kapton blanket quilted into cushions on three sides, silver end decks
    quilt(m, (1.4, 1.4, 2.5), "xXY", "#24262B", "#4A4E57", cushion=0.45, crinkle=0.02, seed=11, label="blanket")
    m.add("decks", "foil", "#B9BEC6", lib.box((0, 0, 0), (1.4, 1.4, 2.5), faces="zZ", crinkle=0.008, seed=12))
    # the radiator wall: white tiles in an aluminium frame, with heat-pipe lines
    el, st = flush_field((0, -0.7, 0.0), (1, 0, 0), (0, 0, 1), 1.4, 2.5, 3, 6, margin=0.05, gap=0.03)
    m.add("radiator", "body", "#E6E9EE", el)
    m.add("radiator-frame", "body", "#9AA1AC", st)
    for x in (-0.3, 0.3):
        m.add("heat-pipe", "body", "#C3C9D0", lib.box((x, -0.715, 0.0), (0.03, 0.02, 2.2)))
    # corner rails, equipment and harness on the +X side, thrusters and trackers
    for (x, y) in ((0.71, 0.71), (-0.71, 0.71), (0.71, -0.71), (-0.71, -0.71)):
        m.add("corner-rail", "body", "#9AA1AC", lib.box((x, y, 0), (0.035, 0.035, 2.48)))
    for (y, z, w, h) in ((0.3, 0.6, 0.4, 0.35), (-0.25, -0.2, 0.35, 0.5)):
        m.add("equipment-box", "body", "#C3C9D0", lib.box((0.75, y, z), (0.08, w, h)))
    m.add("harness", "body", "#8C7A55", lib.box((0.73, 0.0, 0.2), (0.04, 0.04, 1.6)))
    for (x, y) in ((0.55, 0.55), (-0.55, 0.55), (0.55, -0.55), (-0.55, -0.55)):
        m.add("thruster", "body", "#5A606A", lib.frustum((x, y, 1.25), (x, y, 1.33), 0.025, 0.04, 10, caps=False))
    for x in (-0.35, 0.0):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, -0.45, 1.29), (0.14, 0.14, 0.08)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, -0.45, 1.33), (x, -0.45, 1.45), 0.045, 0.075, 12, caps=False))
    m.add("gps-patch", "body", WHITE, lib.box((-0.45, 0.4, 1.26), (0.12, 0.12, 0.02)))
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
        panel_back(m, (2.6, 0, 0.3), (0, 1, 0), (0, 0, 1), (1, 0, 0), 1.6, 3.0, 0.03, 2, 3)
        m.add("yoke", "body", GREY, lib.rod((1.05, 0, 0.3), (1.05, 0, 0.9), 0.025, 6))
        m.add("yoke", "body", GREY, lib.rod((1.05, 0, 0.3), (1.05, 0, -0.3), 0.025, 6))
    return palette(m, {**COMMON_FOLDS})
