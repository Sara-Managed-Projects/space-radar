"""Persona (Kosmos-2486, S39177, 2013-028A; Kosmos-2506, S40699, 2015-029A), TsSKB-Progress's optical reconnaissance satellites on the Resurs-DK-derived
platform; built in models/rumil-1 (2026-12-22).

Metres, the app's axes: +Z the Earth end (the telescope's aperture), +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), S39177 and S40699: 7 000 kg, 'Length' 6.3 m, 'Diameter' 2.7 m,
bus 'Persona-1', shape 'Cyl + 2 Pan'.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): the Persona drawing on Wikimedia Commons ('Persona (sputnik) vs human dimensions
comparison', CC BY-SA 2.5): a telescope tube below a wider cylindrical service section that steps in at a collar, a top deck with a central ring and four
thruster blocks, two wings each of three long strips side by side, swept from the upper section.
WHAT IS OURS (ESTIMATED): the tube's 2.0 m and 3.2 m, the collar, the strips' 6.0 x 0.6 m, every colour.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402

FILE_ID = "persona"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("tube", "body", "#D9DCE0", lib.frustum((0, 0, 0.5), (0, 0, 3.4), 1.0, 1.0, 32, caps=False))
    m.add("tube-rim", "body", "#9AA1AC", lib.torus((0, 0, 3.4), (0, 0, 1), 1.0, 0.025, 32, 5))
    m.add("aperture", "body", "#15171C", lib.disc((0, 0, 3.32), (0, 0, 1), 0.97, 32))
    m.add("collar", "body", "#B9BEC6", lib.frustum((0, 0, 0.0), (0, 0, 0.5), 1.15, 1.0, 32, caps=False))
    m.add("service", "foil", "#C3C9D0", lib.frustum((0, 0, -1.7), (0, 0, 0.0), 1.35, 1.35, 32, caps=False))
    m.add("service-band", "foil", "#2A2C31", lib.frustum((0, 0, -0.8), (0, 0, -0.3), 1.37, 1.37, 32, caps=False))
    m.add("collar-deck", "body", "#8F97A3", lib.disc((0, 0, 0.0), (0, 0, 1), 1.35, 32))
    m.add("top-ring", "body", "#B9BEC6", lib.frustum((0, 0, -2.2), (0, 0, -1.7), 1.2, 1.35, 32, caps=False))
    m.add("top-deck", "body", "#8F97A3", lib.disc((0, 0, -2.2), (0, 0, -1), 1.2, 32))
    m.add("dock-ring", "body", GREY, lib.frustum((0, 0, -2.45), (0, 0, -2.2), 0.25, 0.25, 16))
    for k in range(4):
        import math
        a = math.pi / 4 + k * math.pi / 2
        m.add("thruster-block", "body", "#6A707A", lib.box((0.85 * math.cos(a), 0.85 * math.sin(a), -2.4), (0.22, 0.22, 0.4)))
    if wings:
        for s in (-1, 1):
            strip_wing(m, s * 1.33, s, 0.0, -1.0, 6.0, 0.6, 3, 0.1, cells=(14, 2), cell="#2B3F7A", frame=SILVER_D, label="wing")
    return palette(m, {**COMMON_FOLDS})
