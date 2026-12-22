"""Argo Space's NAVIGATOR (S69887, 2026), the first flight of its Argonaut water-propelled transfer vehicle, drawn in models/transfer-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S69887: 100 kg, 'Length' 1.2 m, 'Diameter' 1.0 m, 'Span' 8.0 m, bus 'Argonaut', shape 'Box+ 2 pan'.
WHAT IS A FORM, NOT A PICTURE: a 1.0 x 1.0 x 1.2 m box in white blanket with seams, a water tank, a thruster at its aft end, rails, deck sensors and two long wings of three panels.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "argonaut"


def build(wings=True):
    m = Model(FILE_ID)
    S = (1.0, 1.0, 1.2)
    m.add("structure", "body", BLACK, lib.box((0, 0, 0), (0.96, 0.96, 1.16)))
    panelled(m, S, "xX", "#E9EBEE", tile=0.3, label="white-panels")
    quilt(m, S, "yY", "#E6E9EE", "#9AA1AC", cushion=0.4, crinkle=0.01, seed=50, label="blanket")
    radiator(m, (0.506, 0, 0.25), (1, 0, 0), (0, 1, 0), (0, 0, 1), 0.7, 0.4, nu=4, pipes=4)
    radiator(m, (-0.506, 0, 0.25), (-1, 0, 0), (0, 0, 1), (0, 1, 0), 0.4, 0.7, nu=2, pipes=3, label="radiator2")
    panelled(m, S, "Z", "#8F97A3", tile=0.33, label="top-deck")
    m.add("aft-deck", "body", "#8F97A3", lib.box((0, 0, -0.6), (0.98, 0.98, 0.012)))
    # the propulsion end: the water tank in gold blanket on its strut, the main thruster, four RCS pods
    m.add("water-tank", "foil", "#C9A23A", lib.sphere((0, 0, -0.85), 0.25, 8, 16))
    m.add("tank-band", "body", "#7A5E22", lib.torus((0, 0, -0.85), (0, 0, 1), 0.252, 0.01, 16, 4))
    m.add("tank-strut", "body", "#6C737E", lib.frustum((0, 0, -0.6), (0, 0, -0.62), 0.2, 0.2, 12))
    m.add("thruster", "body", "#3A3F48", lib.frustum((0.35, 0.35, -0.6), (0.35, 0.35, -0.78), 0.05, 0.1, 12, caps=False))
    for (x, y) in ((0.42, -0.42), (-0.42, 0.42), (-0.42, -0.42)):
        pod(m, (x, y, -0.64), (0, 0, -1), w=0.07)
    for (x, y) in ((0.51, 0.51), (-0.51, 0.51), (0.51, -0.51), (-0.51, -0.51)):
        m.add("corner-rail", "body", "#B9BEC6", lib.box((x, y, 0), (0.03, 0.03, 1.18)))
    for (x, y) in ((-0.3, 0.3), (0.3, -0.3)):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, y, 0.65), (0.1, 0.1, 0.08)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, y, 0.69), (x, y, 0.8), 0.035, 0.06, 12, caps=False))
    port(m, (-0.2, -0.25, 0.605), (0, 0, 1), 0.12)
    m.add("gps-patch", "body", WHITE, lib.box((0.3, 0.3, 0.615), (0.1, 0.1, 0.02)))
    whip(m, (-0.4, -0.4, 0.6), (-0.4, -0.4, 1.1), r=0.004)
    if wings:
        side_panels(m, S, 1.1, 0.9, n=3, cells=(5, 4))
    return palette(m, {**COMMON_FOLDS})
