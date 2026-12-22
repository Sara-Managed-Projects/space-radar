"""Zhongxing-9 (ChinaSat 9), the Spacebus-4000C2 direct-broadcast satellite Alcatel Alenia Space built for China, launched in 2008.

Metres, the app's axes: +Z the Earth deck, the wings along X, the cells to +Y.

WHY ITS OWN FILE: registry/geo-buses.yaml holds the Spacebus 4000C members because their renders disagree on the wing (cross-shaped on some,
straight on others) and no source says which a given satellite flies. ZX-9's own render settles it for ZX-9: cross-shaped. ZX-12's page shows
another satellite's render (APStar-7), so ZX-12 stays held.
PUBLISHED: maker Alcatel Alenia Space, 'Configuration: Spacebus-4000C2', 22 Ku-band transponders, 4,500 kg (Gunter's Space Page zx-9);
McDowell's GCAT (CC BY 4.0, S33051): maker THALES, bus 'Spacebus 4000C1', 4,466 kg, 5.0 m long, 2.5 m across, 30 m over the wings, 'Box + 2 Pan'.
READ OFF PICTURES, LOOKED AT ONLY: the render of ZX-9 on Gunter's Space Page zx-9 (zx-9__2, the maker's, copyright held by its owner): a tall
narrow box, gold blanket on the east and west walls, pale blue-silver radiators north and south; one white reflector on the Earth deck
tilted east, one off the east wall and one low on the west wall; each wing four panels in line with two more hinged off the sides of the
second, a cross.
OURS (not published): the box's 2.0 x 2.3 x 4.0 m inside GCAT's 5.0 m, the reflectors' 2.0 to 2.4 m and their places, the panels' 2.4 x 3.15 m
(the length from the 30 m span), the deck's horns and omnis.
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
    k.blanket_box(m, SX, SY, SZ, k.GOLD, patch=(k.GOLD_L, k.GOLD_D), seed=141, seams=(3, 5), rails=False)
    k.radiators(m, SX, SY, SZ, face=OSR_BLUE, tiles=(5, 10))
    k.aft_light(m, SX, SY, SZ, engine_r=(0.08, 0.3, 0.7), ring=0.55)
    k.earth_deck(m, SX, SY, SZ, k.GOLD, horns=((0.45, -0.6, 2, 2),), omnis=((-0.7, -0.9), (0.7, -0.9)), sensor=(0.0, -0.95))
    # the deck reflector, tilted east, on a tower
    m.add("deck-tower", "foil", k.GOLD_D, k.lib.box((0.0, 0.2, zf + 0.4), (0.9, 0.8, 0.8), crinkle=0.02, seed=9, div=0.25))
    k.gp.reflector(m, "deck-reflector", (0.0, 0.5, zf + 1.1), (0, 0.45, 0.89), 1.0, 1.0, 0.2, up=(1, 0, 0), arm_from=(0.0, 0.3, zf + 0.8), feed=False, ribs=8)
    # the east reflector high on the wall, the west one low, each with its feed cluster
    k.gp.side_reflector(m, "reflector", 1, SY, SZ, 0.0, 1.5, zf - 0.3, 2.4, 25, feed=(2, 3))
    k.gp.side_reflector(m, "reflector", -1, SY, SZ, 0.0, 1.4, -0.4, 2.2, 30, feed=(2, 2), feed_z=-zf + 0.6)
    pl = round(((SPAN - SX) / 2 - 0.05 - 0.4 - 1.0 - 3 * 0.07) / 4, 2)
    for sgn in (-1, 1):
        k.cross_wing(m, sgn, sgn * (SX / 2 + 0.05), 4, pl, 2.4, (5, 7), at=1, yoke=1.0, sada=0.4)
    k.open_arm_ends(m)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
