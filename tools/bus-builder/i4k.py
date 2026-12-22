"""ISRO I-4K: CMS-03 (GSAT-7R), the only I-4K satellite on the map (registry/geo-buses.yaml, bus `i-4k`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 3.1 m, 'Diameter' 1.8 m, 'Span' 20 m, 4 400 kg, shape 'Box + 2 pan'.
Drawn: a box 1.8 x 2.2 x 3.1 m; 20.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: ISRO's family look (the I-2K and I-3K files): a box in crinkled gold kapton, white radiators
north and south, a dark graphite reflector off each of the east and west walls, a deck tower with a
reflector, and two wings of four narrow panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box inside GCAT's envelope, the reflectors' 2.4 m, the 1.9 m panel width, the tower.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-i-4k"
P = {
    "id": FILE_ID, "box": (1.8, 2.2, 3.1), "span": 20.0, "panels": 4, "panel_w": 1.9, "yoke": 0.9,
    "wall": GOLD, "tape": GOLD_D, "deck": GOLD_L, "aft": GOLD, "crinkle": 0.05,
    "dish_front": GRAPHITE, "dish_back": GRAPHITE_BACK,
    "rad_tiles": (3, 7),
    "tower": (0.0, 0.3, 0.9, 0.7, 0.6), "tower_col": GOLD_L,
    "deck_reflector": (0.0, -0.45, 1.0, 1.2, 25),
    "horns": ((0.0, 0.55, 2, 2),), "omnis": ((-0.55, 0.8), (0.55, 0.8)), "sensor": (0.45, 0.0),
    "reflectors": [(0.0, 1.5, 0.9, 2.4, 25)],
    "cells": (4, 5), "ring": 0.5,
}


def build(wings=True):
    return family(P, wings)
