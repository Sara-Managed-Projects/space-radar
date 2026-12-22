"""Orbital Sciences STAR-1: BSAT-2A, the one satellite on the map whose bus GCAT names 'OSC Star 1' (registry/geo-buses.yaml, bus `star-1`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 3.8 m, 'Diameter' 2.5 m, 'Span' 16.1 m, 650 kg dry, bus
'OSC Star 1', shape 'Box + 2 Pan'.
Drawn: a box 1.6 x 1.8 x 2.4 m, about 3.5 m with the deck reflector; 16.1 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a small box in gold blanket, silver radiators north and south, ONE reflector on the
Earth deck and one off the west wall, and two wings of two panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box inside GCAT's envelope, the reflectors' 1.6 and 1.8 m, the 2.4 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-star-1"


def extra(m, P):
    sx, sy, sz = P["box"]
    y0 = -sy / 2
    dish(m, "reflector", (0.0, y0 - 1.2, 0.5), (0, 0.42, 0.91), 1.8, (0.0, y0 - 0.06, 0.5), ribs=10)


P = {
    "id": FILE_ID, "box": (1.6, 1.8, 2.4), "span": 16.1, "panels": 2, "panel_w": 2.4, "yoke": 1.6,
    "wall": GOLD, "tape": GOLD_D, "deck": GOLD_L, "aft": GOLD,
    "rad": "#A3A9B6", "rad_seam": "#767C88", "rad_tiles": (3, 6),
    "deck_reflector": (0.0, 0.0, 0.9, 1.6, 20),
    "horns": (), "omnis": ((-0.5, 0.7), (0.5, 0.7)), "sensor": (0.5, -0.7),
    "reflectors": [],
    "cells": (4, 5), "ring": 0.4, "extra": extra,
}


def build(wings=True):
    return family(P, wings)
