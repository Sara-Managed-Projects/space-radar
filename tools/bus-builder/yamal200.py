"""RKK Energia Yamal-200: Yamal 202, Gazprom Space Systems' satellite on Energia's Yamal bus (registry/geo-buses.yaml, bus `yamal`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 2.0 m, 'Diameter' 2.0 m, 'Span' 12 m, 1 350 kg, bus 'Yamal',
shape 'Box + 2 Pan'.
Drawn: a cube 1.9 x 2.0 x 2.0 m; 12.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a compact cube in white blanket with dark radiator panels north and south, a
small reflector off each of the east and west walls, horns on the deck, and two wings of three panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the cube inside GCAT's envelope, the reflectors' 1.6 m, the 1.6 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-yamal-200"
P = {
    "id": FILE_ID, "box": (1.9, 2.0, 2.0), "span": 12.0, "panels": 3, "panel_w": 1.6, "yoke": 0.7,
    "wall": "#E3E5E9", "tape": "#9AA1AC", "deck": "#E3E5E9", "aft": SILVER_FOIL,
    "rad": "#3A3F48", "rad_seam": "#2A2E35", "rad_tiles": (3, 4),
    "horns": ((-0.4, -0.5, 2, 2), (0.4, -0.5, 2, 2)), "omnis": ((-0.6, 0.65), (0.6, 0.65)), "sensor": (0.0, 0.6),
    "reflectors": [(0.0, 1.1, 0.4, 1.6, 25)],
    "cells": (3, 4), "ring": 0.45,
}


def build(wings=True):
    return family(P, wings)
