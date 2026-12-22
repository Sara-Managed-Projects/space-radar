"""Boeing (Hughes) 601 and 601HP: the geostationary satellites of the catalogue whose bus the sources name as an HS-601 or 601HP (registry/geo-buses.yaml, bus
`boeing-601`), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FAMILY FORM (generic, no `made`). The UFO follow-ons fly the bus under a UHF payload this file does not
draw: they are `stand_in` rows.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), the satellites mapped to the bus: 'Length' 4.0 to 6.7 m with the stowed
antennas, 'Diameter' 3.0 to 3.6 m, 'Span' 18.3 m (601) and 26.0 to 26.2 m (601HP), launch mass 2 800 to 4 100 kg, shape 'Box + 2 Pan'. Drawn: a near-cubic box 2.6 x 2.8 x
3.2 m, 26.0 m over the wings (the 601HP, three of the four commercial satellites here).
WHAT IS A FORM, NOT A PICTURE: a cubic box in gold blanket with white radiators north and south, a large reflector off each of the east and west walls hinged at the
Earth end, horns and a small reflector on the deck, and two wings of four panels: GCAT's 'Box + 2 Pan' at the family's size. No photograph or drawing of a single
satellite was traced; the card names it as the kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the reflectors' 2.4 m and their places, the 2.4 m panel width, the deck reflector, the horns.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-boeing-601"
P = {
    "id": FILE_ID, "box": (2.6, 2.8, 3.2), "span": 26.0, "panels": 4, "panel_w": 2.4, "yoke": 1.0,
    "wall": GOLD, "tape": GOLD_D, "deck": GOLD_L, "aft": GOLD,
    "rad_tiles": (4, 7),
    "deck_reflector": (0.5, -0.5, 0.6, 1.0, 20),
    "horns": ((-0.6, -0.3, 2, 3), (0.6, 0.7, 2, 2)),
    "reflectors": [(0.0, 1.5, 0.9, 2.4, 22)],
    "wall_units": ((0.6, -0.5, 0.9, 0.5),),
    "cells": (4, 5),
}


def build(wings=True):
    return family(P, wings)
