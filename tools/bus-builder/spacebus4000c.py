"""Thales Alenia Space Spacebus 4000C (C2, C3, C4): the geostationary satellites of the catalogue whose bus the sources name as a C member (registry/geo-buses.yaml, bus
`spacebus-4000`), drawn in models/highorbit-8 (2026-12-22) as an ILLUSTRATIVE FAMILY FORM. A family form says the kind of thing, not a given satellite's look: the makers'
renders disagree on the wing (cross-shaped arrays on some C satellites, straight on others, and no source says which a given satellite flies), so this form draws the
straight arrays of the bus's most common layout and the card says it is illustrative.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), the C rows of the batch (APStar-7, ZhongXing-12, Yamal 402,
TurkmenAlem52E, SGDC, Hellas Sat 3, Yamal 601): 'Length' 4.5 to 7.1 m, 'Diameter' 2.0 to 2.5 m, 'Span' 30 to 38 m, 4 463 to 5 780 kg, shape 'Box + 2 Pan'. Wikipedia
(Spacebus): the 4000 series' C members are the heavier, higher-power ones. Drawn: a box 2.2 x 2.5 x 4.2 m, 36.0 m over the wings.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the copper blanket, the reflectors' 2.6 m and 2.1 m, the deck tower and its dish, five panels of 2.5 m.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-spacebus-4000c"
P = {
    "id": FILE_ID, "box": (2.2, 2.5, 4.2), "span": 36.0, "panels": 5, "panel_w": 2.5, "yoke": 1.8,
    "wall": "#A8673A", "tape": GOLD_D, "deck": GOLD, "aft": GOLD,
    "rad_tiles": (4, 9), "rad": "#C9D3E0", "rad_seam": "#8E9AAC", "rad_wide": 0.5,
    "tower": (0.0, 0.2, 1.1, 1.1, 0.7), "tower_col": GOLD,
    "deck_reflector": (0.0, 0.2, 1.4, 1.3, 20),
    "horns": ((0.6, -0.8, 2, 2),), "sensor": (-0.6, -0.9),
    "reflectors": [(0.3, 1.5, 0.9, 2.6, 25), (-0.3, 1.4, -1.2, 2.1, 15)],
    "cells": (5, 6), "ring": 0.6, "xbrace": True,
}


def build(wings=True):
    return family(P, wings)
