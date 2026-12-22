"""TUSAS Turksat 6A: Turksat 6A, Turkey's first domestically built communications satellite (registry/geo-buses.yaml, bus `turksat-6`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 4.5 m, 'Diameter' 3.0 m, 'Span' 30 m, 4 250 kg, bus 'Turksat 6',
shape 'Box + 2 Pan'.
Drawn: a broad box 2.6 x 3.0 x 3.6 m; 30.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a broad box in gold blanket taped in black, white radiators north and south, a large
reflector and a smaller one stacked on each of the east and west walls, a deck tower with horns, and two wings of four panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box inside GCAT's envelope, the reflectors' 2.4 and 1.6 m, the 2.5 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-turksat-6"
P = {
    "id": FILE_ID, "box": (2.6, 3.0, 3.6), "span": 30.0, "panels": 4, "panel_w": 2.5, "yoke": 1.2,
    "wall": GOLD, "tape": BLANKET_BLACK, "deck": GOLD_L, "aft": SILVER_FOIL,
    "rad_tiles": (4, 8),
    "tower": (0.0, 0.4, 0.8, 0.8, 0.7), "tower_col": BLANKET_BLACK,
    "deck_reflector": (0.0, -0.6, 0.9, 1.0, 25),
    "horns": ((-0.7, -0.9, 2, 2), (0.7, -0.9, 2, 2)),
    "reflectors": [(0.0, 1.6, 1.0, 2.4, 25), (0.0, 1.2, -0.8, 1.7, 40)],
    "cells": (4, 6), "ring": 0.6, "drop_hub": True,
}


def build(wings=True):
    return family(P, wings)
