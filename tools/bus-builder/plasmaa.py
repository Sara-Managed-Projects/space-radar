"""COSMOS 1867 (Plasma-A, S18187, 1987), the Soviet satellite that flew the TOPAZ thermionic reactor, drawn in models/old-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S18187: 980 kg, 'Length' 9.3 m, 'Diameter' 1.3 m, 'Span' 16.5 m, bus 'US-PM', shape 'Cyl + Ant'.
WHAT IS A FORM, NOT A PICTURE: a conical reactor and radiator 1.3 m across at its base, a shadow shield, a lattice boom to a cylindrical equipment bus, two long antenna booms.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "plasma-a"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("reactor", "body", "#6C737E", lib.frustum((0, -4.6, 0), (0, -4.0, 0), 0.3, 0.35, 16))
    m.add("radiator", "body", "#2B2E35", lib.frustum((0, -4.0, 0), (0, -1.0, 0), 0.4, 0.65, 24))
    for k in range(12):
        a = 2 * math.pi * k / 12
        m.add("radiator-pipe", "body", "#8F97A3", lib.rod((0.41 * math.cos(a), -3.95, 0.41 * math.sin(a)), (0.66 * math.cos(a), -1.05, 0.66 * math.sin(a)), 0.012, 5))
    m.add("shield", "body", "#9AA1AC", lib.frustum((0, -1.0, 0), (0, -0.6, 0), 0.65, 0.4, 24))
    truss(m, (0, -0.6, 0), (0, 2.4, 0), w=0.35, bay=0.5)
    m.add("bus", "body", "#C3C9D0", lib.frustum((0, 2.4, 0), (0, 4.6, 0), 0.6, 0.6, 20))
    m.add("bus-blanket", "foil", "#2B2E35", lib.frustum((0, 2.6, 0), (0, 4.4, 0), 0.61, 0.61, 20, caps=False))
    for y in (2.7, 4.3):
        m.add("ring", "body", "#8F97A3", lib.torus((0, y, 0), (0, 1, 0), 0.62, 0.02, 20, 4))
    for (x, z) in ((0.35, 0.35), (-0.35, -0.35)):
        m.add("thruster", "body", "#5A606A", lib.frustum((x, 4.6, z), (x, 4.75, z), 0.04, 0.07, 10, caps=False))
    for s in (-1, 1):
        mast(m, (s * 0.6, 3.5, 0), (s * 8.2, 3.5, 0), r=0.02, col="#B9BEC6")
        m.add("boom-tip", "body", "#E6E9EE", lib.box((s * 8.25, 3.5, 0), (0.1, 0.15, 0.15)))
    return palette(m, {**COMMON_FOLDS})
