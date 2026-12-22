"""Meridian and Meridian-M: Russia's communications satellites in Molniya-type orbits (ISS Reshetnev), the five in the catalogue, routed by catalogue number from
site/js/data/familyroutes.js, drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (`made: form`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 4.0 m, 'Diameter' 2.0 m, 'Span' 10 m, 2 000 kg, shape 'Box + 2 Pan',
bus 'Meridian'. Drawn: a box 1.8 x 2.0 x 3.0 m, 10.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a box in dark blanket with white radiators, two wings of two panels, an Earth deck with two steerable dishes and a horn cluster. No picture
of the satellite or its maker's drawing was traced; the card says the shape is illustrative.
WHAT IS OURS (ESTIMATED): every size but GCAT's three, every antenna.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "meridian"


def extra(m, P):
    sx, sy, sz = P["box"]
    zf = sz / 2
    for k, x in enumerate((-0.45, 0.45)):
        m.add("dish-mast", "body", SILVER_D, lib.rod((x, -0.5, zf), (x, -0.5, zf + 0.5), 0.04, 8))
        dish(m, "dish", (x, -0.5, zf + 0.62), (0, 0.2 * (-1) ** k, 0.98), 0.75, (x, -0.5, zf + 0.5))


P = {
    "id": FILE_ID, "box": (1.8, 2.0, 3.0), "span": 10.0, "panels": 2, "panel_w": 1.6, "yoke": 0.6,
    "wall": BLANKET_BLACK, "tape": SILVER_FOIL, "deck": SILVER_FOIL, "aft": BLANKET_BLACK,
    "rad_tiles": (3, 6),
    "horns": ((0.0, 0.45, 2, 2),), "omnis": ((-0.6, 0.8), (0.6, 0.8)), "sensor": (0.0, -0.1),
    "reflectors": [],
    "cells": (3, 4), "ring": 0.5, "extra": extra,
}


def build(wings=True):
    return family(P, wings)
