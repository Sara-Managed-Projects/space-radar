"""NTS-3 (S65160, 2025-173A), AFRL's Navigation Technology Satellite 3, built by L3Harris on Northrop Grumman's ESPAStar bus, built in models/highorbit-9 (2026-12-22) to its pictures.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S65160: 1 250 kg, 'Length' 2.0 m, 'Diameter' 2.0 m, 'Span' 5 m, bus 'ESPAStar'. The fact sheet: navigation signals 'from its phased array antenna'.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): AFRL's fact sheet 'NTS-3' (AFRL-2023-1544, afresearchlab.com, read 2026-12-22): the artist's concept in geostationary orbit (graphic credit 1st Lt Jacob Lutz) and the US Air Force photograph of the spacecraft in an anechoic chamber. A large round antenna face on the Earth side studded with dozens of short black cylindrical elements, a gold rim and a pale centre plate; the bus behind it in silver blanket; ONE wing of three rounded, many-sided panels on a short arm.
WHAT IS OURS (ESTIMATED): the face's 2.0 m (GCAT's diameter), the 48 elements' layout and size, the bus box, the panels' 1.1 m and their eight sides.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import mast  # noqa: E402


def one_wing(m, x0, s, npn, pl, pw, y=0.0, z=0.0, cells=(4, 6), cell_col=CELL, frame=SILVER_D, back=BLACK):
    """One wing of npn panels from x0 outward along s*X, cells facing +Y (the back box has no +Y face, so nothing is stacked)."""
    gap, th = 0.06, 0.03
    xs = x0
    for i in range(npn):
        xc = xs + s * pl / 2
        m.add("panel-back", "body", back, lib.box((xc, y, z), (pl, th, pw), faces="xXyzZ"))
        el, st = flush_field((xc, y + th / 2, z), (0, 0, 1), (1, 0, 0), pw, pl, cells[0], cells[1], margin=0.03, gap=0.02)
        m.add("cells", "solar-panel", cell_col, el)
        m.add("cell-frame", "body", frame, st)
        if i < npn - 1:
            m.add("hinge", "body", GREY, lib.box((xs + s * (pl + gap / 2), y, z), (gap * 0.8, th * 1.6, pw * 0.9)))
        xs += s * (pl + gap)

FILE_ID = "nts-3"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, {"id": FILE_ID, "box": (1.3, 1.3, 1.2), "wall": SILVER_FOIL, "tape": SILVER_D, "deck": SILVER_FOIL, "aft": SILVER_FOIL, "rad_tiles": (2, 3), "crinkle": 0.03})
    m.add("ring", "body", "#B9BEC6", lib.frustum((0, 0, -0.95), (0, 0, -0.6), 0.65, 0.65, 24))
    zf = 0.75
    m.add("face-back", "body", "#5A5F68", lib.frustum((0, 0, 0.6), (0, 0, zf), 1.0, 1.0, 40, caps=False))
    m.add("face", "body", "#D5D7DA", lib.disc((0, 0, zf + 0.001), (0, 0, 1), 0.96, 40))
    m.add("rim", "foil", GOLD, lib.torus((0, 0, zf), (0, 0, 1), 1.0, 0.035, 40, 6))
    m.add("centre", "body", "#E8DFC8", lib.disc((0, 0, zf + 0.004), (0, 0, 1), 0.28, 24))
    for rr, n in ((0.42, 12), (0.62, 16), (0.84, 20)):
        for k in range(n):
            a = 2 * math.pi * (k + 0.5 * (rr > 0.5)) / n
            c, s = rr * math.cos(a), rr * math.sin(a)
            m.add("element", "body", BLACK, lib.frustum((c, s, zf), (c, s, zf + 0.16), 0.04, 0.035, 8))
    if wings:
        mast(m, (0.66, 0, -0.2), (1.2, 0, -0.2), r=0.035)
        for i in range(3):
            xc = 1.2 + 0.55 + i * 1.16
            m.add("panel-back", "body", BLACK, lib.prism((xc, -0.03, -0.2), (0, 1, 0), 8, 1.1, 0.03))
            el, st = flush_field((xc, 0.006, -0.2), (0, 0, 1), (1, 0, 0), 0.72, 0.72, 4, 4, margin=0.02, gap=0.015)
            m.add("cells", "solar-panel", CELL, el)
            m.add("cell-frame", "body", SILVER_D, st)
    return palette(m, {**COMMON_FOLDS})
