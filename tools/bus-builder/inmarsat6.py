"""Inmarsat-6 F1 (Airbus Eurostar E3000eOR, 2021): Inmarsat's L- and Ka-band satellite with its 9 m L-band reflector, routed by catalogue number from
site/js/data/familyroutes.js, drawn in models/highorbit-7 (2026-12-22) TO THE MAKER'S PUBLISHED RENDER.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): S50319 'Eurostar 3000EOR', 5 470 kg, 'Length' 9.0 m, 'Span' 47 m,
shape 'Box+dish+2 pan'. Airbus (press release, November 2021): a large 9 m aperture L-band antenna and nine multibeam Ka-band antennas. Wikipedia (Inmarsat-6 F1).
THE PICTURE, LOOKED AT ONLY (nothing of it is in the file): Airbus's illustration of Inmarsat-6 F1 deployed (Spaceflight Now, 22 December 2021, credit Airbus). It
shows: the 9 m GOLD MESH inside a DEEP RING TRUSS of zig-zag bays, held above the box on a boom; a box in CRINKLED GOLD with a white radiator; a CLUSTER OF
WHITE Ka-band DISHES hanging off the box's lower end; two very long wings of six pale blue-grey panels.
WHAT IS OURS (ESTIMATED): the box's 2.4 x 2.8 x 4.5 m, the truss's 0.9 m depth and 20 bays, the boom, the Ka dishes' 0.8 m in a 3 x 3 cluster, the 2.5 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "inmarsat-6"
SX, SY, SZ = 2.4, 2.8, 4.5
P = {"id": FILE_ID, "box": (SX, SY, SZ), "wall": GOLD, "tape": GOLD_D, "deck": GOLD_L, "aft": GOLD,
     "rad_tiles": (4, 7), "crinkle": 0.06}


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf = SZ / 2
    c = V(0.0, -2.5, zf + 6.0)
    n = unit(V(0.0, 0.45, -0.5))
    hub = mesh_reflector(m, "l-band-reflector", c, n, 9.0, up=(1, 0, 0), kind="ring", ribs=20, truss_h=0.9, seg=28, mesh="#C7A14E", mesh_back="#9C7A35", frame="#D9C27A")
    boom(m, [(0.0, -SY / 2 + 0.3, zf + 0.002), (0.0, -SY / 2 - 0.4, zf + 1.8), hub], r=0.06)
    horn_array(m, "l-band-feed", (0.0, -0.5, zf), unit((0, -0.4, 0.92)), (1, 0, 0), 4, 4, 0.28, 0.11, 0.28, plate_col=GOLD_D, horn_col=WHITE)
    # the nine Ka-band multibeam dishes: a cluster off the east wall's lower end
    for i in range(3):
        for j in range(3):
            x, z = (i - 1) * 0.85, -zf + 0.55 + j * 0.85
            y0 = SY / 2 + 0.002
            odish(m, "ka-dish", (x, y0 + 0.55 + 0.1 * j, z), unit((0, 0.55, 0.83)), 0.38, 0.38, arm_from=(x, y0, z - 0.1), front=WHITE, depth=0.08, ribs=4, seg=14)
    aft(m, {"box": (SX, SY, SZ), "ring": 0.7})
    if wings:
        wing_set(m, SX, 47.0, 6, 2.5, kind="a", yoke=1.8, cells=(5, 6), cell_col="#6F82A8", frame="#B7C0CC")
    return palette(m, {**COMMON_FOLDS})
