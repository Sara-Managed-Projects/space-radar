"""PRSC-EO1 (smallsat batch, 22 Dec 2026): Pakistan Remote Sensing Satellite - Earth Observation 1, SUPARCO's first electro-optical satellite designed
and built in Pakistan, launched 17 Jan 2025 on a Long March 2D from Jiuquan (CGWIC launch service; GCAT 2025-012B, NORAD 62725 as the live catalogue
names it -- see below), on the part library of tools/stage-builder/lib.py.

ILLUSTRATIVE FORM, NOT PHOTO-MATCHED. No photograph, render or drawing of the craft was found that may be looked at: the pictures published with
the launch (Wikipedia's fair-use 'PRSC-EO1 satellite.jpg' from INP, Quwa, TRT World, Aaj, CGWIC) show the Long March 2D's fairing with SUPARCO's
marks and the launch; SUPARCO's own EO-1 page sits behind a bot check (not worked round). So this is an honest form from GCAT's numbers in the
usual dress of an optical Earth-observation satellite of its class: a foil box, a telescope barrel on the Earth face, two three-panel wings.
NAME (for the label): 'a box-shaped Earth-observation satellite with two solar wings'.
Sizes: GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026): 500 kg, length 2.0 m, diameter 1.5 m, span 8.0 m -- every figure flagged '?' (estimates),
'Box + 2 Pan', bus 'PRSC-EO', maker SUPA. Launch and maker: CGWIC, 'CGWIC Successfully Launches PRSC-EO1 Satellite for the SUPARCO by
Long March-2D Launch Vehicle', https://cgwic.com/News/2025/20250117.html (read 22 Dec 2026); Wikipedia 'PRSC-EO1 satellite' (read 22 Dec 2026).
CATALOGUE NOTE: GCAT gives S62725 (2025-012A) to Tianlu-1 and S62726 (2025-012B) to PRSC-EO1, both with no confirmed NORAD number ('NNA');
the live catalogue the app reads names 62725 'PRSC-EO1' (2025-012A) and leaves 62726 unnamed. This file is for the object named PRSC-EO1.
WHAT IS OURS (all of the shape): the box 1.4 x 1.4 x 1.5 m and the barrel 0.70 m across and 0.45 m tall (together GCAT's 2.0 m length and,
with the radiators, its 1.5 m diameter), three panels of 1.0 x 1.2 m a wing on a 0.25 m yoke (GCAT's 8.0 m span), the gold foil, white
radiators, the X-band antenna, star trackers, S-band patches, thrusters and the launcher ring, every size and colour.
Metres, the app's axes: the telescope (Earth face) +Z, the wings out of +/-X, their cells facing +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
from skysat_ab import flush_cells, bands  # noqa: E402

FILE = "prsc-eo1"
KIND = "illustrative"
NAME = "a box-shaped Earth-observation satellite with two solar wings"

GOLD = "#C99A3E"
SILVER = "#C3C7CC"      # the barrel's foil
WHITE = "#E3E5E6"       # radiators, patches, the dish
ALU = "#A9AFB7"         # decks, yokes, brackets
CELL = "#1E2B5A"
FRAME = "#3A3F48"
DARK = "#15171C"
GREY = "#6F757E"
RING = "#8C7B43"

BX, BY, BZ = 1.4, 1.4, 1.5
BAR_R, BAR_H = 0.35, 0.45
PW, PL, GAP, YOKE = 1.0, 1.2, 0.02, 0.25


def body(m):
    m.add("foil", "foil", GOLD, lib.box((0, 0, 0), (BX, BY, BZ - 0.04), crinkle=0.012, seed=3, div=0.18, faces="xXyY"))
    for s in (-1, 1):
        m.add("deck", "body", ALU, lib.box((0, 0, s * (BZ / 2 - 0.01)), (BX + 0.02, BY + 0.02, 0.02)))
    rails = [lib.box((sx * BX / 2, sy * BY / 2, 0), (0.04, 0.04, BZ - 0.04)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", ALU, lib.merge(rails))
    # white radiators standing 30 mm off the +/-Y faces
    m.add("radiators", "body", WHITE, lib.merge([lib.box((0, s * (BY / 2 + 0.04), -0.1), (0.9, 0.02, 0.9)) for s in (-1, 1)]))


def telescope(m):
    """+Z: the barrel in silver foil, a dark aperture under a short sun-shade lip, two star trackers leaning away on the barrel's foot."""
    z = BZ / 2
    m.add("barrel", "foil", SILVER, lib.lathe((0, 0, z), (0, 0, 1), [(0.0, BAR_R + 0.06), (0.08, BAR_R + 0.02), (0.1, BAR_R),
                                                                       (BAR_H, BAR_R)], 28))
    m.add("lip", "body", ALU, lib.disc((0, 0, z + BAR_H), (0, 0, 1), BAR_R + 0.01, 28, r_in=BAR_R - 0.05))
    m.add("lip-edge", "body", ALU, lib.frustum((0, 0, z + BAR_H), (0, 0, z + BAR_H + 0.02), BAR_R + 0.01, BAR_R + 0.01, 28, caps=False))
    wall = lib.frustum((0, 0, z + BAR_H + 0.002), (0, 0, z + BAR_H - 0.2), BAR_R - 0.05, BAR_R - 0.05, 28, caps=False)
    m.add("aperture", "body", DARK, lib.merge([(wall[0], wall[1][:, ::-1]), lib.disc((0, 0, z + BAR_H - 0.2), (0, 0, 1), BAR_R - 0.05, 28)]))
    sts = []
    for a in (200, 250):
        p = V(math.cos(math.radians(a)) * 0.52, math.sin(math.radians(a)) * 0.52, z + 0.02)
        d = lib.unit(V(math.cos(math.radians(a)) * 0.5, math.sin(math.radians(a)) * 0.5, 0.75))
        sts.append(lib.frustum(p, p + d * 0.16, 0.045, 0.06, 14, caps=False))
        sts.append(lib.disc(p + d * 0.02, d, 0.045, 14))
    m.add("star-trackers", "body", DARK, lib.merge(sts))
    m.add("st-mounts", "body", ALU, lib.merge([lib.box((math.cos(math.radians(a)) * 0.52, math.sin(math.radians(a)) * 0.52, z + 0.02),
                                                       (0.12, 0.12, 0.04)) for a in (200, 250)]))
    # X-band antenna: a small white dish on a grey two-axis mount at the +X/+Y corner of the Earth deck
    c = V(0.5, 0.5, z)
    m.add("x-mount", "body", GREY, lib.merge([lib.frustum(c, c + V(0, 0, 0.12), 0.05, 0.04, 12), lib.box(c + V(0, 0, 0.14), (0.1, 0.05, 0.05))]))
    prof = [(0.0, 0.01)] + [(0.05 * (k / 5) ** 2, 0.13 * k / 5) for k in range(1, 6)]
    dish = lib.lathe(c + V(0, 0, 0.17), (0, 0, 1), prof, 18)
    m.add("x-dish", "body", WHITE, lib.merge([dish, (dish[0] + V(0, 0, 0.004), dish[1][:, ::-1])]))
    m.add("s-patches", "body", WHITE, lib.merge([lib.box((x, y, z + 0.006), (0.12, 0.12, 0.012)) for x, y in ((-0.5, 0.5), (0.5, -0.5))]))


def back(m):
    """-Z: the launcher ring, four thrusters, a GPS patch."""
    z = -BZ / 2
    m.add("ring", "body", RING, lib.merge([lib.frustum((0, 0, z), (0, 0, z - 0.08), 0.48, 0.45, 36, caps=False),
                                            lib.disc((0, 0, z - 0.08), (0, 0, -1), 0.47, 36, r_in=0.41)]))
    noz = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * 0.55, sy * 0.55, z)
            noz.append(lib.frustum(p, p - V(0, 0, 0.05), 0.022, 0.035, 12, caps=False))
    m.add("thrusters", "body", DARK, lib.merge(noz))
    m.add("gps", "body", WHITE, lib.box((0.0, 0.6, z - 0.006), (0.1, 0.1, 0.012)))


def wings(m):
    """Two wings of three panels out of the +/-X faces on a two-rod yoke, cells +Y; hinge blocks between panels."""
    for s in (-1, 1):
        x_root = s * BX / 2
        x_in = s * (BX / 2 + YOKE)
        m.add("yoke", "body", ALU, lib.merge([lib.rod(V(x_root, 0, 0), V(x_in, 0, sz * 0.45), 0.018, 6) for sz in (-1, 1)] +
                                             [lib.box(V(x_root + s * 0.03, 0, 0), (0.06, 0.08, 0.12))]))
        hinges = []
        for k in range(3):
            xc = s * (BX / 2 + YOKE + PW / 2 + k * (PW + GAP))
            # the substrate without its +Y face; that face is the flush cell grid (cells and frame side by side, nothing laid on anything)
            m.add("panel", "body", FRAME, lib.box(V(xc, 0, 0), (PW, 0.03, PL), faces="xXyzZ"))
            cm, fm = flush_cells(V(xc, 0.015, 0), (0, 0, 1), (1, 0, 0), PL, PW, bands(10, 0.11, 0.008, 0.02), bands(8, 0.12, 0.008, 0.02))
            m.add("cells", "solar-panel", CELL, cm)
            m.add("panel", "body", FRAME, fm)
            xh = s * (BX / 2 + YOKE + k * (PW + GAP) - GAP / 2)
            hinges += [lib.box(V(xh, 0, dz * PL * 0.32), (GAP + 0.03, 0.04, 0.06)) for dz in (-1, 1)]
        m.add("hinges", "body", ALU, lib.merge(hinges))


def build():
    m = Model("prsc-eo1")
    body(m)
    telescope(m)
    back(m)
    wings(m)
    return m
