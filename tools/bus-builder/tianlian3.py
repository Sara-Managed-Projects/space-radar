"""Tianlian 3-01 (NORAD 100172, 2026-172A), China's third-generation geostationary data relay satellite (CAST, DFH-4E bus), drawn in models/highorbit-10 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: Xinhua and CASC launch reports (29 Jul 2026): CAST's DFH-4E bus, data relay and tracking for crewed spacecraft. Not in GCAT's copy of 2026-12-20.
WHAT IS A FORM, NOT A PICTURE: the DFH-4E box in gold, TWO LARGE STEERABLE RELAY DISHES on short gimbal arms off the Earth deck (the relay series' layout), a smaller ground-link dish, two wings of four panels.
WHAT IS OURS (ESTIMATED): every size: the box's 2.4 x 2.4 x 3.8 m, the dishes' 3.2 m and 1.2 m, the 2.4 m panels, the 32 m span.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "tianlian-3"


def build(wings=True):
    m = Model(FILE_ID)
    SX, SY, SZ = 2.4, 2.4, 3.8
    body(m, {"id": FILE_ID, "box": (SX, SY, SZ), "wall": GOLD, "tape": BLANKET_BLACK, "deck": GOLD_L, "aft": GOLD, "rad_tiles": (4, 7), "crinkle": 0.03})
    for s in (-1, 1):
        m.add("gimbal", "body", SILVER_D, lib.frustum((0, s * 0.75, SZ / 2), (0, s * 0.75, SZ / 2 + 0.6), 0.18, 0.18, 12))
        odish(m, "relay-dish-e" if s > 0 else "relay-dish-w", (0, s * 1.3, SZ / 2 + 1.5), (0, s * 0.45, 0.89), 1.6, 1.6, arm_from=(0, s * 0.75, SZ / 2 + 0.6), ribs=10)
    odish(m, "ground-dish", (0.75, 0, SZ / 2 + 0.45), (0, 0, 1), 0.6, 0.6, arm_from=(0.75, 0, SZ / 2), ribs=6)
    aft(m, {"box": (SX, SY, SZ), "ring": 0.6})
    if wings:
        wing_set(m, SX, 32.0, 4, 2.4, kind="v", yoke=1.4, cells=(5, 6))
    return palette(m, {**COMMON_FOLDS})
