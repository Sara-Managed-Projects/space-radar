"""Shijian-20 (SJ-20), CAST's first flight of the DFH-5 bus, launched on the third Long March 5 on 27 Dec 2019.

Metres, the app's axes: +Z the Earth deck with its dishes, the wings along X, the cells to +Y.

PUBLISHED: McDowell's GCAT (CC BY 4.0, S44910): maker CAST, 7,600 kg, 7.0 m long, 3.0 m across, 38 m over the wings, 'Box+ 2 pan'. CAST
(CASC's Fifth Academy) as Huanqiu reported it on 6 Jan 2020: the DFH-5 platform's first flight, 8 t at launch; one great pair of wings
(CAST compares the span with a Boeing 737's); chemical propulsion to the orbit, then electric propulsion pointed by FOUR two-axis vector
adjustment mechanisms; a laser communication terminal on a wide-turning mount. Wikipedia (CC BY-SA): a truss structure, not a central
cylinder.
READ OFF PICTURES, LOOKED AT ONLY (all rights reserved; nothing of them is in any file): CAST's animation stills and cartoon of SJ-20 that
Huanqiu printed with that report: a box in copper-gold film; THREE dishes in a row on the Earth face; each wing a line of panels with two
more hinged off the sides of one of the outer panels, a cross.
OURS (not published): the box's 2.9 x 3.0 x 5.6 m (inside GCAT's 7.0 m with the adapter and deck antennas), every panel's 3.0 x 3.87 m (the
length from GCAT's 38 m span), the dishes' sizes, the laser terminal's size and place, the radiator tiling, the four thrusters' places.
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
    k.deck(m, SX, SY, SZ, foil=k.GOLD, omnis=((-1.1, 1.25), (1.1, -1.25)), sensor=(1.0, 1.2))
    # THREE dishes in a row along Y on the Earth deck (CAST's animation), on short posts
    for i, (yy, r) in enumerate(((-0.95, 0.55), (0.05, 0.6), (1.05, 0.5))):
        k.small_dish(m, "deck-dish", (-0.35, yy, zf), (-0.25, 0.08 * (i - 1), 1), r, post=0.3)
    # the laser terminal: a short telescope on a two-axis mount at the deck's +X edge
    lt = V(SX / 2 - 0.4, -0.4, zf)
    m.add("laser-mount", "body", k.GREY, k.merge([k.box(lt + V(0, 0, 0.12), (0.3, 0.3, 0.24)), k.box(lt + V(0, 0, 0.34), (0.08, 0.36, 0.2))]))
    m.add("laser-tube", "body", k.WHITE, k.frustum(lt + V(0, -0.15, 0.42), lt + V(0, 0.25, 0.62), 0.12, 0.12, 14))
    m.add("laser-aperture", "body", k.BLACK, k.disc(lt + V(0, 0.25, 0.62) + V(0, 0.894, 0.447) * 0.008, (0, 0.894, 0.447), 0.1, 14))
    # four electric thrusters on two-axis vector mechanisms at the aft corners
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (SX / 2 - 0.35), sy * (SY / 2 - 0.45), -zf - 0.05)
            m.add("vector-mount", "body", k.GREY, k.merge([k.box(p + V(0, 0, -0.08), (0.22, 0.22, 0.16)), k.box(p + V(0, 0, -0.2), (0.06, 0.3, 0.1))]))
            q = p + V(sx * 0.03, sy * 0.03, -0.25)
            m.add("ion-thruster", "body", k.GREY, k.frustum(q, q + V(sx * 0.04, sy * 0.04, -0.2), 0.14, 0.14, 16, caps=False))
            m.add("ion-grid", "body", k.BLACK, k.disc(q + V(sx * 0.04, sy * 0.04, -0.2), V(sx * 0.04, sy * 0.04, -0.2) / 0.2078, 0.14, 16))
    pl, pw = 3.87, 3.0
    for sgn in (-1, 1):
        k.cross_wing(m, sgn, sgn * (SX / 2 + 0.05), 4, pl, pw, (6, 7), at=2, yoke=1.4, sada=0.4)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
