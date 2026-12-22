"""Ekspress-AT: Ekspress-AT1 (39612, Ekspress-1000NTB, 32 Ku-band direct-broadcast transponders) and Ekspress-AT2 (39613, Ekspress-1000K,
16 Ku-band), ISS Reshetnev's bus with Thales Alenia Space's Ku payload, launched together on Proton-M/Briz-M on 15 March 2014.
The shared parts and their head note (what is published, read off pictures, ours) are in ekspress_1000.py.

PUBLISHED: AT1 1,672 kg, 5.6 kW, 32 Ku transponders, Ekspress-1000NTB (Gunter's Space Page, space.skyrocket.de/doc_sdat/ekspress-at-1.htm);
AT2 Ekspress-1000K, 1,326 kg (ISS Reshetnev via RussianSpaceWeb, russianspaceweb.com/ekspress_at1_at2.html).
READ OFF PICTURES, LOOKED AT ONLY: ISS Reshetnev's renders of AT1 and AT2 (Gunter's Space Page img_sat/ekspress-at-1__1.jpg,
ekspress-at-2__1.jpg: the same look -- one large dark reflector high past one side face, a smaller dark dish low on the other side,
three panels a wing on a V yoke); the Roskosmos photographs of the AT1/AT2 stack at Baikonur (RussianSpaceWeb at1_at2 pair, stack,
at2_integration: black blanket, the large reflector stowed flat on a side face with a gold Y arm and three gold cups, folded arrays on
the radiator faces).
OURS: the dishes' sizes (2.4 m and 1.2 m) and deployed places; the rest as ekspress_1000.py.
"""
import ekspress_1000 as e
from flib import Model, finish

FILE_ID = "ekspress-at"


def build():
    m = Model(FILE_ID)
    e.body(m)
    e.side_reflector(m, 1, 1.2, zc=0.45, x=0.0, label="reflector")
    e.side_reflector(m, -1, 0.6, zc=-0.55, x=0.1, out=0.15, tilt=0.35, label="reflector", hinge_z=e.Z1 - 1.3,
                     feed_at=(0.1, -(e.BY / 2 + 0.3), e.Z1 + 0.05))
    e.deck(m)
    e.wings(m, 3)
    return e.done(m)


if __name__ == "__main__":
    finish(build(), FILE_ID)
