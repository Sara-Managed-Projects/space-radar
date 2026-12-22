"""Ekspress-AM44 (2009-007A): a Russian geostationary communications satellite (RSCC), launched in February 2009. ILLUSTRATIVE, AND
ITS BUS IS DISPUTED: GCAT names the Ekspress-2000 bus, Wikipedia the MSS-2500-GSO bus (NPO PM's bus with a payload by Thales Alenia
Space), and registry/geo-buses.yaml drops it for that reason. This file draws the MSS-2500-GSO form at GCAT's size, and its card and
registry row say the sources disagree.

PUBLISHED: GCAT (J. McDowell, planet4589.org/space/gcat, satcat.tsv of 2026-12-20, CC BY 4.0): 'Ekspress AM-44', maker NPO PM (RESH),
bus 'Ekspress-2000', 2532 kg, 6.0 m long, 2.0 m across, span 27.0 m, shape 'Cyl + 2 Pan'. Wikipedia (Ekspress-AM44, revision
1252404564): the MSS-2500-GSO bus, about 2560 kg, payload by Thales Alenia Space.
READ OFF PICTURES: none.
OURS (everything about the look): a box (MSS-2500-GSO is a box bus; GCAT's 'Cyl' is not followed) 2.0 m across and 4.0 m tall, so that
with its Earth-deck antennas the craft is GCAT's 6.0 m long; the radiators on the wings' faces, the blanket, the three reflectors,
the feeds and the horn; two wings of four 2.6 x 2.2 m panels, tip to tip GCAT's 27 m.

App axes: +Z the Earth deck, the wings along X with cells on +Y, the radiators on +-X. Shared parts: geo_forms.py.
"""
import flib
from geo_forms import *  # noqa: F401,F403

FILE_ID = "ekspress-am44"
BX, BY, BZ = 2.0, 2.0, 4.0
SPAN = 27.0


def build():
    m = Model(FILE_ID)
    geo_box(m, BX, BY, BZ, tiles=(5, 10))
    zt = BZ / 2
    for s in (1, -1):
        reflector(m, (0.0, s * (BY / 2 - 0.3), zt), s, 0.8, tower=0.35)
    reflector(m, (0.55, 0.0, zt), 1, 0.45, tilt=0.2, tower=0.25)
    m.add("horn", "body", DARK, merge([frustum((x, -0.55, zt), (x, -0.55, zt + 0.35), 0.05, 0.15, 12, caps=False) for x in (-0.5, 0.5)]))
    m.add("mast", "body", SILVER, rod((-0.6, 0.3, zt), (-0.6, 0.3, zt + 0.5), 0.02, 6))
    m.add("omni", "body", WHITE, frustum((-0.6, 0.3, zt + 0.5), (-0.6, 0.3, zt + 0.65), 0.05, 0.02, 10))
    aft(m, BX, BY, -zt, ring=0.7)
    m.add("nozzle", "body", DARK, frustum((0, 0, -zt), (0, 0, -zt - 0.35), 0.1, 0.22, 16, caps=False))
    wings(m, BX / 2, SPAN, 4, 2.2, cells=(8, 6), z=0.3)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
