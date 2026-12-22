"""Tianlian 1 (TL-1 04 and 05 of the catalogue; 01 to 03 are retired), CAST's first-generation data-relay satellites on the DFH-3 bus.

Metres, the app's axes: +Z the Earth face with the big relay antenna, the wings along X, the cells to +Y.

PUBLISHED: bus DFH-3, maker CAST, two deployable arrays (Gunter's Space Page tl-1, 'Configuration: DFH-3 Bus'); McDowell's GCAT (CC BY 4.0,
S41869 and S49011): 2,500 kg, 6.0 m long (the stowed stack), 1.7 m across, 18.1 m over the wings, 'Box + 2 Pan + Dish'.
READ OFF PICTURES, LOOKED AT ONLY: the two renders on Gunter's Space Page tl-1 (tl-1__1, tl-1__2, CCTV stills, copyright held by their
owners): a near-cubic box in gold blanket with darker panels and seams; one large white dish on a short gimballed mast filling the Earth face,
its feed on a tripod; small antennas and the Earth sensor on the deck beside it; a white launch-adapter cone on the far face; two long
narrow wings of three panels each on thin two-tube yokes.
OURS (not published): the box's 1.72 x 2.2 x 2.0 m (GCAT's 1.7 m across, the rest read off the renders' proportions), the dish's 2.3 m and its 0.3 m depth, the mast's 0.5 m, the panels' 1.7 m width (the length follows from the 18.1 m
span), the deck's small antennas and their places, the radiator tiling.
"""
import cn_geokit as k
from cn_geokit import V, palette, FOLDS, GOLD, GOLD_D

FILE_ID = "tianlian-1"
SX, SY, SZ = 1.72, 2.2, 2.0
SPAN = 18.1


def build():
    m = k.Model(FILE_ID)
    zf = SZ / 2
    k.bus(m, SX, SY, SZ, foil=GOLD, patch=("#B88A3A", GOLD_D), seed=11, rad_tiles=(4, 6), engine_r=(0.07, 0.26, 0.6), ring=0.5)
    k.deck(m, SX, SY, SZ, omnis=((-0.6, -0.85), (0.6, 0.85)), sensor=(0.55, -0.8))
    # the relay antenna: one large white dish on a gimballed mast, looking at the Earth and a little to the east
    k.relay_dish(m, "relay-dish", (0.0, 0.1, zf), (0.0, 0.18, 1.0), 1.15, 0.3, mast=0.45)
    # a small ground-link dish and a TT&C horn at the deck's corners
    k.small_dish(m, "link-dish", (-0.55, 0.85, zf), (0, 0.3, 1), 0.22, post=0.25)
    m.add("ttc-horn", "body", k.WHITE, k.frustum((0.55, 0.85, zf), (0.55, 0.85, zf + 0.3), 0.05, 0.1, 10, caps=False))
    k.wings(m, SX, SPAN, 3, 1.7, (6, 9), yoke=0.9, sada=0.3)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
