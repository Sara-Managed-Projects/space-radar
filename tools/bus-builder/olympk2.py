"""Luch-5X (Olymp-K 2, S55841, 2023-031A), Russia's relay and inspection satellite, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S55841: bus 'Ekspress-2000', 1 930 kg, 'Length' 6.6 m, 'Diameter' 4.1 m, 'Span' 16 m, shape 'Cyl + 2 Pan + 2 Dish'.
WHAT IS A FORM, NOT A PICTURE: a cylinder 6.6 m long in dark blanket with a silver band, two large dishes on short arms off the Earth end, two wings of three panels.
WHAT IS OURS (ESTIMATED): the cylinder's 2.0 m (GCAT's 4.1 m read as the width with the dishes), the dishes' 2.0 m, the 2.2 m panel width.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "olymp-k-2"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("body", "body", "#3A3F48", lib.frustum((0, 0, -3.3), (0, 0, 3.3), 1.0, 1.0, 20))
    m.add("band", "foil", SILVER_FOIL, lib.frustum((0, 0, 0.6), (0, 0, 1.6), 1.03, 1.03, 20, caps=False))
    m.add("radiator", "body", "#D5DAE1", lib.frustum((0, 0, -2.0), (0, 0, -0.4), 1.03, 1.03, 20, caps=False))
    for s in (-1, 1):
        odish(m, "dish-e" if s > 0 else "dish-w", (0, s * 1.9, 3.9), (0, s * 0.35, 0.94), 1.0, 1.0, arm_from=(0, s * 0.8, 3.2), ribs=8)
    horn_array(m, "horns", (0.0, 0.0, 3.3), (0, 0, 1), (0, 1, 0), 2, 2, 0.16, 0.06, 0.2, plate_col=SILVER_D, horn_col=WHITE)
    outer, inner = lib.nozzle((0, 0, -3.3), (0, 0, -1), 0.25, 0.05, 0.12)
    m.add("nozzle", "body", GREY, outer)
    m.add("nozzle-in", "body", BLACK, inner)
    if wings:
        wing_set(m, 2.0, 16.0, 3, 2.2, z=-1.0, kind="v", yoke=0.6, cells=(4, 5))
    return palette(m, {**COMMON_FOLDS})
