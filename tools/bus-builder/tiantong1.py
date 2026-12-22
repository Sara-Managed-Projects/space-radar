"""Tiantong-1 (CAST DFH-4, 2016 to 2021): China's three S-band mobile satellites, routed by catalogue number from site/js/data/familyroutes.js, drawn in
models/highorbit-7 (2026-12-22) as an ILLUSTRATIVE FORM (`made: form`): no picture of the deployed satellite was found to build to.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): S41725, S46916, S47321 'DFH-4', 5 200 kg, 'Length' 5.0 m,
'Diameter' 2.5 m, 'Span' 30 m, 'Box + 2 Pan'. registry/geo-buses.yaml (stand-in rows): a large unfurlable S-band reflector, which the DFH-4 file does not draw.
WHAT IS A FORM, NOT A PICTURE: the DFH-4 box in gold, ONE LARGE GOLD UMBRELLA REFLECTOR on a boom off the east wall with its feed array on the deck, two wings
of three panels. The card says the shape is illustrative.
WHAT IS OURS (ESTIMATED): the reflector's 12 m (no published size was found), the box's 2.4 x 2.4 x 3.6 m, the 2.4 m panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "tiantong-1"
SX, SY, SZ = 2.4, 2.4, 3.6
P = {"id": FILE_ID, "box": (SX, SY, SZ), "wall": GOLD, "tape": BLANKET_BLACK, "deck": GOLD_L, "aft": GOLD, "rad_tiles": (4, 6), "crinkle": 0.04}


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf = SZ / 2
    c = V(0.0, SY / 2 + 6.5, zf + 2.5)
    n = unit(V(0.0, -0.5, 0.86))
    hub = mesh_reflector(m, "s-band-reflector", c, n, 12.0, up=(1, 0, 0), kind="umbrella", ribs=12, mesh="#D9B85A", mesh_back="#A88A3A", frame="#5A5F68")
    boom(m, [(0.0, SY / 2 - 0.1, zf - 0.6), (0.0, SY / 2 + 2.0, zf - 0.8), hub], r=0.06)
    horn_array(m, "s-band-feed", (0.0, 0.5, zf), unit((0, 0.6, 0.8)), (1, 0, 0), 3, 3, 0.3, 0.12, 0.3, plate_col=GOLD_D, horn_col=WHITE)
    omni(m, (-0.8, -0.8, zf), (0, 0, 1), 0.5)
    aft(m, {"box": (SX, SY, SZ), "ring": 0.65})
    if wings:
        wing_set(m, SX, 30.0, 3, 2.4, kind="v", yoke=1.2, cells=(5, 6))
    return palette(m, {**COMMON_FOLDS})
