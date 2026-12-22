"""Kepler AETHER-2 (smallsat batch, 21 Dec 2026): the 2023 optical-relay pathfinder (GCAT: maker KEPLER/UTIAS SFL, bus Aether, 'Box + 2 pan',
125 kg, 0.5 m, span 2.0 m), a different, earlier craft than the tranche-1 AETHER-3 to -12 (kepler_aether.py), on the part library of
tools/stage-builder/lib.py.

WHAT MAKES IT AETHER-2 (read off Kepler's own photographs of the pathfinder):
  1. a near-cubic body of bare, bolted aluminium panels with a dark-edged frame, not blanketed;
  2. two solar panels, one folded against each of two opposite faces, each a gold-amber circuit board with two fields of dark cells
     with clipped corners either side of a middle strip, white hold-down pads round the edge;
  3. on top, the optical terminal: a silver cylinder lying on its side with a black ring round its aperture, beside a gold-wrapped box,
     and a short white cylinder (a star tracker or sensor head) at one corner;
  4. on one face two tall, thin silver plates leaning out in a V, with a small gold plate between them.
Photographs, looked at only (Kepler Communications, all rights reserved; nothing traced, nothing shipped): the pathfinder with Kepler's
team in a clean room, panels stowed, from a corner (newspace.im 'Kepler-Aether2.jpg'), and the pathfinder on its cart at the Canadian
Space Agency's test hall with its team, from the other side (newspace.im 'Kepler-Aether.jpg').
Sizes: 125 kg, 0.5 m, span 2.0 m are GCAT's (McDowell, read 20 Dec 2026).
WHAT IS OURS: the body's 0.5 x 0.6 x 0.5 m (the cell face reads wider than tall against people in the photographs), the panels'
0.62 x 0.48 m and the 0.07 m yoke (to come near GCAT's 2.0 m: 1.88 m), the wings' angle (turned about X so the cells face +Y, the app's
convention; no picture shows them deployed), the cell count, every top-deck part's size and place, the floor (never seen).
Metres, the app's axes: the terminal deck on +Z toward the Earth, wings out of +/-X, cells +Y.
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "kepler-aether-2"

ALU = "#C2C7CD"         # bare aluminium panels
ALU_D = "#8E959F"       # bolted frame edges
AMBER = "#D49A2E"       # the panels' gold-amber circuit board
CELL = "#1A2140"
WHITE = "#E6E7E4"
GOLD = "#D8A73E"        # gold-wrapped terminal box
SILVER = "#D9DDE2"
DARK = "#22252B"

BX, BY, BZ = 0.5, 0.6, 0.5
PW, PL = 0.62, 0.48
YOKE = 0.07


def body(m):
    m.add("body", "body", ALU, lib.box((0, 0, 0), (BX, BY, BZ)))
    # the frame: rails on all twelve edges
    rails = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            rails.append(lib.box((sx * BX / 2, sy * BY / 2, 0), (0.02, 0.02, BZ + 0.02)))
        for sz in (-1, 1):
            rails.append(lib.box((sx * BX / 2, 0, sz * BZ / 2), (0.02, BY + 0.02, 0.02)))   # ends reach the corner posts' outer faces, not the body's faces
    for sy in (-1, 1):
        for sz in (-1, 1):
            rails.append(lib.box((0, sy * BY / 2, sz * BZ / 2), (BX + 0.02, 0.02, 0.02)))
    # rows of bolts round every side panel (the photographs show bolted, bare panels)
    for n, u, half_u, half_v, off in (((1, 0, 0), (0, 1, 0), BY / 2, BZ / 2, BX / 2), ((-1, 0, 0), (0, 1, 0), BY / 2, BZ / 2, BX / 2),
                                      ((0, 1, 0), (1, 0, 0), BX / 2, BZ / 2, BY / 2), ((0, -1, 0), (1, 0, 0), BX / 2, BZ / 2, BY / 2)):
        n, u = V(n), V(u)
        w = np.cross(n, u)
        for t in np.linspace(-0.85, 0.85, 7):
            for s_ in (-1, 1):
                rails.append(lib.disc(n * (off + 0.011) + u * t * half_u + w * s_ * (half_v - 0.03), n, 0.006, 6))
                rails.append(lib.disc(n * (off + 0.011) + w * t * half_v + u * s_ * (half_u - 0.03), n, 0.006, 6))
    m.add("frame", "body", ALU_D, lib.merge(rails))
    # white strip plates on the +/-X faces (under the stowed panels in the photographs; behind the wing roots here)
    strips = [lib.box((sx * (BX / 2 + 0.004), y, 0), (0.008, 0.05, 0.36)) for sx in (-1, 1) for y in (-0.2, 0.2)]
    m.add("strips", "body", WHITE, lib.merge(strips))
    # the -Y face: two tall thin silver plates leaning out in a V, a small gold plate with dark slots between them
    vee = []
    for sx in (-1, 1):
        R = lib.rot("y", sx * 14)
        vee.append(lib.box(V(sx * 0.13, -BY / 2 - 0.03, 0.0), (0.07, 0.008, 0.44), R))
    m.add("vee-plates", "body", SILVER, lib.merge(vee))
    m.add("gold-plate", "body", GOLD, lib.box((0, -BY / 2 - 0.005, 0.07), (0.08, 0.01, 0.08)))
    m.add("slots", "body", DARK, lib.merge([lib.box((0, -BY / 2 - 0.012, 0.07 + dz), (0.06, 0.004, 0.008)) for dz in (-0.02, 0, 0.02)]))
    m.add("sensor", "body", WHITE, lib.frustum((0, -BY / 2, -0.12), (0, -BY / 2 - 0.035, -0.12), 0.035, 0.035, 14))
    # the floor: a dark separation-system interface (ours)
    m.add("floor-ring", "body", DARK, lib.frustum((0, 0, -BZ / 2), (0, 0, -BZ / 2 - 0.03), 0.12, 0.12, 18))


def top(m):
    z = BZ / 2
    # the optical terminal: a silver cylinder on its side, aperture to +Y, black ring round it, on a short pedestal
    a, b = V(0.08, -0.08, z + 0.1), V(0.08, 0.16, z + 0.1)
    # the cylinder's +Y end is open: the black ring (annulus) and the lens (disc inside it) make up that end face side by side, no overlap
    m.add("terminal", "body", SILVER, lib.merge([lib.frustum(a, b, 0.07, 0.07, 18, open_top=True), lib.box((0.08, 0.02, z + 0.02), (0.1, 0.18, 0.04))]))
    m.add("aperture", "body", DARK, lib.merge([lib.disc(b, (0, 1, 0), 0.07, 18, r_in=0.042),
                                               lib.frustum(b, b + V(0, 0.025, 0), 0.075, 0.075, 18, open_top=True)]))
    m.add("lens", "body", "#3B4A63", lib.disc(b, (0, 1, 0), 0.042, 18))
    # the gold-wrapped box behind it and harness lumps
    m.add("terminal-box", "foil", GOLD, lib.merge([lib.box((-0.1, 0.0, z + 0.07), (0.2, 0.26, 0.14), crinkle=0.008, seed=5, div=0.05),
                                                    lib.box((0.08, -0.16, z + 0.04), (0.12, 0.08, 0.08), crinkle=0.008, seed=6, div=0.04)]))
    # the white cylinder at the corner
    m.add("tracker", "body", WHITE, lib.frustum((-0.17, -0.22, z), (-0.17, -0.22, z + 0.09), 0.045, 0.045, 16, open_top=True))
    m.add("tracker-eye", "body", DARK, lib.disc((-0.17, -0.22, z + 0.07), (0, 0, 1), 0.035, 12))


def wings(m):
    for sgn in (-1, 1):
        x0 = sgn * (BX / 2 + YOKE)
        m.add("yoke", "body", ALU_D, lib.merge([lib.rod((sgn * BX / 2, 0, 0.0), (x0, 0, 0.0), 0.012, 6), lib.box((x0, 0, 0), (0.02, 0.04, 0.2))]))
        c = V(x0 + sgn * PW / 2, 0, 0)
        for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), PL, PW, (7, 6), 0.006, AMBER, cell_col=CELL, thick=0.016, border=0.022, flush=True):
            m.add("panel", role, col, mesh)
        # the middle strip between the two cell fields and the white hold-down pads round the edge
        m.add("strip", "body", AMBER, lib.box(c + V(0, 0.013, 0), (0.05, 0.004, PL - 0.02)))
        pads = []
        for dx in (-0.29, -0.1, 0.1, 0.29):
            for dz in (-1, 1):
                p = c + V(dx, 0.008, dz * (PL / 2 - 0.011))
                pads.append(lib.frustum(p, p + V(0, 0.006, 0), 0.009, 0.009, 8))
        for dz in (-0.12, 0.12):
            for dx in (-1, 1):
                p = c + V(dx * (PW / 2 - 0.011), 0.008, dz)
                pads.append(lib.frustum(p, p + V(0, 0.006, 0), 0.009, 0.009, 8))
        p = c + V(0, 0.018, 0)
        pads.append(lib.box(p, (0.035, 0.006, 0.035), faces="xXYzZ"))   # sits on the strip (top 6 mm above it), no hidden bottom face
        m.add("pads", "body", WHITE, lib.merge(pads))


def build():
    m = Model("kepler_aether2")
    body(m)
    top(m)
    wings(m)
    return m
