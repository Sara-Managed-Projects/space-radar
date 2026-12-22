"""Coriolis (S27640, 2003-001A), the US Air Force and Navy satellite carrying the Naval Research Laboratory's WindSat polarimetric radiometer, on Spectrum
Astro's SA-200HP bus; built in models/usmil-1 (2026-12-22).

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), S27640: 827 kg, 'Length' 4.7 m, 'Diameter' 1.3 m, 'Span' 10 m,
shape 'Box + Pan + Dish'; NRL: WindSat's reflector 1.8 m, spinning.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): NASA's artwork of Coriolis on Wikimedia Commons (public domain): a bus in gold
blanket, a second gold box, a cage of blue-grey struts carrying the tilted white WindSat reflector and a white sphere at its feed end, one wing of two panels.
WHAT IS OURS (ESTIMATED): the boxes' sizes, the cage's 2.0 m, the panels' 2.6 x 1.6 m, the sphere's 0.5 m.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402

FILE_ID = "coriolis"
STRUT = "#7C8DA8"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("structure", "body", BLACK, lib.box((0, 0, 0), (1.2, 1.2, 1.5)))
    m.add("blanket", "foil", GOLD, lib.box((0, 0, 0), (1.3, 1.3, 1.6), crinkle=0.02, seed=8))
    m.add("box-2", "foil", GOLD_D, lib.box((0, 0, -1.25), (1.1, 1.1, 0.9), crinkle=0.015, seed=9))
    # the cage: four longerons from the box's anti-Earth end and two frames
    z0, z1 = -1.7, -3.7
    corners = [(-0.6, -0.6), (0.6, -0.6), (0.6, 0.6), (-0.6, 0.6)]
    for (x, y) in corners:
        m.add("cage", "body", STRUT, lib.rod((x * 0.9, y * 0.9, z0), (x * 1.3, y * 1.3, z1), 0.03, 6))
    for z, s in ((z0, 0.9), (z1, 1.3)):
        for i in range(4):
            a, b = corners[i], corners[(i + 1) % 4]
            m.add("cage-frame", "body", STRUT, lib.rod((a[0] * s, a[1] * s, z), (b[0] * s, b[1] * s, z), 0.025, 6))
    for i in range(4):
        a, b = corners[i], corners[(i + 1) % 4]
        m.add("cage-diag", "body", STRUT, lib.rod((a[0] * 0.9, a[1] * 0.9, z0), (b[0] * 1.3, b[1] * 1.3, z1), 0.018, 6))
    m.add("feed-sphere", "body", "#E6E9EE", lib.sphere((0, 0, -2.3), 0.28, 10, 16))
    m.add("feed-post", "body", GREY, lib.rod((0, 0, z0), (0, 0, -2.02), 0.05, 8))
    odish(m, "windsat", (0.2, 0, -4.0), (0.35, 0, 1), 0.9, 0.9, ribs=8, depth=0.2, front="#EEF0F2", back="#C3C9D0", seg=32)
    m.add("spin-hub", "body", GREY, lib.frustum((0, 0, z1), (0.1, 0, -3.88), 0.12, 0.12, 12))
    if wings:
        m.add("sada", "body", GREY, lib.frustum((0.65, 0, 0.2), (1.0, 0, 0.2), 0.12, 0.12, 12))
        m.add("yoke", "body", SILVER_D, lib.rod((1.0, 0, 0.2), (1.5, 0, 0.2), 0.035, 8))
        for i in range(2):
            xc = 1.5 + 1.3 + i * 2.66
            m.add("panel-back", "body", BLACK, lib.box((xc, 0, 0.2), (2.6, 0.03, 1.6), faces="xXyzZ"))
            el, st = flush_field((xc, 0.015, 0.2), (0, 0, 1), (1, 0, 0), 1.6, 2.6, 5, 8, margin=0.03, gap=0.02)
            m.add("cells", "solar-panel", "#3A5BA8", el)
            m.add("cell-frame", "body", SILVER_D, st)
    return palette(m, {**COMMON_FOLDS})
