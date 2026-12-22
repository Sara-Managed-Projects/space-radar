"""Yuzhnoye's AUOS-Z research satellites: INTERCOSMOS 24 (Aktivny, S20261, 1989) and INTERCOSMOS 25 (S21819, 1991), drawn in models/old-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S20261: 1 400 kg, 'Length' 2.6 m, 'Diameter' 1.5 m, 'Span' 23 m, bus 'AUOS', shape 'Cyl + 2 Pan + 2 Ant'; S21819 the same bus.
WHAT IS A FORM, NOT A PICTURE: a pressurised cylinder 1.5 m across and 2.0 m tall with a ribbed radiator band, an instrument ring, two panels and two long antenna booms.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "auos"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("hull", "body", "#C3C9D0", lib.frustum((0, 0, -1.0), (0, 0, 1.0), 0.75, 0.75, 24))
    m.add("radiator-band", "foil", "#E6E9EE", lib.frustum((0, 0, -0.4), (0, 0, 0.4), 0.76, 0.76, 24, caps=False))
    for k in range(18):
        a = 2 * math.pi * k / 18
        m.add("radiator-rib", "body", "#8F97A3", lib.box((0.775 * math.cos(a), 0.775 * math.sin(a), 0), (0.03, 0.03, 0.8)))
    m.add("instrument-ring", "body", "#C9A24A", lib.frustum((0, 0, 1.0), (0, 0, 1.3), 0.7, 0.6, 16))
    for k in range(6):
        a = 2 * math.pi * k / 6
        m.add("instrument", "body", "#E6E9EE", lib.box((0.45 * math.cos(a), 0.45 * math.sin(a), 1.4), (0.18, 0.18, 0.2)))
    m.add("top-dome", "foil", "#2B2E35", lib.sphere((0, 0, -1.0), 0.7, 6, 16, top=90.0, axis=(0, 0, -1)))
    for s in (-1, 1):
        mast(m, (0, s * 0.75, -0.6), (0, s * 11.5, -0.6), r=0.02, col="#B9BEC6")
        m.add("boom-sensor", "body", "#C3C9D0", lib.box((0, s * 11.55, -0.6), (0.12, 0.12, 0.12)))
    if wings:
        for s in (-1, 1):
            m.add("panel-arm", "body", GREY, lib.rod((s * 0.75, 0, 0.2), (s * 1.0, 0, 0.2), 0.03, 6))
            c = (s * 2.25, 0, 0.2)
            m.add("panel-back", "body", BLACK, lib.box(c, (2.5, 0.03, 1.4), faces="xXyzZ"))
            el, st = flush_field((c[0], 0.015, 0.2), (0, 0, 1), (1, 0, 0), 1.4, 2.5, 4, 7, margin=0.03, gap=0.015)
            m.add("cells", "solar-panel", CELL, el)
            m.add("cell-frame", "body", SILVER_D, st)
            panel_back(m, c, (0, 1, 0), (0, 0, 1), (1, 0, 0), 1.4, 2.5, 0.03, 2, 3)
    return palette(m, {**COMMON_FOLDS})
