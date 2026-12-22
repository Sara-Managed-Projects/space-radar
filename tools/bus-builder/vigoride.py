"""Momentus' Vigoride orbital service vehicles VIGORIDE-3 (S52760, 2022), VIGORIDE-5 (S55056, 2023) and VIGORIDE-7 (S68473, 2026), drawn in models/transfer-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S52760: 412 kg, 'Length' 1.2 m, 'Diameter' 0.5 m, 'Span' 6.5 m, bus 'Vigoride', shape 'Box+ 2 pan'; Momentus' releases: body-mounted panels, two deployable arrays (later the roll-out TASSA), a water-fed microwave electrothermal thruster.
WHAT IS A FORM, NOT A PICTURE: a 1.2 x 1.0 x 0.5 m box with body cells on its top, a deck of payload dispensers and two roll-out arrays on mandrels, a water tank, the thruster's horn aft, rails and sensors.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "vigoride"


def build(wings=True):
    m = Model(FILE_ID)
    S = (1.2, 1.0, 0.5)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (1.16, 0.96, 0.46)))
    panelled(m, S, "xX", "#E9EBEE", tile=0.25, label="white-panels")
    quilt(m, S, "y", "#C9A23A", "#7A5E22", cushion=0.25, crinkle=0.012, seed=11, label="mli")
    radiator(m, (0, 0.5, 0), (0, 1, 0), (1, 0, 0), (0, 0, 1), 1.1, 0.42, nu=4, pipes=4)
    el, st = flush_field((0, 0, -0.25), (0, 1, 0), (1, 0, 0), 0.96, 1.16, 4, 6, margin=0.03, gap=0.015)
    m.add("body-cells", "solar-panel", CELL, el)
    m.add("body-cell-frame", "body", SILVER_D, st)
    m.add("payload-plate", "body", "#8F97A3", lib.box((0, 0, 0.256), (1.16, 0.96, 0.012)))
    # the payload deck (+Z): dispensers with doors, hinges and release springs, and two ports
    for (x, y, s) in ((-0.38, -0.22, 0.28), (0.0, -0.22, 0.28), (0.38, -0.22, 0.28)):
        m.add("dispenser", "body", "#5A606A", lib.box((x, y, 0.262 + s / 2), (s - 0.03, 0.42, s)))
        m.add("dispenser-rail", "body", "#B9BEC6", lib.box((x - s / 2 + 0.01, y, 0.262 + s / 2), (0.012, 0.44, s + 0.01)))
        m.add("dispenser-door", "body", "#C3C9D0", lib.box((x, y - 0.216, 0.262 + s / 2), (s - 0.06, 0.008, s - 0.04)))
        m.add("door-hinge", "body", "#2A2C31", lib.box((x, y - 0.227, 0.262 + 0.02), (s - 0.06, 0.012, 0.016)))
    for x in (-0.25, 0.25):
        port(m, (x, 0.25, 0.262), (0, 0, 1), 0.12)
    # the propulsion end (-Y): the water tank in blanket, the MET thruster and its horn, two cold-gas pods
    m.add("water-tank", "body", "#C9A23A", lib.frustum((0, 0.53, 0), (0, 0.72, 0), 0.17, 0.17, 14))
    m.add("tank-band", "body", "#7A5E22", lib.torus((0, 0.625, 0), (0, 1, 0), 0.172, 0.008, 14, 4))
    m.add("met-thruster", "body", "#8F97A3", lib.frustum((0.3, -0.505, 0), (0.3, -0.6, 0), 0.06, 0.06, 12))
    m.add("met-horn", "body", "#3A3F48", lib.frustum((0.3, -0.6, 0), (0.3, -0.78, 0), 0.05, 0.11, 12, caps=False))
    pod(m, (-0.45, -0.54, 0.15), (0, -1, 0))
    pod(m, (-0.45, -0.54, -0.15), (0, -1, 0))
    for (x, y) in ((0.6, 0.5), (-0.6, 0.5), (0.6, -0.5), (-0.6, -0.5)):
        m.add("corner-rail", "body", "#9AA1AC", lib.box((x, y, 0), (0.025, 0.025, 0.52)))
    m.add("star-tracker", "body", "#2A2C31", lib.box((-0.4, 0.3, -0.3), (0.1, 0.1, 0.08)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((-0.4, 0.3, -0.34), (-0.4, 0.3, -0.44), 0.035, 0.06, 12, caps=False))
    m.add("gps-patch", "body", WHITE, lib.box((0.35, -0.3, -0.258), (0.08, 0.08, 0.01)))
    whip(m, (0.5, 0.45, -0.25), (0.5, 0.45, -0.75), r=0.004)
    if wings:
        for s in (-1, 1):
            m.add("mandrel", "body", "#8F97A3", lib.frustum((s * 0.62, -0.3, 0.0), (s * 0.62, 0.3, 0.0), 0.05, 0.05, 12))
            c = (s * 1.95, 0, 0.0)
            m.add("blanket-back", "body", "#3A3F48", lib.box(c, (2.6, 0.012, 0.56), faces="xXyzZ"))
            el, st = flush_field((c[0], 0.006, 0.0), (0, 0, 1), (1, 0, 0), 0.56, 2.6, 2, 12, margin=0.02, gap=0.012)
            m.add("cells", "solar-panel", CELL, el)
            m.add("cell-frame", "body", SILVER_D, st)
            panel_back(m, c, (0, 1, 0), (0, 0, 1), (1, 0, 0), 0.56, 2.6, 0.012, 1, 4)
            for x in (s * 0.75, s * 3.2):
                m.add("tape-spring", "body", "#C3C9D0", lib.box((x, 0, 0.29), (0.02, 0.02, 0.02)))
    return palette(m, {**COMMON_FOLDS})
