"""Inmarsat-3 (Lockheed Martin Astro Space AS-4000 bus, Matra Marconi payload): the four Inmarsat-3 satellites still in the catalogue (F1, F2, F3, F5),
routed by catalogue number from site/js/data/familyroutes.js, drawn in models/highorbit (2026-12-22) TO THE MAKER'S PUBLISHED RENDER.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 7.6 m with the antennas, 'Diameter' 2.1 m, 'Span' 20.7 m,
shape 'Box + 2 Pan', bus 'AS4000'. Gunter's Space Page (Inmarsat-3 F1-F5): 2 068 kg, 'AS-4000', a global beam and up to seven spot beams, L-band transponders
and a C-band uplink, two deployable arrays.
THE PICTURES, LOOKED AT ONLY (nothing of them is in the file): Lockheed Martin's render of Inmarsat-3 on Gunter's Space Page (space.skyrocket.de/doc_sdat/inmarsat-3.htm)
and NASA's drawing of an Inmarsat-3 (Wikimedia Commons, File:Inmarsat-3 crop.jpg, public domain). They show: a gold-blanketed box that is nearly a cube, one LARGE
WHITE REFLECTOR low on the west side with its feed cluster on the deck's edge, a SMALLER WHITE DISH raised on the deck's east corner, and two long wings of three
panels each on a single long boom.
WHAT IS OURS (ESTIMATED): the box's 2.0 x 2.1 x 2.0 m, the reflectors' 2.7 m and 1.5 m, the feed array's 3 x 4 cups, the 1.7 m panel width, the boom's 1.6 m.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "inmarsat-3"
SX, SY, SZ = 2.0, 2.1, 2.0
P = {
    "id": FILE_ID, "box": (SX, SY, SZ), "wall": GOLD, "tape": GOLD_D, "deck": GOLD_L, "aft": GOLD,
    "rad_tiles": (5, 5), "rad": "#D9D2BE", "rad_seam": "#9C7E3E", "crinkle": 0.04,
}


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf = SZ / 2
    # the L-band feed array: a plate of white cups on the deck's west edge, looking into the big reflector
    horn_array(m, "l-band-feed", (0.0, -0.55, zf), unit((0, -0.55, 0.83)), (1, 0, 0), 3, 4, 0.24, 0.1, 0.22, plate_col=GOLD_D, horn_col=WHITE)
    # the large white L-band reflector, low off the west wall, facing up and out toward the feed
    odish(m, "l-band-reflector", (0.0, -SY / 2 - 1.25, -0.25), unit((0, 0.45, 0.89)), 1.35, 1.35, arm_from=(0.0, -SY / 2 - 0.02, -0.6), front=WHITE, back="#C9CDD3",
          depth=0.32, ribs=10)
    m.add("l-band-strut", "body", GREY, lib.rod((0.6, -SY / 2 - 0.02, -0.8), (0.55, -SY / 2 - 0.9, -0.45), 0.02, 5))
    m.add("l-band-strut", "body", GREY, lib.rod((-0.6, -SY / 2 - 0.02, -0.8), (-0.55, -SY / 2 - 0.9, -0.45), 0.02, 5))
    # the smaller white dish raised on the deck's east corner, on a gold pedestal
    m.add("dish-pedestal", "foil", GOLD_D, lib.frustum((0.35, 0.65, zf + 0.002), (0.35, 0.65, zf + 0.45), 0.16, 0.11, 10, caps=False))
    odish(m, "c-band-dish", (0.35, 0.95, zf + 0.75), unit((0, 0.35, 0.94)), 0.75, 0.75, arm_from=(0.35, 0.65, zf + 0.45), front=WHITE, back="#C9CDD3", depth=0.15)
    # the global horn and the omnis on the deck
    m.add("global-horn", "body", WHITE, lib.frustum((-0.6, 0.45, zf + 0.002), (-0.6, 0.45, zf + 0.55), 0.09, 0.2, 14, caps=False))
    m.add("global-horn-mouth", "body", BLACK, lib.disc((-0.6, 0.45, zf + 0.546), (0, 0, 1), 0.18, 14))
    omni(m, (0.7, -0.85, zf), (0, 0, 1), 0.45)
    omni(m, (-0.75, 0.85, zf), (0, 0, 1), 0.45)
    m.add("earth-sensor", "body", BLACK, lib.box((-0.15, 0.85, zf + 0.08), (0.2, 0.2, 0.16), faces="xXyYZ"))
    aft(m, {"box": (SX, SY, SZ), "ring": 0.55})
    if wings:
        wing_set(m, SX, 20.7, 3, 1.7, kind="boom", yoke=1.6, cells=(4, 6), cell_col="#3A4F9A")
    return palette(m, {**COMMON_FOLDS})
