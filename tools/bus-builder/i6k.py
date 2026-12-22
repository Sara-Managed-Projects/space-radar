"""ISRO I-6K: GSAT-11, the only I-6K satellite on the map (registry/geo-buses.yaml, bus `i-6k`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 5.0 m, 'Diameter' 2.0 m, 'Span' 20 m, 5 855 kg, shape 'Box+ 2 pan'.
Drawn: a box 2.0 x 2.6 x 4.0 m; 20.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: ISRO's family look (the I-2K and I-3K files, from ISRO's clean-room photographs): a box in
crinkled gold kapton, white radiators north and south, dark graphite reflectors, two off each of the east and west walls, and two wings of three panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box inside GCAT's envelope, the reflectors' 3.0 and 2.0 m, the 2.4 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-i-6k"
P = {
    "id": FILE_ID, "box": (2.0, 2.6, 4.0), "span": 20.0, "panels": 3, "panel_w": 2.4, "yoke": 1.0,
    "wall": GOLD, "tape": GOLD_D, "deck": GOLD_L, "aft": GOLD, "crinkle": 0.05,
    "dish_front": GRAPHITE, "dish_back": GRAPHITE_BACK,
    "rad_tiles": (3, 9),
    "deck_reflector": (0.0, -0.5, 0.9, 1.0, 25),
    "horns": ((0.0, 0.6, 2, 2),), "omnis": ((-0.6, 0.95), (0.6, 0.95)), "sensor": (0.5, 0.0),
    "reflectors": [(0.0, 1.9, 1.4, 3.0, 25), (0.0, 1.3, -1.0, 2.0, 40)],
    "cells": (4, 5), "ring": 0.6,
}


def build(wings=True):
    return family(P, wings)
