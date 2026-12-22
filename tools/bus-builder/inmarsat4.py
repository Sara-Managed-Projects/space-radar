"""Inmarsat-4 F1, F2 and F3 (Astrium Eurostar E3000, 2005 to 2008): Inmarsat's L-band mobile craft with a 9 m mesh reflector and two long
wings, 45 m tip to tip. Routed by catalogue number from site/js/scene/realmodels.js (28628, 28899, 33278). A new builder of the redraw
lane (22 Dec 2026, the owner's licence rule): the file it replaces was made from a render on a source this repository no longer uses.

Metres, the app's axes: +Z the Earth deck (the body's long axis, the Earth end up), +X the wing axis (north-south), +Y east-west (the
side the cells face); the reflector stands on the -Y side.

WHAT IS PUBLISHED, AND USED AS THE SIZE: Astrium's 2005 press kit ('First Inmarsat-4 satellite ready for launch', as SpaceRef printed it):
'Main body dimensions: 7 x 2.9 x 2.3m', 'Solar array span: 45m', about 14 kW at the start of life, an unfurlable reflector of 'about 10
metres'; Northrop Grumman's Astro Aerospace: 'three 9-meter AstroMesh reflectors' (one a craft; the maker of the reflector wins, 9 m is
drawn); McDowell's GCAT (CC BY 4.0): 'Length 7.0, Diameter 2.9, Span 45.0' m, 'Box + 2 Pan + Dish', 5 959 kg (F1); the Eurostar E3000
bus (GCAT; Wikipedia 'Inmarsat-4').
NO PICTURE IS USED: no open picture of an Inmarsat-4 was found (Wikimedia Commons, NASA, searched 2026-12-22). THE LAYOUT IS OURS, the
usual one for a large-reflector L-band craft of this bus: the 9 m ring-truss reflector on a jointed boom off the -Y wall's Earth end,
tilted to look down at the Earth past a feed array of horns on that wall; gold walls and white radiators of the E3000 family
(tools/bus-builder/e3000.py); five panels a wing (the panel count and width are not published).
WHAT IS OURS (ESTIMATED): the reflector's place, tilt, 0.8 m truss and boom; the feed array of 6 x 5 horns; the panels' 1.8 m width and
five a wing (their length follows from the 45 m span); the deck's C-band horn and TT&C antennas; the engine and thrusters.
"""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "inmarsat-4"
SX, SY, SZ = 2.9, 2.3, 7.0
P = {"id": FILE_ID, "box": (SX, SY, SZ), "wall": GOLD, "tape": GOLD_D, "deck": GOLD_L, "aft": GOLD, "rad_tiles": (4, 9), "crinkle": 0.06}


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf = SZ / 2
    # the 9 m L-band reflector off the -Y wall's Earth end, looking down at the Earth and back at the feed array
    c = V(0.0, -SY / 2 - 5.2, zf + 1.6)
    n = unit(V(0.0, 0.55, -0.62))
    hub = mesh_reflector(m, "l-band-reflector", c, n, 9.0, up=(1, 0, 0), kind="ring", ribs=20, truss_h=0.8, seg=28, mesh="#C7A14E", mesh_back="#9C7A35", frame="#D9C27A")
    boom(m, [(0.0, -SY / 2 + 0.002, zf - 0.6), (0.0, -SY / 2 - 0.9, zf + 0.4), hub], r=0.06)
    # the L-band feed array on the -Y wall near the Earth end, facing the reflector
    horn_array(m, "l-band-feed", (0.0, -SY / 2 - 0.002, zf - 1.6), unit((0, -0.85, 0.52)), (1, 0, 0), 5, 6, 0.36, 0.15, 0.32, plate_col=GOLD_D, horn_col=WHITE)
    # the Earth deck: a C-band horn and two TT&C antennas
    m.add("c-band-horn", "body", WHITE, lib.frustum((0.6, 0.4, zf + 0.002), (0.6, 0.4, zf + 0.5), 0.12, 0.22, 14, caps=False))
    m.add("c-band-horn-mouth", "body", BLACK, lib.disc((0.6, 0.4, zf + 0.502), (0, 0, 1), 0.2, 14))
    for x in (-1.0, -0.6):
        m.add("ttc-mast", "body", SILVER_D, lib.rod((x, 0.7, zf + 0.002), (x, 0.7, zf + 0.55), 0.025, 6))
        m.add("ttc-antenna", "body", WHITE, lib.frustum((x, 0.7, zf + 0.55), (x, 0.7, zf + 0.75), 0.07, 0.02, 10))
    aft(m, {"box": (SX, SY, SZ), "ring": 0.7})
    if wings:
        wing_set(m, SX, 45.0, 5, 1.8, kind="a", yoke=1.6, cells=(5, 6), cell_col=CELL)
    return palette(m, {**COMMON_FOLDS})

