"""Thales Alenia Space Spacebus 4000C (C3, C4) with STRAIGHT wings: Eutelsat 21B (ex W6A, 38992), Eutelsat 7B (ex W3D / Eutelsat 3D,
39163) and Eutelsat 8 West B (40875). Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

PUBLISHED (the size): Arianespace's launch kit VA210 (2012) for Eutelsat 21B: 'Dimensions 5.1 x 2.0 x 2.2 m', 'Span in orbit 37 m',
5,012 kg at lift-off, Spacebus 4000 C3; Arianespace's launch kit VA225 (2015) for Eutelsat 8 West B: 'Dimensions 5.5 x 2 x 2.2 m',
5,782 kg, Spacebus 4000 C4. McDowell's GCAT (satcat.tsv of 2026-12-20): EUTELSAT 21B 5.1 x 2.2 m, Span 37.0; EUTELSAT 8 WEST B 5.5 x 2.0 m, Span 37.0;
EUTELSAT 3D 7.0 x 2.6 m, Span 30.0.
Drawn: a box 2.0 (wing axis) x 2.2 (east-west) x 5.3 m (between the two kits' 5.1 and 5.5), 37.0 m over the wings.
READ OFF PICTURES (looked at only; nothing traced or copied): Thales Alenia Space's render of Eutelsat 3D (SatNews, 15 May 2013,
'ThalesAS_Eutelsat-3D.jpg') and the same render as Arianespace's VA225 kit prints it for Eutelsat 8 West B (all rights reserved, looked at only); the
render of Eutelsat 21B in Arianespace's VA210 kit. They agree: a tall box, its north and south faces bright blue-silver OSR, its east
and west walls and the deck gold; straight wings of five long panels on long V yokes; two large white reflectors high beside the Earth
deck (one off each wall) and two low (one off each wall), and a smaller fixed dish on the east wall.
OURS (ESTIMATED): the reflectors' 2.6 m and 2.4 m and their places and tilts, the fixed dish's 1.3 m, the panels' 2.4 m width and the
yoke's 2.2 m, the horns and feeds. Honesty: built from published dimensions and the maker's renders (level 3, `renders`).
"""
import sb4000c_parts as P
from sb4000c_parts import *  # noqa: F401,F403

FILE_ID = "spacebus-4000c-straight"
SX, SY, SZ = 2.0, 2.2, 5.3
SPAN, NP, PW = 37.0, 5, 2.4
SADA, YOKE, GAP = 0.4, 2.2, 0.07


def build(wings=True):
    m = Model(FILE_ID)
    zf = SZ / 2
    P.box_body(m, SX, SY, SZ, seed=11)
    P.deck(m, SX, SY, SZ, horns=((0.0, -0.45, 2, 3), (0.0, 0.25, 1, 2)))
    for sgn in (-1, 1):
        P.big_reflector(m, "reflector-high", sgn, SY, SZ, 0.0, 1.45, zf + 0.7, 2.6, 25)
        P.big_reflector(m, "reflector-low", sgn, SY, SZ, 0.0, 1.5, -zf + 0.4, 2.4, 12, arm_z=-zf + 1.3)
    P.wall_dish(m, "dish-fixed", 1, SY, 0.15, 0.35, 1.3)
    P.aft_end(m, SX, SY, SZ)
    if wings:
        pl = round(((SPAN - SX) / 2 - SADA - YOKE - (NP - 1) * GAP) / NP, 2)
        for sgn in (-1, 1):
            P.wing_straight(m, sgn, sgn * (SX / 2 + 0.07), NP, pl, PW, cells=(4, 7), sada=SADA, yoke=YOKE, gap=GAP)
    return P.finish_palette(m)
