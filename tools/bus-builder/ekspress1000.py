"""ISS Reshetnev Ekspress-1000 (1000, 1000H, 1000N and their kin): the geostationary satellites of the catalogue whose bus the sources name as Ekspress-1000
(registry/geo-buses.yaml, bus `ekspress-1000`), drawn in models/highorbit-8 (2026-12-22) as an ILLUSTRATIVE FAMILY FORM. A family form says the kind of thing, not a given
satellite's look: the bus has several sub-variants and layouts, and no source says which layout a given satellite flies, so the card says it is illustrative.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), the rows of the batch (Luch-5A, Luch-5B, Yamal 300K, KazSat-3,
AngoSat-2): 'Length' 4.0 to 6.0 m, 'Diameter' 2.0 m, 'Span' 10 to 20.8 m, 1 148 to 2 150 kg, shape 'Box + 2 Pan'. Drawn: a box 1.8 x 2.0 x 2.8 m, 15.0 m over the wings.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the black blanket with silver tape and the mirror radiators, the 2.0 m reflector off each wall, the
1.2 m dish on its open tower, three panels of 1.8 m.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-ekspress-1000"
P = {
    "id": FILE_ID, "box": (1.8, 2.0, 2.8), "span": 15.0, "panels": 3, "panel_w": 1.8, "yoke": 0.6,
    "wall": BLANKET_BLACK, "tape": SILVER_FOIL, "deck": BLANKET_BLACK, "aft": BLANKET_BLACK,
    "rad_tiles": (3, 6), "rad": "#D5DAE1", "rad_seam": "#7D8590",
    "tower": (0.3, 0.3, 0.5, 0.5, 0.8), "tower_col": SILVER_FOIL,
    "deck_reflector": (0.3, 0.3, 1.2, 1.2, 15),
    "horns": ((-0.45, -0.5, 2, 2),), "sensor": (-0.5, 0.6),
    "reflectors": [(0.0, 1.3, 0.2, 2.0, 30)],
    "cells": (4, 4), "ring": 0.5,
    "folds": {("foil", SILVER_D): SILVER_FOIL},
}


def build(wings=True):
    return family(P, wings)
