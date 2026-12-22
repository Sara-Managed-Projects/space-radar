"""Ekspress 103 (45985), ISS Reshetnev's Ekspress-1000N bus with Thales Alenia Space's payload (16 C, 20 Ku, 1 L transponders), 2,280 kg,
launched with Ekspress 80 on Proton-M/Briz-M on 30 July 2020: the Ekspress-1000N look with three large reflectors, two on one side.
The shared parts and their head note (what is published, read off pictures, ours) are in ekspress_1000.py.

PUBLISHED: Ekspress-1000N, 2,280 kg (GCAT, CC BY 4.0), 16 C / 20 Ku / 1 L transponders (Wikipedia 'Ekspress-103', CC BY-SA
4.0 text); two SPD-100V plasma engines, 6.3 kW (RussianSpaceWeb, russianspaceweb.com/ekspress-80-103.html).
READ OFF PICTURES, LOOKED AT ONLY: ISS Reshetnev's
anechoic-chamber photograph on RussianSpaceWeb's Ekspress 80/103 page (anechoic_4694577104: three dark reflectors deployed round
one satellite, one on the left, two stacked on the right; black blanket, gold squares on the face); the Roskosmos photographs of
the pair at Baikonur (lift, mik_ka_stack: dark carbon reflector with gold Y arm and cups, black blanket, the ring at the far end).
REDRAWN 22 Dec 2026 (the licence rule): the three-reflector layout now stands on the maker's anechoic-chamber photograph
alone (and the family's open mock-up photograph on Wikimedia Commons for the rest); no picture from a source this repository no
longer uses is drawn from.
OURS: the three reflectors' sizes (2.4, 1.9 and 1.9 m) and deployed places; the rest as ekspress_1000.py.
"""
import ekspress_1000 as e
from flib import Model, finish

FILE_ID = "ekspress-103"


def build():
    m = Model(FILE_ID)
    e.body(m)
    e.side_reflector(m, -1, 1.2, zc=0.2, x=0.0, label="reflector")
    e.side_reflector(m, 1, 0.95, zc=0.45, x=0.1, label="reflector")
    e.side_reflector(m, 1, 0.95, zc=-1.85, x=-0.1, out=0.25, tilt=0.3, label="reflector", hinge_z=e.Z1 - 2.1,
                     feed_at=(-0.1, e.BY / 2 + 0.3, e.Z1 - 0.95))
    e.deck(m)
    e.wings(m, 3)
    return e.done(m)


if __name__ == "__main__":
    finish(build(), FILE_ID)
