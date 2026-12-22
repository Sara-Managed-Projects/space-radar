"""NPO Lavochkin Navigator (Arktika-M): Arktika-M No. 1 and No. 2, the Russian weather satellites in Molniya orbits whose platform GCAT names as
'Navigator' (registry/geo-buses.yaml, bus `navigator`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (generic, no `made`). Not the Elektro-L file:
test_real_models holds ARKTIKA-M apart from it.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 4.0 m, 'Diameter' 2.0 m, 'Span' 10 m, 2 200 kg,
bus 'Navigator', shape 'Box + 2 Pan'. Wikipedia ('Arktika-M'): "based on the Navigator Bus".
Drawn: a box 2.0 x 2.0 x 2.4 m with a 1.2 m imager drum on the Earth deck, about 4 m long; 10.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a box in silver blanket taped in black, white radiators north and south, a large imager drum with its sunshade on the deck, a small
dish, and two wings of two panels. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box inside GCAT's envelope, the drum's 1.0 m diameter and 1.2 m height, the dish, the 1.8 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "navigator-arktika-m"


def extra(m, P):
    sx, sy, sz = P["box"]
    zf = sz / 2
    # the imager drum on the Earth deck, a darker sunshade ring at its top and a black aperture
    m.add("imager-drum", "foil", "#B7BCC4", lib.frustum((0.1, 0.0, zf + 0.002), (0.1, 0.0, zf + 1.2), 0.5, 0.5, 20, caps=False))
    m.add("imager-shade", "body", BLANKET_BLACK, lib.frustum((0.1, 0.0, zf + 1.2), (0.1, 0.0, zf + 1.45), 0.5, 0.56, 20, caps=False))
    m.add("imager-aperture", "body", "#111317", lib.disc((0.1, 0.0, zf + 1.15), (0, 0, 1), 0.49, 20))
    dish(m, "data-dish", (-0.65, 0.6, zf + 0.55), (0, 0.3, 0.95), 0.6, (-0.65, 0.6, zf + 0.05))


P = {
    "id": FILE_ID, "box": (2.0, 2.0, 2.4), "span": 10.0, "panels": 2, "panel_w": 1.8, "yoke": 0.8,
    "wall": "#B7BCC4", "tape": BLANKET_BLACK, "deck": SILVER_FOIL, "aft": "#B7BCC4",
    "rad_tiles": (3, 6),
    "horns": (), "omnis": ((-0.7, -0.75), (0.75, -0.75)), "sensor": (0.75, 0.7),
    "reflectors": [],
    "cells": (3, 4), "ring": 0.5, "extra": extra,
    "folds": {("foil", SILVER_D): SILVER_FOIL},
}


def build(wings=True):
    return family(P, wings)
