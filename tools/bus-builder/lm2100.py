"""Lockheed Martin LM 2100 (the A2100 modernised; 'A2100TR' in GCAT): the geostationary satellites of the catalogue whose bus the sources name as an LM 2100 or A2100TR
(registry/geo-buses.yaml, bus `lm2100`: Arabsat-6A and JCSAT-17 by Gunter's Space Page, 'Configuration: LM-2100'; Hellas Sat 4 by GCAT, 'A2100TR'), drawn in
models/highorbit (2026-12-22) as an ILLUSTRATIVE FAMILY FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 3.9 to 8.0 m, 'Diameter' 2.4 to 4.3 m, 'Span' 25.0 to 30.8 m,
launch mass 5 860 to 6 500 kg: the LARGE member. Gunter's Space Page (Arabsat 6A): '2 deployable solar arrays'. Drawn: a box 2.5 x 2.8 x 5.0 m, 6.2 m with the deck tower;
30.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a tall box in silver blanket with silvered radiators north and south, one large and one smaller deployed reflector off each of the east and
west walls, a deck tower with a reflector, and two broad wings of four panels on stand-off struts. No photograph of flight hardware under a free licence was found; the
card names it as the kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the reflectors' 3.0 and 1.8 m, the 2.7 m panel width, the tower and its reflector.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-lm2100"
P = {
    "id": FILE_ID, "box": (2.5, 2.8, 5.0), "span": 30.0, "panels": 4, "panel_w": 2.7, "yoke": 2.0, "standoff": True,
    "wall": "#C8CCD2", "tape": BLANKET_BLACK, "deck": SILVER_FOIL, "aft": "#C8CCD2", "rad": "#A3A9B6", "rad_seam": "#767C88",
    "rad_tiles": (4, 10), "rad_over": 0.4, "rad_wide": 0.3,
    "tower": (0.0, 0.35, 1.1, 0.9, 0.8), "tower_col": "#C8CCD2",
    "deck_reflector": (0.0, -0.5, 1.3, 1.5, 25),
    "horns": ((0.0, -0.95, 2, 3),),
    "reflectors": [(0.0, 1.9, 1.8, 3.0, 25), (0.0, 1.2, -0.7, 1.8, 40)],
    "wall_units": ((0.5, 0.4, 1.0, 0.5), (-0.5, -1.2, 1.0, 0.5)),
    "cells": (4, 6), "ring": 0.6,
    "folds": {("foil", SILVER_D): SILVER_FOIL},
}


def build(wings=True):
    return family(P, wings)
