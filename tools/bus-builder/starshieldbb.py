"""The Space Development Agency's 'BB' demonstration satellites of 2023 (BB 1 to BB 4), which GCAT gives as SpaceX Starshield and Leidos craft ('Starshield?'), drawn in models/usmil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S56170, S56171, S57757, S57760: 800 kg, 'Length' 0.3 m, 'Diameter' 3.0 m, 'Span' 9.0 m, bus 'Starshield?', shape 'Box + pan'.
WHAT IS A FORM, NOT A PICTURE: a flat body 3.0 x 1.4 x 0.3 m of seamed aluminium panels with white radiator tiles on its back, dark on its Earth face with four flat antenna panels of elements and two laser terminals, star trackers, GPS patches, harness and latches, a thruster on its mount, and one long array of cells on a short arm, 9.0 m.
WHAT IS OURS (ESTIMATED): the body's 1.4 m width, the antenna panels, the array's 6.0 x 1.4 m.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "starshield-bb"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("structure", "body", BLACK, lib.box((0, 0, 0), (1.3, 2.9, 0.2)))
    # the chassis: aluminium panels with seams on its edges and back, white radiator tiles on the back
    for f in "xXyY":
        n, u, v = (V(a) for a in AX[f])
        half = abs(n @ V((1.4, 3.0, 0.3))) / 2
        su, sv = abs(u @ V((1.4, 3.0, 0.3))), abs(v @ V((1.4, 3.0, 0.3)))
        el, st = flush_field(tuple(n * half), tuple(u), tuple(v), su, sv, max(1, round(su / 0.5)), 1, margin=0.02, gap=0.02)
        m.add("chassis", "body", "#C3C9D0", el)
        m.add("chassis-seams", "body", "#6C737E", st)
    el, st = flush_field((0, 0, -0.15), (0, 1, 0), (1, 0, 0), 3.0, 1.4, 6, 3, margin=0.04, gap=0.03)
    m.add("radiator", "body", "#E6E9EE", el)
    m.add("radiator-frame", "body", "#9AA1AC", st)
    m.add("earth-face", "body", "#2A2C31", lib.box((0, 0, 0), (1.4, 3.0, 0.3), faces="Z"))
    for k in range(4):
        pad(m, (0, -1.1 + k * 0.73, 0.15), (0, 0, 1), (1, 0, 0), 1.1, 0.6, 0.025, "#E6E9EE", "antenna-panel", role="body")
        el, st = flush_field((0, -1.1 + k * 0.73, 0.18), (1, 0, 0), (0, 1, 0), 1.1, 0.6, 6, 3, margin=0.04, gap=0.025)
        m.add("antenna-elements", "body", "#8F97A3", el)
    for y in (-1.2, 1.2):
        m.add("laser-terminal", "body", "#2A2C31", lib.frustum((0.45, y, 0.15), (0.45, y, 0.3), 0.09, 0.09, 14))
        m.add("laser-window", "body", "#3A4A6A", lib.disc((0.45, y, 0.303), (0, 0, 1), 0.075, 14))
    for y in (-0.6, 0.6):
        m.add("star-tracker", "body", "#2A2C31", lib.box((-0.5, y, -0.18), (0.12, 0.12, 0.06)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((-0.5, y, -0.21), (-0.5, y, -0.33), 0.04, 0.07, 12, caps=False))
    m.add("thruster", "body", "#5A606A", lib.frustum((0, -1.5, 0), (0, -1.62, 0), 0.06, 0.1, 12, caps=False))
    m.add("thruster-mount", "body", "#9AA1AC", lib.box((0, -1.515, 0), (0.22, 0.03, 0.22)))
    for y in (-0.3, 0.3):
        m.add("gps-patch", "body", WHITE, lib.box((-0.45, y, -0.165), (0.1, 0.1, 0.02)))
    m.add("sun-sensor", "body", "#2A2C31", lib.box((0.5, 1.2, -0.175), (0.06, 0.06, 0.04)))
    m.add("harness", "body", "#8C7A55", lib.box((0.74, 0, 0.0), (0.03, 2.4, 0.03)))
    for y in (-0.9, 0.9):
        m.add("deploy-latch", "body", "#5A606A", lib.box((0.725, y, 0.08), (0.03, 0.1, 0.06)))
    for k in range(6):
        m.add("edge-rail", "body", "#9AA1AC", lib.box((-0.709 if k % 2 else 0.709, -1.25 + (k // 2) * 1.25, 0), (0.008, 0.5, 0.26)))
    if wings:
        m.add("array-arm", "body", GREY, lib.rod((0.7, 0, 0), (1.3, 0, 0), 0.05, 8))
        m.add("panel-back", "body", BLACK, lib.box((4.3, 0, 0), (6.0, 0.03, 1.4), faces="xXyzZ"))
        el, st = flush_field((4.3, 0.015, 0), (0, 0, 1), (1, 0, 0), 1.4, 6.0, 6, 24, margin=0.03, gap=0.02)
        m.add("cells", "solar-panel", "#1F2A55", el)
        m.add("cell-frame", "body", SILVER_D, st)
        panel_back(m, (4.3, 0, 0), (0, 1, 0), (0, 0, 1), (1, 0, 0), 1.4, 6.0, 0.03, 1, 6)
    return palette(m, {**COMMON_FOLDS})
