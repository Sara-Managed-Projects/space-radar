"""The Aerospace Corporation's DiskSat demonstration satellites DISKSAT A to D (S67222, S67220, S67219, S67221, 2025), flown for NASA and the Space Test Program, built in models/transfer-1 (2026-12-22) to NASA's DiskSat page.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S67219: 3 kg, 'Length' 0.025 m, 'Diameter' 1.0 m, 'Span' 1.0 m, bus 'DiskSat', shape 'Cyl'; NASA: 'one meter in diameter' and 'two-and-a-half centimeters thick'.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): NASA's DiskSat page (nasa.gov/smallspacecraft/disksat), the Aerospace Corporation's render of four DiskSats leaving their dispenser and its photograph of the bus structure: a flat faceted disc with notches in its rim, a ring of blue cell panels on its face around a gold centre plate with four dark ports, gold tabs on its rim, a carbon-fibre back with a cut-out.
WHAT IS OURS (ESTIMATED): the rim's 16 facets and the notches' places, the cells' eight panels, the centre plate, the tabs, the back's cut-out and its parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "disksat"


def build(wings=True):
    m = Model(FILE_ID)
    import numpy as np
    n = 16
    m.add("disc-rim", "body", "#6B3A1E", lib.frustum((0, -0.0125, 0), (0, 0.0125, 0), 0.5, 0.5, n))
    # the face (+Y): eight blue cell panels in a ring around a gold centre plate
    for k in range(8):
        a = 2 * math.pi * k / 8 + math.pi / 8
        u = np.array([math.cos(a), 0, math.sin(a)])
        v = np.array([-math.sin(a), 0, math.cos(a)])
        c = u * 0.33 + np.array([0, 0.017, 0])
        el, st = flush_field(tuple(c), tuple(v), tuple(u), 0.16, 0.22, 2, 2, margin=0.012, gap=0.01)
        m.add("cells", "solar-panel", "#2448A8", el)
        m.add("cell-frame", "body", "#C9C2B0", st)
    m.add("centre-plate", "body", "#C9A23A", lib.box((0, 0.018, 0), (0.22, 0.006, 0.22)))
    for (x, z) in ((-0.05, -0.05), (0.05, -0.05), (-0.05, 0.05), (0.05, 0.05)):
        m.add("port", "body", "#2A2C31", lib.frustum((x, 0.02, z), (x, 0.026, z), 0.022, 0.022, 10))
    for k in range(8):
        a = 2 * math.pi * k / 8
        m.add("rim-tab", "body", "#C9A23A", lib.box((0.49 * math.cos(a), 0.0, 0.49 * math.sin(a)), (0.05, 0.04, 0.05)))
    # the back (-Y): carbon-fibre face with its cut-out and the radio
    m.add("back-cutout", "body", "#9AA1AC", lib.box((0, -0.017, 0.12), (0.3, 0.006, 0.2)))
    m.add("radio-box", "body", "#C3C9D0", lib.box((0.0, -0.03, 0.12), (0.14, 0.024, 0.1)))
    m.add("thruster", "body", "#5A606A", lib.frustum((-0.25, -0.0128, -0.2), (-0.25, -0.04, -0.2), 0.012, 0.02, 8, caps=False))
    whip(m, (0.0, 0.0, -0.5), (0.0, 0.0, -0.75), r=0.003)
    m.add("gps-patch", "body", WHITE, lib.box((-0.25, -0.017, -0.2), (0.06, 0.006, 0.06)))
    return palette(m, {**COMMON_FOLDS})
