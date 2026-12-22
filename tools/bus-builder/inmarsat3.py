"""Inmarsat-3 (Lockheed Martin / GE Astro AS-4000): the four Inmarsat-3 satellites still in the catalogue (F1, F2, F3, F5), routed by catalogue number from
site/js/data/familyroutes.js, drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM of the series (`made: form`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 7.6 m with the antennas, 'Diameter' 2.1 m, 'Span' 20.7 m,
shape 'Box + 2 Pan', bus 'AS4000'. Drawn: a box 1.8 x 2.1 x 2.6 m; 20.7 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a gold-blanketed box with white radiators, the series' L-band payload as one large reflector off each of the east and west walls (transmit and
receive), C-band horns on the deck, two wings of three panels. The card says the shape is illustrative.
WHAT IS OURS (ESTIMATED): the box's sizes, the reflectors' 2.2 m, the 1.9 m panel width, the horns.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "inmarsat-3"
P = {
    "id": FILE_ID, "box": (1.8, 2.1, 2.6), "span": 20.7, "panels": 3, "panel_w": 1.9, "yoke": 1.0,
    "wall": GOLD, "tape": GOLD_D, "deck": GOLD_L, "aft": GOLD,
    "rad_tiles": (3, 6),
    "horns": ((0.0, -0.4, 2, 3),), "omnis": ((-0.6, 0.75), (0.6, 0.75)), "sensor": (0.5, 0.3),
    "reflectors": [(0.0, 1.4, 0.9, 2.2, 20)],
    "cells": (4, 5), "ring": 0.5,
}


def build(wings=True):
    return family(P, wings)
