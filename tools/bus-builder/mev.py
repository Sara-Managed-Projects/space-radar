"""Mission Extension Vehicle (MEV-1 and MEV-2): Northrop Grumman's two satellite-servicing vehicles on the GEOStar-3 bus, routed by catalogue number from
site/js/data/familyroutes.js, drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (`made: form`).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 5.0 m, 'Diameter' 2.5 m, 'Span' 25 m, 2 326 kg, bus 'Geostar-3'.
Northrop Grumman (press, 2020): MEV docks by putting a probe into its client's apogee engine and holding the client's launch-adapter ring. Drawn: a box 2.2 x 2.5 x 3.6 m,
the probe and its capture frame off the -Z end, 25.0 m over the wings.
WHAT IS A FORM, NOT A PICTURE: a silver-and-black box with white radiators and NO communications reflectors, the docking probe and three capture arms on the aft
end, two small dishes on the deck, two wings of three panels. The card says the shape is illustrative.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the probe and arms, the dishes, the 2.5 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "mev"


def extra(m, P):
    sx, sy, sz = P["box"]
    za = -sz / 2
    m.add("probe", "body", SILVER_D, lib.rod((0, 0.9, za - 0.05), (0, 0.9, za - 1.6), 0.05, 10))
    m.add("probe-tip", "body", GREY, lib.frustum((0, 0.9, za - 1.6), (0, 0.9, za - 1.8), 0.09, 0.03, 12, caps=False))
    for k in range(3):
        a = 2 * math.pi * k / 3
        x, y = 0.55 * math.cos(a), 0.9 + 0.55 * math.sin(a)
        m.add("capture-arm", "body", GREY, lib.rod((x * 0.6, 0.9 + (y - 0.9) * 0.6, za - 0.05), (x, y, za - 0.9), 0.03, 6))
    dish(m, "dish", (0.6, -0.6, sz / 2 + 0.7), (0, 0, 1), 0.8, (0.6, -0.6, sz / 2 + 0.05))


P = {
    "id": FILE_ID, "box": (2.2, 2.5, 3.6), "span": 25.0, "panels": 3, "panel_w": 2.5, "yoke": 1.0,
    "wall": "#B7BCC4", "tape": BLANKET_BLACK, "deck": "#B7BCC4", "aft": SILVER_FOIL,
    "rad_tiles": (4, 8), "engine": False,
    "horns": (), "sensor": (-0.6, 0.6),
    "reflectors": [],
    "cells": (4, 6), "ring": 0.5, "extra": extra,
    "folds": {("foil", SILVER_D): SILVER_FOIL},
}


def build(wings=True):
    return family(P, wings)
