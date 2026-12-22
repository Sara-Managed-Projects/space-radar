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
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "sherpa-fx"


def build(wings=True):
    m = Model(FILE_ID)
    import numpy as np
    # the ring wall: anodised panels with panel lines between 16 frames, inside and out
    m.add("ring-core", "body", BLACK, lib.frustum((0, 0, -0.195), (0, 0, 0.195), 0.392, 0.392, 16, caps=False))
    m.add("ring-inner", "body", "#8F97A3", lib.frustum((0, 0, 0.195), (0, 0, -0.195), 0.37, 0.37, 16, caps=False))
    for k in range(16):
        a = 2 * math.pi * (k + 0.5) / 16
        nrm = np.array([math.cos(a), math.sin(a), 0])
        t = np.array([-math.sin(a), math.cos(a), 0])
        el, st = flush_field(tuple(nrm * 0.394), tuple(t), (0, 0, 1), 0.154, 0.38, 1, 2, margin=0.006, gap=0.006)
        m.add("ring-panels", "body", "#C9CED6" if k % 2 else "#B5BCC6", el)
        m.add("ring-lines", "body", "#6C737E", st)
    for z in (-0.2, 0.2):
        m.add("flange", "body", "#9AA1AC", lib.torus((0, 0, z), (0, 0, 1), 0.395, 0.014, 16, 4))
    for k in range(4):
        a = 2 * math.pi * k / 4
        R = lib.rot("z", math.degrees(a))
        m.add("port-plate", "body", "#6C737E", lib.xf(lib.box((0.405, 0, 0), (0.012, 0.26, 0.26)), R=R))
        m.add("port-ring", "body", "#C3C9D0", lib.xf(lib.torus((0.413, 0, 0), (1, 0, 0), 0.12, 0.008, 14, 4), R=R))
        if k % 2 == 0:
            m.add("dispenser", "body", "#5A606A", lib.xf(lib.box((0.48, 0, 0), (0.13, 0.2, 0.22)), R=R))
            m.add("dispenser-door", "body", "#C3C9D0", lib.xf(lib.box((0.549, 0, 0), (0.008, 0.17, 0.19)), R=R))
            m.add("door-hinge", "body", "#2A2C31", lib.xf(lib.box((0.553, 0, -0.1), (0.012, 0.17, 0.014)), R=R))
        else:
            m.add("hosted-sat", "body", BLACK, lib.xf(lib.box((0.57, 0, 0), (0.30, 0.22, 0.3)), R=R))
            m.add("hosted-mli", "foil", "#C9A23A", lib.xf(lib.box((0.57, 0, 0), (0.31, 0.23, 0.31), faces="XyYzZ", crinkle=0.01, seed=k), R=R))
            el, st = flush_field((0.733, 0, 0), (0, 1, 0), (0, 0, 1), 0.2, 0.28, 2, 3, margin=0.01, gap=0.01)
            m.add("hosted-cells", "solar-panel", CELL, lib.xf(el, R=R))
            m.add("hosted-cell-frame", "body", SILVER_D, lib.xf(st, R=R))
    # inside the ring: an avionics deck with its boxes, a battery, radios, cells on the Sun face and a whip
    m.add("inner-deck", "body", "#8F97A3", lib.disc((0, 0, -0.12), (0, 0, 1), 0.37, 16))
    for k, col in enumerate(("#C9A23A", "#E9EBEE", "#5A606A")):
        a = 2 * math.pi * k / 3 + 0.5
        m.add("avionics", "body", col, lib.box((0.24 * math.cos(a), 0.24 * math.sin(a), -0.04), (0.14, 0.14, 0.15)))
    radiator(m, (0, 0, -0.114), (0, 0, 1), (1, 0, 0), (0, 1, 0), 0.24, 0.16, nu=3, pipes=2)
    el, st = flush_field((0, 0, -0.215), (0, 1, 0), (1, 0, 0), 0.4, 0.4, 3, 3, margin=0.02, gap=0.012)
    m.add("cells", "solar-panel", CELL, el)
    m.add("cell-frame", "body", SILVER_D, st)
    m.add("cell-plate", "body", "#3A3F48", lib.box((0, 0, -0.205), (0.42, 0.42, 0.01)))
    pod(m, (0.0, -0.3, 0.22), (0, 0, 1), w=0.06)
    m.add("gps-patch", "body", WHITE, lib.box((0.12, 0.2, -0.108), (0.06, 0.06, 0.012)))
    whip(m, (0.0, 0.3, -0.21), (0.0, 0.3, -0.6), r=0.004)
    return palette(m, {**COMMON_FOLDS})
