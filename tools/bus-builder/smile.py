"""ESA/CAS SMILE (NORAD 69123, the Solar wind Magnetosphere Ionosphere Link Explorer, in a highly elliptical orbit), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (made 'form', generic): routed by catalogue number from
site/js/data/familyroutes.js.

Metres, the app's axes: +Z the instrument deck, +X the wing axis.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 4.8 m, 'Diameter' 3.5 m, 'Span' 9.8 m, 2 300 kg, shape 'Box + 2 panels'.
Drawn: a box 2.4 x 2.6 x 3.0 m on its propulsion module, the soft X-ray imager's long barrel and the UV imager on the top deck, a
magnetometer boom, and two wings of two panels, 9.8 m.
WHAT IS A FORM, NOT A PICTURE: what GCAT's 'Box + 2 panels' says, with the X-ray barrel SMILE is named for. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): every size inside GCAT's envelope, the barrel's 1.4 m, the boom's 3 m.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scifam import *  # noqa: F401,F403,E402

FILE_ID = "smile"


def extra(m, P):
    sx, sy, sz = P["box"]
    zf = sz / 2
    m.add("sxi-barrel", "foil", BLANKET_BLACK, lib.frustum((0.4, 0.3, zf + 0.002), (0.4, 0.3, zf + 1.4), 0.28, 0.28, 16, caps=False))
    m.add("sxi-aperture", "body", GREY, lib.disc((0.4, 0.3, zf + 1.38), (0, 0, 1), 0.27, 16))
    m.add("uvi", "foil", SILVER_FOIL, lib.box((-0.55, -0.4, zf + 0.25), (0.4, 0.4, 0.5), crinkle=0.01, seed=5))
    tipped_mast(m, (-sx / 2, -0.8, zf - 0.3), (-sx / 2 - 0.2, -0.8 - 3.0, zf - 0.3), 0.025, 0.06, label="magnetometer-boom")


P = {
    "id": FILE_ID, "box": (2.4, 2.6, 3.0), "span": 9.8, "panels": 2, "panel_w": 1.7, "yoke": 0.5,
    "wall": GOLD, "tape": GOLD_D, "deck": SILVER_FOIL, "aft": GOLD,
    "rad_tiles": (4, 6),
    "horns": (), "omnis": ((-0.8, 0.9),), "sensor": (0.9, -0.9),
    "reflectors": [],
    "cells": (3, 4), "ring": 0.6, "extra": extra,
}


def build(wings=True):
    return family(P, wings)
