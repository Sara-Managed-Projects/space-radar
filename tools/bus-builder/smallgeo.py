"""OHB SmallGEO (Luxor): the geostationary satellites of the catalogue whose bus the sources name as an OHB SmallGEO (registry/geo-buses.yaml, bus
`smallgeo`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FAMILY FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), the satellites mapped to the bus: 'Length' 3.0 to 3.1 m, 'Diameter' 2.0 to 2.5 m,
'Span' 15.0 to 20.8 m, launch mass 3 190 to 3 410 kg, shape 'Box + 2 pan'.
Drawn: a box 2.0 x 2.4 x 3.0 m; 20.8 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a box in white blanket with grey seams, white radiators north and south, one
large reflector low off each of the east and west walls, a deck reflector and horns, two wings of three panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the reflectors' 2.4 m, the 2.4 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-smallgeo"
P = {
    "id": FILE_ID, "box": (2.0, 2.4, 3.0), "span": 20.8, "panels": 3, "panel_w": 2.4, "yoke": 1.2,
    "wall": "#E3E5E9", "tape": "#9AA1AC", "deck": "#E3E5E9", "aft": SILVER_FOIL,
    "rad_tiles": (3, 7),
    "deck_reflector": (0.0, -0.4, 0.8, 1.0, 25),
    "horns": ((0.0, 0.6, 2, 2),), "sensor": (0.55, 0.1),
    "reflectors": [(0.0, 1.5, -0.1, 2.4, 35)],
    "wall_units": ((0.4, -0.5, 0.8, 0.45),),
    "cells": (4, 5), "ring": 0.5,
    "folds": {("foil", SILVER_D): SILVER_FOIL},
}


def build(wings=True):
    return family(P, wings)
