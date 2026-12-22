"""Northrop Grumman GEOStar-3: the geostationary communications satellites of the catalogue whose bus the sources name as a GEOStar-3 (registry/geo-buses.yaml, bus
`geostar-3`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FAMILY FORM (generic, no `made`). MEV-1 and MEV-2 fly the bus as servicing vehicles with no
communications payload: they are `stand_in` rows.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), the communications satellites mapped to the bus: 'Length' 3.0 to 5.0 m,
'Diameter' 2.0 to 3.1 m (2.5 for most), 'Span' 18 to 23 m, launch mass 3 600 to 4 050 kg, shape 'Box + 2 pan'. Drawn: a box 2.2 x 2.5 x 3.8 m, 5.0 m with the deck tower
and its reflector; 23.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: the GEOStar-2 file's layout (geostar2.py) at the larger bus's size: a box in silver blanket taped in black, white radiators north and
south, a large reflector swung up beside the deck off each of the east and west walls, a deck tower and reflector, and two wings of three panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the reflectors' 2.5 m, the 2.5 m panel width, the tower.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-geostar-3"
P = {
    "id": FILE_ID, "box": (2.2, 2.5, 3.8), "span": 23.0, "panels": 3, "panel_w": 2.5, "yoke": 1.0,
    "wall": "#B7BCC4", "tape": BLANKET_BLACK, "deck": "#B7BCC4", "aft": SILVER_FOIL,
    "rad_tiles": (4, 8),
    "tower": (0.0, -0.4, 0.9, 0.8, 0.8), "tower_col": BLANKET_BLACK,
    "deck_reflector": (0.0, 0.2, 1.2, 1.1, -25),
    "horns": ((0.0, 0.8, 2, 2),), "sensor": (0.6, 0.3),
    "reflectors": [(0.0, 1.5, 1.6, 2.5, 25)],
    "wall_units": ((0.3, -0.6, 0.8, 0.45), (-0.3, 0.4, 0.8, 0.45)),
    "cells": (4, 6), "ring": 0.5,
    "folds": {("foil", SILVER_D): SILVER_FOIL},
}


def build(wings=True):
    return family(P, wings)
