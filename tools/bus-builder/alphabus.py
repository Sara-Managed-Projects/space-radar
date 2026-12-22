"""Airbus/Thales Alphabus: Alphasat (Inmarsat-4A F4), the only Alphabus satellite on the map (registry/geo-buses.yaml, bus `alphabus`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 7.1 m, 'Diameter' 2.5 m, 'Span' 40 m, 6 650 kg, shape
'Box+2 pan+dish'. ESA (the Alphasat contract): 'a large deployable reflector (12 metres in diameter)'
(ESA's in-orbit report: 11 m deployed).
Drawn: a box 2.6 x 2.8 x 5.0 m; one 12 m reflector off the east wall; 40.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a tall box in silver blanket taped in black, white radiators north and south, the big
reflector on its boom with a feed array below it on the wall, a deck reflector, and two wings of five panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box inside GCAT's envelope, the boom, the feed array, the 2.8 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-alphabus"


def extra(m, P):
    sx, sy, sz = P["box"]
    y0 = sy / 2
    # the 12 m reflector (ESA's contract page: '12 metres in diameter') on a boom off the east wall, its feed array low on that wall
    dish(m, "l-band-reflector", (0.0, y0 + 6.7, 2.4), (0, -0.45, 0.89), 12.0, (0.0, y0 + 0.06, 1.6), ribs=16)
    m.add("reflector-boom", "body", GREY, lib.rod((0.0, y0 + 0.06, 1.0), (0.0, y0 + 3.0, 1.9), 0.05, 8))
    horn_array(m, "l-feed", (0.0, y0 + 0.22, -0.8), (0, 0.5, 0.86), (1, 0, 0), 4, 4, 0.3, 0.1, 0.3, plate_col=SILVER_D, horn_col=WHITE)


P = {
    "id": FILE_ID, "box": (2.6, 2.8, 5.0), "span": 40.0, "panels": 5, "panel_w": 2.8, "yoke": 1.6, "standoff": True,
    "wall": "#B7BCC4", "tape": BLANKET_BLACK, "deck": SILVER_FOIL, "aft": "#B7BCC4",
    "rad_tiles": (4, 10), "rad_over": 0.3,
    "tower": (0.0, -0.5, 1.0, 1.0, 0.7), "tower_col": BLANKET_BLACK,
    "deck_reflector": (0.0, 0.5, 1.1, 1.4, -25),
    "horns": ((0.8, -0.9, 2, 2),), "sensor": (-0.7, 0.2),
    "reflectors": [],
    "wall_units": ((0.6, -0.6, 1.0, 0.5),),
    "cells": (4, 6), "ring": 0.7, "extra": extra,
    "folds": {("foil", SILVER_D): SILVER_FOIL},
}


def build(wings=True):
    return family(P, wings)
