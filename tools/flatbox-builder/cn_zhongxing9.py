"""Zhongxing-9 (ChinaSat 9, 2008), China Satcom's Ku-band direct-to-home broadcast satellite, built by Thales Alenia Space on the
Spacebus 4000 bus: drawn as A Spacebus 4000 Ku broadcast satellite, the kind of thing and not this exact one, for no picture of
the craft itself was found that this project may follow.

Metres, the app's axes: +Z the Earth deck, the wings along X (north and south), the cells to +Y; east and west walls on +-Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0, S33051): maker Thales, bus 'Spacebus 4000C1', 4,466 kg, 5.0 m long, 2.5 m across, 30 m over the
wings, 'Box + 2 Pan'. Wikipedia (CC BY-SA): ChinaSat 9, direct-to-home broadcasting, about 4,500 kg, Ku-band transponders.
OURS (not published; no picture followed): the box's 2.0 x 2.3 x 4.0 m inside GCAT's 5.0 m; the bus family's layout as a Ku
broadcaster carries it -- one deployed reflector off each of the east and west walls with its feed cluster, a small deck
reflector on a tower, OSR radiators north and south, straight wings of four panels to GCAT's 30 m; every size and place.
"""
import cn_geokit as k
from cn_geokit import V, palette, FOLDS

FILE_ID = "zhongxing-9"
SX, SY, SZ = 2.0, 2.3, 4.0
SPAN = 30.0
OSR_BLUE = "#AFC3D6"


def build():
    m = k.Model(FILE_ID)
    zf = SZ / 2
    k.blanket_box(m, SX, SY, SZ, k.GOLD_L, patch=(k.GOLD, k.GOLD_D), seed=143, seams=(3, 6), rails=False)
    k.radiators(m, SX, SY, SZ, face=OSR_BLUE, tiles=(4, 9))
    k.aft_light(m, SX, SY, SZ, engine_r=(0.08, 0.3, 0.7), ring=0.55)
    k.earth_deck(m, SX, SY, SZ, k.GOLD_L, horns=((-0.4, 0.55, 2, 2),), omnis=((-0.7, -0.9), (0.7, -0.9)), sensor=(0.4, -0.9))
    # a small deck reflector on a low tower, looking down and a little west
    m.add("deck-tower", "foil", k.GOLD_D, k.lib.box((0.3, -0.3, zf + 0.3), (0.8, 0.7, 0.6), crinkle=0.02, seed=11, div=0.25))
    k.small_dish(m, "deck-dish", (0.3, -0.35, zf + 0.6), (0, -0.3, 1), 0.55, post=0.15)
    # the two broadcast reflectors, one off each wall, about level, with their feed clusters
    k.gp.side_reflector(m, "reflector", 1, SY, SZ, 0.0, 1.45, zf - 0.6, 2.3, 22, feed=(2, 3))
    k.gp.side_reflector(m, "reflector", -1, SY, SZ, 0.0, 1.45, zf - 0.7, 2.3, 22, feed=(2, 3))
    k.wings(m, SX, SPAN, 4, 2.3, (6, 9), yoke=1.1, sada=0.4)
    k.open_arm_ends(m)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
