"""the Chinese reusable experimental spacecraft PRC TEST SPACECRAFT 4 (NORAD 67689, 2026), drawn in models/big-3 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S67689: 8 000 kg, Length 10.0 m, Diameter 3.5 m, Span 10.0 m, bus 'CSSHQ', shape 'Box+wings?'.
WHAT IS A FORM, NOT A PICTURE: A winged body 10 m long: a fuselage in white panels with black tiles on its belly, a rounded nose, payload-bay door lines, two wings with tiled undersides and elevons, a V-tail of two fins, an engine bell, thruster pods, a star tracker and a whip.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "prc-spaceplane"


def build(wings=True):
    m = Model(FILE_ID)
    # fuselage: white panels on the sides and top, black tiles on the belly (-Z), a rounded nose, payload-bay door lines on top, a low wing
    # with tiled undersides and elevons, a V-tail of two fins, the engine and thruster pods at the back
    L, Wd, Hh = 8.6, 1.9, 1.5
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (Wd - 0.06, L - 0.06, Hh - 0.06)))
    panelled(m, (Wd, L, Hh), "xXz", "#E9EBEE", tile=0.6, label="upper-skin")
    el, st = flush_field((0, 0, Hh / 2 + 0.006), (1, 0, 0), (0, 1, 0), Wd, L, 6, 24, margin=0.02, gap=0.01)
    m.add("belly-tiles", "body", "#1F2227", el)
    m.add("belly-tile-gaps", "body", "#3A3F48", st)
    m.add("nose", "body", "#E9EBEE", lib.frustum((0, L / 2, 0), (0, L / 2 + 1.1, 0.25), 0.74, 0.3, 14))
    m.add("nose-cap", "body", "#1F2227", lib.sphere((0, L / 2 + 1.1, 0.25), 0.31, 6, 14))
    for x in (-0.47, 0.0, 0.47):
        m.add("bay-door-line", "body", "#9AA1AC", lib.box((x, -0.4, -Hh / 2 - 0.012), (0.02, 5.0, 0.012)))
    for s in (-1, 1):
        xc = s * (Wd / 2 + 1.55)
        m.add("wing", "body", "#E9EBEE", lib.box((xc, -1.4, 0.45), (3.1, 2.6, 0.16)))
        el, st = flush_field((xc, -1.4, 0.536), (1, 0, 0), (0, 1, 0), 3.1, 2.6, 8, 8, margin=0.02, gap=0.01)
        m.add("wing-tiles", "body", "#1F2227", el)
        m.add("wing-tile-gaps", "body", "#3A3F48", st)
        m.add("elevon", "body", "#C3C9D0", lib.box((xc, -2.82, 0.45), (2.8, 0.2, 0.12)))
        m.add("wing-tip", "body", "#C3C9D0", lib.box((s * (Wd / 2 + 3.13), -1.4, 0.45), (0.06, 2.6, 0.18)))
        m.add("tail-fin", "body", "#E9EBEE", lib.xf(lib.box((0, 0, -0.65), (0.12, 1.3, 1.3)), R=lib.rot("y", s * 35), t=(s * 0.55, -3.6, -Hh / 2)))
    m.add("engine-bell", "body", "#3A3F48", lib.frustum((0, -L / 2 - 0.012, 0), (0, -L / 2 - 0.5, 0), 0.2, 0.38, 14, caps=False))
    m.add("aft-bulkhead", "body", "#8F97A3", lib.box((0, -L / 2 - 0.006, 0), (Wd, 0.012, Hh)))
    for x in (-0.6, 0.6):
        pod(m, (x, -L / 2 - 0.07, -0.4), (0, -1, 0), w=0.1)
    m.add("star-tracker", "body", "#2A2C31", lib.box((0.4, 2.5, -Hh / 2 - 0.06), (0.12, 0.12, 0.1)))
    whip(m, (-0.4, 2.0, -Hh / 2), (-0.4, 2.0, -Hh / 2 - 0.5), r=0.005)
    return palette(m, {**COMMON_FOLDS})
