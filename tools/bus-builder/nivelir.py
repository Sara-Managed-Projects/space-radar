"""Nivelir (Kosmos-2504, S40555; Kosmos-2538, S44424; 2022-089C, S64627), TsNIIKhM's small inspector satellites in low orbit, drawn in models/rumil-1 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT: 100 kg, 'Length' 1.0 m, 'Diameter' 0.4 m, 'Span' 1.0 m, bus 'Nivelir', shape 'Hex Cyl + Ant'.
WHAT IS A FORM, NOT A PICTURE: a hexagonal prism 0.4 m across and 1.0 m long with cells on its sides and rails on its edges, a gold deck with a camera, sun sensors and an antenna mast on a base, a star tracker, a main nozzle, two small thrusters and two whips aft.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the deck and its sensors, the aft parts, the finishes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "nivelir"


def build(wings=True):
    m = Model(FILE_ID)
    drum(m, 6, 0.4 / 2 / math.cos(math.pi / 6), 1.0, z0=0.0, cells=(1, 4), top="#3A3F48", bottom="#3A3F48")
    mast(m, (0, 0, 0.53), (0, 0, 0.94), r=0.012)
    m.add("antenna-cap", "body", WHITE, lib.disc((0, 0, 0.95), (0, 0, 1), 0.05, 10))
    for s in (-1, 1):
        whip(m, (s * 0.1, 0.05, -0.5), (s * 0.35, 0.05, -0.85), r=0.005)
    m.add("nozzle", "body", GREY, lib.frustum((0, 0, -0.5), (0, 0, -0.6), 0.025, 0.045, 10, caps=False))
    m.add("nozzle-throat", "body", BLACK, lib.disc((0, 0, -0.505), (0, 0, -1), 0.024, 10))
    for k in range(6):
        a = math.pi * k / 3
        m.add("edge-rail", "body", "#B9BEC6", lib.box((0.238 * math.cos(a), 0.238 * math.sin(a), 0), (0.016, 0.016, 1.02), R=lib.rot((0, 0, 1), math.degrees(a))))
    pad(m, (0, 0, 0.5), (0, 0, 1), (1, 0, 0), 0.22, 0.22, 0.006, GOLD, "deck-blanket", role="foil")
    m.add("antenna-base", "body", GREY, lib.frustum((0, 0, 0.506), (0, 0, 0.53), 0.03, 0.022, 10))
    m.add("camera", "body", "#2A2C31", lib.frustum((0.1, 0.0, 0.506), (0.1, 0.0, 0.57), 0.03, 0.03, 12))
    m.add("camera-lens", "body", "#3A4A6A", lib.disc((0.1, 0.0, 0.573), (0, 0, 1), 0.024, 12))
    for (x, y) in ((-0.08, 0.06), (-0.08, -0.06)):
        m.add("sun-sensor", "body", "#1B1E3A", lib.box((x, y, 0.514), (0.02, 0.02, 0.012)))
    m.add("star-tracker", "body", "#2A2C31", lib.box((0.09, 0.05, -0.52), (0.05, 0.05, 0.04)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((0.09, 0.05, -0.54), (0.09, 0.05, -0.6), 0.02, 0.03, 12, caps=False))
    for s in (-1, 1):
        m.add("rcs-thruster", "body", "#5A606A", lib.frustum((s * 0.12, -0.05, -0.5), (s * 0.12, -0.05, -0.535), 0.008, 0.015, 8, caps=False))
    return palette(m, {**COMMON_FOLDS})
