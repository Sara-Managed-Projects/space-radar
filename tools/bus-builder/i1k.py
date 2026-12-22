"""ISRO I-1K: CMS-01, the only I-1K satellite on the map (registry/geo-buses.yaml, bus `i-1k`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 1.5 m, 'Diameter' 1.5 m, 'Span' 10 m, 1 410 kg, shape 'Box + 2 Pan'.
Drawn: a box 1.4 x 1.5 x 1.5 m; 10.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: ISRO's family look (the I-2K and I-3K files): a small box in crinkled gold kapton, white
radiators north and south, a dark graphite reflector off each of the east and west walls, and two wings of two panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box inside GCAT's envelope, the reflectors' 1.5 m, the 1.6 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-i-1k"
P = {
    "id": FILE_ID, "box": (1.4, 1.5, 1.5), "span": 10.0, "panels": 2, "panel_w": 1.6, "yoke": 0.9,
    "wall": GOLD, "tape": GOLD_D, "deck": GOLD_L, "aft": GOLD, "crinkle": 0.05,
    "dish_front": GRAPHITE, "dish_back": GRAPHITE_BACK,
    "rad_tiles": (3, 4),
    "horns": ((0.0, -0.35, 2, 2),), "omnis": ((-0.45, 0.5), (0.45, 0.5)), "sensor": (0.35, 0.2),
    "reflectors": [(0.0, 1.0, 0.3, 1.5, 25)],
    "cells": (3, 4), "ring": 0.4, "hub_back": True,
}


def build(wings=True):
    return family(P, wings)
