"""UHF Follow-On (UFO): the US Navy's four UFO satellites still in the catalogue (F2, F4, F10, F11), on the Boeing (Hughes) 601 bus, routed by catalogue number from
site/js/data/familyroutes.js, drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM of the series (`made: form`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 4.0 m (F2, F4) and 6.7 m (F10, F11, with the EHF package),
'Diameter' 3.0 to 3.4 m, 'Span' 18.3 to 26.2 m, bus 'HS-601'. Drawn: the 601 box 2.4 x 2.6 x 3.0 m, 22.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: the 601 box (b601.py's layout) with what makes a UFO a UFO as the Navy describes it: a large UHF transmit reflector on the Earth deck
and a UHF receive antenna on a mast beside it, and a small EHF dish; two wings of three panels. The card says the shape is illustrative.
WHAT IS OURS (ESTIMATED): every antenna's size and place, the 2.3 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "ufo"


def extra(m, P):
    sx, sy, sz = P["box"]
    zf = sz / 2
    # the UHF receive antenna: a mast with a helix-like coil of rings
    m.add("uhf-mast", "body", SILVER_D, lib.rod((0.7, 0.8, zf), (0.7, 0.8, zf + 2.2), 0.05, 8))
    for k in range(7):
        m.add("uhf-coil", "body", WHITE, lib.torus((0.7, 0.8, zf + 0.5 + 0.25 * k), (0, 0, 1), 0.22, 0.02, 16, 5))
    dish(m, "ehf-dish", (-0.7, 0.9, zf + 0.6), (0, -0.3, 0.95), 0.7, (-0.7, 0.9, zf + 0.05))


P = {
    "id": FILE_ID, "box": (2.4, 2.6, 3.0), "span": 22.0, "panels": 3, "panel_w": 2.3, "yoke": 1.0,
    "wall": GOLD, "tape": BLANKET_BLACK, "deck": GOLD_L, "aft": GOLD,
    "rad_tiles": (4, 6),
    "deck_reflector": (0.0, -0.5, 1.4, 2.8, 15),
    "horns": (), "omnis": ((-0.9, -1.0),), "sensor": (-0.2, 0.9),
    "reflectors": [],
    "cells": (4, 5), "ring": 0.6, "extra": extra,
}


def build(wings=True):
    return family(P, wings)
