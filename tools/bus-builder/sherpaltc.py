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
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "sherpa-ltc"


def build(wings=True):
    m = Model(FILE_ID)
    import numpy as np
    for k in range(6):
        a = 2 * math.pi * k / 6 + math.pi / 6
        nrm = np.array([math.cos(a), math.sin(a), 0])
        c = nrm * 0.6
        m.add("hex-wall", "body", "#C3C9D0", lib.xf(lib.box((0.6, 0, 0), (0.02, 0.69, 0.6)), R=lib.rot("z", math.degrees(a))))
        el, st = flush_field((0.617, 0, 0), (0, 1, 0), (0, 0, 1), 0.66, 0.56, 3, 2, margin=0.015, gap=0.01)
        m.add("wall-panels", "body", "#B5BCC6", lib.xf(el, R=lib.rot("z", math.degrees(a))))
        m.add("wall-seams", "body", "#7C838E", lib.xf(st, R=lib.rot("z", math.degrees(a))))
        m.add("bolt-ring", "body", "#9AA1AC", lib.xf(lib.torus((0.6, 0, 0), (1, 0, 0), 0.3, 0.012, 12, 4), R=lib.rot("z", math.degrees(a))))
        if k in (0, 3):
            m.add("prop-box", "body", "#E6E9EE", lib.xf(lib.box((0.83, 0, 0), (0.42, 0.5, 0.5)), R=lib.rot("z", math.degrees(a))))
            m.add("tank2", "body", "#9AA1AC", lib.xf(lib.frustum((0.83, 0.12, 0.2), (0.83, 0.12, 0.33), 0.07, 0.07, 12), R=lib.rot("z", math.degrees(a))))
            m.add("feed-line", "body", "#C9A23A", lib.xf(lib.box((0.83, 0, 0.27), (0.02, 0.26, 0.02)), R=lib.rot("z", math.degrees(a))))
            m.add("tank", "body", "#9AA1AC", lib.xf(lib.frustum((0.83, -0.12, 0.2), (0.83, -0.12, 0.4), 0.1, 0.1, 12), R=lib.rot("z", math.degrees(a))))
            m.add("nozzle", "body", "#3A3F48", lib.xf(lib.frustum((0.83, 0.12, -0.2), (0.83, 0.12, -0.36), 0.03, 0.06, 10, caps=False), R=lib.rot("z", math.degrees(a))))
        else:
            m.add("dispenser", "body", "#2A2C31", lib.xf(lib.box((0.725, 0, 0), (0.22, 0.3, 0.36)), R=lib.rot("z", math.degrees(a))))
            m.add("dispenser-door", "body", "#8F97A3", lib.xf(lib.box((0.84, 0, 0), (0.01, 0.26, 0.32)), R=lib.rot("z", math.degrees(a))))
            m.add("door-hinge", "body", "#C3C9D0", lib.xf(lib.box((0.845, 0, 0.17), (0.012, 0.22, 0.015)), R=lib.rot("z", math.degrees(a))))
    m.add("deck", "body", "#8F97A3", lib.disc((0, 0, -0.3), (0, 0, -1), 0.6, 6))
    m.add("floor", "body", "#8F97A3", lib.disc((0, 0, 0.3), (0, 0, 1), 0.6, 6))
    el, st = flush_field((0, 0, -0.303), (0, 1, 0), (1, 0, 0), 0.6, 0.6, 3, 3, margin=0.02, gap=0.012)
    m.add("cells", "solar-panel", CELL, el)
    m.add("cell-frame", "body", SILVER_D, st)
    for (x, y) in ((0.3, 0.3), (-0.3, -0.3)):
        m.add("avionics", "body", "#C9A23A", lib.box((x, y, -0.36), (0.16, 0.16, 0.1)))
    whip(m, (-0.3, 0.3, -0.3), (-0.3, 0.3, -0.75), r=0.004)
    return palette(m, {**COMMON_FOLDS})
