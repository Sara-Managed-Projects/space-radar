"""TRW FLTSATCOM (NORAD 20253, FLTSATCOM 8 (USA 46), the last of the US Navy's Fleet Satellite Communications satellites still catalogued), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (made 'form', generic): routed by catalogue number from
site/js/data/familyroutes.js.

Metres, the app's axes: +Z the Earth deck, +X the wing axis.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 1.3 m, 'Diameter' 2.4 m, 'Span' 13.2 m, 957 kg, bus 'FLTSATCOM',
shape 'Hex Cyl + Dish + 2 Pan'.
Drawn: a hexagonal body 2.4 m across and 1.3 m tall, a large UHF dish on a mast above the Earth deck, a helix receive antenna beside it,
and two wings of two panels, 13.2 m.
WHAT IS A FORM, NOT A PICTURE: GCAT's 'Hex Cyl + Dish + 2 Pan' at its sizes. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the dish's 4.0 m and its mast, the helix, the panels' 1.6 m width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scifam import *  # noqa: F401,F403,E402

from geofam import wings as wing_pair  # noqa: E402

FILE_ID = "fltsatcom"


def build(wings=True):
    m = sci_model(FILE_ID)
    drum(m, 6, 1.2, 1.3, 0.0, cells=(2, 2), cell="#B7BCC4", frame=BLANKET_BLACK, top=SILVER_FOIL, bottom=GOLD, label="hex", role="foil")
    m.add("dish-mast", "body", SILVER_D, lib.rod((0, 0, 0.65), (0, 0, 2.3), 0.06, 8))
    dish(m, "uhf-dish", (0, 0, 2.4), (0, 0, 1), 4.0, (0, 0, 2.0), ribs=16)
    m.add("helix-mast", "body", SILVER_D, lib.rod((0.75, 0.45, 0.65), (0.75, 0.45, 3.6), 0.04, 6))
    for k in range(10):
        m.add("helix", "body", WHITE, lib.torus((0.75, 0.45, 1.0 + 0.25 * k), (0, 0, 1), 0.2, 0.018, 14, 4))
    P = {"box": (2.08, 2.4, 1.3), "span": 13.2, "panels": 2, "panel_w": 1.6, "yoke": 0.6, "cells": (3, 4)}
    if wings:
        wing_pair(m, P)
    return finish(m)
