"""EUTELSAT 10B (Thales Alenia Space, Spacebus NEO-200), launched 2022-11-23 on Falcon 9 from Cape Canaveral; parts from spacebus_neo.py.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face); the origin is the
box's centre.

PUBLISHED: Thales Alenia Space, 'Thales Alenia Space to build EUTELSAT 10B ...' (2019-10) and 'Successful launch of EUTELSAT 10B'
(2022-11): all-electric on the Spacebus NEO, two multibeam high-throughput Ku-band payloads (North Atlantic, Europe, the Mediterranean,
the Middle East; and the Atlantic, Africa, the Indian Ocean) and two wide-beam payloads in C- and Ku-band, a digital processor, at
least 15 years. Gunter's Space Page (space.skyrocket.de/doc_sdat/eutelsat-10b.htm): Spacebus-Neo-200, two deployable arrays, plasma
thrusters. McDowell's GCAT (CC BY 4.0), 54259: 8.8 m long, 3.5 m across, 45 m span (the NEO-200 figures). Drawn: a box 3.0 (N-S) x
3.5 (E-W) x 7.8 m, 8.8 m with the deck's horns and the launch ring; 45 m over the wings.
READ OFF PICTURES, LOOKED AT ONLY (no free licence): Thales Alenia Space's photographs of EUTELSAT 10B in Cannes ('eutelsat-10b_vibration_
accoustic_tests_1100', 'eutelsat-10b_loaded-into-its-container_1100'): on the east-west wall, stowed one over the other, dark carbon
reflectors whose backs are framed in white-silver blanket, a rim, an inner ring and an X; a stowed wing of near-black, brown-cast cells
on the north face; silver and gold blanket round mirror-silver radiators; a cluster of horns and a small horn on the deck. The maker's
renders ('eutelsat-10b_1100_va_1' of 2022 and 'Eutelsat 10B deploye complet' of 2019): four or five deployed reflectors of different
sizes, a large one high on a long arm, square-framed ones lower, a plain grey ribbed one; the aft face with its dark launch ring and four
gold thruster pods round it; long wings on a grey tapering yoke, the 2019 render with a panel each side across the wing next to the tip.
The renders draw the frames gold; the photographs of the flight craft show white-silver blanket, which is what is drawn.
OURS (ESTIMATED): three reflectors of 2.3, 1.9 and 1.4 m (cut down after the review of #1762 so 10B reads as the smaller craft beside
KONNECT VHTS; the renders show four or five dishes of mixed sizes, so the count and the sizes here are ours), their arms, places and tilts; panels of 3.0 x 3.45 m on a 3.0 m yoke; the
horn counts; every small part's size.
"""
import flib
from flib import *  # noqa: F401,F403
import spacebus_neo as neo

FILE_ID = "spacebus-neo-200-ku"


def build():
    m = Model(FILE_ID)
    SX, SY, SZ = 3.0, 3.5, 7.8
    zf = SZ / 2
    neo.body(m, SX, SY, SZ, wall=FOIL_SILVER, aft_band=FOIL_GOLD, band=0.15, seed=7)
    yi = SY / 2 - 0.35
    cl = [(0.7, yi, 4, 4, 30), (0.7, -yi, 3, 4, 24), (-0.7, -yi, 2, 3, 18), (0.0, -0.4, 3, 3, 0)]
    neo.deck(m, SX, SY, SZ, cl, omnis=((-1.0, 0.5), (1.1, 0.5)), sensor=(0.0, 0.5))
    # a single wide-beam horn standing on the deck (the 2022 render's dark cone beside the clusters)
    m.add("cband-horn", "body", neo.METAL, frustum((1.0, -0.6, zf + 0.02), (1.0, -0.6, zf + 0.75), 0.1, 0.3, 16, caps=False))
    m.add("cband-horn-mouth", "body", BLACK, disc((1.0, -0.6, zf + 0.74), (0, 0, 1), 0.28, 16))
    neo.aft(m, SX, SY, SZ, ring_r=0.83)
    frame = FOIL_SILVER[0]
    # three dishes, smaller than KONNECT VHTS's four of 2.9 m (review of #1762; the count and sizes are ours, see the head): the largest high
    # on the east wall on its long arm, a square-framed one high on the west, the small ribbed wide-beam dish low on the west
    y0 = SY / 2
    neo.side_reflector(m, "reflector-high", 1, y0, (0.7, y0 + 0.08, zf - 0.4), (0.5, y0 + 2.9, zf + 0.9), (0.7, yi, zf + 0.5), 2.3, "cross", frame)
    y0 = -SY / 2
    neo.side_reflector(m, "reflector-high", -1, y0, (0.7, y0 - 0.08, zf - 0.6), (0.8, y0 - 2.1, zf + 0.2), (0.7, -yi, zf + 0.5), 1.9, "square", frame)
    neo.side_reflector(m, "reflector-c", -1, y0, (-0.7, y0 - 0.08, zf - 3.0), (-0.8, y0 - 1.3, zf - 3.0), (-0.7, -yi, zf + 0.5), 1.4, "ribs", frame,
                       front=neo.OSR, back=neo.METAL)
    for sg in (-1, 1):
        neo.neo_wing(m, sg, sg * (SX / 2 + 0.04), 5, 3.45, 3.0, (8, 9), 3.0, sada=0.5, z=0.6, cross_at=3)
    return palette(m, neo.FOLDS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
