"""Lockheed Martin A2100 and A2100A: the geostationary satellites of the catalogue whose bus the sources name as a plain 'A2100' or an 'A2100A' (registry/geo-buses.yaml,
bus `a2100`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FAMILY FORM (generic, no `made`). The A2100AX/AXS keep their own file (a2100.py, bus `a2100ax`); the
LM 2100 has its own (lm2100.py, bus `lm2100`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), the satellites mapped to the bus: 'Length' 3.8 to 5.3 m with the stowed
antennas, 'Diameter' 1.8 to 2.2 m, 'Span' 14.7 to 26.0 m (18.9 for most), launch mass 2 060 to 3 740 kg, shape 'Box + 2 Pan': the SMALL member. Drawn: a box 1.9 x 1.9 x
3.4 m, 4.4 m with the deck tower; 19.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a narrow box in silver blanket with silvered radiators north and south, one deployed reflector off each of the east and west walls, a small
deck tower and reflector, and two wings of three panels on stand-off struts (the A2100's yoke, as the A2100AX file draws it). No photograph of flight hardware under a free
licence was found (registry/geo-buses.yaml); the card names it as the kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the reflectors' 2.2 m, the 2.2 m panel width, the tower and its reflector.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-a2100a"
P = {
    "id": FILE_ID, "box": (1.9, 1.9, 3.4), "span": 19.0, "panels": 3, "panel_w": 2.2, "yoke": 1.4, "standoff": True,
    "wall": "#C8CCD2", "tape": SILVER_D, "deck": SILVER_FOIL, "aft": "#C8CCD2", "rad": "#A3A9B6", "rad_seam": "#767C88",
    "rad_tiles": (3, 7), "rad_over": 0.3, "rad_wide": 0.2,
    "tower": (0.0, 0.3, 0.8, 0.7, 0.6), "tower_col": "#C8CCD2",
    "deck_reflector": (0.0, -0.45, 1.0, 1.0, 25),
    "horns": ((0.0, -0.6, 2, 2),), "omnis": ((-0.65, 0.75), (0.65, 0.75)), "sensor": (0.55, -0.1),
    "reflectors": [(0.0, 1.4, 0.8, 2.2, 25)],
    "cells": (4, 5), "ring": 0.5,
    "folds": {("foil", SILVER_D): SILVER_FOIL},
}


def build(wings=True):
    return family(P, wings)
