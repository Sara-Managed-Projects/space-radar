"""Astranis MicroGEO: the small geostationary satellites Astranis builds (Arcturus, UtilitySat, NuView Alpha and Bravo, Agila), routed by catalogue number from
site/js/data/familyroutes.js, drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (`made: form`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 1.5 m, 'Diameter' 1.5 m, 'Span' 10 m, about 400 kg, bus
'MicroGEO'. Gunter's Space Page (Arcturus): 'Configuration: MicroGEO', 300 kg, a Ku-band payload. Drawn: a box 1.3 x 1.4 x 1.3 m, 10.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a small box in silver blanket with white radiators, one reflector on the Earth deck and one off a wall, two wings of two panels. The card
says the shape is illustrative.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the reflectors, the 1.2 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "astranis-microgeo"
P = {
    "id": FILE_ID, "box": (1.3, 1.4, 1.3), "span": 10.0, "panels": 2, "panel_w": 1.2, "yoke": 0.7,
    "wall": SILVER_FOIL, "tape": BLANKET_BLACK, "deck": SILVER_FOIL, "aft": SILVER_FOIL,
    "rad_tiles": (2, 2),
    "deck_reflector": (0.0, -0.2, 0.55, 1.0, 15),
    "horns": (), "omnis": ((-0.4, 0.5),), "sensor": (0.4, 0.5),
    "reflectors": [],
    "cells": (3, 4), "ring": 0.4,
    "folds": {("foil", SILVER_D): SILVER_FOIL},
}


def build(wings=True):
    return family(P, wings)
