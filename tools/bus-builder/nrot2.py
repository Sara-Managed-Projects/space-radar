"""USA 81 (S21949, 1992-023A), a National Reconnaissance Office satellite of 1992, drawn in models/usmil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S21949: 1 450 kg, 'Length' 0.5 m, 'Diameter' 1.0 m, 'Span' 10 m, bus 'NRO-T2', shape 'Cyl + Ant'.
WHAT IS A FORM, NOT A PICTURE: a 12-sided drum 1.0 m across and 0.5 m tall covered in cells, with four 5 m wire antennas in a cross on root fittings, an Earth sensor, a mast, four thrusters and a tank aft.
WHAT IS OURS (ESTIMATED): the cells, the cross of antennas, the mast.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "nro-t2"


def build(wings=True):
    m = Model(FILE_ID)
    drum(m, 12, 0.5, 0.5, z0=0.0, cells=(2, 3), top="#8F97A3", bottom="#5A606A")
    for k in range(4):
        a = k * math.pi / 2
        whip(m, (0.5 * math.cos(a), 0.5 * math.sin(a), 0.0), (5.0 * math.cos(a), 5.0 * math.sin(a), 0.0), r=0.012)
    for k in range(4):
        a = k * math.pi / 2 + math.pi / 4
        m.add("antenna-root", "body", GREY, lib.box((0.52 * math.cos(a - math.pi / 4), 0.52 * math.sin(a - math.pi / 4), 0.0), (0.06, 0.06, 0.08)))
        m.add("thruster", "body", "#5A606A", lib.frustum((0.3 * math.cos(a), 0.3 * math.sin(a), -0.25), (0.3 * math.cos(a), 0.3 * math.sin(a), -0.32), 0.015, 0.03, 8, caps=False))
    m.add("earth-sensor", "body", "#2A2C31", lib.frustum((0.2, 0.15, 0.25), (0.2, 0.15, 0.36), 0.06, 0.06, 12))
    m.add("sensor-lens", "body", "#3A4A6A", lib.disc((0.2, 0.15, 0.363), (0, 0, 1), 0.05, 12))
    m.add("tank", "body", "#D9DCE0", lib.sphere((0, 0, -0.4), 0.15, 8, 12))
    mast(m, (0, 0, 0.25), (0, 0, 1.0), r=0.025)
    m.add("mast-tip", "body", WHITE, lib.sphere((0, 0, 1.05), 0.06, 5, 8))
    return palette(m, {**COMMON_FOLDS})
