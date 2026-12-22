"""Spaceflight's SHERPA-LTC2 (S53754, 2022), the Sherpa carrier with Benchmark Space Systems' chemical propulsion, drawn in models/transfer-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S53754: 180 kg, 'Length' 0.8 m, 'Diameter' 1.4 m, 'Span' 1.4 m, bus 'ESPA/Sherpa-LTE', shape 'Hex Cyl + 2 boxes'.
WHAT IS A FORM, NOT A PICTURE: a hexagonal carrier 1.4 m across and 0.6 m deep with ports carrying dispensers, two propulsion boxes with tanks and nozzles, avionics and cells on its deck.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "sherpa-ltc"


def build(wings=True):
    m = Model(FILE_ID)
    import numpy as np
    for k in range(6):
        a = 2 * math.pi * k / 6 + math.pi / 6
        R = lib.rot("z", math.degrees(a))
        m.add("hex-wall", "body", "#C3C9D0", lib.xf(lib.box((0.6, 0, 0), (0.02, 0.69, 0.6)), R=R))
        el, st = flush_field((0.617, 0, 0), (0, 1, 0), (0, 0, 1), 0.66, 0.56, 3, 2, margin=0.012, gap=0.008)
        m.add("wall-panels", "body", "#E9EBEE" if k % 2 else "#DADDE2", lib.xf(el, R=R))
        m.add("wall-lines", "body", "#7C838E", lib.xf(st, R=R))
        if k in (0, 3):
            # the propulsion modules in gold blanket with seams, two tanks, a feed line, the main nozzle and an RCS pod
            m.add("prop-core", "body", BLACK, lib.xf(lib.box((0.83, 0, 0), (0.36, 0.44, 0.44)), R=R))
            for f in "XyYzZ":
                n_, u_, v_ = (V(q) for q in AX[f])
                half = abs(n_ @ V((0.42, 0.5, 0.5))) / 2
                su, sv = abs(u_ @ V((0.42, 0.5, 0.5))), abs(v_ @ V((0.42, 0.5, 0.5)))
                el, st = flush_field(tuple(V((0.83, 0, 0)) + n_ * half), tuple(u_), tuple(v_), su, sv, 2, 2, margin=0.015, gap=0.02,
                                     crinkle=0.01, seed=k * 7 + ord(f), div=3)
                m.add("prop-mli", "foil", "#C9A23A", lib.xf(el, R=R))
                m.add("prop-mli-seams", "foil", "#7A5E22", lib.xf(st, R=R))
            m.add("tank", "body", "#9AA1AC", lib.xf(lib.frustum((0.83, -0.12, 0.25), (0.83, -0.12, 0.4), 0.1, 0.1, 12), R=R))
            m.add("tank2", "body", "#9AA1AC", lib.xf(lib.frustum((0.83, 0.12, 0.25), (0.83, 0.12, 0.36), 0.07, 0.07, 12), R=R))
            m.add("feed-line", "body", "#B9BEC6", lib.xf(lib.rod((0.83, -0.12, 0.33), (0.83, 0.12, 0.31), 0.008, 6), R=R))
            m.add("nozzle", "body", "#3A3F48", lib.xf(lib.frustum((0.83, 0.0, -0.25), (0.83, 0.0, -0.4), 0.035, 0.075, 12, caps=False), R=R))
            pod(m, tuple(np.array(R) @ np.array((1.045, 0.15, 0.0))), tuple(np.array(R) @ np.array((1, 0, 0))), w=0.06)
        else:
            m.add("dispenser", "body", "#5A606A", lib.xf(lib.box((0.725, 0, 0), (0.22, 0.3, 0.36)), R=R))
            m.add("dispenser-door", "body", "#C3C9D0", lib.xf(lib.box((0.84, 0, 0), (0.01, 0.26, 0.32)), R=R))
            m.add("door-hinge", "body", "#2A2C31", lib.xf(lib.box((0.847, 0, 0.17), (0.012, 0.22, 0.015)), R=R))
            m.add("release-spring", "body", "#B9BEC6", lib.xf(lib.box((0.847, 0.1, -0.12), (0.012, 0.03, 0.05)), R=R))
    m.add("deck", "body", "#8F97A3", lib.disc((0, 0, -0.3), (0, 0, -1), 0.6, 6))
    m.add("floor", "body", "#8F97A3", lib.disc((0, 0, 0.3), (0, 0, 1), 0.6, 6))
    radiator(m, (0, 0, 0.306), (0, 0, 1), (1, 0, 0), (0, 1, 0), 0.5, 0.4, nu=4, pipes=3)
    el, st = flush_field((0, 0, -0.306), (0, 1, 0), (1, 0, 0), 0.6, 0.6, 3, 3, margin=0.02, gap=0.012)
    m.add("cells", "solar-panel", CELL, el)
    m.add("cell-frame", "body", SILVER_D, st)
    for (x, y, col) in ((0.3, 0.3, "#C9A23A"), (-0.3, -0.3, "#E9EBEE")):
        m.add("avionics", "body", col, lib.box((x, y, -0.36), (0.16, 0.16, 0.1)))
    m.add("star-tracker", "body", "#2A2C31", lib.box((0.35, -0.2, -0.35), (0.08, 0.08, 0.08)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((0.35, -0.2, -0.39), (0.35, -0.2, -0.46), 0.03, 0.05, 10, caps=False))
    whip(m, (-0.3, 0.3, -0.3), (-0.3, 0.3, -0.75), r=0.004)
    return palette(m, {**COMMON_FOLDS})
