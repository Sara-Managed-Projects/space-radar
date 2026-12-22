"""China's radar satellites GAOFEN-10R (2019) and GAOFEN-12 01, 02, 04 and 05 (2019 to 2024), drawn in models/big-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S44819: 3 000 kg, 'Length' 2.0 m, 'Diameter' 2.0 m, 'Span' 8.0 m, bus 'CS-L3000B?', shape 'Box + 3 Pan'; S44622 the same.
WHAT IS A FORM, NOT A PICTURE: a 2.0 m box in gold blanket with white panelled walls and radiators, a radar antenna of three hinged panels of dark tiles across its Earth face, a data dish, trackers, thruster pods and one wing of two panels with framed backs.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "gaofen-12-form"


def build(wings=True):
    m = Model(FILE_ID)
    S = (2.0, 2.0, 2.0)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (1.94, 1.94, 1.94)))
    panelled(m, S, "yY", "#E9EBEE", tile=0.5, label="white-panels")
    quilt(m, S, "xXz", "#C9A23A", "#7A5E22", cushion=0.5, crinkle=0.015, seed=12, label="mli")
    for s in (-1, 1):
        radiator(m, (0, s * 1.006, 0.2), (0, s, 0), (s, 0, 0), (0, 0, 1), 1.6, 1.2, nu=4, pipes=5, label="radiator")
    # the radar antenna: three panels of 4 x 8 tiles, hinged, 6 m across the flight direction, on struts off the Earth deck
    for k in (-1, 0, 1):
        c = (k * 2.02, 0, 1.25)
        m.add("sar-back", "body", "#3A3F48", lib.box(c, (2.0, 1.4, 0.06), faces="xXyYz"))
        el, st = flush_field((c[0], 0, 1.282), (1, 0, 0), (0, 1, 0), 2.0, 1.4, 8, 4, margin=0.02, gap=0.012)
        m.add("sar-tiles", "body", "#C3C9D0", el)
        m.add("sar-tile-lines", "body", "#5A606A", st)
        if k:
            m.add("sar-hinge", "body", "#9AA1AC", lib.rod((k * 1.01, -0.6, 1.25), (k * 1.01, 0.6, 1.25), 0.025, 6))
    for (x, y) in ((0.7, 0.5), (-0.7, 0.5), (0.7, -0.5), (-0.7, -0.5)):
        m.add("sar-strut", "body", "#9AA1AC", lib.rod((x, y, 1.0), (x, y, 1.22), 0.03, 6))
    m.add("dish-boom", "body", "#9AA1AC", lib.rod((0.6, 0.6, -1.0), (0.6, 0.6, -1.35), 0.025, 6))
    m.add("data-dish", "body", WHITE, lib.frustum((0.6, 0.6, -1.35), (0.6, 0.6, -1.45), 0.06, 0.3, 16, caps=False))
    for x in (-0.5, -0.2):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, -0.6, -1.06), (0.12, 0.12, 0.12)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, -0.6, -1.12), (x, -0.6, -1.25), 0.04, 0.07, 10, caps=False))
    for (x, y) in ((0.85, -0.85), (-0.85, 0.85)):
        pod(m, (x, y, -1.05), (0, 0, -1), w=0.1)
    m.add("engine", "body", "#3A3F48", lib.frustum((0, 0, -1.0), (0, 0, -1.25), 0.06, 0.14, 12, caps=False))
    whip(m, (-0.8, -0.8, -1.0), (-0.8, -0.8, -1.5), r=0.005)
    if wings:
        side_panels(m, S, 2.6, 1.6, n=2, cells=(6, 4), sides=(-1,))
    return palette(m, {**COMMON_FOLDS})
