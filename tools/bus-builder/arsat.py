"""INVAP ARSAT-3K: ARSAT 1 and ARSAT 2, Argentina's geostationary satellites on INVAP's own bus (registry/geo-buses.yaml, bus `arsat-3k`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 3.1 to 4.9 m, 'Diameter' 1.8 to 2.2 m, 'Span' 16.3 m,
2 980 kg, bus 'ARSAT-Bus', shape 'Box + 2 panels'.
Drawn: a box 1.9 x 2.2 x 3.4 m; 16.3 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a box in dark grey blanket taped in silver, white radiators north and south, a
reflector off each of the east and west walls, a short deck tower with a dish, and two wings of three panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box inside GCAT's envelope, the reflectors' 2.0 m, the 2.0 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-arsat-3k"
P = {
    "id": FILE_ID, "box": (1.9, 2.2, 3.4), "span": 16.3, "panels": 3, "panel_w": 2.0, "yoke": 0.8,
    "wall": "#4A4E57", "tape": SILVER_FOIL, "deck": SILVER_FOIL, "aft": "#4A4E57",
    "rad_tiles": (3, 8),
    "tower": (0.0, 0.35, 0.5, 0.6, 0.6), "tower_col": SILVER_FOIL,
    "deck_reflector": (0.0, -0.45, 0.7, 0.8, 25),
    "horns": ((0.55, -0.75, 2, 2),), "sensor": (-0.55, 0.1),
    "reflectors": [(0.0, 1.3, 0.9, 2.0, 25)],
    "cells": (4, 5), "ring": 0.5,
}


def build(wings=True):
    return family(P, wings)
