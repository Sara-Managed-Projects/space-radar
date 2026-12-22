"""Spaceflight's Sherpa-FX and Sherpa-AC free-flying ESPA-class carriers: SHERPA-FX1 (with CELESTIS-17, S47486, 2021), SHERPA-FX2 (S48958, 2021) and SHERPA-AC1 (S52763, 2022), drawn in models/transfer-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S47486: 130 kg, 'Length' 0.4 m, 'Diameter' 0.8 m, 'Span' 0.8 m, bus 'ESPA/Sherpa-FX', shape 'Cyl'; S52763: 176 kg, Length 0.5 m, Span 1.0 m.
WHAT IS A FORM, NOT A PICTURE: an ESPA-like ring 0.8 m across and 0.4 m deep with ports on its wall carrying dispensers and plates, avionics boxes and cells inside its rim, a flange top and bottom.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "sherpa-fx"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("ring", "body", "#C3C9D0", lib.frustum((0, 0, -0.2), (0, 0, 0.2), 0.4, 0.4, 16, caps=False))
    m.add("ring-inner", "body", "#8F97A3", lib.xf(lib.frustum((0, 0, 0.2), (0, 0, -0.2), 0.37, 0.37, 16, caps=False), R=None))
    for z in (-0.2, 0.2):
        m.add("flange", "body", "#9AA1AC", lib.torus((0, 0, z), (0, 0, 1), 0.39, 0.02, 16, 4))
    for k in range(4):
        a = 2 * math.pi * k / 4
        d = (math.cos(a), math.sin(a))
        m.add("port-plate", "body", "#6C737E", lib.xf(lib.box((0.405, 0, 0), (0.01, 0.24, 0.24)), R=lib.rot("z", math.degrees(a))))
        size = (0.14, 0.2, 0.2) if k % 2 == 0 else (0.3, 0.22, 0.3)
        m.add("dispenser", "body", "#2A2C31" if k % 2 == 0 else "#E6E9EE", lib.xf(lib.box((0.413 + size[0] / 2, 0, 0), size), R=lib.rot("z", math.degrees(a))))
    for k in range(3):
        a = 2 * math.pi * k / 3 + 0.5
        m.add("avionics", "body", "#C9A23A", lib.box((0.2 * math.cos(a), 0.2 * math.sin(a), 0.0), (0.14, 0.14, 0.18)))
    el, st = flush_field((0, 0, -0.203), (0, 1, 0), (1, 0, 0), 0.34, 0.34, 3, 3, margin=0.02, gap=0.012)
    m.add("cells", "solar-panel", CELL, el)
    m.add("cell-frame", "body", SILVER_D, st)
    m.add("gps-patch", "body", WHITE, lib.box((0.25, 0.1, -0.21), (0.06, 0.06, 0.012)))
    whip(m, (0.0, 0.3, -0.2), (0.0, 0.3, -0.6), r=0.004)
    return palette(m, {**COMMON_FOLDS})
