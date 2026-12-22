"""SkyTerra 1 (Boeing 702 Geomobile, 2010): Ligado's L-band mobile satellite with its 22 m reflector, routed by catalogue number from
site/js/data/familyroutes.js, drawn in models/highorbit-7 (2026-12-22) as an ILLUSTRATIVE FORM (`made: form`): no picture of SkyTerra 1 itself was found on a source
this project may use, so it is drawn as the kind of thing a Geomobile is.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): S37218 'HS-GEM', 5 360 kg, 'Span' 41 m, shape 'Box + Dish + 2 Pan'.
Wikipedia (SkyTerra): an L-band antenna 22 m in diameter. Boeing (news release, 15 November 2010): the 22 m L-band reflector, developed by Harris.
WHAT IS A FORM, NOT A PICTURE: a 702 box in white and silver with a dark lower band, a 22 m gold mesh umbrella reflector held high above the deck on a boom, a feed
array, a Ku dish, two wings of five panels. The card says the shape is illustrative.
WHAT IS OURS (ESTIMATED): the box's 2.6 x 2.8 x 3.6 m, the boom's path, the umbrella's 18 ribs, the 2.6 m panel width, the Ku dish.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "skyterra-1"
SX, SY, SZ = 2.6, 2.8, 3.6
P = {"id": FILE_ID, "box": (SX, SY, SZ), "wall": "#DDE0E4", "tape": "#9EA5AF", "deck": "#C9CDD3", "aft": "#C9CDD3",
     "rad_tiles": (4, 6), "rad": "#E7EAEE", "rad_seam": "#A9B0BA", "crinkle": 0.03, "band": (0.45, BLANKET_BLACK, "#4A4E57")}


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf = SZ / 2
    # the 22 m mesh: held above the deck and out past the west wall, looking down toward the Earth deck's side
    c = V(0.0, -9.0, zf + 9.5)
    n = unit(V(0.0, 0.55, -0.35))
    hub = mesh_reflector(m, "l-band-reflector", c, n, 22.0, up=(1, 0, 0), kind="umbrella", ribs=18, mesh="#D7AE4E", mesh_back="#A9822F", frame="#5A5F68")
    boom(m, [(0.0, -SY / 2 + 0.3, zf + 0.002), (0.0, -SY / 2 - 0.6, zf + 2.6), hub], r=0.07)
    # the feed array on the deck under the reflector, and a Ku dish on the east corner
    horn_array(m, "l-band-feed", (0.0, -0.4, zf), unit((0, -0.5, 0.86)), (1, 0, 0), 4, 4, 0.3, 0.12, 0.3, plate_col=SILVER_D, horn_col=WHITE)
    odish(m, "ku-dish", (0.6, SY / 2 + 0.45, zf + 0.3), unit((0, 0.4, 0.92)), 0.9, 0.9, arm_from=(0.6, SY / 2 - 0.05, zf - 0.3), front=WHITE, depth=0.18)
    omni(m, (-0.9, 1.0, zf), (0, 0, 1), 0.5)
    aft(m, {"box": (SX, SY, SZ), "ring": 0.7})
    if wings:
        wing_set(m, SX, 41.0, 5, 2.6, kind="a", yoke=1.6, cells=(5, 6), cell_col="#2448A0")
    return palette(m, {**COMMON_FOLDS})
