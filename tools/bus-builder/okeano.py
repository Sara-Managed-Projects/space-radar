"""OKEAN-O (S25860, 1999-039A), Ukraine's and Russia's ocean-observation satellite built by Yuzhnoye on its Sich platform, built in models/old-1 (2026-12-22) to the State Space Agency of Ukraine's picture.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S25860: 6 300 kg, 'Length' 10.6 m, 'Diameter' 1.8 m, 'Span' 10.6 m, bus 'Okean-O', shape 'Cyl + 2 Pan'.
WHAT IS READ OFF A PICTURE (LOOKED AT ONLY, nothing of it is in the file): the State Space Agency of Ukraine's picture on Wikimedia Commons ('Ocean-O.jpg', CC BY 4.0): a pressurised cylinder in gold blanket with ribbed radiator bands, an octagonal gold frame at its aft end, a platform of white instrument boxes at the front, a long side-looking radar antenna along the body, and one array of two sections of 2 x 4 violet panels on a mast.
WHAT IS OURS (ESTIMATED): the cylinder's 1.8 x 3.6 m, the frame, the platform and its boxes, the radar's 10 m, the array's panels 1.0 x 1.2 m and its mast.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "okean-o"


def build(wings=True):
    m = Model(FILE_ID)
    R = 0.9
    m.add("core", "body", BLACK, lib.frustum((0, -1.6, 0), (0, 2.0, 0), R - 0.05, R - 0.05, 24))
    m.add("hull", "foil", "#C8963E", lib.frustum((0, -1.6, 0), (0, 2.0, 0), R, R, 24, caps=False))
    for y in (-1.3, -0.5, 0.3, 1.1, 1.8):
        m.add("band", "body", "#B9BEC6", lib.torus((0, y, 0), (0, 1, 0), R + 0.01, 0.025, 24, 4))
    for k in range(16):
        a = 2 * math.pi * k / 16
        m.add("radiator-rib", "body", "#9C7430", lib.box((math.cos(a) * (R + 0.02), 0.2, math.sin(a) * (R + 0.02)), (0.03, 3.4, 0.03)))
    # the aft frame: an octagonal gold plate on struts, with a dark instrument face
    m.add("aft-deck", "foil", "#D9A84A", lib.disc((0, -1.606, 0), (0, -1, 0), R, 24))
    m.add("aft-frame", "foil", "#D9A84A", lib.xf(lib.frustum((0, -2.0, 0), (0, -2.1, 0), 1.1, 1.1, 8), R=lib.rot("y", 22.5)))
    for k in range(8):
        a = 2 * math.pi * (k + 0.5) / 8
        m.add("frame-strut", "body", "#C3C9D0", lib.rod((math.cos(a) * 0.85, -1.62, math.sin(a) * 0.85), (math.cos(a) * 0.95, -1.99, math.sin(a) * 0.95), 0.025, 6))
    m.add("aft-face", "body", "#2A2C31", lib.disc((0, -2.105, 0), (0, -1, 0), 0.5, 16))
    # the front platform and its white instruments
    m.add("platform", "body", "#C3C9D0", lib.box((0, 2.6, 0.1), (1.7, 1.2, 1.2)))
    m.add("platform-blanket", "foil", "#D9A84A", lib.box((0, 2.6, 0.1), (1.72, 1.22, 1.22), faces="xX", crinkle=0.01, seed=31))
    for (x, y, z, s) in ((-0.4, 2.7, 0.85, (0.6, 0.7, 0.3)), (0.4, 2.5, 0.85, (0.5, 0.5, 0.3)), (0.0, 3.4, 0.2, (0.9, 0.4, 0.8)), (-0.6, 2.6, -0.75, (0.5, 0.6, 0.3))):
        m.add("instrument", "body", "#E6E9EE", lib.box((x, y, z), s))
    m.add("scanner-window", "body", "#2A2C31", lib.box((0.0, 3.61, 0.2), (0.6, 0.02, 0.3)))
    # the side-looking radar: a long slotted beam on outriggers along the -X side
    m.add("radar-beam", "body", "#3A3F48", lib.box((-1.15, 1.5, 0.55), (0.12, 10.0, 0.4)))
    el, st = flush_field((-1.216, 1.5, 0.55), (0, 0, 1), (0, 1, 0), 0.36, 9.9, 1, 20, margin=0.01, gap=0.02)
    m.add("radar-slots", "body", "#6C737E", el)
    for y in (-1.0, 0.8, 2.6):
        m.add("outrigger", "body", "#C3C9D0", lib.rod((-0.85, y, 0.4), (-1.09, y, 0.5), 0.03, 6))
    whip(m, (0.6, 3.2, 0.7), (0.9, 6.0, 0.9), r=0.01)
    m.add("thruster", "body", "#5A606A", lib.frustum((0.5, -1.6, 0.5), (0.5, -1.75, 0.5), 0.04, 0.07, 10, caps=False))
    if wings:
        m.add("array-mast", "body", "#C3C9D0", lib.rod((0, 0.3, -R), (0, 0.3, -2.4), 0.05, 8))
        m.add("array-brace", "body", "#C3C9D0", lib.rod((0.5, 0.0, -0.75), (0.0, 0.3, -2.0), 0.03, 6))
        for sec, z0 in ((0, -2.5), (1, -5.0)):
            for i in range(4):
                for j in range(2):
                    c = (-1.53 + i * 1.02, 0.3, z0 - 0.6 - j * 1.22)
                    m.add("panel-back", "body", BLACK, lib.box(c, (1.0, 0.03, 1.2), faces="xXyzZ"))
                    el, st = flush_field((c[0], 0.315, c[2]), (0, 0, 1), (1, 0, 0), 1.2, 1.0, 4, 3, margin=0.03, gap=0.015)
                    m.add("cells", "solar-panel", "#3B3A9C", el)
                    m.add("cell-frame", "body", SILVER_D, st)
                    panel_back(m, c, (0, 1, 0), (0, 0, 1), (1, 0, 0), 1.2, 1.0, 0.03, 2, 2)
        m.add("array-spine", "body", "#C3C9D0", lib.box((0, 0.27, -5.0), (0.06, 0.04, 5.0)))
    return palette(m, {**COMMON_FOLDS})
