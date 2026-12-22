"""HEAD-1 (smallsat batch, 21 Dec 2026): HEAD Aerospace's first AIS satellite (GCAT 2017-072B, launched 15 Nov 2017 on a Long March 4C
with FY-3D; built by SAST with HEAD), on the part library of tools/stage-builder/lib.py. Also the shared parts of the HEAD family:
(HEAD-3A..3E's builder, head_wn100.py, was dropped in merge train batch 8 for main's head-3-form.)

WHAT MAKES IT HEAD-1 (written down before building, and read off the operator's CAD view, its booth model and its two renders):
  1. a long box (876 x 410 x 436 mm) in gold foil, one end of it a pale grey module with the white sun-shade tube of a star tracker;
  2. two wings of two near-square panels each, held off the long side faces by a V of two thin yoke rods from one hinge bracket;
  3. on the face away from the Earth a square of four round white patch-antenna caps round one big flat disc antenna, and a small
     sun sensor;
  4. on the Earth face the AIS antennas: a splay of thin VHF whips standing out from a bracket.
Pictures, looked at only (HEAD Aerospace, all rights reserved; nothing traced, nothing shipped): the CAD view of the deployed craft on
slide 10 and the booth photograph (IAC 2016, the 1:1 model) on slide 2 of 'HEAD-1 satellite providing in-orbit operational data for
maritime services' (Kammy Brun, HEAD Aerospace, UN/South Africa Symposium, Stellenbosch, 12 Dec 2017, unoosa.org); the 'HEAD-1
Powerful micro-satellite for AIS' render on slide 16 there; and the render on Gunter's Space Page (head-1__1.jpg, from HEAD).
Sizes: 876 x 410 x 436 mm, 45 kg and 'two wings, 0.96 m2' are the operator's specification table on slide 10 (read 21 Dec 2026).
WHAT IS OURS: which 876 mm face is which (we take 876 along Y, 410 between the wing faces along X, 436 toward the Earth along Z, as the
CAD view reads), the panels' 0.47 x 0.51 m (0.96 m2 over four, near-square as the CAD shows) and so the 2.5 m span (GCAT's 2.0 m is a
round figure), the yokes' length, the cell count, every small part's size, the whips' count (four) and length (0.5 m), and the wings'
angle: the CAD has the panels lying in the plane of the anti-Earth face; we turn them about X so the cells face +Y, the app's
convention. The CAD's false colours (yellow, purple, green, orange) are drawn in the flight colours of the booth model and renders:
gold foil, white caps, black yokes, dark-blue cells.
Metres, the app's axes: Earth face (whips) +Z, long axis Y, wings out of +/-X, cells +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "head-1"

GOLD = "#C99A3E"        # the Kapton foil, crinkled
GOLD_D = "#A07A2C"      # hold-down bushes, brackets
GREY = "#B4B8BC"        # the pale end module
WHITE = "#E6E8E8"       # caps, sun-shade, radiator
DARK = "#1E2127"        # yokes, inside of the sun-shade
CELL = "#1B2A55"        # dark-blue cells
FRAME = "#3A3F48"       # panel substrate and frame
ROD = "#BFC3C8"         # whips
BLUE = "#4C7FB8"        # sun sensor glass


class P:
    """HEAD-1's numbers (see the docstring)."""
    BX, BY, BZ = 0.410, 0.876, 0.436   # body: between wing faces, long axis, toward the Earth
    END = 0.26                         # length of the grey end module at -Y
    PW, PL = 0.47, 0.51                # one panel: along X (span), along Z
    GAP, YOKE = 0.02, 0.11             # between panels; body face to the inner panel edge
    CELLS = (12, 11)                   # along Z, along X
    WHIP_L, WHIPS = 0.50, 4
    CAPS = 4
    DISC_R = 0.075


def body(m, p):
    bx, by, bz = p.BX, p.BY, p.BZ
    yg = -by / 2 + p.END              # where the foil ends and the grey module begins
    lf = by / 2 - yg
    yc = (yg + by / 2) / 2
    for faces, seed in (("xX", 3), ("zZ", 7), ("Y", 11)):
        m.add("foil", "foil", GOLD, lib.box((0, yc, 0), (bx - 0.002, lf - 0.002, bz - 0.002), crinkle=0.005, seed=seed, div=0.05, faces=faces))
    m.add("end-module", "body", GREY, lib.box((0, (-by / 2 + yg) / 2, 0), (bx, p.END, bz)))
    # a white radiator plate on the end module's side faces, a seam band where foil meets the module
    rad = [lib.box((s * (bx / 2 + 0.002), (-by / 2 + yg) / 2, -bz * 0.08), (0.004, p.END * 0.7, bz * 0.5)) for s in (-1, 1)]
    m.add("radiator", "body", WHITE, lib.merge(rad))
    m.add("seam", "body", GOLD_D, lib.box((0, yg + 0.004, 0), (bx + 0.006, 0.008, bz + 0.006)))
    # edge rails along the long edges (the frame shows at the foil's corners in the renders)
    # 6 mm past each end face (rail ends flush with the foil's end face fought it)
    rails = [lib.box((sx * bx / 2, 0, sz * bz / 2), (0.012, by + 0.012, 0.012)) for sx in (-1, 1) for sz in (-1, 1)]
    m.add("rails", "body", GREY, lib.merge(rails))


def star_tracker(m, p):
    """The white sun-shade tube on the -Y end face, low and to one side, leaning a little toward the anti-Earth side."""
    y0 = -p.BY / 2
    a = V(p.BX * 0.18, y0, p.BZ * 0.12)
    d = lib.unit(V(0.1, -1, -0.35))
    m.add("st-mount", "body", GREY, lib.box(a + V(0, -0.02, 0), (0.09, 0.04, 0.09)))
    # an open tube (no cap at its foot: the dark eye is the only face there, no depth fight)
    m.add("st-shade", "body", WHITE, lib.frustum(a + d * 0.03, a + d * 0.13, 0.038, 0.05, 18, caps=False))
    m.add("st-eye", "body", DARK, lib.disc(a + d * 0.031, -d, 0.03, 14))


def zenith(m, p, caps=None, disc_r=None):
    """The anti-Earth face (-Z): four round white patch caps on short posts in a square round a flat disc antenna, a sun sensor."""
    caps = p.CAPS if caps is None else caps
    disc_r = p.DISC_R if disc_r is None else disc_r
    z = -p.BZ / 2
    yc = (-p.BY / 2 + p.END + p.BY / 2) / 2   # the middle of the foil part
    posts, tops = [], []
    dx, dy = p.BX * 0.29, min(p.BY * 0.2, 0.16)
    spots = [(-dx, yc - dy), (dx, yc - dy), (-dx, yc + dy), (dx, yc + dy)][:caps]
    for x, y in spots:
        posts.append(lib.frustum((x, y, z), (x, y, z - 0.022), 0.034, 0.034, 16))
        tops.append(lib.dome((x, y, z - 0.022), 0.034, axis=(0, 0, -1), nlat=3, nlon=16, height=0.012))
    m.add("cap-posts", "body", GOLD_D, lib.merge(posts))
    m.add("caps", "body", WHITE, lib.merge(tops))
    m.add("disc-ant", "body", WHITE, lib.frustum((0, yc, z), (0, yc, z - 0.012), disc_r, disc_r * 0.96, 24))
    m.add("disc-hub", "body", GREY, lib.frustum((0, yc, z - 0.012), (0, yc, z - 0.02), disc_r * 0.25, disc_r * 0.2, 12))
    ys = p.BY / 2 - 0.06
    m.add("sun-sensor", "body", GREY, lib.box((-p.BX * 0.25, ys, z - 0.008), (0.05, 0.05, 0.016)))
    m.add("sun-glass", "body", BLUE, lib.box((-p.BX * 0.25, ys, z - 0.017), (0.036, 0.036, 0.006)))  # 4 mm proud of the sensor
    m.add("tm-patch", "body", WHITE, lib.box((p.BX * 0.22, ys, z - 0.004), (0.06, 0.06, 0.008)))


def whips(m, p, n=None, length=None):
    """The AIS (VHF) whips on the Earth face (+Z), splayed from a bracket near one end, as the CAD view shows."""
    n = p.WHIPS if n is None else n
    L = p.WHIP_L if length is None else length
    z = p.BZ / 2
    yb = p.BY * 0.18
    m.add("whip-bracket", "body", GREY, lib.box((0, yb, z + 0.012), (0.12, 0.06, 0.024)))
    rods, bases = [], []
    for k in range(n):
        az = math.radians(45 + 360 * k / n)
        tilt = math.radians(38)
        d = V(math.cos(az) * math.sin(tilt), math.sin(az) * math.sin(tilt), math.cos(tilt))
        p0 = V(0.045 * math.cos(az), yb + 0.022 * math.sin(az), z + 0.024)
        bases.append(lib.frustum(p0, p0 + d * 0.03, 0.009, 0.007, 8))
        rods.append(lib.rod(p0 + d * 0.03, p0 + d * L, 0.004, 6))
    m.add("whip-bases", "body", DARK, lib.merge(bases))
    m.add("whips", "body", ROD, lib.merge(rods))


def wings(m, p, yw=0.0):
    """Two wings of two panels, in the X-Z plane (cells +Y), each held off its side face by a V of two black yoke rods from one
    hinge bracket; small gold hold-down bushes on the panels."""
    for s in (-1, 1):
        x_root = s * p.BX / 2
        x_in = s * (p.BX / 2 + p.YOKE)
        hinge = V(x_root + s * 0.015, yw, 0)
        m.add("hinge", "body", GOLD_D, lib.box(hinge, (0.03, 0.04, 0.05)))
        yokes = [lib.rod(hinge, V(x_in, yw, sz * p.PL * 0.36), 0.008, 6) for sz in (-1, 1)]
        yokes.append(lib.rod(V(x_in, yw, -p.PL * 0.4), V(x_in, yw, p.PL * 0.4), 0.008, 6))
        m.add("yokes", "body", DARK, lib.merge(yokes))
        bushes = []
        for k in range(2):
            xc = s * (p.BX / 2 + p.YOKE + p.PW / 2 + k * (p.PW + p.GAP))
            c = V(xc, yw, 0)
            for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), p.PL, p.PW, p.CELLS, 0.004, FRAME, cell_col=CELL, thick=0.02, back_col=FRAME, border=0.012, flush=True):
                m.add("panel", role, col, mesh)
            for dx, dz in ((-0.3, -0.36), (0.3, 0.36), (0.0, 0.0)):
                q = c + V(dx * p.PW, 0.014, dz * p.PL)
                bushes.append(lib.frustum(q, q + V(0, 0.012, 0), 0.011, 0.009, 10))
            if k == 0:
                # the panel-to-panel hinge
                xh = s * (p.BX / 2 + p.YOKE + p.PW + p.GAP / 2)
                # 4 mm proud of both panel faces (a thinner block fought them)
                bushes += [lib.box(V(xh, yw, dz * p.PL * 0.3), (p.GAP + 0.02, 0.028, 0.04)) for dz in (-1, 1)]
        m.add("bushes", "body", GOLD_D, lib.merge(bushes))


def craft(name, p):
    m = Model(name)
    body(m, p)
    star_tracker(m, p)
    zenith(m, p)
    whips(m, p)
    wings(m, p)
    return m


def build():
    return craft("head-1", P)
