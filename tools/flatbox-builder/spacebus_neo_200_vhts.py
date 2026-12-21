"""EUTELSAT KONNECT VHTS (Thales Alenia Space, Spacebus NEO-200), launched 2022-09-07 on Ariane 5 VA258; parts from spacebus_neo.py.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face); the origin is the
box's centre.

PUBLISHED: Thales Alenia Space, 'EUTELSAT KONNECT VHTS communications satellite successfully launched' (2022-09) and 'New generation
satellite EUTELSAT KONNECT VHTS ... heading to Kourou' (2022-07): the largest satellite the maker has built, about 9 m high, a span of
more than 45 m, 6.4 t at launch, all-electric on the Spacebus NEO, a Ka-band payload of 500 Gbps with a digital processor. Gunter's
Space Page (space.skyrocket.de/doc_sdat/eutelsat-konnect-vhts.htm): Spacebus-Neo-200, two deployable arrays, four PPS-5000 plasma
thrusters. McDowell's GCAT (CC BY 4.0), 53765: 8.8 m long, 3.5 m across, 45 m span. Drawn: a box 3.0 (N-S) x 3.5 (E-W) x 7.8 m,
8.8 m with the deck's horns and the launch ring; 45 m over the wings.
READ OFF PICTURES, LOOKED AT ONLY: ESA/Arianespace/CNES's photograph of the craft before encapsulation in Kourou
('EUTELSAT KONNECT VHTS sendo encapsulado.jpg', Wikimedia Commons, CC0): a tall box; on the east-west wall a stowed dark carbon
reflector about as wide as the wall, its back framed by a white-silver blanketed rim, an inner ring and a cross; silver blanket and
pale radiator panels above it toward the Earth end. The maker's renders ('konnect-vhts_vx-3344', 'KONNECT VHTS with Earth', and the
render on Gunter's Space Page): four deployed reflectors, two off each of the east and west walls, one high and one low, each with a
pale rim and a spoked backing frame; mirror-silver north and south faces; gold blanket low on the walls and round the aft end; wings
of five panels of near-black, brown-cast cells, the third panel from the body carrying a panel each side across the wing (a cross).
OURS (ESTIMATED): the central feed array's 1.3 m and 6 x 6 horns (added after the review of #1762, read off 'konnect-vhts_vx-3344'), the reflectors' 2.9 m, their arms, places and tilts (the six-spoke frame is the renders'; the photograph's cross is
on the stowed one's back, drawn on the low pair); panels of 3.0 x 3.45 m on a 3.0 m yoke; the horn counts; every small part's size.
"""
import math

import flib
from flib import *  # noqa: F401,F403
import spacebus_neo as neo

FILE_ID = "spacebus-neo-200-vhts"


def build():
    m = Model(FILE_ID)
    SX, SY, SZ = 3.0, 3.5, 7.8
    zf = SZ / 2
    neo.body(m, SX, SY, SZ, wall=FOIL_SILVER, aft_band=FOIL_GOLD, band=0.22, seed=5)
    cl = []
    for sg in (-1, 1):
        cl += [(0.7, sg * (SY / 2 - 0.35), 4, 4, 28), (-0.7, sg * (SY / 2 - 0.35), 4, 5, 20)]
    neo.deck(m, SX, SY, SZ, cl, omnis=((-1.0, 0.0), (1.1, 0.0)), sensor=(0.0, 0.85))
    # the big feed array in the middle of the deck (review of #1762; the maker's render 'konnect-vhts_vx-3344': a round cluster of white
    # horns in a white ring frame on the Earth face), 1.3 m across: a bench, 6 x 6 horns, a ring round them
    m.add("array-bench", "body", neo.OSR_D, box((0.0, 0.0, zf + 0.09), (1.25, 1.25, 0.18)))
    horn_array(m, "array", (0.0, 0.0, zf + 0.18), (0, 0, 1), (1, 0, 0), 6, 6, 0.19, 0.08, 0.34, plate_col=neo.METAL, horn_col=neo.WHITE_F)
    m.add("array-ring", "body", neo.WHITE_F, torus((0.0, 0.0, zf + 0.5), (0, 0, 1), 0.72, 0.06, 28, 8))
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2
        m.add("array-post", "body", neo.METAL, rod((0.6 * math.cos(a), 0.6 * math.sin(a), zf + 0.18), (0.72 * math.cos(a), 0.72 * math.sin(a), zf + 0.5), 0.03, 6))
    neo.aft(m, SX, SY, SZ, ring_r=0.83)
    frame = FOIL_SILVER[0]
    for sg in (-1, 1):
        y0 = sg * SY / 2
        neo.side_reflector(m, "reflector-high", sg, y0, (0.7, y0 + sg * 0.08, zf - 0.5), (0.8, y0 + sg * 2.9, zf + 0.3), (0.7, sg * (SY / 2 - 0.35), zf + 0.5),
                           2.9, "wheel", frame)
        neo.side_reflector(m, "reflector-low", sg, y0, (-0.7, y0 + sg * 0.08, zf - 2.6), (-0.8, y0 + sg * 1.9, zf - 2.5), (-0.7, sg * (SY / 2 - 0.35), zf + 0.5),
                           2.9, "cross", frame)
    for sg in (-1, 1):
        neo.neo_wing(m, sg, sg * (SX / 2 + 0.04), 5, 3.45, 3.0, (8, 9), 3.0, sada=0.5, z=0.6, cross_at=2)
    return palette(m, neo.FOLDS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
