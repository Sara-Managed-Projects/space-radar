"""GEESAT (Geely Future Mobility Constellation, Geespace / Geely Technology Group; GCAT "Geely Xingzuo", maker GWCG, bus GPS100): the 63 navigation-augmentation,
IoT and remote-sensing satellites of 2022-2025 (GEESAT-1 01 ... GEESAT-6 11), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT GEESAT (written down before building, read off the operator's flight photographs and renders):
  1. a flat, wide box whose Earth face is a WHITE plate carrying four open white lattice antenna cages (crossed boards with copper-orange printed elements inside)
     in its corners and, between them, a white block with diagonal gold stripes;
  2. a black tube (star-tracker baffle) leaning out over one long edge of the Earth face, and small brass stub antennas on cones;
  3. white side walls with a band of amber Kapton foil toward the back (the launch-adapter face, also amber foil);
  4. two wings of three long panels, black-blue cells, black backs with pale harness runs, carried on an A-frame yoke from the middle of the two short-axis faces;
     stowed, each wing's stack covers one side wall.
Looked at only (nothing traced or shipped): the GEESAT-1 flight units of June 2022 in the CZ-2C fairing (Xinhua-style launch photos carried by lanjinger.com, 2 Jun 2022)
and on their carts / dispenser (newspace.im's Geespace gallery); the 2025 groups stacked on the Jielong-3 dispenser (geespace.com, "吉利星座第四轨卫星实拍" and
"吉利星座第六轨卫星"); the operator's deployed renders (Geespace slide on 163.com, 12 Jan 2024; geespace.com home page "吉利星座.jpg"; Gunter's Space Page geesat-1__1.jpg).
Sizes: GCAT (McDowell, satcat 2026-12-20) gives 130 kg, length 1.0 m, diameter 0.5 m, span 2.0 m, "Box + 2 pan". The flight photographs show a box about 1 m on its long side
(scaled from the 3.35 m CZ-2C fairing around the stack, and from the people beside the carts), so the Earth face is 1.0 x 0.86 m and the depth 0.46 m (GCAT's 0.5).
WHAT IS OURS: the 0.86 m width and 0.46 m depth (read off the photographs, not published); the panel size (0.92 x 0.42 m: each stowed panel covers a side wall) and the
three panels a wing (as both operator renders show), which give a 3.9 m span where GCAT says 2.0 m (GCAT's span is not consistent with three panels that each cover a
side wall); the yoke length; the cell count; the cage and block sizes; the brass stubs' and baffle's places, from one photograph each.
Metres, the app's axes: the Earth face on +Z, the wings out of the +/-X faces, the cells facing +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "geesat"

WHITE = "#E4E5E1"       # the painted Earth plate and wall bands
CAGE = "#F3F3EF"        # the lattice antenna cages (white plastic)
AMBER = "#C8873A"       # Kapton foil, crinkled
CELL = "#1B2238"
BACK = "#202226"        # panel backs and edges
FRAME = "#3A3D44"
SILVER = "#B7BBC2"
COPPER = "#C96F2C"      # the printed elements inside the cages
GOLD = "#C9A447"        # the stripes on the middle block, brass stubs
BLACK = "#121316"

BX, BY, BZ = 0.86, 1.00, 0.46     # body: X across the wings, Y along the wing hinges, Z depth (Earth face +Z)
PW, PL, GAP = 0.42, 0.92, 0.012   # one panel: along X (width) and Z (length)
YOKE = 0.24
TOP = BZ / 2


def body(m):
    # the white upper band of the walls and the amber foil below it, the amber back (adapter) face, the white Earth plate with a small lip
    band = 0.15
    m.add("wall-band", "body", WHITE, lib.box((0, 0, TOP - band / 2), (BX, BY, band), faces="xXyY"))
    fz = (BZ - band)
    m.add("foil", "foil", AMBER, lib.box((0, 0, -BZ / 2 + fz / 2), (BX - 0.004, BY - 0.004, fz), crinkle=0.006, seed=5, div=0.08, faces="xXyYz"))
    m.add("earth-plate", "body", WHITE, lib.box((0, 0, TOP + 0.006), (BX + 0.012, BY + 0.012, 0.012)))
    # the launch-adapter brackets on the back face
    m.add("adapter-feet", "body", SILVER, lib.merge([lib.box((sx * 0.25, sy * 0.32, -BZ / 2 - 0.015), (0.08, 0.08, 0.03)) for sx in (-1, 1) for sy in (-1, 1)]))
    # hold-down fittings and hinge brackets on the two wing walls (where the stowed stacks are held)
    fit = []
    for sx in (-1, 1):
        for y in (-0.42, 0.0, 0.42):
            fit.append(lib.box((sx * (BX / 2 + 0.015), y, TOP - 0.06), (0.03, 0.05, 0.045)))
        for y in (-0.42, 0.42):
            fit.append(lib.box((sx * (BX / 2 + 0.012), y, -BZ / 2 + 0.07), (0.024, 0.04, 0.04)))
    m.add("hold-downs", "body", SILVER, lib.merge(fit))
    # a small truss bracket on the -Y wall's band and a connector box, as the 2022 photographs show
    m.add("wall-bits", "body", SILVER, lib.merge([lib.box((0.28, -BY / 2 - 0.02, TOP - 0.06), (0.06, 0.04, 0.08)),
                                                  lib.box((-0.05, BY / 2 + 0.015, TOP - 0.05), (0.09, 0.03, 0.06))]))


def cage(cx, cy, s=0.21, h=0.12):
    """One lattice antenna: an open white frame cube, two crossed boards inside, copper elements on the boards."""
    z0 = TOP + 0.012
    t = 0.012
    edges = []
    for dx in (-1, 1):
        for dy in (-1, 1):
            edges.append(lib.box((cx + dx * (s / 2 - t / 2), cy + dy * (s / 2 - t / 2), z0 + h / 2), (t, t, h)))
    for z in (z0 + t / 2, z0 + h - t / 2):
        for d in (-1, 1):
            edges.append(lib.box((cx + d * (s / 2 - t / 2), cy, z), (t, s, t)))
            edges.append(lib.box((cx, cy + d * (s / 2 - t / 2), z), (s, t, t)))
    # the base board and two crossed boards (a lattice of walls), each 0.004 thick
    # (smallsat-2) the base board fits inside the frame's bottom edges and has no underside, so no face of it lies on a frame face
    boards = [lib.box((cx, cy, z0 + 0.004), (s - 2 * t, s - 2 * t, 0.008), faces="xXyYZ")]
    boards.append(lib.box((cx, cy, z0 + h * 0.45), (s - 0.02, 0.006, h * 0.8)))
    boards.append(lib.box((cx, cy, z0 + h * 0.45), (0.006, s - 0.02, h * 0.8)))
    boards.append(lib.box((cx, cy, z0 + h * 0.75), (s - 0.02, s - 0.02, 0.005)))
    cu = []
    for k in (-1, 1):
        # printed dipole arms and feed lines, on both faces of both boards: 12.5 mm through a 6 mm board, so each face stands 3.25 mm clear (smallsat-2)
        cu.append(lib.box((cx + k * s * 0.22, cy, z0 + h * 0.62), (s * 0.3, 0.0125, 0.012)))
        cu.append(lib.box((cx, cy + k * s * 0.22, z0 + h * 0.55), (0.0125, s * 0.3, 0.012)))
        cu.append(lib.box((cx + k * s * 0.08, cy, z0 + h * 0.35), (0.01, 0.0125, h * 0.45)))
        cu.append(lib.box((cx, cy + k * s * 0.08, z0 + h * 0.32), (0.0125, 0.01, h * 0.45)))
        cu.append(lib.box((cx + k * s * 0.3, cy + k * s * 0.3, z0 + h * 0.2), (0.012, 0.012, h * 0.35)))
    return lib.merge(edges), lib.merge(boards), lib.merge(cu)


def earth_face(m):
    fr, bd, cu = [], [], []
    for sx in (-1, 1):
        for sy in (-1, 1):
            a, b, c = cage(sx * 0.27, sy * 0.33)
            fr.append(a); bd.append(b); cu.append(c)
    m.add("cage-frames", "body", CAGE, lib.merge(fr))
    m.add("cage-boards", "body", WHITE, lib.merge(bd))
    m.add("cage-elements", "body", COPPER, lib.merge(cu))
    # the middle block with diagonal gold stripes
    zb = TOP + 0.012
    m.add("striped-block", "body", WHITE, lib.box((0.0, 0.02, zb + 0.06), (0.13, 0.16, 0.12)))
    stripes = []
    ca, sa = math.cos(math.radians(35)), math.sin(math.radians(35))
    for k, L in ((-2, 0.06), (-1, 0.12), (0, 0.16), (1, 0.12), (2, 0.06)):
        # each stripe sunk 1 mm into the block and standing 7 mm proud of it (smallsat-2: 1.5 mm and then 3.5 mm proud still broke up on the runner's sheet)
        stripes.append(lib.box((-sa * 0.034 * k, 0.02 + ca * 0.034 * k, zb + 0.123), (L, 0.014, 0.008), lib.rot("z", 35)))
        stripes.append(lib.box((0.068, 0.02 + 0.03 * k, zb + 0.06 + 0.012 * k), (0.008, 0.014, 0.085 if abs(k) < 2 else 0.05), lib.rot("x", -35)))
    m.add("stripes", "body", GOLD, lib.merge(stripes))
    # the star-tracker baffle leaning out over the +Y edge, on an amber-wrapped foot
    p0 = V(0.0, BY / 2 - 0.05, TOP + 0.02)
    d = lib.unit(V(0, 0.55, 1.0))
    m.add("baffle-foot", "foil", AMBER, lib.frustum(p0 - d * 0.02, p0 + d * 0.03, 0.052, 0.046, 16))
    m.add("baffle", "body", BLACK, lib.frustum(p0 + d * 0.03, p0 + d * 0.2, 0.046, 0.05, 18, open_top=True))
    m.add("baffle-inside", "body", BLACK, lib.disc(p0 + d * 0.07, d, 0.045, 18))
    # brass stub antennas on silver cones, and a small copper cone (GNSS / TT&C)
    stubs, cones = [], []
    for (x, y, L) in ((-0.3, 0.06, 0.1), (0.3, -0.02, 0.05), (0.06, -0.28, 0.06)):
        cones.append(lib.frustum((x, y, TOP + 0.012), (x, y, TOP + 0.035), 0.02, 0.012, 10))
        stubs.append(lib.rod((x, y, TOP + 0.035), (x, y, TOP + 0.035 + L), 0.006, 8))
        stubs.append(lib.frustum((x, y, TOP + 0.035 + L), (x, y, TOP + 0.045 + L), 0.009, 0.004, 8))
    m.add("stub-bases", "body", SILVER, lib.merge(cones))
    m.add("stubs", "body", GOLD, lib.merge(stubs))
    # small sun sensor and fittings on the plate
    m.add("plate-bits", "body", SILVER, lib.merge([lib.box((0.0, -0.4, TOP + 0.022), (0.04, 0.04, 0.02)), lib.box((0.36, -0.46, TOP + 0.02), (0.03, 0.03, 0.016)),
                                                   lib.box((-0.36, 0.46, TOP + 0.02), (0.03, 0.03, 0.016))]))  # y 0.46: clear of the cages' corner posts


def wings(m):
    """Two wings of three panels each, in the X-Z plane, cells to +Y, carried on an A-frame yoke from the middle of each wing wall."""
    for sgn in (-1, 1):
        x_root = sgn * BX / 2
        x0 = x_root + sgn * YOKE
        # yoke: two tubes from a root hinge on the wall to the inner panel's edge near its ends, and a crossbar
        a = V(x_root + sgn * 0.03, 0, 0)
        m.add("yoke-root", "body", SILVER, lib.box((x_root + sgn * 0.02, 0, 0), (0.04, 0.09, 0.12)))
        tubes = [lib.rod(a, V(x0, 0, z), 0.011, 8) for z in (-PL * 0.38, PL * 0.38)]
        tubes.append(lib.rod(V(x0 - sgn * 0.01, 0, -PL * 0.42), V(x0 - sgn * 0.01, 0, PL * 0.42), 0.01, 8))
        m.add("yoke", "body", CAGE, lib.merge(tubes))
        hinges = []
        harness = []
        for k in range(3):
            xc = x0 + sgn * (PW / 2 + k * (PW + GAP))
            c = V(xc, 0, 0)
            # u = Z (length), v = X so n = u x v = +Y
            for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), PL, PW, (9, 4), 0.006, FRAME, cell_col=CELL, thick=0.022, back_col=BACK, border=0.014, flush=True):
                m.add("panel", role, col, mesh)
            # hinges between panels at both ends
            xh = x0 + sgn * k * (PW + GAP) - sgn * GAP / 2 if k else x0
            for z in (-PL * 0.36, PL * 0.36):
                hinges.append(lib.box((xh, 0, z), (0.03, 0.03, 0.05)))
            # the pale harness runs on the back (-Y)
            yb = -0.011 - 0.003
            harness.append(lib.box((xc + sgn * 0.08, yb, 0), (0.008, 0.004, PL * 0.8), ))
            harness.append(lib.box((xc, yb, PL * 0.3), (PW * 0.7, 0.004, 0.008)))
            harness.append(lib.box((xc - sgn * 0.1, yb, -PL * 0.12), (0.008, 0.004, PL * 0.45)))
        m.add("panel-hinges", "body", SILVER, lib.merge(hinges))
        m.add("panel-harness", "body", WHITE, lib.merge(harness))


def build():
    m = Model("geesat")
    body(m)
    earth_face(m)
    wings(m)
    return m
