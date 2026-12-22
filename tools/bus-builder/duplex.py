"""DUPLEX (S66906, 1998-067XT), CU Aerospace's 6U CubeSat for NASA, which tests two propulsion systems that burn polymer fibre (a fibre-fed pulsed
plasma thruster and a monofilament vaporisation thruster); deployed from the ISS on 2 December 2025. Built in models/layers-17 (2026-12-22).

WHAT IS PUBLISHED, AND USED AS THE SIZE: 6U (GCAT S66906 'Cubesat 6U'; nanosats.eu), so the CubeSat Design Specification's 226.3 x 100 x 366 mm
(l17cube.py); no deployed panels (GCAT's shape 'Box').
WHAT IS READ OFF A PICTURE (LOOKED AT ONLY, nothing of it is in the file): NASA's photograph of its deployment from the ISS, 2 December 2025
(nasa.gov, img-1089.jpeg, public domain, a NASA photograph): the broad face carries ten dark cells, two across and five along, a green board at
one end with a gold patch, a small white sensor and a dark lens at the other end, silver rails.
WHAT IS OURS (ESTIMATED): the cell and board sizes, the other faces (the photograph shows one broad face only: the other broad face drawn the
same, the narrow faces dark boards), the thruster nozzles on the -Z end and every small part.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from l17cube import *  # noqa: F401,F403,E402

FILE_ID = "duplex"
SX, SY, SZ = 0.2263, 0.1, 0.366
CELLC = "cell:#232A44"
FRAME = "#6E747E"
PCB = "#2F7A52"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, SX, SY, SZ, "#B9BEC6", "#8F97A3")
    z0, z1 = -SZ / 2 + RW, SZ / 2 - RW
    for f in "yY":
        face(m, SX, SY, SZ, f, [(z0, z0 + 0.03, "plate", "#24272E", None, 1, 1), (z0 + 0.03, z1 - 0.055, "cells", CELLC, FRAME, 2, 5),
                                (z1 - 0.055, z1, "plate", PCB, None, 1, 1)])
    for f in "xX":
        face(m, SX, SY, SZ, f, [(z0, z1, "cells", "#2A2E36", "#3A3F48", 1, 3)])
    # on the broad +Y face: the gold patch on the green board, the white sensor and the lens at the other end
    m.add("patch", "body", GOLD, lib.box((0.06, SY / 2 + 0.002, z1 - 0.028), (0.02, 0.004, 0.02)))
    m.add("sensor", "body", WHITE, lib.box((-0.04, SY / 2 + 0.003, z0 + 0.015), (0.05, 0.006, 0.018)))
    m.add("lens", "body", "#14161B", lib.frustum((0.04, SY / 2, z0 + 0.015), (0.04, SY / 2 + 0.008, z0 + 0.015), 0.009, 0.009, 12))
    # the -Z end: the two thrusters' nozzles and their fibre feed housings
    for x in (-0.06, 0.06):
        m.add("feed-housing", "body", "#C9CDD3", lib.box((x, 0, -SZ / 2 - 0.008), (0.05, 0.05, 0.016)))
        m.add("nozzle", "body", "#5A606A", lib.frustum((x, 0, -SZ / 2 - 0.016), (x, 0, -SZ / 2 - 0.032), 0.008, 0.016, 12, caps=False))
    # the +Z end: an antenna whip and a GPS patch
    whip(m, (0.07, 0.025, SZ / 2), (0.07, 0.025, SZ / 2 + 0.18), r=0.002)
    m.add("gps-patch", "body", "#E6E2D8", lib.box((-0.05, 0, SZ / 2 + 0.003), (0.04, 0.04, 0.006)))
    return palette(m, {**COMMON_FOLDS})
