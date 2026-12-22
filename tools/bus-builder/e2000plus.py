"""Airbus (Astrium) Eurostar 2000+: the geostationary satellites of the catalogue whose bus the sources name as a Eurostar 2000+ (registry/geo-buses.yaml, bus
`eurostar-2000-plus`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FAMILY FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), the satellites mapped to the bus: 'Length' 2.5 to 4.8 m, 'Diameter' 1.7 to 2.9 m,
'Span' 28 to 32 m, launch mass 2 780 to 3 300 kg, shape 'Box + 2 Pan' (and '+ 2 Dish', '+ Dish').
Drawn: a narrow box 1.7 x 2.1 x 3.2 m; 30.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a narrow box in black blanket taped in silver with a gold deck,
white radiators north and south, two reflectors off each of the east and west walls (GCAT gives Hellas Sat 2 '+ 2 Dish'), a deck tower, and two long wings of five narrow panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the reflectors' 2.2 and 1.7 m, the 1.9 m panel width, the tower.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-eurostar-2000-plus"
P = {
    "id": FILE_ID, "box": (1.7, 2.1, 3.2), "span": 30.0, "panels": 5, "panel_w": 1.9, "yoke": 1.4,
    "wall": BLANKET_BLACK, "tape": SILVER_FOIL, "deck": GOLD_L, "aft": GOLD,
    "rad_tiles": (3, 7),
    "tower": (0.0, 0.35, 0.7, 0.6, 0.6), "tower_col": GOLD_L,
    "deck_reflector": (0.0, -0.45, 0.9, 0.9, 25),
    "horns": ((0.0, -0.75, 2, 2),), "omnis": ((-0.6, 0.9), (0.6, 0.9)), "sensor": (0.55, -0.1),
    "reflectors": [(0.0, 1.4, 0.9, 2.2, 25), (0.0, 1.1, -0.9, 1.7, 40)],
    "cells": (4, 5), "ring": 0.5, "drop_hub": True,
}


def build(wings=True):
    return family(P, wings)
