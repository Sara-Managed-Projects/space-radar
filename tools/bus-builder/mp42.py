"""NanoAvionics' MP42 microsatellite bus and the craft on it: Exotrail's SPACEVAN-001 and -002 (S58295, 2023; S68424, 2026), ARVAKER-1 to -3 (S63252, S64566, S64567, 2025), IOD-2 (S64538, 2025) and EYCORE-1 (S69011, 2026), drawn in models/transfer-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S58295: 125 kg, 'Length' 0.3 m, 'Diameter' 0.5 m, 'Span' 3.5 m, bus 'MP42', shape 'Box+ 2 pan'; S63252: 100 kg, Length 0.4 m, Diameter 0.2 m, Span 1.0 m.
WHAT IS A FORM, NOT A PICTURE: a 0.5 x 0.5 x 0.4 m box with corner rails, a payload deck with dispensers or an instrument, a star tracker, a Hall thruster, deck sensors and two deployed panels.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "mp42"


def build(wings=True):
    m = Model(FILE_ID)
    S = (0.5, 0.5, 0.4)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (0.49, 0.49, 0.39)))
    panelled(m, S, "xXY", "#E9EBEE", tile=0.17, label="white-panels")
    el, st = flush_field((0, -0.263, 0), (1, 0, 0), (0, 0, 1), 0.46, 0.36, 3, 2, margin=0.02, gap=0.012)
    m.add("side-cells", "solar-panel", CELL, el)
    m.add("side-cell-frame", "body", SILVER_D, st)
    m.add("side-plate", "body", "#3A3F48", lib.box((0, -0.252, 0), (0.48, 0.01, 0.38)))
    radiator(m, (0.256, 0, 0), (1, 0, 0), (0, 1, 0), (0, 0, 1), 0.36, 0.3, nu=3, pipes=2)
    smallsat_detail(m, S, deck="#2B2E35", thruster=False)
    # the Hall thruster module (SpaceVan's microthrust) in blanket, its face and cathode
    m.add("prop-module", "foil", "#C9A23A", lib.box((0, 0.1, -0.25), (0.22, 0.22, 0.09), crinkle=0.008, seed=3))
    m.add("hall-thruster", "body", "#8F97A3", lib.frustum((0, 0.1, -0.295), (0, 0.1, -0.35), 0.05, 0.05, 14))
    m.add("hall-face", "body", "#2A2C31", lib.disc((0, 0.1, -0.353), (0, 0, -1), 0.045, 14))
    m.add("cathode", "body", "#C3C9D0", lib.rod((0.07, 0.1, -0.3), (0.07, 0.1, -0.34), 0.008, 6))
    m.add("payload-box", "body", "#E6E9EE", lib.box((0.1, -0.1, 0.27), (0.18, 0.18, 0.12)))
    m.add("payload-aperture", "body", "#2A2C31", lib.disc((0.1, -0.1, 0.333), (0, 0, 1), 0.05, 12))
    port(m, (-0.1, 0.25, 0.05), (0, 1, 0), 0.06)
    if wings:
        side_panels(m, S, 0.7, 0.38, n=2, cells=(4, 2))
    return palette(m, {**COMMON_FOLDS})
