"""IAI AMOS-4000: the geostationary satellites of the catalogue whose bus the sources name as an AMOS-4000 (AMOS-4, Dror 1) (registry/geo-buses.yaml, bus
`amos-4000`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FAMILY FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), the satellites mapped to the bus: 'Length' 6.8 m with the antennas, 'Diameter' 2.5 to 2.8 m,
'Span' 17.3 to 17.8 m, launch mass 4 260 to 4 500 kg, shape 'Box + 2 panels'.
Drawn: a box 2.4 x 2.6 x 3.6 m, about 5 m with the deck tower and its reflectors; 17.5 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a box in silver blanket taped in black over a gold aft band, white radiators north and south,
two large reflectors off each of the east and west walls (one high, one low), a deck tower with a reflector, and two wings of three panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the reflectors' 2.6 and 1.8 m and their places, the 2.3 m panel width, the tower.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-amos-4000"
P = {
    "id": FILE_ID, "box": (2.4, 2.6, 3.6), "span": 17.5, "panels": 3, "panel_w": 2.3, "yoke": 0.8,
    "wall": "#B7BCC4", "tape": BLANKET_BLACK, "band": (0.35, GOLD, GOLD_D), "deck": SILVER_FOIL, "aft": GOLD,
    "rad_tiles": (4, 8),
    "tower": (0.0, 0.35, 1.0, 0.9, 0.7), "tower_col": BLANKET_BLACK,
    "deck_reflector": (0.0, -0.5, 1.1, 1.2, 25),
    "horns": ((0.7, -0.8, 2, 2), (-0.7, -0.8, 2, 2)),
    "reflectors": [(0.0, 1.6, 1.4, 2.6, 25), (0.0, 1.1, -0.9, 1.8, 40)],
    "wall_units": ((0.6, 0.0, 0.9, 0.5),),
    "cells": (4, 5), "ring": 0.6,
    "folds": {("foil", SILVER_D): SILVER_FOIL},
}


def build(wings=True):
    return family(P, wings)
