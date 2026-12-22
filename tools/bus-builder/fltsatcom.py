"""FLTSATCOM 8 (USA 46, 1989-077A, NORAD 20253), the last catalogued US Navy Fleet Satellite Communications satellite (TRW): a
photo-matched build, routed by catalogue number from site/js/data/familyroutes.js (models/highorbit-6, 2026-12-22).

Metres, the app's axes: +Z the Earth end (the reflector and the helices), the wings along X, their cells +Y.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0): length 1.3 m, diameter 2.4 m, span 13.2 m, 957 kg, bus 'FLTSATCOM',
shape 'Hex Cyl + Dish + 2 Pan'. Wikipedia (Fleet Satellite Communications System): "a UHF transmit antenna reflector 4.9 m in diameter".
PICTURES, LOOKED AT ONLY (nothing of them is in the file): the rendering of a FLTSATCOM satellite (Wikimedia Commons, File:FLTSATCOM_new.jpg):
a hexagonal body of two modules in weathered silver blanket, the ribbed 4.9 m umbrella reflector at the Earth end round a dark end plate,
the long UHF receive helix out of its centre and a second helix with a cage tip beside it, the apogee motor's cone at the far end, two wings
of three panels on Y-shaped yokes.
WHAT IS OURS (ESTIMATED): the modules' split, the reflector's 0.5 m depth and 16 ribs, the helices' 3.6 m and 2.8 m and their pitch, the
motor cone, the panels' 1.6 m width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scifam import *  # noqa: F401,F403,E402

from geofam import wings as wing_pair  # noqa: E402

FILE_ID = "fltsatcom"
WEATHER = "#B5AEA3"
WEATHER_D = "#8E7A66"
MESH = "#959BA4"


def build(wings=True):
    m = sci_model(FILE_ID)
    r = 1.2
    # two hexagonal modules round a 4 cm belt: weathered silver blanket fields and their seams
    drum(m, 6, r, 0.63, -0.335, cells=(2, 2), cell=WEATHER, frame=WEATHER_D, top=WEATHER_D, bottom=SILVER_FOIL, label="spacecraft-module", role="foil")
    drum(m, 6, r, 0.63, 0.335, cells=(2, 2), cell=WEATHER, frame=WEATHER_D, top=BLACK, bottom=WEATHER_D, label="payload-module", role="foil")
    m.add("belt", "body", GREY, lib.frustum((0, 0, -0.025), (0, 0, 0.025), r - 0.05, r - 0.05, 6, caps=False))
    zt = 0.65
    # the 4.9 m UHF transmit reflector, ribbed, round the end plate
    dish(m, "uhf-reflector", (0, 0, zt + 0.06), (0, 0, 1), 4.9, (0, 0, zt - 0.05), ribs=16, front=MESH, back="#B7BCC3", drop_hub=True)
    # the UHF receive helix out of the centre, and the second helix with its cage tip
    m.add("helix-mast", "body", WHITE, lib.frustum((0, 0, zt - 0.02), (0, 0, zt + 3.6), 0.09, 0.07, 10))
    helix(m, (0, 0, zt + 0.25), (0, 0, zt + 3.55), 0.16, 14, r=0.011, seg=7, label="uhf-helix")
    m.add("helix2-mast", "body", WHITE, lib.frustum((0.75, 0.35, zt - 0.02), (0.75, 0.35, zt + 2.8), 0.08, 0.06, 10))
    helix(m, (0.75, 0.35, zt + 0.6), (0.75, 0.35, zt + 2.6), 0.13, 9, r=0.01, seg=7, label="helix2")
    for k in range(6):
        a = math.pi * k / 3
        m.add("helix2-cage", "body", GOLD, lib.rod((0.75, 0.35, zt + 2.6), (0.75 + 0.2 * math.cos(a), 0.35 + 0.2 * math.sin(a), zt + 2.95), 0.01, 4))
    m.add("helix2-cage-ring", "body", GOLD, lib.torus((0.75, 0.35, zt + 2.95), (0, 0, 1), 0.2, 0.01, 14, 4))
    # the apogee motor's cone at the far end
    m.add("motor-cone", "body", SILVER_FOIL, lib.frustum((0, 0, -zt + 0.02), (0, 0, -zt - 0.55), 0.5, 0.75, 24, caps=False))
    m.add("motor-throat", "body", BLACK, lib.disc((0, 0, -zt - 0.05), (0, 0, -1), 0.45, 24))
    if wings:
        wing_pair(m, {"box": (2.08, 2.4, 1.3), "span": 13.2, "panels": 3, "panel_w": 1.6, "yoke": 0.8, "cells": (4, 4), "wing_z": -0.3})
    return finish(m)
