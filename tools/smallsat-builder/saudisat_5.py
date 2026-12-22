"""SaudiSat 5A and 5B (smallsat batch, 21 Dec 2026): KACST's 425 kg Earth-observation pair (Long March 2D, Jiuquan, 7 Dec 2018), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT SAUDISAT 5 (written down before building, read off KACST's own artwork):
  1. a two-metre craft in three stacked parts: a black octagonal top deck, a white box section below it, and a long round telescope barrel wrapped in silver foil;
  2. a gold launch-adapter ring on the black top deck (the end away from Earth) with a dark box inside it and short rods at the deck's edge;
  3. two long dark solar panels standing off the barrel's sides on silver ladder frames, held at the white section by copper-coloured hinge brackets and at the barrel's end by a copper clamp;
  4. two small dark solar panels on the deck's rim, tilted outward;
  5. the telescope's dark aperture at the Earth end (the render's flag and logo decals on the barrel are NOT drawn: no flag, logo or lettering).
References, looked at only (not shipped, nothing traced): KACST's artwork of SaudiSat 5A with 5B behind it, over the Earth at night (Gunter's Space Page, Saudisat 5A, 5B,
space.skyrocket.de/img_sat/saudisat-5__2.jpg, credit KACST, all rights reserved); the other picture on Gunter's page (saudisat-5__1.jpg, a CAD drawing of a different, square
KACST bus, used only to rule it out); news of the launch (CGTN, Saudi Gazette, SatNews, NASASpaceflight, Dec 2018), which show the launch, not the craft.
No photograph of the flight craft, no drawing and no published dimensions beyond GCAT's were found: this is matched to ONE operator render seen from one side.
Sizes: 425 kg, shape 'Box', 2.0 x 1.0 x 2.0 m (GCAT, J. McDowell, read 2026-12-20); 425 kg also at Gunter's Space Page and Wikipedia (read 2026-12-21). We take 1.0 m as the octagon's
width across flats and 2.0 m as the craft's length, and read the other proportions off the render (barrel 0.76 of the deck's width, deck 0.25 m, white section 0.32 m).
WHAT IS OURS: every proportion except the 2.0 m length and 1.0 m width; the octagon (the render shows chamfered corners); the number of long panels (two: one is seen face-on,
the other only as its hinge brackets and an edge); the cell grid; the box inside the ring; the far side, which the render does not show; and the aperture at the Earth end.
Metres, the app's axes for a satellite: the telescope's aperture on +Z (Earth), the adapter ring on -Z, the long panels out of the +/-X sides facing outward.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "saudisat-5"

DECK = "#24262B"       # the black deck
WHITE = "#E4E7EA"      # white radiator panels
MLI = "#C8CDD4"        # the barrel's silver foil
GOLD = "#B8963E"       # the adapter ring
COPPER = "#B0662F"     # hinge brackets and clamps
ALU = "#B9BEC6"        # ladder frames, rods
CELL = "#3B2A1F"       # dark brown cells, as the render shows them
BACK = "#2B2826"
DARK = "#15171B"

W = 1.0          # octagon across flats (GCAT 1.0 m)
L = 2.0          # overall length (GCAT 2.0 m)
ZD0, ZD1 = -1.0, -0.75     # the black deck
ZW1 = -0.43                # the white section's lower edge
RB = 0.38                  # the barrel's radius
ZB1 = 0.97                 # the barrel's Earth end
np = lib.np


def octa(z0, z1, across, col, name, role="body"):
    return lib.prism((0, 0, z0), (0, 0, 1), 8, across, z1 - z0, start=(1, 0, 0))


def body(m):
    m.add("deck", "body", DECK, octa(ZD0, ZD1, W, DECK, "deck"))
    # the white section: an octagon a little narrower, with white panels standing proud on its eight faces
    m.add("white", "body", WHITE, octa(ZD1, ZW1, W * 0.97, WHITE, "white"))
    seams = []
    for k in range(8):
        a = 2 * math.pi * k / 8
        n = V(math.cos(a), math.sin(a), 0)
        t = V(-math.sin(a), math.cos(a), 0)
        c = n * (W * 0.97 / 2 + 0.002) + V(0, 0, (ZD1 + ZW1) / 2)
        # the seam is a real rib standing 4 mm out of the white face (not a strip 2 mm over it, which fought it); its hidden inner face is not drawn
        seams.append(lib.box(c, (0.006, ZW1 - ZD1 - 0.02, 0.004), np.column_stack([t, V(0, 0, 1), n]), faces="xXyYZ"))
        # bolt rows along the panels' edges
        for zz in (ZD1 + 0.03, ZW1 - 0.03):
            for s in (-0.12, 0.0, 0.12):
                p = c + t * s + V(0, 0, zz - (ZD1 + ZW1) / 2)
                seams.append(lib.frustum(p, p + n * 0.004, 0.006, 0.006, 6))
    m.add("white-seams", "body", ALU, lib.merge(seams))
    # a step from the white section down to the barrel
    m.add("shoulder", "body", WHITE, lib.frustum((0, 0, ZW1), (0, 0, ZW1 + 0.04), W * 0.5, RB + 0.01, 24))
    # the barrel, in crinkled silver foil
    m.add("barrel", "foil", MLI, lib.lathe(V(0, 0, ZW1 + 0.04), V(0, 0, 1),
                                           [(0.0, RB), (0.3, RB + 0.004), (0.7, RB - 0.003), (1.1, RB + 0.003), (ZB1 - ZW1 - 0.04, RB)], seg=28))
    # foil wrinkles: a few soft hoops
    m.add("barrel-hoops", "foil", "#B4BAC3", lib.merge([lib.torus((0, 0, z), (0, 0, 1), RB + 0.003, 0.006, 28, 4) for z in (-0.05, 0.35, 0.75)]))
    # the Earth end: a dark aperture inside a rim
    m.add("aperture-rim", "body", ALU, lib.merge([lib.disc((0, 0, ZB1), (0, 0, 1), RB, 28, r_in=RB * 0.72),
                                                  lib.frustum((0, 0, ZB1 - 0.005), (0, 0, ZB1 + 0.03), RB * 0.74, RB * 0.72, 28, caps=False)]))
    m.add("aperture", "body", DARK, lib.disc((0, 0, ZB1 + 0.02), (0, 0, 1), RB * 0.72, 28))
    # no decals: the render's flag and logo are not drawn (house rule: no flag, logo or lettering on a mesh)


def top(m):
    """The black deck's top (-Z): the gold adapter ring, a box inside it, rods at the rim."""
    z = ZD0
    m.add("ring", "body", GOLD, lib.merge([lib.frustum((0, 0, z), (0, 0, z - 0.06), 0.33, 0.33, 32, caps=False),
                                           lib.disc((0, 0, z - 0.06), (0, 0, -1), 0.345, 32, r_in=0.30),
                                           lib.disc((0, 0, z - 0.035), (0, 0, -1), 0.34, 32, r_in=0.31)]))
    m.add("ring-box", "body", "#4A4E57", lib.merge([lib.box((0.02, 0.03, z - 0.07), (0.3, 0.2, 0.14)),
                                                    lib.box((-0.12, -0.08, z - 0.04), (0.12, 0.1, 0.08))]))
    rods, tips = [], []
    for k in (1, 3, 6):
        a = 2 * math.pi * (k + 0.5) / 8
        p = V(0.47 * math.cos(a), 0.47 * math.sin(a), z)
        rods.append(lib.rod(p, p + V(0, 0, -0.12), 0.012, 8))
        tips.append(lib.box(p + V(0, 0, -0.12), (0.04, 0.04, 0.03)))
    m.add("deck-rods", "body", ALU, lib.merge(rods + tips))


def panels(m):
    """Two long panels standing off the barrel on ladder frames (+/-X), and two small tilted panels on the deck's rim."""
    PL, PWd = 1.36, 0.5
    zc = (ZW1 + 0.02 + ZB1) / 2 + 0.02
    frames, brackets = [], []
    for s in (-1, 1):
        x = s * (RB + 0.13)
        c = V(x, 0, zc)
        # cells face outward (+/-X): u = Z, v = -/+Y so that u x v = +/-X
        for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (0, -s, 0), PL, PWd, (14, 5), 0.006, BACK, cell_col=CELL, thick=0.025, border=0.02, flush=True):
            m.add("long-panel", role, col, mesh)
        # the ladder frame: two rails between panel and barrel, with cross ribs
        for yy in (-0.17, 0.17):
            frames.append(lib.box((s * (RB + 0.06), yy, zc), (0.11, 0.03, PL - 0.06)))
        for zz in np.linspace(zc - PL / 2 + 0.15, zc + PL / 2 - 0.15, 4):
            frames.append(lib.box((s * (RB + 0.06), 0, zz), (0.025, 0.34, 0.03)))
        # copper hinge brackets at the white section, a copper clamp at the barrel's end
        for yy in (-0.15, 0.15):
            brackets.append(lib.box((s * (W * 0.485 + 0.0), yy, ZW1 - 0.02), (0.05, 0.035, 0.16)))
            brackets.append(lib.plate([(s * (W * 0.47), yy, ZW1 - 0.1), (s * (RB + 0.13), yy, ZW1 + 0.0), (s * (RB + 0.13), yy, ZW1 + 0.12)], 0.02, n=(0, 1, 0)))
        brackets.append(lib.box((s * (RB + 0.13), 0, ZB1 + 0.01), (0.07, 0.12, 0.09)))
    m.add("ladders", "body", ALU, lib.merge(frames))
    m.add("brackets", "body", COPPER, lib.merge(brackets))
    # the small panels: hinged at the deck's rim on the -Y side, tilted 30 degrees out of the deck plane
    posts = []
    for s in (-1, 1):
        a = math.radians(30)
        hinge = V(s * 0.42, -0.36, ZD0 + 0.02)
        out = lib.unit(V(s * 0.55, -0.85, 0))
        u = lib.unit(out * math.cos(a) + V(0, 0, -math.sin(a)))
        t = lib.unit(np.cross(V(0, 0, 1), out))
        c = hinge + u * 0.26
        n = np.cross(u, t)
        if n[2] > 0:
            t = -t
        for role, col, mesh in lib.cell_panel(c, u, t, 0.44, 0.3, (6, 4), 0.006, BACK, cell_col=CELL, thick=0.02, border=0.015, flush=True):
            m.add("small-panel", role, col, mesh)
        posts.append(lib.rod(hinge + V(0, 0, 0.03), hinge + u * 0.04, 0.012, 8))
    m.add("small-panel-hinges", "body", ALU, lib.merge(posts))


def build():
    m = Model("saudisat_5")
    body(m)
    top(m)
    panels(m)
    return m
