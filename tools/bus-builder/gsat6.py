"""GSAT-6 (ISRO I-2K, 2015): India's S-band mobile satellite with ISRO's 6 m unfurlable antenna, routed by catalogue number from site/js/data/familyroutes.js,
drawn in models/highorbit-7 (2026-12-22) TO THE MAKER'S PUBLISHED PHOTOGRAPHS AND FIGURES.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: ISRO (GSAT-6 page): 2 117 kg, I-2K, overall size 2.1 x 2.5 x 4.1 m, one 0.8 m fixed antenna and one 6 m unfurlable antenna,
'sieve shaped', the largest ISRO has made. GCAT (CC BY 4.0): S40880 'I2K', 'Length' 3.6 m, 'Span' 9.5 m.
THE PICTURES, LOOKED AT ONLY (nothing of them is in the file): ISRO's GSLV-D6 / GSAT-6 gallery (isro.gov.in/GSLVD6_Gallery.html), the clean-room photograph. It
shows: a tall box in CRINKLED GOLD KAPTON with dark radiator strips, the folded antenna as a long dark bundle up one wall, a small box on the deck, and wings of TWO
SQUARE dark panels on a short yoke.
WHAT IS OURS (ESTIMATED): the deployed antenna's 12 ribs and its boom, the 0.8 m dish's place, the 1.9 m panels.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "gsat-6"
SX, SY, SZ = 2.1, 2.5, 3.0
P = {"id": FILE_ID, "box": (SX, SY, SZ), "wall": "#D7B23E", "tape": "#A5832A", "deck": "#E0C25C", "aft": "#D7B23E",
     "rad_tiles": (3, 6), "rad": "#3A3E47", "rad_seam": "#5C626C", "crinkle": 0.06}


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf = SZ / 2
    c = V(0.0, SY / 2 + 3.4, zf + 0.9)
    n = unit(V(0.0, -0.5, 0.86))
    hub = mesh_reflector(m, "s-band-reflector", c, n, 6.0, up=(1, 0, 0), kind="umbrella", ribs=12, mesh="#D9B85A", mesh_back="#A88A3A", frame="#4A4E57")
    boom(m, [(0.0, SY / 2 - 0.1, zf - 0.8), (0.0, SY / 2 + 1.0, zf - 0.6), hub], r=0.05)
    horn_array(m, "s-band-feed", (0.0, 0.55, zf), unit((0, 0.6, 0.8)), (1, 0, 0), 2, 3, 0.3, 0.12, 0.3, plate_col=GOLD_D, horn_col=WHITE)
    m.add("deck-unit", "foil", "#D99AB8", lib.box((-0.45, -0.5, zf + 0.25), (0.6, 0.7, 0.5), crinkle=0.02, seed=5, div=0.25, faces="xXyYZ"))
    odish(m, "c-band-dish", (0.4, -SY / 2 - 0.4, zf - 0.2), unit((0, -0.4, 0.92)), 0.4, 0.4, arm_from=(0.4, -SY / 2 - 0.02, zf - 0.6), front=WHITE, depth=0.09)
    aft(m, {"box": (SX, SY, SZ), "ring": 0.6})
    if wings:
        wing_set(m, SX, 9.5, 2, 1.9, kind="v", yoke=0.6, cells=(5, 5), cell_col="#2A2F52", frame="#6E5A3C")
    return palette(m, {**COMMON_FOLDS})
