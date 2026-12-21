"""Thales Alenia Space Spacebus 4000C3 with CROSS-SHAPED wings: EUTELSAT 174A (ex AMC-23 / GE-23, 28924) and EUTELSAT 16A (ex W3C, 37836).
Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

PUBLISHED (the size): Gunter's Space Page: AMC-23 4981 kg, Spacebus-4000C3, S400 engine and 4 x SPT-100 plasma thrusters, '2 deployable
solar arrays'; W3B/W3C/W3D 5370 to 5470 kg, Spacebus-4000C3, W3B 'equipped with two fixed and three deployable antennas', W3C 'the
identical' satellite. McDowell's GCAT (satcat.tsv of 2026-12-20): AMC 23 Length 5.5 m, Diameter 2.5 m, Span 38.0 m;
Eutelsat W3C Length 5.8 m, Diameter 2.0 m, Span 34.0 m. Arianespace's kits give the C3 box as 5.1 x 2.0 x 2.2 m (Eutelsat 21B).
Drawn: a box 2.0 (wing axis) x 2.2 (east-west) x 5.0 m, 7.5 m with the high reflectors and the adapter; 34.7 m over the wings (between
the two spans).
READ OFF PICTURES (looked at only; nothing traced or copied): Thales Alenia Space's render of AMC-23 on Gunter's Space Page
(img_sat/amc-23__1.jpg) and of Eutelsat W3B there (img_sat/eutelsat-w3b__1.jpg), which Spaceflight Now ('Artist's concept of the W3C
satellite', credit Thales Alenia Space, 7 Oct 2011) and SatNews (EUTELSAT_W3C.jpg, 5 Oct 2011) print as W3C. Both renders: each wing four
panels in line, the second carrying one more panel on each long edge, so the wing is a cross; the box's north and south faces
blue-silver OSR, the walls gold; two large white reflectors high beside the Earth deck, one off each wall; one large low reflector off
the west wall; two smaller fixed dishes, on the deck's edge and low on the east wall.
OURS (ESTIMATED): the reflectors' 2.5, 2.3 and 1.3 to 1.5 m and their places, the panels' 3.4 x 2.4 m, the 2.0 m yoke, horns and feeds.
Honesty: built from published dimensions and the maker's renders (level 3, `renders`).
"""
import sb4000c_parts as P
from sb4000c_parts import *  # noqa: F401,F403

FILE_ID = "spacebus-4000c-cross"
SX, SY, SZ = 2.0, 2.2, 5.0
PL, PW, INLINE, CROSSED = 3.4, 2.4, 4, (1,)
SADA, YOKE, GAP = 0.4, 2.0, 0.07


def build(wings=True):
    m = Model(FILE_ID)
    zf = SZ / 2
    P.box_body(m, SX, SY, SZ, seed=23)
    P.deck(m, SX, SY, SZ, horns=((0.0, -0.4, 2, 3),))
    for sgn in (-1, 1):
        P.big_reflector(m, "reflector-high", sgn, SY, SZ, 0.0, 1.4, zf + 0.65, 2.5, 25)
    P.big_reflector(m, "reflector-low", -1, SY, SZ, 0.0, 1.45, -zf + 0.6, 2.3, 12, arm_z=-zf + 1.4)
    P.wall_dish(m, "dish-fixed", 1, SY, 0.0, -zf + 0.9, 1.5, look=(0.45, 0.89))
    gp_dish = P.flib.gimbal_dish
    gp_dish(m, "deck-dish", (0.55, 0.5, zf + 0.02), (0, 0.25, 0.97), 0.65, 0.18, arm=0.3, dish_col=P.DISH, back_col=P.DISH,
            arm_col=P.PANEL_BACK, seg=22)
    P.aft_end(m, SX, SY, SZ)
    if wings:
        for sgn in (-1, 1):
            P.wing_cross(m, sgn, sgn * (SX / 2 + 0.07), INLINE, CROSSED, PL, PW, cells=(7, 9), sada=SADA, yoke=YOKE, gap=GAP)
    return P.finish_palette(m)
