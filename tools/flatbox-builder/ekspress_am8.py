"""Ekspress-AM8 (40895), ISS Reshetnev's Ekspress-1000NTB bus with Thales Alenia Space's payload (24 C, 12 Ku, 2 L transponders),
2,100 kg, launched on Proton-M/Block DM-03 straight to geostationary orbit on 14 September 2015, at 14 degrees West: the Ekspress-1000
look with three large reflectors (two on one side) and a dish on an open truss tower on the Earth deck.
The shared parts and their head note (what is published, read off pictures, ours) are in ekspress_1000.py.

PUBLISHED: Ekspress-1000NTB (1000NTV in Reshetnev's wording), 2,100 to 2,163 kg, 5.9 kW end of life, 24 C / 12 Ku / 2 L transponders
(GCAT, CC BY 4.0; Wikipedia 'Ekspress-AM8'; RussianSpaceWeb, russianspaceweb.com/ekspress-am8.html).
OPEN PHOTOGRAPH, COMPARED WITH: the full-size mock-up of Ekspress-AM8 in Krasnoyarsk airport (Wikimedia Commons, 'Экспресс АМ8.jpg',
TreasureWounds, CC BY-SA 4.0): the box, three panels a wing on a V yoke, the reflectors past the side faces, a dish raised on the deck.
READ OFF PICTURES, LOOKED AT ONLY: ISS Reshetnev's render (RussianSpaceWeb satellite_main_1.jpg: one large reflector past one side face, two past the other, a small dish raised on the deck, three panels a
wing, the radiator faces dark mirrors); ISS Reshetnev's and Roskosmos's photographs (RussianSpaceWeb sat_horizontal, folded: silver
mirror radiators with small units and heat-pipe runs, black blanket, a dish on an open triangular truss tower on the deck, a stowed
reflector on the side face).
OURS: the reflectors' sizes (2.3, 2.2 and 1.7 m), the tower's height (0.75 m) and dish (0.9 m), every deployed place; the rest as
ekspress_1000.py. The renders show the blanket gold, the photographs black: the photographs win.
"""
import ekspress_1000 as e
from flib import Model, finish, V, unit, rod, merge, gimbal_dish

FILE_ID = "ekspress-am8"


def build():
    m = Model(FILE_ID)
    e.body(m)
    e.side_reflector(m, 1, 1.15, zc=0.4, x=0.0, label="reflector")
    e.side_reflector(m, -1, 1.1, zc=0.3, x=0.1, label="reflector")
    e.side_reflector(m, -1, 0.85, zc=-1.8, x=-0.1, out=0.25, tilt=0.3, label="reflector", hinge_z=e.Z1 - 2.1,
                     feed_at=(-0.1, -(e.BY / 2 + 0.3), e.Z1 - 0.95))
    e.deck(m, ku_dish=False)
    # the deck dish on its open truss tower (three legs, rings at two levels), a feed under it
    fz = e.Z1 + 0.02
    base, H = V(-0.35, 0.35, fz), 0.75
    feet = [base + V(0.28 * a, 0.28 * b, 0) for a, b in ((1, 0), (-0.5, 0.87), (-0.5, -0.87))]
    tops = [base + V(0.12 * a, 0.12 * b, H) for a, b in ((1, 0), (-0.5, 0.87), (-0.5, -0.87))]
    t = [rod(feet[i], tops[i], 0.018, 4) for i in range(3)]
    t += [rod(feet[i], tops[(i + 1) % 3], 0.012, 4) for i in range(3)]
    t += [rod(tops[i], tops[(i + 1) % 3], 0.014, 4) for i in range(3)]
    m.add("tower", "body", e.FRAME, merge(t))
    gimbal_dish(m, "tower-dish", base + V(0, 0, H), (0.15, 0.35, 1), 0.45, 0.12, arm=0.2, dish_col=e.WHITE, back_col=e.FRAME, arm_col=e.DARK)
    e.wings(m, 3)
    return e.done(m)


if __name__ == "__main__":
    finish(build(), FILE_ID)
