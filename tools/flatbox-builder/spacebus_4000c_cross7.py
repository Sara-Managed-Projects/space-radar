"""Thales Alenia Space Spacebus 4000C4 with wide CROSS-SHAPED wings of seven panels: EUTELSAT 36B (ex W7, 36101).
Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

PUBLISHED (the size): Wikipedia 'Eutelsat 36B': Spacebus-4000C4, up to 70 Ku-band transponders, 12 kW, 5,627 kg; Eutelsat's
five fixed and steerable beams (Eutelsat's launch statement, 2009). McDowell's GCAT (satcat.tsv of 2026-12-20), Eutelsat W7: Length 7.5 m, Diameter 2.6 m, Span 34.0 m;
Arianespace's VA225 kit gives the C4 box of Eutelsat 8 West B as 5.5 x 2 x 2.2 m. Drawn: a box 2.0 (wing axis) x 2.2 (east-west)
x 5.5 m, 8.2 m with the high reflectors, the deck dish and the adapter (GCAT's 7.5 m); 33.7 m over the wings.
READ OFF PICTURES (looked at only; nothing traced or copied; all rights reserved): Thales Alenia Space's photographs of W7 in
its Cannes clean room as Airport Technology prints them (airport-technology.com/projects/eutelsat_w7): the gold-wrapped box, two large
white reflectors stowed on the walls, a reflector lower on the west wall and a smaller one near the aft end, a small dish on the deck,
the stowed wings' black-and-silver panel stacks; OPEN, compared with: the Commons photograph of a 1/10 Spacebus 4000C3 model ('Eutelsat
w3b.JPG', CC BY-SA 3.0) for the family's look.
REDRAWN 22 Dec 2026 (the licence rule): the deployed render on a source this repository no longer uses is no longer drawn from. The
body and the antennas stand on the photographs above; the wing's form (three panels in line, the second and third each with one more
panel on both long edges, so seven) is OURS, the C3 cross of spacebus_4000c_cross.py widened to the C4's larger array.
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
            P.wing_cross(m, sgn, sgn * (SX / 2 + 0.07), INLINE, CROSSED, PL, PW, cells=(3, 5), sada=SADA, yoke=YOKE, gap=GAP)
    return P.finish_palette(m)
