"""KLEO Connect's Ka-band test satellites (smallsat batch, 22 Dec 2026): KL-Alpha A and B (GCAT 2019-077A/B, Kuaizhou-1A, 17 Nov 2019)
and KL-Beta A and B (GCAT 2021-070A/B, Long March 6, 4 Aug 2021), built by the Innovation Academy for Microsatellites of the Chinese
Academy of Sciences (IMICAS, Shanghai) for KLEO Connect GmbH (Berlin/Munich), on the part library of tools/stage-builder/lib.py.
NOTE: these are KLEO Connect's craft, NOT Kleos Space's (the Luxembourg RF-geolocation company): GCAT's owner code KLEO/YUANX, the
launch reports and the CAS releases all name KLEO Connect; Kleos Space's clusters are other objects.

WHAT MAKES IT KL-BETA (written down before building, read off the IMICAS artist's concept of the two Beta craft):
  1. a tall box about twice as long as it is wide, in gold foil, the end away from the Earth a darker open equipment bay;
  2. two wings straight out of the long side faces, each of two near-square blue panels joined by a dark hinge line, the wings level
     with the equipment-bay end of the box (not centred on it);
  3. an inter-satellite laser terminal (a white turret with a dark aperture) on the broad face, low on the foil part;
  4. corner rails standing a little past both ends of the box (the 'feet' at the corners in the concept).
Reference, looked at only (nothing traced, nothing shipped): 'Artist's concept of the two small test satellites launched Wednesday',
credit Innovation Academy for Microsatellites of the Chinese Academy of Sciences, in Spaceflight Now, 5 Aug 2021,
https://spaceflightnow.com/wp-content/uploads/2021/08/microsats.jpg (908 x 625; the craft are about 90 px long in it).
Sizes: GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026): length 1.0 m, diameter 0.5 m, span 3.0 m, 'Box+pan', bus KLA; masses
70/90 kg (Alpha A/B) and 100 kg (Beta A/B). Yicai 17 Nov 2019 (yicai.com/news/100407465.html): Alpha 70 and 90 kg, 1050 and 1425 km.
CAS via Spaceflight Now 5 Aug 2021: Beta carries laser and Ka-band payloads, Hall electric thrusters and inter-satellite links.
Ratios off the concept: each panel about 0.55 of the box length tall and about 1.2 of the box width wide; the wings cover the bay end.
WHAT IS OURS: the box depth (0.42 m, GCAT gives only 1.0 x 0.5), which end faces the Earth (we put the foil end with the Ka antennas
on +Z and the bay with the Hall thruster on -Z), the Ka-band fit (one gimballed dish and a flat array tile: the concept is too small to
show the Earth face), the Hall thruster, star trackers, sun sensors and GNSS patch, cell counts and every small part's size.
KL-Alpha: no picture of the Alpha pair has been found; GCAT gives them the same KLA bus, 1.0 x 0.5 m and 3.0 m span, and the same
institute built both, so the Beta form is used for them -- for Alpha this is an illustrative same-bus form, not photo-matched.
Metres, the app's axes: Earth face (Ka antennas) +Z, long axis Z, wings out of +/-X, cells +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "kleo-connect"

GOLD = "#C99A3E"        # the Kapton foil, crinkled
GOLD_D = "#9C7A34"      # hold-down bushes, hinge brackets
BAY = "#4A4F58"         # the darker equipment-bay end
GREY = "#B4B8BC"        # rails, mounts, star-tracker bodies
WHITE = "#E4E6E8"       # laser turret, radiators, dish
DARK = "#1C1F25"        # apertures, yokes, thruster channel
CELL = "#2C4C9C"        # blue cells (the concept's light blue panels)
FRAME = "#2E333C"       # panel substrate, hinge lines
BLUE = "#5A8AC4"        # sun-sensor glass
TEAL = "#3F6E78"        # Ka array tile


class P:
    BX, BY, BZ = 0.50, 0.42, 1.00      # between wing faces, depth (cells side +Y), long axis toward the Earth
    BAYL = 0.36                        # length of the equipment bay at the -Z end
    PW, PL = 0.58, 0.55                # one panel: along X (span), along Z
    GAP, YOKE = 0.03, 0.08
    CELLS = (6, 7)                     # along Z, along X
    RAIL = 0.022


def body(m, p):
    bx, by, bz = p.BX, p.BY, p.BZ
    zg = -bz / 2 + p.BAYL               # where the bay ends and the foil begins
    lf = bz / 2 - zg
    zc = (zg + bz / 2) / 2
    for faces, seed in (("xX", 3), ("yY", 7), ("Z", 11)):
        m.add("foil", "foil", GOLD, lib.box((0, 0, zc), (bx - 0.002, by - 0.002, lf - 0.002), crinkle=0.005, seed=seed, div=0.05, faces=faces))
    zb = (-bz / 2 + zg) / 2
    m.add("bay", "body", BAY, lib.box((0, 0, zb), (bx, by, p.BAYL)))
    # the bay's side faces: a white radiator on +/-Y, standing 4 mm proud
    rad = [lib.box((0, s * (by / 2 + 0.002), zb + 0.02), (bx * 0.62, 0.004, p.BAYL * 0.6)) for s in (-1, 1)]
    m.add("radiator", "body", WHITE, lib.merge(rad))
    # a seam band where foil meets the bay, and the four corner rails standing 20 mm past both ends (the concept's feet)
    m.add("seam", "body", GOLD_D, lib.box((0, 0, zg + 0.005), (bx + 0.03, by + 0.03, 0.01)))
    r = p.RAIL
    rails = [lib.box((sx * (bx / 2 - r / 2 + 0.009), sy * (by / 2 - r / 2 + 0.009), 0), (r, r, bz + 0.04)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", GREY, lib.merge(rails))


def laser(m, p):
    """The inter-satellite laser terminal: a white turret on the broad +Y face, low on the foil part, with a dark telescope eye."""
    y = p.BY / 2
    c = V(0, y, p.BZ * 0.17)
    m.add("lct-base", "body", GREY, lib.frustum(c - V(0, 0.012, 0), c + V(0, 0.03, 0), 0.075, 0.07, 20))
    m.add("lct-turret", "body", WHITE, lib.frustum(c + V(0, 0.03, 0), c + V(0, 0.10, 0), 0.06, 0.055, 20, caps=False))
    m.add("lct-head", "body", WHITE, lib.dome(c + V(0, 0.10, 0), 0.055, axis=(0, 1, 0), nlat=4, nlon=20, height=0.03))
    m.add("lct-eye", "body", DARK, lib.frustum(c + V(0, 0.105, 0.035), c + V(0, 0.115, 0.06), 0.026, 0.028, 14))


def earth_face(m, p):
    """The Earth face (+Z): a gimballed Ka dish, a flat Ka array tile, a GNSS patch."""
    z = p.BZ / 2
    d = V(-0.11, 0.06, z)
    m.add("ka-gimbal", "body", GREY, lib.merge([lib.box(d + V(0, 0, 0.014), (0.06, 0.06, 0.052)), lib.rod(d + V(0, 0, 0.04), d + V(0, 0, 0.09), 0.015, 8)]))
    m.add("ka-dish", "body", WHITE, lib.frustum(d + V(0, 0, 0.09), d + V(0, 0, 0.125), 0.02, 0.095, 24))  # a shallow solid cone: the reflector
    m.add("ka-feed", "body", DARK, lib.rod(d + V(0, 0, 0.125), d + V(0, 0, 0.19), 0.008, 6))
    m.add("ka-array", "body", TEAL, lib.box((0.12, -0.04, z + 0.006), (0.16, 0.20, 0.036)))
    m.add("gnss", "body", WHITE, lib.box((0.12, 0.15, z + 0.0), (0.06, 0.06, 0.024)))
    m.add("sun-sensor", "body", GREY, lib.box((-0.18, -0.15, z + 0.004), (0.045, 0.045, 0.032)))
    m.add("sun-glass", "body", BLUE, lib.box((-0.18, -0.15, z + 0.027), (0.032, 0.032, 0.006)))


def aft(m, p):
    """The -Z end: the Hall thruster (a ring with a dark channel) and two star trackers with sun-shades on the bay."""
    z = -p.BZ / 2
    c = V(0, -0.05, z)
    m.add("hall-body", "body", GREY, lib.frustum(c, c - V(0, 0, 0.05), 0.065, 0.06, 24))
    m.add("hall-channel", "body", DARK, lib.disc(c - V(0, 0, 0.055), (0, 0, -1), 0.045, 24, r_in=0.025))
    m.add("hall-pole", "body", WHITE, lib.disc(c - V(0, 0, 0.055), (0, 0, -1), 0.024, 16))
    m.add("hall-cathode", "body", GREY, lib.rod(c + V(0.08, 0, 0), c + V(0.08, 0, -0.07), 0.01, 8))
    for k, (x, y) in enumerate(((0.15, 0.12), (-0.15, 0.12))):
        a = V(x, y, z)
        dvec = lib.unit(V(0.3 * np.sign(x), 0.5, -1))
        m.add("st-mount", "body", GREY, lib.box(a - V(0, 0, 0.014), (0.06, 0.06, 0.052)))
        m.add("st-shade", "body", WHITE, lib.frustum(a - V(0, 0, 0.044), a - V(0, 0, 0.044) + dvec * 0.08, 0.028, 0.038, 16, caps=False))
        m.add("st-eye", "body", DARK, lib.disc(a - V(0, 0, 0.047), -dvec, 0.024, 12))


def wings(m, p):
    """Two wings of two panels in the X-Z plane (cells +Y), level with the bay end, each on a short black yoke from one hinge bracket."""
    zw = -p.BZ / 2 + p.PL / 2 + 0.02
    for s in (-1, 1):
        x_root = s * p.BX / 2
        x_in = s * (p.BX / 2 + p.YOKE)
        hinge = V(x_root + s * 0.015, 0, zw)
        m.add("hinge", "body", GOLD_D, lib.box(hinge, (0.03, 0.05, 0.06)))
        yokes = [lib.rod(hinge, V(x_in, 0, zw + sz * p.PL * 0.36), 0.008, 6) for sz in (-1, 1)]
        yokes.append(lib.rod(V(x_in, 0, zw - p.PL * 0.42), V(x_in, 0, zw + p.PL * 0.42), 0.008, 6))
        m.add("yokes", "body", DARK, lib.merge(yokes))
        bushes = []
        for k in range(2):
            xc = s * (p.BX / 2 + p.YOKE + p.PW / 2 + k * (p.PW + p.GAP))
            c = V(xc, 0, zw)
            for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), p.PL, p.PW, p.CELLS, 0.004, FRAME, cell_col=CELL, thick=0.02, back_col=FRAME, border=0.014, flush=True):
                m.add("panel", role, col, mesh)
            for dx, dz in ((-0.3, -0.36), (0.3, 0.36)):
                q = c + V(dx * p.PW, -0.01, dz * p.PL)
                bushes.append(lib.frustum(q, q - V(0, 0.012, 0), 0.011, 0.009, 10))
            if k == 0:
                xh = s * (p.BX / 2 + p.YOKE + p.PW + p.GAP / 2)
                bushes += [lib.box(V(xh, 0, zw + dz * p.PL * 0.3), (p.GAP + 0.02, 0.028, 0.04)) for dz in (-1, 1)]
        m.add("bushes", "body", GOLD_D, lib.merge(bushes))


def build():
    m = Model("kleo-connect")
    body(m, P)
    laser(m, P)
    earth_face(m, P)
    aft(m, P)
    wings(m, P)
    return m
