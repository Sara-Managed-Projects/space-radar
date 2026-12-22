"""Ekspress-MD2 (2012-044B): Russia's small geostationary communications satellite on Khrunichev's Yakhta bus, stranded in a useless
orbit when its Briz-M upper stage failed on 6 August 2012. ILLUSTRATIVE: this is a form-factor model at GCAT's size, the kind of
small box-and-two-wings communications satellite the Yakhta bus is; the card says so.

PUBLISHED: GCAT (J. McDowell, planet4589.org/space/gcat, satcat.tsv of 2026-12-20, CC BY 4.0): 'Ekspress MD-2', maker Khrunichev,
bus 'Kazsat' (the Yakhta bus first flown as KazSat-1), 1140 kg, 3.0 m (?) long, 2.0 m (?) across, span 7.0 m (?), shape 'Box + 2 Pan'.
Wikipedia (Ekspress-MD2; Yakhta (satellite bus)): a modified Yakhta bus by Khrunichev, the payload by Alcatel Alenia Space, two
deployable solar arrays, a design life of 10 years.
READ OFF PICTURES: none.
OURS (everything about the look): the gold blanket on the east and west faces, the tiled radiators on the north and south faces (the wings' faces) (cut
into the face itself), the Earth deck's two reflectors and their feeds, the omni and tracking antennas, the thruster pods, and the
two wings of two 1.1 x 1.6 m panels each, 2.5 m out from the box (so the craft spans GCAT's 7.0 m).

App axes: +Z the Earth deck, the wings along X with cells on +Y, the radiators on +-X (the faces the wings come out of). Shared parts:
geo_forms.py. Also worn by KazSat-2 (2011-035B), GCAT's and Wikipedia's 'Yakhta modified', the same bus.
"""
import flib
from geo_forms import *  # noqa: F401,F403

FILE_ID = "ekspress-md2"
BX, BY, BZ = 2.0, 2.0, 3.0      # GCAT: 2.0 across, 3.0 long (the long side toward the Earth)
SPAN = 7.0


def build():
    m = Model(FILE_ID)
    geo_box(m, BX, BY, BZ, tiles=(5, 8))
    zt = BZ / 2
    for s in (1, -1):
        reflector(m, (0.0, s * (BY / 2 - 0.3), zt), s, 0.5)
    m.add("mast", "body", SILVER, rod((0.5, 0, zt), (0.5, 0, zt + 0.6), 0.02, 6))
    m.add("omni", "body", WHITE, frustum((0.5, 0, zt + 0.6), (0.5, 0, zt + 0.75), 0.05, 0.02, 10))
    m.add("horn", "body", DARK, frustum((-0.5, 0, zt), (-0.5, 0, zt + 0.3), 0.05, 0.14, 12, caps=False))
    aft(m, BX, BY, -zt)
    wings(m, BX / 2, SPAN, 2, 1.6, cells=(6, 4))
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
