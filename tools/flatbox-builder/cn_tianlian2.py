"""Tianlian 2 (TL-2 01 to 06), CAST's second-generation data-relay satellites on the DFH-4 bus.

Metres, the app's axes: +Z the Earth deck, the wings along X (north-south), the cells to +Y, the two relay antennas off the east and west walls.

PUBLISHED: bus DFH-4, maker CAST (en.wikipedia.org Tianlian, CC BY-SA 4.0); McDowell's GCAT (CC BY 4.0, S44076, S50005, S53100, S63361,
S63662: maker CAST, bus DFH-4): 5,000 kg, 6.0 m long, 2.5 m across, 20 m over
the wings, 'Box + 2 Pan + Dish'. The DFH-4 box (the repository's bus-dfh-4, tools/bus-builder/dfh4.py): 2.4 x 2.5 x 3.6 m.
READ OFF PICTURES, LOOKED AT ONLY: CAST's renders of Tianlian 2 and Tianlian 1 in orbit (cast.cn/news/7442, 13 Jul 2022, all rights
reserved; read 2026-12-22): a tall box in gold blanket, two wings of two wide panels each on long yokes, large white relay dishes (the
Tianlian 2 render shows them deployed, one on a boom below the body and one above and behind it; this build keeps one off each wall);
CAST's renders of the DFH-4 (as in tools/bus-builder/dfh4.py) for the bus: white radiators north and south, the crossing struts at the wing root.
OURS (not published): the relay antennas' places (one off each wall, not where CAST's render puts them), their 3.0 m and their gimballed
booms; the panels' 2.6 m width (the length follows from the 20 m span);
the deck's dish and horns and their places. The card says the details are estimated.
"""
import cn_geokit as k
from cn_geokit import V, palette, FOLDS, GOLD

FILE_ID = "tianlian-2"
SX, SY, SZ = 2.4, 2.5, 3.6
SPAN = 20.0


def build():
    m = k.Model(FILE_ID)
    zf = SZ / 2
    k.bus(m, SX, SY, SZ, foil=GOLD, seed=41, rad_tiles=(6, 9), engine_r=(0.09, 0.34, 0.8), ring=0.6)
    k.deck(m, SX, SY, SZ, omnis=((-0.9, 0.95), (0.9, -0.95)), sensor=(0.0, 0.95))
    m.add("deck-tower", "foil", k.GOLD_D, k.lib.box((0.0, -0.2, zf + 0.35), (0.9, 0.8, 0.7), crinkle=0.02, seed=9, div=0.25))
    k.small_dish(m, "link-dish", (0.0, -0.2, zf + 0.7), (0, -0.25, 1), 0.45, post=0.2)
    # the two relay antennas: a boom from the Earth end of each of the east and west walls, a gimbal, a large white dish
    for sgn in (-1, 1):
        root = V(0.0, sgn * (SY / 2 + 0.05), zf - 0.35)
        elbow = V(0.0, sgn * (SY / 2 + 1.0), zf + 0.25)
        m.add("relay-boom", "body", k.SILVER_D, k.merge([k.rod(root, elbow, 0.06, 8), k.rod(root + V(0, 0, -0.8), elbow, 0.04, 6)]))
        m.add("relay-hinge", "body", k.GREY, k.box(root, (0.3, 0.14, 0.3)))
        k.relay_dish(m, "relay-dish", elbow + V(0, 0, -0.2), (0.0, sgn * 0.35, 1.0), 1.5, 0.36, mast=0.2)
    k.wings(m, SX, SPAN, 2, 2.6, (8, 10), yoke=1.6, sada=0.4, xbrace=True)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
