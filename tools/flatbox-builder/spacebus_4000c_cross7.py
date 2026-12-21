"""Thales Alenia Space Spacebus 4000C4 with wide CROSS-SHAPED wings of seven panels: EUTELSAT 36B (ex W7, 36101).
Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

PUBLISHED (the size): Gunter's Space Page: W7 5627 kg, Spacebus-4000C4, 70 Ku-band transponders, S400 engine and 4 x SPT-100 plasma
thrusters, '2 deployable solar arrays', 'a configuration of high-performance fixed and steerable beams' (Eutelsat's words there), 12 kW
of payload power. McDowell's GCAT (satcat.tsv of 2026-12-20), Eutelsat W7: Length 7.5 m, Diameter 2.6 m, Span 34.0 m;
Arianespace's VA225 kit gives the C4 box of Eutelsat 8 West B as 5.5 x 2 x 2.2 m. Drawn: a box 2.0 (wing axis) x 2.2 (east-west)
x 5.5 m, 8.2 m with the high reflectors, the deck dish and the adapter (GCAT's 7.5 m); 33.7 m over the wings.
READ OFF PICTURES (looked at only; nothing traced or copied): Thales Alenia Space's render of Eutelsat W7 on Gunter's Space Page
(img_sat/eutelsat-w7__1.jpg): each wing three panels in line, the second and the third each carrying one more panel on both long edges,
so a wing is seven broad panels, a cross widened outboard; the box's north and south faces blue-silver OSR, the walls gold; two large
white reflectors high beside the Earth deck, one off each wall; a large reflector lower on the west wall and a smaller one near the aft
end; a small steerable dish on the Earth deck.
OURS (ESTIMATED): the reflectors' sizes and places, the panels' 4.2 x 2.8 m, the 2.6 m yoke, horns and feeds.
Honesty: built from published dimensions and the maker's render (level 3, `renders`).
"""
import sb4000c_parts as P
from sb4000c_parts import *  # noqa: F401,F403

FILE_ID = "spacebus-4000c-cross7"
SX, SY, SZ = 2.0, 2.2, 5.5
PL, PW, INLINE, CROSSED = 4.2, 2.8, 3, (1, 2)
SADA, YOKE, GAP = 0.4, 2.6, 0.07


def build(wings=True):
    m = Model(FILE_ID)
    zf = SZ / 2
    P.box_body(m, SX, SY, SZ, seed=37)
    P.deck(m, SX, SY, SZ, horns=((0.0, -0.45, 2, 3), (0.0, 0.3, 1, 2)))
    for sgn in (-1, 1):
        P.big_reflector(m, "reflector-high", sgn, SY, SZ, 0.0, 1.45, zf + 0.7, 2.5, 25)
    P.big_reflector(m, "reflector-mid", -1, SY, SZ, 0.0, 1.4, -0.4, 2.2, 15, arm_z=-zf + 1.2)
    P.wall_dish(m, "dish-fixed", 1, SY, 0.0, -zf + 0.9, 1.3, look=(0.45, 0.89))
    P.wall_dish(m, "dish-fixed-w", -1, SY, 0.2, -zf + 0.7, 1.1, look=(0.5, 0.87))
    P.flib.gimbal_dish(m, "steerable-dish", (0.5, 0.45, zf + 0.02), (0, 0.2, 0.98), 0.55, 0.15, arm=0.3, dish_col=P.DISH,
                       back_col=P.DISH, arm_col=P.PANEL_BACK, seg=22)
    P.aft_end(m, SX, SY, SZ)
    if wings:
        for sgn in (-1, 1):
            P.wing_cross(m, sgn, sgn * (SX / 2 + 0.07), INLINE, CROSSED, PL, PW, cells=(8, 10), sada=SADA, yoke=YOKE, gap=GAP)
    return P.finish_palette(m)
