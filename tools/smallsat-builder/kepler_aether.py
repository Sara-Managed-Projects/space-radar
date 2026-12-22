"""Kepler AETHER, tranche 1 (smallsat batch, 21 Dec 2026): AETHER-3 to AETHER-12, the ten optical data-relay satellites Kepler
Communications launched on SpaceX's Twilight rideshare in January 2026 (GCAT 2026-004; bus "Kepler Gen2B", built in-house), on the
part library of tools/stage-builder/lib.py.

WHAT MAKES IT AETHER (written down before building, and read off Kepler's own photographs):
  1. a wide, flat slab of a body whose end faces are trapezoids (the long sides lean out toward the deck), wrapped in copper-orange
     Kapton with white radiator plates and small bare-aluminium plates on the ends;
  2. on the deck, in the middle, a flat white antenna tile on a black two-axis gimbal, held up by a tripod of gold-wrapped legs;
  3. silver optical-terminal boxes (Tesat SCOT80) leaning at an angle on the deck, their red launch covers on the upper end, and two
     larger finned silver boxes flanking the gimbal;
  4. short white cylindrical housings at the deck corners and a cluster of three small capped cylinders (one red) on a bare plate;
  5. two wings of four panels each (stowed as a stack on each long side), the cells dark blue with clipped corners on a copper-red
     substrate, white frames with yellow edge tape and a silver hexagonal hold-down boss in the middle of every panel.
Photographs, looked at only (Kepler Communications, all rights reserved; nothing traced, nothing shipped): the satellites at the
thermal-vacuum chamber (SpaceQ, 9 Jan 2026, and newspace.im 'KEPLER_Aether_testing_16x9'), the ten satellites on their carts in the
clean room seen from above (newspace.im 'Kepler_Aether_3'), two close views of the deck during integration ('Kepler_Aether_5', '_6'),
and the wing panels on the bench ('Kepler_Aether_4').
Sizes: 300 kg, 1.0 m x 1.5 m, span 6.0 m are GCAT's (McDowell, read 20 Dec 2026); about 260 kg is Kepler's earlier figure (SpaceQ).
WHAT IS OURS: the body's 0.5 m height and its 0.96 m / 0.66 m deck / floor widths (read off the photographs against the 1.5 m length),
the panels' 0.585 m x 1.45 m (four a side to make GCAT's 6.0 m), the wings' angle (turned about X so the cells face +Y, the app's
convention; the stowed stacks hinge along the long sides, the deployed root drive is not shown in any picture), every deck part's
size and place, the cell count, and the floor (never seen: a bare plate with a small separation ring).
Metres, the app's axes: the deck (antenna, terminals) on +Z toward the Earth, the body's 1.5 m along Y, wings out of +/-X, cells +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "kepler-aether"

KAPTON = "#C8702C"      # the copper-orange blankets
GOLD = "#D8A73E"        # gold-wrapped legs, harness lumps, the panels' yellow edge tape
ALU = "#B8BEC6"         # bare aluminium deck, frames, rails
SILVER = "#D6DADF"      # the terminals' bright silver boxes
WHITE = "#E6E7E4"       # radiators, antenna tile, round housings, panel frames
DARK = "#25282E"        # gimbal, apertures
RED = "#C7303A"         # launch covers
CELL = "#1B2342"
PCB = "#8B3B24"         # the copper-red substrate between cells
GREY = "#7E858F"

L, WT, WB, H = 1.5, 0.96, 0.66, 0.5   # body: length (Y), deck width, floor width (X), height (Z)
ZT, ZB = H / 2, -H / 2
PW, PL, NP = 0.585, 1.45, 4             # wing panels: width (X), length (Z), four a side
YOKE = 0.12


def corners(y):
    """The end face's trapezoid at y: floor-left, floor-right, deck-right, deck-left."""
    return [V(-WB / 2, y, ZB), V(WB / 2, y, ZB), V(WT / 2, y, ZT), V(-WT / 2, y, ZT)]


def body(m):
    yl, yh = -L / 2, L / 2
    a, b = corners(yl), corners(yh)
    # the sloped long sides and the deck: blankets (quad with crinkle); the ends separately with radiators
    sides = [
        (a[1], b[1], b[2], a[2], (1, 0, 0.3)),     # +X slope
        (b[0], a[0], a[3], b[3], (-1, 0, 0.3)),    # -X slope
    ]
    foil = []
    for k, (p, q, r, s, out) in enumerate(sides):
        foil.append(lib.quad(p, q, r, s, 8, 3, crinkle=0.008, seed=11 + k, outward=out))
    for k, (pts, out) in enumerate(((a, (0, -1, 0)), (b, (0, 1, 0)))):
        foil.append(lib.quad(pts[0], pts[1], pts[2], pts[3], 5, 3, crinkle=0.007, seed=21 + k, outward=out))
    # the deck: blankets over the ends, bare aluminium in the middle under the gimbal and terminal plates
    for k, (y0, y1) in enumerate(((-L / 2, -0.32), (0.32, L / 2))):
        foil.append(lib.quad(V(-WT / 2, y0, ZT), V(WT / 2, y0, ZT), V(WT / 2, y1, ZT), V(-WT / 2, y1, ZT), 6, 3, crinkle=0.012, seed=31 + k, outward=(0, 0, 1)))
    m.add("blankets", "foil", KAPTON, lib.merge(foil))
    # the bare deck plate fills exactly the gap between the two deck blankets (it no longer runs 1 cm under them)
    m.add("deck-plate", "body", ALU, lib.box((0, 0, ZT - 0.004), (WT, 0.64, 0.012)))
    # the floor plate without its end faces, which lay in the end blankets' planes
    m.add("floor", "body", ALU, lib.box((0, 0, ZB + 0.005), (WB, L, 0.012), faces="xXzZ"))
    m.add("sep-ring", "body", GREY, lib.frustum((0, 0, ZB - 0.001), (0, 0, ZB - 0.035), 0.16, 0.16, 20))
    # edge rails along the deck's long edges and the four slanted corners
    rails = []
    for sx in (-1, 1):
        # the long rails run 11 mm past the end faces, so their end caps stay >= 4 mm clear of the crinkled end blankets (crinkle 7 mm)
        rails.append(lib.rod((sx * WT / 2, -L / 2 - 0.011, ZT), (sx * WT / 2, L / 2 + 0.011, ZT), 0.012, 4))
        rails.append(lib.rod((sx * WB / 2, -L / 2 - 0.011, ZB), (sx * WB / 2, L / 2 + 0.011, ZB), 0.012, 4))
        for sy in (-1, 1):
            rails.append(lib.rod((sx * WB / 2, sy * L / 2, ZB), (sx * WT / 2, sy * L / 2, ZT), 0.012, 4))
    m.add("rails", "body", ALU, lib.merge(rails))
    # end faces: two white radiator plates and a small aluminium plate each, a red-tagged connector box on +Y
    rad, plates = [], []
    for sy in (-1, 1):
        y = sy * (L / 2 + 0.006)
        rad.append(lib.box((-0.13, y, 0.02), (0.2, 0.01, 0.26)))
        rad.append(lib.box((0.14, y, 0.06), (0.17, 0.01, 0.18)))
        plates.append(lib.box((0.14, y, -0.1), (0.1, 0.012, 0.07)))
        plates.append(lib.box((0.3, y, 0.0), (0.05, 0.02, 0.09)))
    m.add("radiators", "body", WHITE, lib.merge(rad))
    m.add("end-plates", "body", ALU, lib.merge(plates))
    m.add("end-port", "body", GREY, lib.frustum((0.3, L / 2 + 0.016, -0.07), (0.3, L / 2 + 0.03, -0.07), 0.025, 0.025, 12))


def gimbal_antenna(m):
    """The white flat antenna tile on a black two-axis gimbal, on a tripod of gold-wrapped legs, in the middle of the deck."""
    hub = V(0.0, 0.02, ZT + 0.3)
    feet = [V(0.17 * math.cos(a), 0.02 + 0.26 * math.sin(a), ZT) for a in (math.radians(90), math.radians(210), math.radians(330))]
    legs = []
    for f in feet:
        d = hub - f
        w = lib.unit(d)
        s_ = lib.unit(np.cross(w, (0, 0, 1)))
        R = np.column_stack([s_, np.cross(w, s_), w])
        legs.append(lib.box((f + hub) / 2, (0.05, 0.035, np.linalg.norm(d)), R, crinkle=0.005, seed=3, div=0.06))
    m.add("tripod", "foil", GOLD, lib.merge(legs))
    m.add("gimbal", "body", DARK, lib.merge([
        lib.box(hub + V(0, 0, 0.02), (0.09, 0.09, 0.07)),
        lib.frustum(hub + V(0, -0.06, 0.07), hub + V(0, 0.06, 0.07), 0.03, 0.03, 10),
        lib.rod(hub + V(-0.12, 0, 0.07), hub + V(0.12, 0, 0.07), 0.012, 6),
    ]))
    tilt = lib.rot("x", -12)
    tc = hub + V(0, 0, 0.13)
    m.add("antenna-tile", "body", WHITE, lib.box(tc, (0.34, 0.24, 0.03), tilt))
    # the tile's grid of radiating elements: a pale grey lattice of small squares
    els = [lib.box(tc + tilt @ V(x, y, 0.017), (0.03, 0.03, 0.004), tilt) for x in np.linspace(-0.14, 0.14, 6) for y in np.linspace(-0.09, 0.09, 4)]
    m.add("antenna-elements", "body", "#C9CCC8", lib.merge(els))


def terminal(c, yaw, pitch, size=(0.17, 0.3, 0.14), cap=True):
    """A silver box (an optical terminal or its electronics) leaning `pitch` degrees, its long axis turned `yaw` about Z."""
    R = lib.rot("z", yaw) @ lib.rot("x", pitch)
    c = V(c) + V(0, 0, size[2] / 2 + 0.03)
    box = lib.box(c, size, R)
    capm = None
    if cap:
        tip = c + R @ V(0, size[1] / 2, 0.01)
        capm = lib.frustum(tip, tip + R @ V(0, 0.035, 0), 0.055, 0.05, 14)
    return box, capm, R, c


def deck(m):
    boxes, caps, fins, lumps, darks = [], [], [], [], []
    # two optical terminals, diagonally across the deck, leaning outward with their red covers up
    for c, yaw, pitch in (((-0.26, -0.46, ZT), 200, 32), ((0.26, 0.46, ZT), 20, 32)):
        b, cp, R, cc = terminal(c, yaw, pitch)
        boxes.append(b)
        caps.append(cp)
        lumps.append(lib.box(V(c) + V(0, 0, 0.03), (0.2, 0.2, 0.06), crinkle=0.012, seed=int(yaw), div=0.05))
    # two larger finned boxes flanking the gimbal, leaning out to the sides
    for sx in (-1, 1):
        b, _, R, cc = terminal((sx * 0.31, 0.06, ZT), 90 * sx, 22, size=(0.2, 0.34, 0.15), cap=False)
        boxes.append(b)
        for k in range(5):
            fins.append(lib.box(cc + R @ V(-0.07 + k * 0.035, 0, 0.078), (0.01, 0.3, 0.008), R))
        lumps.append(lib.box(V(sx * 0.4, 0.06, ZT + 0.03), (0.12, 0.26, 0.06), crinkle=0.012, seed=40 + sx, div=0.05))
    # a third, smaller silver box near the -Y end (seen at the back of the deck in the integration photographs)
    b, cp, _, _ = terminal((0.3, -0.5, ZT), 160, 18, size=(0.14, 0.2, 0.12))
    boxes.append(b)
    caps.append(cp)
    m.add("terminals", "body", SILVER, lib.merge(boxes))
    m.add("covers", "body", RED, lib.merge(caps))
    m.add("fins", "body", ALU, lib.merge(fins))
    m.add("lumps", "foil", GOLD, lib.merge(lumps))
    # white cylindrical housings at the deck corners, open on top
    hous = []
    for x, y in ((-0.36, -0.62), (0.36, 0.64), (-0.36, 0.3)):
        hous.append(lib.frustum((x, y, ZT), (x, y, ZT + 0.1), 0.08, 0.08, 18, caps=False))   # no hidden floor cap on the deck (it lay under a gold lump)
        darks.append(lib.disc((x, y, ZT + 0.07), (0, 0, 1), 0.065, 14))
    m.add("housings", "body", WHITE, lib.merge(hous))
    # the cluster of three small capped cylinders on a bare plate, one cap red
    base = V(-0.2, 0.55, ZT)
    m.add("cluster-plate", "body", ALU, lib.box(base + V(0, 0, 0.04), (0.16, 0.08, 0.08)))
    cyl, red = [], []
    for k, dx in enumerate((-0.05, 0.0, 0.05)):
        p = base + V(dx, 0, 0.08)
        cyl.append(lib.frustum(p, p + V(0, 0, 0.05), 0.02, 0.02, 10))
        (red if k == 1 else cyl).append(lib.frustum(p + V(0, 0, 0.05), p + V(0, 0, 0.065), 0.022, 0.022, 10))
    m.add("cluster", "body", SILVER, lib.merge(cyl))
    m.add("cluster-cap", "body", RED, lib.merge(red))
    m.add("apertures", "body", DARK, lib.merge(darks))


def wings(m):
    """Two wings of four panels, out of the +/-X sides on a short yoke, cells to +Y."""
    for sgn in (-1, 1):
        xr = sgn * (WT + WB) / 4
        x0 = sgn * (WT / 2 + YOKE)
        m.add("yoke", "body", ALU, lib.merge([lib.rod((xr, 0, 0.05), (x0, 0, 0.05), 0.018, 8),
                                              lib.rod((xr, 0, -0.05), (x0, 0, -0.05), 0.012, 6),
                                              lib.box((x0, 0, 0), (0.02, 0.05, 0.3))]))   # 4 mm clear of the first panel's edge tape
        for k in range(NP):
            xc = x0 + sgn * (PW / 2 + 0.008 + k * (PW + 0.01))
            c = V(xc, 0, 0)
            for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), PL, PW, (12, 5), 0.008, WHITE, cell_col=CELL, thick=0.02, back_col=PCB, border=0.022, flush=True):
                m.add("panel", role, col, mesh)
            # yellow edge tape on the two long edges, the hexagonal hold-down boss in the middle
            # the tape wraps the edge 4 mm clear of the panel's back and ends (no face of it in a panel face's plane)
            m.add("edge-tape", "body", GOLD, lib.merge([lib.box(c + V(dx, 0.0005, 0), (0.012, 0.029, PL + 0.008)) for dx in (-PW / 2, PW / 2)]))
            boss = c + V(0, 0.014, 0)
            m.add("holddown", "body", SILVER, lib.prism(boss, (0, 1, 0), 6, 0.11, 0.012))
            m.add("holddown-core", "body", GOLD, lib.frustum(boss + V(0, 0.012, 0), boss + V(0, 0.02, 0), 0.022, 0.022, 10))
            if k < NP - 1:
                xh = xc + sgn * (PW / 2 + 0.005)
                m.add("hinge", "body", GREY, lib.merge([lib.rod((xh, 0, z - 0.06), (xh, 0, z + 0.06), 0.008, 6) for z in (-0.5, 0.5)]))


def build():
    m = Model("kepler_aether")
    body(m)
    gimbal_antenna(m)
    deck(m)
    wings(m)
    return m
