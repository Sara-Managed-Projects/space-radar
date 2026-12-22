"""Skif-D (S54153, 2022-139D), ISS Reshetnev's demonstrator for the Sfera broadband constellation, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S54153: bus 'Skif', 160 kg, 'Length' 2.0 m, 'Span' 7 m, shape 'Box + 2 panels' (GCAT's 20 m 'Diameter' is not used: it cannot be the body).
WHAT IS A FORM, NOT A PICTURE: a small box in silver blanket, a pair of flat antennas on the Earth deck, two wings of two panels.
WHAT IS OURS (ESTIMATED): the box's 0.9 x 0.9 x 1.4 m inside GCAT's 2.0 m length, the antennas, the 1.2 m panel width.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "skif-d"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, {"id": FILE_ID, "box": (0.9, 0.9, 1.4), "wall": SILVER_FOIL, "tape": SILVER_D, "deck": "#B9BEC6", "aft": SILVER_FOIL, "rad_tiles": (2, 3)})
    for s in (-1, 1):
        m.add("antenna-plate", "body", WHITE, lib.box((0, s * 0.22, 0.78), (0.7, 0.36, 0.06)))
    mast(m, (0.3, 0.3, 0.7), (0.3, 0.3, 1.2), r=0.02)
    if wings:
        wing_set(m, 0.9, 7.0, 2, 1.2, kind="v", yoke=0.5, cells=(3, 4))
    return palette(m, {**COMMON_FOLDS})
