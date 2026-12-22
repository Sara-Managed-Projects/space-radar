"""Ionosfera-M 1-4 (smallsat batch 6, 22 Dec 2026): Roscosmos's ionospheric quartet built by VNIIEM with IKI's instruments (GCAT maker VNIIEMI;
NORAD 61735, 61736 launched 5 Nov 2024 and 64876, 64877 launched July 2025, both pairs on Soyuz-2.1b/Fregat from Vostochny), on the part library of
tools/stage-builder/lib.py.

WHAT MAKES IT IONOSFERA-M (written down before building, read off IKI's CAD view and render and Roscosmos's clean-room photographs):
  1. a squat gold-foil box, its anti-Earth deck a grey frame carrying a rack of long white tubes (the stowed antenna arms) along its length;
  2. ONE solar wing, out of one long side: a dark yoke plate pierced by a row of round holes, then five panels in a row, each a long
     rectangle across the wing;
  3. a long thin mast rising from one corner of the deck, with hinge collars, a small sensor box part way up and a T crossbar at its top
     carrying a white ball at each end;
  4. the ionosonde's long thin antenna arms (eight) splayed out flat from the body, so the craft is ten metres across;
  5. on the Earth face two big cone antennas (red-capped on the ground) and on the sides small instrument boxes, a white dish.
Pictures, looked at only (nothing traced, nothing shipped; all rights reserved by their owners):
  - 'An early depiction of the Ionozond satellite circa 2013' (IKI CAD view, deployed: box, cones, mast with T top, yoke with holes, five-panel
    wing), on russianspaceweb.com/ionosfera-1-2.html (credit IKI);
  - the orbit render (IKI) on the same page: gold body, one wing, vertical mast, eight long arms splayed out;
  - Roscosmos clean-room photographs at Vostochny on the same page: 'First pair of Ionosfera satellites during the launch campaign',
    'One of the Ionosfera satellites during pre-launch integration' (crane; the stowed wing, the yoke with round holes, the red cone covers,
    the tube rack on the deck), the visitors' photograph (ionosfera_mik_ka_B), 'A fully integrated payload section', and the Fregat camera
    view of the satellites separating (credit Roscosmos);
  - the 2009 display model photographed by Anatoly Zak (same page; gold body, white cones, white dish, one big wing).
Sizes: 430 kg, 0.8 m and a 10.0 m span are GCAT (planet4589.org, as given in the brief, 22 Dec 2026); 'a box with its longest edge about 1.5 m,
about 370 kg' and 'V-shaped transmitting antennas, 30 m tip to tip', 'eight pins in different directions' are habr.com/ru/post/670464 (read 22 Dec
2026); 370 kg is also russianspaceweb.com (read 22 Dec 2026).
WHAT IS OURS: the body's 0.80 x 1.40 x 0.72 m (GCAT's 0.8 m and habr's 'about 1.5 m' longest edge, the height from the clean-room photographs);
the wing's panels (0.52 x 1.10 m, five, cells 8 x 4 each), the yoke, the mast's 2.6 m and the crossbar's 1.4 m (scaled off the IKI CAD view);
the eight arms' 4.3 m each, which with the body gives GCAT's 10 m span (habr's 30 m tip-to-tip transmitting V is NOT drawn at that length:
we could not confirm it from a primary source); that the arms come out of the ends of the four deck tubes; the arms' dark colour (carbon
fibre, as an RRV-29 conference paper is reported to say); every small part's size and place.
Metres, the app's axes: Earth face (cones) +Z, long axis Y, the wing out of +X, cells +Y, mast toward -Z.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "ionosfera-m"

GOLD = "#C99A3E"        # Kapton foil, crinkled
GOLD_D = "#9C7428"      # brackets, hinges
GREY = "#A9AEB4"        # the deck frame, instrument boxes, panel frames
WHITE = "#E6E8E8"       # tubes, cones, dish, balls
DARK = "#24272D"        # yoke, sensor glass, saddles
MAST = "#7E654A"        # the mast and crossbar (brown carbon, as the IKI CAD draws it)
ARM = "#4A4E56"         # the carbon antenna arms
CELL = "#1F2B5A"        # cells
FRAME = "#8E949B"       # panel substrate
COPPER = "#B5663A"      # an instrument box (the CAD's orange unit)


class P:
    BX, BY, BZ = 0.90, 1.20, 0.80     # body: wing face to wing face, long axis (GCAT diameter 1.2), toward the Earth (GCAT length 0.8, incl. the deck)
    DECK = 0.07                       # the grey deck frame on the anti-Earth face
    PW, PL, GAP = 0.52, 1.10, 0.03    # one panel: along X, along Z; between panels
    NP = 5
    YOKE = 0.50                       # body face to the first panel
    CELLS = (6, 3)                    # along Z, along X
    WZ = -0.10                        # the wing's centre height
    MAST = 2.6
    BAR = 1.4
    ARM_L = 4.3


def body(m, p):
    bx, by, bz = p.BX, p.BY, p.BZ
    zt = -bz / 2 + p.DECK             # the top of the foil (the deck sits on it, toward -Z)
    hf = bz / 2 - zt
    zc = (zt + bz / 2) / 2
    for faces, seed in (("xX", 3), ("yY", 7), ("Z", 11)):
        m.add("foil", "foil", GOLD, lib.box((0, 0, zc), (bx - 0.004, by - 0.004, hf), crinkle=0.006, seed=seed, div=0.15, faces=faces))
    m.add("deck", "body", GREY, lib.box((0, 0, -bz / 2 + p.DECK / 2), (bx + 0.012, by + 0.012, p.DECK)))
    # vertical corner posts of the frame (they show at the foil's corners in the photographs), 6 mm proud, 6 mm past the Earth face
    posts = [lib.box((sx * bx / 2, sy * by / 2, zc + 0.003), (0.024, 0.024, hf + 0.006)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("posts", "body", GREY, lib.merge(posts))


def deck_rack(m, p):
    """Four long white tubes along Y on saddles over the deck: the stowed antenna arms; each tube end lets one arm out."""
    z0 = -p.BZ / 2
    zt = z0 - 0.06
    sad, tubes, caps = [], [], []
    ends = []
    for x in (-0.27, -0.09, 0.09, 0.27):
        for y in (-0.45, 0.0, 0.45):
            sad.append(lib.box((x, y, z0 - 0.02), (0.05, 0.04, 0.04)))
        a, b = V(x, -p.BY / 2 + 0.02, zt), V(x, p.BY / 2 - 0.02, zt)
        tubes.append(lib.frustum(a, b, 0.028, 0.028, 12))
        caps += [lib.frustum(a, a + V(0, -0.05, 0), 0.034, 0.022, 10), lib.frustum(b, b + V(0, 0.05, 0), 0.034, 0.022, 10)]
        ends += [(a + V(0, -0.05, 0), -1), (b + V(0, 0.05, 0), 1)]
    m.add("saddles", "body", DARK, lib.merge(sad))
    m.add("arm-tubes", "body", WHITE, lib.merge(tubes))
    m.add("arm-heads", "body", GOLD_D, lib.merge(caps))
    return ends


def arms(m, p, ends):
    """The ionosonde's eight arms, splayed out flat from the tube ends (dark carbon), a fan at each end of the body."""
    rods = []
    order = sorted(ends, key=lambda e: (e[1], e[0][0]))
    for side in (-1, 1):
        es = [e for e in order if e[1] == side]
        for k, (q, s) in enumerate(es):
            az = math.radians((-62, -22, 22, 62)[k])
            d = V(math.sin(az), s * math.cos(az), -0.04)
            d = lib.unit(d)
            rods.append(lib.rod(q, q + d * p.ARM_L, 0.012, 6))
    m.add("arms", "body", ARM, lib.merge(rods))


def mast(m, p):
    """The mast from the deck's -X/-Y corner toward -Z, with hinge collars, a sensor box and a T crossbar with two white balls."""
    x, y = -0.30, -0.52
    z0 = -p.BZ / 2
    top = z0 - p.MAST
    m.add("mast-foot", "body", GREY, lib.box((x, y, z0 - 0.04), (0.10, 0.10, 0.08)))
    m.add("mast", "body", MAST, lib.rod(V(x, y, z0 - 0.08), V(x, y, top), 0.028, 8))
    collars = [lib.frustum(V(x, y, z0 - 0.08 - f * (p.MAST - 0.08)), V(x, y, z0 - 0.08 - f * (p.MAST - 0.08) - 0.05), 0.042, 0.042, 10)
               for f in (0.03, 0.27, 0.52, 0.78)]
    m.add("collars", "body", WHITE, lib.merge(collars))
    m.add("mast-sensor", "body", COPPER, lib.box((x - 0.06, y, z0 - p.MAST * 0.62), (0.08, 0.07, 0.10)))
    hub = V(x, y, top)
    m.add("bar", "body", MAST, lib.rod(hub + V(0, -p.BAR / 2, 0), hub + V(0, p.BAR / 2, 0), 0.016, 8))
    m.add("hub", "body", GREY, lib.frustum(hub + V(-0.07, 0, 0), hub + V(0.07, 0, 0), 0.035, 0.035, 12))
    balls = [lib.sphere(hub + V(0, s * (p.BAR / 2 + 0.05), 0), 0.05, nlat=6, nlon=10) for s in (-1, 1)]
    m.add("balls", "body", WHITE, lib.merge(balls))
    clamps = [lib.frustum(hub + V(0, s * f * p.BAR / 2, 0), hub + V(0, s * (f * p.BAR / 2 + 0.04), 0), 0.026, 0.026, 8) for s in (-1, 1) for f in (0.5, 0.97)]
    m.add("bar-clamps", "body", GREY, lib.merge(clamps))


def earth_face(m, p):
    """Two big cone antennas on short necks, open toward the Earth (+Z), and a small patch antenna."""
    z = p.BZ / 2
    cones, necks = [], []
    for x, y in ((-0.16, -0.38), (0.16, 0.38)):
        necks.append(lib.frustum(V(x, y, z), V(x, y, z + 0.10), 0.055, 0.055, 14))
        cones.append(lib.frustum(V(x, y, z + 0.10), V(x, y, z + 0.40), 0.05, 0.15, 18, open_top=True))
        cones.append(lib.frustum(V(x, y, z + 0.40), V(x, y, z + 0.385), 0.15, 0.03, 18, caps=False))   # inner wall of the mouth
    m.add("cone-necks", "body", GREY, lib.merge(necks))
    m.add("cones", "body", WHITE, lib.merge(cones))
    m.add("nadir-box", "body", GREY, lib.box((0.20, -0.30, z + 0.04), (0.16, 0.12, 0.08)))
    m.add("nadir-glass", "body", DARK, lib.box((0.20, -0.30, z + 0.085), (0.10, 0.07, 0.01)))


def side_kit(m, p):
    """On the -X face the CAD's copper unit and a grey box with two round apertures; on the -Y end a white dish; a star tracker."""
    x = -p.BX / 2
    m.add("copper-unit", "body", COPPER, lib.box((x - 0.06, 0.25, 0.08), (0.12, 0.22, 0.24)))
    m.add("ap-box", "body", GREY, lib.box((x - 0.05, -0.20, 0.05), (0.10, 0.26, 0.18)))
    m.add("apertures", "body", DARK, lib.merge([lib.frustum(V(x - 0.10, yy, 0.05), V(x - 0.13, yy, 0.05), 0.045, 0.045, 12) for yy in (-0.26, -0.14)]))
    y = -p.BY / 2
    a = V(0.18, y, 0.08)
    m.add("dish-post", "body", GREY, lib.frustum(a, a + V(0, -0.08, 0), 0.03, 0.03, 10))
    dish = lib.lathe(a + V(0, -0.08, 0), (0, -1, 0), [(0.0, 0.01), (0.02, 0.07), (0.05, 0.13), (0.07, 0.15)], seg=20, closed=False)
    m.add("dish", "body", WHITE, dish)
    st = V(-0.20, y, -0.10)
    d = lib.unit(V(-0.2, -1, -0.5))
    m.add("st-mount", "body", GREY, lib.box(st + V(0, -0.025, 0), (0.09, 0.05, 0.09)))
    m.add("st-shade", "body", WHITE, lib.frustum(st + d * 0.05, st + d * 0.16, 0.035, 0.05, 14, caps=False))
    m.add("st-eye", "body", DARK, lib.disc(st + d * 0.051, -d, 0.03, 12))


def wing(m, p):
    """One wing out of +X: a dark yoke plate with a row of round holes, then five panels; hinge blocks between them."""
    x0 = p.BX / 2
    z = p.WZ
    m.add("drive", "body", GREY, lib.box((x0 + 0.04, 0, z), (0.08, 0.12, 0.14)))
    m.add("yoke", "body", DARK, lib.box((x0 + 0.08 + (p.YOKE - 0.10) / 2, 0, z), (p.YOKE - 0.10, 0.02, 0.42)))
    holes = [lib.frustum(V(x0 + 0.17 + k * 0.095, -0.016, z), V(x0 + 0.17 + k * 0.095, 0.016, z), 0.032, 0.032, 12, caps=False) for k in range(4)]
    m.add("yoke-holes", "body", GREY, lib.merge(holes))
    m.add("yoke-arms", "body", DARK, lib.merge([lib.rod(V(x0 + p.YOKE - 0.02, 0, z + s * 0.20), V(x0 + p.YOKE - 0.006, 0, z + s * p.PL * 0.42), 0.012, 6) for s in (-1, 1)]))
    hinges = []
    for k in range(p.NP):
        xc = x0 + p.YOKE + p.PW / 2 + k * (p.PW + p.GAP)
        for role, col, mesh in lib.cell_panel(V(xc, 0, z), (0, 0, 1), (1, 0, 0), p.PL, p.PW, p.CELLS, 0.008, FRAME, cell_col=CELL,
                                              thick=0.022, back_col=FRAME, border=0.02, flush=True):
            m.add("panel", role, col, mesh)
        xh = xc - p.PW / 2 - p.GAP / 2
        hinges += [lib.box(V(xh, 0, z + s * p.PL * 0.36), (p.GAP + 0.03, 0.032, 0.05)) for s in (-1, 1)]
    m.add("hinges", "body", GOLD_D, lib.merge(hinges))


def build():
    p = P
    m = Model("ionosfera-m")
    body(m, p)
    ends = deck_rack(m, p)
    arms(m, p, ends)
    mast(m, p)
    earth_face(m, p)
    side_kit(m, p)
    wing(m, p)
    return m
