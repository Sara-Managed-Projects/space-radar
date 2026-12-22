"""Maxar (SSL) 500: Ovzon-3, the one satellite on the map whose bus GCAT names 'SSL-500' (registry/geo-buses.yaml, bus `ssl-500`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (generic, no `made`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 3.0 m, 'Diameter' 2.0 m, 'Span' 27 m, 1 800 kg, bus 'SSL-500',
shape 'Box+2 pan'.
Drawn: a box 1.8 x 2.0 x 2.6 m; 27.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a small box in black blanket taped in silver, white radiators north and south, ONE large
reflector off the east wall only, horns on the deck, and two long wings of four narrow panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box inside GCAT's envelope, the reflector's 3.0 m, the 1.7 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-ssl-500"


def extra(m, P):
    sx, sy, sz = P["box"]
    y0 = sy / 2
    dish(m, "reflector", (0.0, y0 + 1.9, 1.0), (0, -0.42, 0.91), 3.0, (0.0, y0 + 0.06, 0.9), ribs=12)
    m.add("reflector-brace", "body", GREY, lib.rod((0.0, y0 + 0.06, -0.2), (0.0, y0 + 1.3, 0.85), 0.022, 5))


P = {
    "id": FILE_ID, "box": (1.8, 2.0, 2.6), "span": 27.0, "panels": 4, "panel_w": 1.7, "yoke": 1.4,
    "wall": BLANKET_BLACK, "tape": SILVER_FOIL, "deck": SILVER_FOIL, "aft": BLANKET_BLACK,
    "rad_tiles": (3, 6),
    "horns": ((0.0, -0.5, 2, 3),), "omnis": ((-0.55, 0.7),), "sensor": (0.5, 0.6),
    "reflectors": [],
    "cells": (4, 5), "ring": 0.45, "extra": extra,
}


def build(wings=True):
    return family(P, wings)
