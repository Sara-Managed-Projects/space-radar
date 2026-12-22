"""Shijian-20 (SJ-20), CAST's first flight of the DFH-5 bus, launched on the second Long March 5 to fly in 2019.

Metres, the app's axes: +Z the Earth deck with its dishes, the wings along X, the cells to +Y.

PUBLISHED: bus DFH-5, maker CAST, more than 8,000 kg, ion engines (Gunter's Space Page sj-20, 'Configuration: DFH-5 Bus'); McDowell's
GCAT (CC BY 4.0, S44910): 7,600 kg, 7.0 m long, 3.0 m across, 38 m over the wings, 'Box+ 2 pan'.
READ OFF PICTURES, LOOKED AT ONLY: the render of SJ-20 on Gunter's Space Page sj-20 (sj-20__1, CCTV, copyright held by its owner) and the
render of the DFH-5 bus on Gunter's Space Page (dfh-5__1, CAST), which agree on the wings: a tall box in copper-gold blanket with a darker
red-brown wall; on the Earth deck two white dishes and a smaller one; each wing a long arm, then four panels in line with two more hinged
off the sides of the third, a cross.
OURS (not published): the box's 2.9 x 3.0 x 5.6 m (inside GCAT's 7.0 m with the adapter and deck antennas), every panel's 3.0 x 3.87 m (the
length from the 38 m span), the dishes' sizes and places, the radiator tiling, the ion thrusters' places.
"""
import cn_geokit as k
from cn_geokit import V, palette, FOLDS

FILE_ID = "shijian-20"
SX, SY, SZ = 2.9, 3.0, 5.6
SPAN = 38.0
COPPER = "#C27A34"
COPPER_D = "#9A4E2A"


def build():
    m = k.Model(FILE_ID)
    zf = SZ / 2
    k.bus(m, SX, SY, SZ, foil=COPPER, patch=(k.GOLD, COPPER_D), seed=51, rad_tiles=(6, 12), engine_r=(0.1, 0.38, 0.9), ring=0.75)
    k.deck(m, SX, SY, SZ, foil=k.GOLD, omnis=((-1.1, 1.2), (1.1, -1.2)), sensor=(0.0, 1.2))
    m.add("deck-tower", "foil", COPPER_D, k.lib.box((0.0, 0.0, zf + 0.4), (1.6, 1.4, 0.8), crinkle=0.02, seed=5, div=0.3))
    k.small_dish(m, "deck-dish", (-0.4, -0.35, zf + 0.8), (-0.3, -0.2, 1), 0.6, post=0.25)
    k.small_dish(m, "deck-dish", (0.45, 0.35, zf + 0.8), (0.3, 0.2, 1), 0.55, post=0.25)
    k.small_dish(m, "deck-dish", (0.9, -0.9, zf), (0.2, -0.3, 1), 0.3, post=0.35)
    # the ion thrusters on the aft corners (Gunter: LIPS-300)
    for sx in (-1, 1):
        p = V(sx * (SX / 2 - 0.35), 0.0, -zf - 0.05)
        m.add("ion-thruster", "body", k.GREY, k.frustum(p, p + V(0, 0, -0.18), 0.17, 0.17, 16, caps=False))
        m.add("ion-grid", "body", k.BLACK, k.disc(p + V(0, 0, -0.18), (0, 0, -1), 0.17, 16))
    pl, pw = 3.87, 3.0
    for sgn in (-1, 1):
        k.cross_wing(m, sgn, sgn * (SX / 2 + 0.05), 4, pl, pw, (6, 7), at=2, yoke=1.4, sada=0.4)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
