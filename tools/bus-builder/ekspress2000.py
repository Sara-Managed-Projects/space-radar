"""ISS Reshetnev Ekspress-2000: the geostationary satellites of the catalogue whose bus the sources name as Ekspress-2000 (registry/geo-buses.yaml, bus `ekspress-2000`),
drawn in models/highorbit-8 (2026-12-22) as an ILLUSTRATIVE FAMILY FORM. A family form says the kind of thing, not a given satellite's look: few satellites, several
layouts, so the card says it is illustrative.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), Yamal 401 (S40345): 'Length' 5.0 m, 'Diameter' 2.0 m, 'Span' 35 m,
2 976 kg, shape 'Box+2 cruci panels' (each wing a cross of panels). Drawn: a box 2.0 x 2.4 x 3.6 m, 35.0 m over the wings, a pair of side panels across each wing.
WHAT IS OURS (ESTIMATED): the box's sizes inside GCAT's envelope, the black-and-silver blanket, the 2.5 m reflector off each wall, the deck dish, five panels of 2.4 m
and the side panels' place.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402

FILE_ID = "bus-ekspress-2000"


def cross(m, P, pl):
    """Each wing's cross: a panel on each side of the wing's third panel, across the wing (along Z), cells in the wing's plane."""
    sx = P["box"][0]
    pw, th = P["panel_w"], 0.03
    x_mid = sx / 2 + 0.08 + 0.4 + P["yoke"] + 2 * (pl + 0.07) + pl / 2
    for s in (-1, 1):
        for k in (-1, 1):
            zc = k * (pw / 2 + 0.06 + pl * 0.45)
            xc = s * x_mid
            m.add("panel-back", "body", BLACK, lib.box((xc, 0, zc), (pw * 0.9, th, pl * 0.9), faces="xXyzZ"))
            el, st = flush_field((xc, th / 2, zc), (0, 0, 1), (1, 0, 0), pl * 0.9, pw * 0.9, 5, 4, margin=0.03, gap=0.02)
            m.add("cells", "solar-panel", CELL, el)
            m.add("cell-frame", "body", SILVER_D, st)
            m.add("hinge", "body", GREY, lib.box((xc, 0, k * (pw / 2 + 0.03)), (pw * 0.6, th * 1.6, 0.05)))


P = {
    "id": FILE_ID, "box": (2.0, 2.4, 3.6), "span": 35.0, "panels": 5, "panel_w": 2.4, "yoke": 1.4,
    "wall": "#3A3F48", "tape": "#A9B0BA", "deck": "#B9BEC6", "aft": "#3A3F48",
    "rad_tiles": (4, 8), "rad": "#D5DAE1", "rad_seam": "#7D8590",
    "deck_reflector": (0.0, -0.3, 0.9, 1.4, 20),
    "horns": ((0.4, 0.6, 2, 3),), "omnis": ((-0.75, -1.0),), "sensor": (-0.6, 0.7),
    "reflectors": [(0.0, 1.5, 0.4, 2.5, 30)],
    "cells": (5, 5), "ring": 0.55,
}


def build(wings=True):
    m_ = family(P, False)
    if wings:
        pl = globals()["wings"](m_, P)
        cross(m_, P, pl)
        m_ = palette(m_, {**COMMON_FOLDS})
    return m_
