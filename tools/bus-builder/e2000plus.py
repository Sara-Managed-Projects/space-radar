"""Airbus (Astrium) Eurostar 2000+: the geostationary satellites of the catalogue whose bus the sources name as a Eurostar 2000+ (registry/geo-buses.yaml, bus
`eurostar-2000-plus`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FAMILY FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), the satellites mapped to the bus: 'Length' 2.5 to 4.8 m, 'Diameter' 1.7 to 2.9 m,
'Span' 28 to 32 m, launch mass 2 780 to 3 300 kg, shape 'Box + 2 Pan' (and '+ 2 Dish', '+ Dish').
Drawn: a box 1.8 x 2.3 x 3.0 m; 30.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a box in gold blanket, white radiators north and south, a reflector
off each of the east and west walls, a deck tower with a reflector, and two long wings of four panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the reflectors' 2.2 m, the 2.2 m panel width, the tower.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-eurostar-2000-plus"
P = {
    "id": FILE_ID, "box": (1.8, 2.3, 3.0), "span": 30.0, "panels": 4, "panel_w": 2.2, "yoke": 1.6,
    "wall": GOLD, "tape": GOLD_D, "deck": GOLD_L, "aft": GOLD,
    "rad_tiles": (3, 7),
    "tower": (0.0, 0.35, 0.7, 0.6, 0.6), "tower_col": GOLD_L,
    "deck_reflector": (0.0, -0.45, 0.9, 0.9, 25),
    "horns": ((0.0, -0.75, 2, 2),), "omnis": ((-0.6, 0.9), (0.6, 0.9)), "sensor": (0.55, -0.1),
    "reflectors": [(0.0, 1.4, 0.8, 2.2, 25)],
    "cells": (4, 5), "ring": 0.5,
}


def build(wings=True):
    return family(P, wings)
