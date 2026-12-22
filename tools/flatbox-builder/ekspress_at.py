"""Ekspress-AT: Ekspress-AT1 (39612, Ekspress-1000NTB, 32 Ku-band direct-broadcast transponders) and Ekspress-AT2 (39613, Ekspress-1000K,
16 Ku-band), ISS Reshetnev's bus with Thales Alenia Space's Ku payload, launched together on Proton-M/Briz-M on 15 March 2014.
The shared parts and their head note (what is published, read off pictures, ours) are in ekspress_1000.py.

PUBLISHED: AT1 1,726 kg, 5.88 kW, 32 Ku transponders; AT2 1,427 kg, 3 kW, 16 Ku transponders (Wikipedia, 'Ekspress-AT1' and
'Ekspress-AT2', CC BY-SA 4.0 text); AT2 on the smaller Ekspress-1000K (ISS Reshetnev via RussianSpaceWeb,
russianspaceweb.com/ekspress_at1_at2.html).
READ OFF PICTURES, LOOKED AT ONLY: the Roskosmos photographs of the AT1/AT2 stack at Baikonur (RussianSpaceWeb at1_at2 pair, stack,
at2_integration: black blanket, ONE large reflector stowed flat on a side face with a gold Y arm and three gold cups, folded arrays on
the radiator faces). No deployed picture of AT1 or AT2 from an open or maker's source was found, so the deployed layout is the family's
as the open photographs of Ekspress-AM8's full-size mock-up (Wikimedia Commons, CC BY-SA 4.0) and the maker's AM8 render and AMU3/AMU7
cut-away (RussianSpaceWeb) show it: a reflector past each east/west face, three panels a wing on a V yoke.
REDRAWN 22 Dec 2026 (the licence rule): the smaller second dish, low on the west face in the earlier build, now stands past the west
face at the large reflector's height, as on the family's open and maker's pictures.
OURS: the dishes' sizes (2.4 m, the stowed one; 1.6 m) and deployed places; the rest as ekspress_1000.py.
"""
import ekspress_1000 as e
from flib import Model, finish

FILE_ID = "ekspress-at"


def build():
    m = Model(FILE_ID)
    e.body(m)
    e.side_reflector(m, 1, 1.2, zc=0.45, x=0.0, label="reflector")
    e.side_reflector(m, -1, 0.8, zc=0.3, x=-0.05, label="reflector")
    e.deck(m)
    e.wings(m, 3)
    return e.done(m)


if __name__ == "__main__":
    finish(build(), FILE_ID)
