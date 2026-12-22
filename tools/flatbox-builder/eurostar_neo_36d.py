"""EUTELSAT 36D (Airbus Eurostar Neo, launched 2024-03-30 on a Falcon 9 to 36 degrees East): the bus parts of eurostar_neo_hotbird.py,
with 36D's own body length and antenna farm.

Metres, the app's axes for a satellite: +Z the Earth deck, +X the wing axis (the north and south radiator faces), +Y the side the cells
face; the gold faces square to Y are the east and west faces. The origin is the body's centre.

PUBLISHED: the Eurostar Neo bus, launch mass about 5 t, 18 kW, 70 Ku-band transponders, all-electric, the fourth Eurostar Neo in orbit
(Airbus, "EUTELSAT 36D Airbus-built satellite successfully launched", 2024-04, airbus.com); 8.0 m long, 3.0 m across, 40 m span (J. McDowell's GCAT).
READ OFF PICTURES, LOOKED AT ONLY (all rights reserved; for the bus the Airbus/ESA photographs of its sister HOTBIRD 13F/13G, see
eurostar_neo_hotbird.py; REDRAWN 22 Dec 2026 under the licence rule: an artist's view of 36D on a source this repository no longer uses
is no longer drawn from, so 36D's own antenna farm below is OURS, sized to GCAT's longer body; the shape is unchanged): a taller box than the HOTBIRD twins with broad silver
radiators, gold east and west faces; two pale reflectors to each side deployed nearly flat, close to the body near its Earth end, and a
fifth over the deck; a long gold-wrapped boom from the Earth deck's corner carrying a small antenna; the wings as an inner panel then
pairs of panels side by side.
OURS (not published): the body 2.8 x 3.0 x 7.0 m inside the cited envelope, the reflectors' sizes (2.2 m and 1.6 m), places and tilts,
the boom's length and its antenna, everything carried over from the HOTBIRD build (radiator squares, arms, deck, panel sizes).
"""
import flib
from flib import *  # noqa: F401,F403
import eurostar_neo_hotbird as H

FILE_ID = "eurostar-neo-36d"


def build():
    keep = (H.Z0, H.Z1)
    H.Z0, H.Z1 = -3.5, 3.5
    try:
        m = Model(FILE_ID)
        H.body(m, radiator_tiles=26, seed=3)
        H.deck(m, dish=False)
        fz = H.Z1 + 0.02
        for sy in (-1, 1):
            # two reflectors to each side, deployed nearly flat (their mouths toward the Earth and a little toward the body)
            for k, (x, z, dy, r) in enumerate(((-0.95, 2.0, 1.75, 1.1), (1.05, 1.2, 2.05, 1.1))):
                c = V(x, sy * (H.BY / 2 + dy), z)
                n = unit(V(-0.1 * x, -0.35 * sy, 1.0))
                foot = V(x * 0.6, sy * (H.BY / 2 + 0.03), z - 1.4)
                H.reflector(m, sy, c, n, r, foot, frame=False)
                p = V(x * 0.5, sy * (H.BY / 2 - 0.22), fz)
                H.feed(m, p, unit(c - p + V(0, 0, -1.2)), r=0.13, L=0.38)
            H.dps_arm(m, sy, sx=-sy)
        # the fifth reflector over the deck's +X edge, tilted out, fed from the deck
        c = V(0.9, 0.2, fz + 0.9)
        H.reflector(m, 1, c, unit(V(-0.5, -0.2, 1.0)), 0.8, V(1.15, 0.6, fz + 0.1), frame=False)
        H.feed(m, V(0.2, 0.3, fz), unit(V(0.4, -0.05, 1.0)), r=0.11, L=0.32)
        # the long gold boom from the deck's corner with its small antenna at the tip
        a = V(-1.2, 1.2, fz)
        b = a + V(-0.5, 0.8, 0.9)
        t = b + V(-0.2, 0.7, 0.3)
        m.add("boom", "foil", FOIL_GOLD[1], merge([rod(a, b, 0.06, 6), rod(b, t, 0.05, 6)]))
        m.add("boom-joint", "foil", FOIL_GOLD[0], merge([sphere(b, 0.09, 4, 8), box(a + V(0, 0, 0.08), (0.24, 0.24, 0.16))]))
        m.add("boom-antenna", "body", H.WHITE, frustum(t, t + V(0, 0.15, 0.35), 0.06, 0.22, 14, caps=False))
        m.add("boom-antenna-in", "body", H.DARK, disc(t + V(0, 0.02, 0.05), unit(V(0, 0.15, 0.35)), 0.07, 10))
        for sgn in (-1, 1):
            H.wing(m, sgn)
        return palette(m, H.FOLDS)
    finally:
        H.Z0, H.Z1 = keep


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
