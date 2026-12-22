"""Ekspress-1000N with two large reflectors, one beside each of the east and west faces: Ekspress 80 (45986), Ekspress-AMU3 (50002) and
Ekspress-AMU7 (50001), ISS Reshetnev's bus with Thales Alenia Space's C/Ku/L payload, launched in pairs on Proton-M/Briz-M (2020, 2021).
The shared parts and their head note (what is published, read off pictures, ours) are in ekspress_1000.py.

PUBLISHED: two deployable reflectors 2.4 m and 2.2 m across (one Ku multi-beam, one C/Ku) and L-band arrays on AMU3/AMU7; 6.3 kW, 40 m2
of arrays (RussianSpaceWeb, russianspaceweb.com/ekspress-amu3-amu7.html); Ekspress 80: Ekspress-1000N, 16 C, 20 Ku, 2 L transponders,
2,110 kg (Gunter's Space Page, space.skyrocket.de/doc_sdat/ekspress-80.htm).
READ OFF PICTURES, LOOKED AT ONLY: ISS Reshetnev's render of Ekspress 80 (Gunter's Space Page img_sat/ekspress-80__1.jpg: one large
reflector deployed past each east/west face, three panels a wing); RSCC's drawings of AMU3 and AMU7 (img_sat/ekspress-amu-3__2.jpg,
ekspress-amu-7__1.jpg: the same two-reflector layout); Reshetnev's AMU3/AMU7 cut-away (RussianSpaceWeb ekspress_amu3_7_design_silo_1.jpg:
a large disc on each side face, the deck's antenna cluster with two dark square plates, sun sensor, star trackers); the Roskosmos and
Reshetnev photographs of AMU3 on Briz-M and in the anechoic chamber (black blanket, dark carbon reflector with gold arm and cups).
OURS: both reflectors' deployed places and tilts; the rest as ekspress_1000.py.
"""
import ekspress_1000 as e
from flib import Model, finish

FILE_ID = "ekspress-1000n"


def build():
    m = Model(FILE_ID)
    e.body(m)
    e.side_reflector(m, 1, 1.2, zc=0.35, x=0.05, label="reflector")
    e.side_reflector(m, -1, 1.1, zc=0.25, x=-0.05, label="reflector")
    e.deck(m)
    e.wings(m, 3)
    return e.done(m)


if __name__ == "__main__":
    finish(build(), FILE_ID)
