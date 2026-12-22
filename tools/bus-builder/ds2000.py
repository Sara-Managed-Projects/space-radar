"""Mitsubishi Electric DS2000: the geostationary satellites of the catalogue whose bus the sources name as a DS2000 (registry/geo-buses.yaml, bus `ds2000`),
drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FAMILY FORM: the card says the shape is illustrative (`made: form`), not one satellite.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), the satellites mapped to the bus: 'Length' 6.2 to 8.0 m with the stowed
antennas (6.2 for most), 'Diameter' 3.0 to 4.0 m (3.8 for most), 'Span' 25.3 to 31.6 m, launch mass 4 800 to 5 300 kg, shape 'Box + 2 Pan'. Drawn: a box 2.8 (north-south)
x 3.0 (east-west) x 4.6 m, 6.2 m with the deck tower and its reflector; 30.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a tall box in dark blanket with a gold aft band, white radiators north and south, one large and one smaller deployed reflector off each of the
east and west walls, a deck tower with a reflector, and two wings of four panels: the parts every large three-axis geostationary bus of this mass and span carries, laid
out as GCAT's 'Box + 2 Pan' says. Mitsubishi's renders disagree with one another on the wings and no photograph of flight hardware under a free licence was found (searched
2026-11-07, registry/geo-buses.yaml), so this file is not read off any one picture and says so.
WHAT IS OURS (ESTIMATED): the body's three sizes inside GCAT's envelope, the reflectors' 2.6 and 1.6 m and their places, the panel size (2.4 m wide), the tower, the horns.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-ds2000"
P = {
    "id": FILE_ID, "box": (2.8, 3.0, 4.6), "span": 30.0, "panels": 4, "panel_w": 2.4, "yoke": 1.2,
    "wall": BLANKET_BLACK, "tape": SILVER_FOIL, "band": (0.3, GOLD, GOLD_D), "deck": SILVER_FOIL, "aft": GOLD,
    "rad_tiles": (5, 9), "rad_over": 0.2,
    "tower": (0.0, 0.4, 1.1, 1.0, 0.7), "tower_col": BLANKET_BLACK,
    "deck_reflector": (0.0, -0.6, 1.25, 1.3, 25),
    "horns": ((0.8, -0.9, 2, 2), (-0.8, -0.9, 2, 2)),
    "reflectors": [(0.0, 1.7, 1.6, 2.6, 25), (0.0, 1.1, -0.9, 1.6, 40)],
    "wall_units": ((0.7, 0.1, 0.9, 0.5), (-0.7, -0.6, 0.9, 0.5)),
    "cells": (4, 6), "ring": 0.7,
}


def build(wings=True):
    return family(P, wings)
