"""SMILE (ESA and the Chinese Academy of Sciences' Solar wind Magnetosphere Ionosphere Link Explorer, 2026-109A, NORAD 69123): a photo-matched
build, routed by catalogue number from site/js/data/familyroutes.js (models/highorbit-6, 2026-12-22).

Metres, the app's axes: +Z the payload module's top (the imagers' end), the wings along X, their cells +Y.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0): length 4.8 m, diameter 3.5 m, span 9.8 m, 2 300 kg, shape
'Box + 2 panels'. ESA (esa.int/smile; Wikipedia, SMILE (spacecraft)): a platform (propulsion and service module, CAS) under a payload module
(Airbus) carrying the Soft X-ray Imager (SXI), the UV aurora imager (UVI), the light ion analyser (LIA) and the magnetometer (MAG) on a boom.
PICTURES, LOOKED AT ONLY (nothing of them is in the file): ESA's labelled artist's impression (Wikimedia Commons,
File:Labelled_Smile_spacecraft_artist_impression.jpg, ESA): a wide gold-blanketed platform with the propellant tanks' bulges, a narrower gold
payload module with white radiators, the SXI's dark aperture at its top beside the UVI, a short MAG boom, two wings of three panels on
triangular yokes off the payload module; ESA's photograph of the joined spacecraft (File:Smile_spacecraft_is_complete_for_the_first_time_
ESA506849.jpg, ESA): the wide octagonal platform, four tanks round the central column, the square payload tower, the SXI's angled box and
its copper radiators.
WHAT IS OURS (ESTIMATED): the platform's 3.4 m across and 0.9 m height, the tanks' 1.1 m, the payload tower's 1.2 x 1.2 x 1.6 m, the SXI's
box, the panels' 1.0 m width, the boom's 2.5 m.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scifam import *  # noqa: F401,F403,E402

from geofam import wings as wing_pair  # noqa: E402

FILE_ID = "smile"
COPPER = "#B8702E"


def build(wings=True):
    m = sci_model(FILE_ID)
    # the payload tower, centred on the origin: gold walls, white radiators proud of two of them
    tx, ty, tz = 1.2, 1.2, 1.6
    m.add("payload-module", "foil", GOLD, lib.box((0, 0, 0), (tx, ty, tz), crinkle=0.03, seed=5, div=0.3))
    for sg in (-1, 1):
        pad(m, (0, sg * ty / 2, -0.1), (0, sg, 0), (1, 0, 0), 0.85, 1.1, 0.02, WHITE_OSR, "radiator", role="body")
    # the platform below: a wide eight-sided drum in gold blanket, the tanks' bulges on its top round the tower
    zp = -tz / 2 - 0.45
    drum(m, 8, 1.7 / math.cos(math.pi / 8), 0.9, zp, cells=(3, 2), cell=GOLD, frame=GOLD_D, top=GOLD_D, bottom=SILVER_FOIL, label="platform", role="foil")
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2
        m.add("tank", "foil", GOLD_L, lib.dome((1.05 * math.cos(a), 1.05 * math.sin(a), zp + 0.45 - 0.02), 0.55, axis=(0, 0, 1), nlat=5, nlon=16, height=0.7))
    m.add("adapter", "body", SILVER_D, lib.frustum((0, 0, zp - 0.43), (0, 0, zp - 0.8), 0.6, 0.6, 24, caps=False))
    m.add("adapter-ring", "body", GREY, lib.torus((0, 0, zp - 0.8), (0, 0, 1), 0.6, 0.03, 24, 6))
    for k in range(4):
        a = k * math.pi / 2
        thrusters(m, [((1.5 * math.cos(a), 1.5 * math.sin(a), zp - 0.47), (0.3 * math.cos(a), 0.3 * math.sin(a), -0.95))])
    # the SXI: an angled box at the tower's top, its dark aperture facing up and out, copper radiators either side
    zt = tz / 2
    m.add("sxi", "foil", GOLD_D, lib.box((0.15, -0.1, zt + 0.4), (0.7, 0.55, 0.8), faces="xXyYZ", crinkle=0.01, seed=7, div=0.25))
    m.add("sxi-aperture", "body", BLACK, lib.box((0.15, -0.1, zt + 0.81), (0.62, 0.47, 0.02), faces="Z"))
    for sg in (-1, 1):
        m.add("sxi-radiator", "body", COPPER, lib.box((0.15 + sg * 0.47, -0.1, zt + 0.35), (0.03, 0.5, 0.6)))
    # the UVI and its baffle
    m.add("uvi", "foil", SILVER_FOIL, lib.box((-0.35, 0.35, zt + 0.18), (0.35, 0.35, 0.36), faces="xXyYZ"))
    m.add("uvi-baffle", "body", BLACK, lib.frustum((-0.35, 0.35, zt + 0.36), (-0.35, 0.35, zt + 0.55), 0.09, 0.12, 12, caps=False))
    # the LIA on the platform's rim, the MAG boom off the tower's top corner
    m.add("lia", "body", GREY, lib.frustum((-1.45, -0.6, zp + 0.3), (-1.7, -0.7, zp + 0.3), 0.12, 0.12, 12))
    tipped_mast(m, (-tx / 2 + 0.05, -ty / 2 + 0.05, zt - 0.05), (-tx / 2 - 0.6, -ty / 2 - 0.9, zt + 2.0), 0.025, 0.06, label="mag-boom")
    m.add("star-tracker", "body", BLACK, lib.box((tx / 2 - 0.15, ty / 2 - 0.15, zt + 0.08), (0.16, 0.16, 0.16), faces="xXyYZ"))
    if wings:
        wing_pair(m, {"box": (tx, ty, tz), "span": 9.8, "panels": 3, "panel_w": 1.0, "yoke": 0.7, "cells": (3, 4), "wing_z": 0.2, "xbrace": True})
    return finish(m)
