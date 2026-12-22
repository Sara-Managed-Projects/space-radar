"""Raduga-1M 3 (S39375, 2013-062A), Russia's military relay on ISS Reshetnev's KAUR-4 platform, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), S39375: bus 'KAUR-4', 2 500 kg, 'Length' 5.0 m, 'Diameter' 2.0 m, 'Span' 20 m, shape 'Step Cyl + 2 Pan'.
WHAT IS A FORM, NOT A PICTURE: a stepped cylinder (a pressurised drum on a wider service drum) in grey and black blanket, two wings of four panels, two dishes and a horn cluster on the Earth deck.
WHAT IS OURS (ESTIMATED): the step's sizes, the dishes' 1.6 m and 1.0 m, the 1.9 m panel width.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "raduga-1m"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("service-drum", "body", "#4A4F58", lib.frustum((0, 0, -2.5), (0, 0, -0.6), 1.0, 1.0, 24))
    m.add("ring", "body", SILVER_D, lib.frustum((0, 0, -0.6), (0, 0, -0.4), 1.0, 0.8, 24, caps=False))
    m.add("pressure-drum", "foil", "#B9BEC6", lib.frustum((0, 0, -0.4), (0, 0, 2.0), 0.8, 0.8, 24, caps=False))
    m.add("deck", "foil", "#9AA1AC", lib.disc((0, 0, 2.0), (0, 0, 1), 0.8, 24))
    m.add("radiator-band", "body", "#D5DAE1", lib.frustum((0, 0, 0.3), (0, 0, 1.3), 0.82, 0.82, 24, caps=False))
    odish(m, "dish-large", (0.0, 0.45, 2.6), (0, 0.3, 0.95), 0.8, 0.8, arm_from=(0, 0.3, 2.0), ribs=6)
    odish(m, "dish-small", (0.0, -0.45, 2.45), (0, -0.25, 0.97), 0.5, 0.5, arm_from=(0, -0.3, 2.0), ribs=6)
    horn_array(m, "horns", (0.45, 0.0, 2.0), (0, 0, 1), (0, 1, 0), 2, 2, 0.18, 0.07, 0.2, plate_col=SILVER_D, horn_col=WHITE)
    outer, inner = lib.nozzle((0, 0, -2.5), (0, 0, -1), 0.3, 0.05, 0.15)
    m.add("nozzle", "body", GREY, outer)
    m.add("nozzle-in", "body", BLACK, inner)
    if wings:
        wing_set(m, 2.0, 20.0, 4, 1.9, z=-1.5, kind="v", yoke=0.8, cells=(4, 4))
    return palette(m, {**COMMON_FOLDS})
