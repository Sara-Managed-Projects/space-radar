"""KNACKSAT-2 (S67683, 1998-067YA), the 3U multi-payload CubeSat of KMUTNB's INSTED with NBSPACE and Kyutech, deployed from the ISS on 3 February
2026. Built in models/layers-17 (2026-12-22).

WHAT IS PUBLISHED, AND USED AS THE SIZE: 3U, 30 x 10 x 10 cm (Thailand's government page on its deployment, thailand.go.th, read 2026-12-22; GCAT
S67683 'Cubesat 3U'), so the CubeSat Design Specification's 100 x 100 x 340.5 mm (l17cube.py); no deployed panels (GCAT's shape 'Box').
WHAT IS READ OFF A PICTURE (LOOKED AT ONLY, nothing of it is in the file): the photographs on thailand.go.th of the satellite shown at its
deployment event (KMUTNB/INSTED) and of its release from the ISS: a black body on black rails; every long face carries dark cells with fine
lines, in a group at each end of a unit, gold bus bars between groups; one face has a black board in its middle third with the partners' logos
in white, a round lens and two small windows.
WHAT IS OURS (ESTIMATED): the cell groups' sizes, the board's 120 mm, the logos as six small white tiles, the antenna and the end plates' parts.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from l17cube import *  # noqa: F401,F403,E402

FILE_ID = "knacksat-2"
SX, SY, SZ = 0.1, 0.1, 0.3405
CELLC = "cell:#1F2229"
FRAME = "#3A3F48"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, SX, SY, SZ, "#1E2026", "#24272E")
    z0, z1 = -SZ / 2 + RW, SZ / 2 - RW
    L = z1 - z0
    for f in "xXy":
        face(m, SX, SY, SZ, f, [(z0, z1, "cells", CELLC, FRAME, 1, 6)])
    third = (L - 0.12) / 2
    face(m, SX, SY, SZ, "Y", [(z0, z0 + third, "cells", CELLC, FRAME, 1, 2), (z0 + third, z1 - third, "cells", "#7D838C", "#191B20", 2, 3),
                              (z1 - third, z1, "cells", CELLC, FRAME, 1, 2)])
    # the board's lens and windows, the gold bus bars between cell groups
    m.add("lens", "body", "#0E0F12", lib.frustum((0, SY / 2, 0.0), (0, SY / 2 + 0.004, 0.0), 0.011, 0.011, 14))
    for x in (-0.02, 0.02):
        m.add("window", "body", "#4A505A", lib.box((x, SY / 2 + 0.002, -0.035), (0.03, 0.004, 0.008)))
    for f, (nx, ny) in (("x", (-1, 0)), ("X", (1, 0)), ("y", (0, -1))):
        for k in range(1, 6):
            z = z0 + k * L / 6
            size = (0.004, 0.05, 0.004) if nx else (0.05, 0.004, 0.004)
            m.add("bus-bar", "body", GOLD, lib.box((nx * (SX / 2 + 0.002), ny * (SY / 2 + 0.002), z), size))
    for z in (z0 + third, z1 - third):
        m.add("bus-bar", "body", GOLD, lib.box((0, SY / 2 + 0.002, z - (0.004 if z < 0 else -0.004)), (0.05, 0.004, 0.004)))
    whip(m, (0.03, 0.03, SZ / 2), (0.03, 0.03, SZ / 2 + 0.17), r=0.0015)
    m.add("screw-head", "body", "#B9BEC6", lib.box((-0.03, -0.03, SZ / 2 + 0.002), (0.008, 0.008, 0.004)))
    return palette(m, {**COMMON_FOLDS})
