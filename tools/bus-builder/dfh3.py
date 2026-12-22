"""CAST DFH-3 / DFH-3B: the geostationary satellites of the catalogue whose bus the sources name as a DFH-3 (DFH-3, DFH-3B, DFH-3E) (registry/geo-buses.yaml, bus
`dfh-3`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FAMILY FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), the satellites mapped to the bus: 'Length' 5.0 to 6.0 m with the antennas,
'Diameter' 1.7 to 2.5 m, 'Span' 18 to 30 m, launch mass 2 090 to 5 090 kg, shape 'Box + 2 Pan' (the Tianlian relays '+ Dish').
Drawn: a squat box 2.4 x 2.4 x 2.6 m, about 4.2 m with the deck tower and its reflector; 28.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a squat cube in gold blanket, white radiators north and south, a reflector off each of the
east and west walls, a large reflector on the deck tower, and two wings of three broad panels. The Tianlian relays' big steerable dish is not drawn. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the reflectors' 2.3 m and the deck's 1.6 m, the 2.8 m panel width, the tower.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-dfh-3"
P = {
    "id": FILE_ID, "box": (2.4, 2.4, 2.6), "span": 28.0, "panels": 3, "panel_w": 2.8, "yoke": 1.2,
    "wall": GOLD, "tape": GOLD_D, "deck": GOLD_L, "aft": GOLD,
    "rad_tiles": (4, 7),
    "tower": (0.0, 0.4, 0.8, 0.7, 0.6), "tower_col": GOLD_L,
    "deck_reflector": (0.0, -0.4, 1.0, 1.6, 20),
    "horns": ((-0.5, -0.8, 2, 2), (0.5, -0.8, 2, 2)), "sensor": (0.6, 0.0),
    "reflectors": [(0.0, 1.5, 0.9, 2.3, 25)],
    "wall_units": ((-0.5, 0.3, 0.8, 0.45),),
    "cells": (4, 5), "ring": 0.5,
}


def build(wings=True):
    return family(P, wings)
