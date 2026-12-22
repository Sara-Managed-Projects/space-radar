"""RASAT (smallsat batch, 22 Dec 2026): TÜBİTAK UZAY's first home-built Earth-observation microsatellite (GCAT 2011-044D, NORAD 37791,
launched 17 Aug 2011 on a Dnepr from Yasny; contact lost 23 Aug 2022), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT RASAT (written down before building, read off the operator's clean-room photograph and its renders):
  1. a near-cube of about 0.6 m with NO wings: the four side faces are body-mounted panels of dark cells, each in a Kapton-gold
     border, the long corner rails of the frame showing between them, with small white bracket blocks along the rails;
  2. on one side face (-Y) the cells stop short round a cut-out: a cell-free gold patch near one top corner with a round dark
     window in it (the star-sensor port), the cell field stepping round it;
  3. on the Earth face (+Z) a white deck with a big square recessed camera aperture, two round brown patch antennas in gold
     flanges, a dark round port, and at its four corners grey cones each carrying a coiled rod (the UHF/VHF antennas), with
     thin black whips slanting out from small brackets;
  4. on the space face (-Z) a silver deck with a black star-tracker box at one corner, a silver cone antenna, and four long
     thin whips standing out from near the corners.
Pictures, looked at only (TÜBİTAK UZAY, all rights reserved; nothing traced, nothing shipped): the clean-room photograph of the flight
satellite on its transport-container base ('RASAT is on its way for launch', uzay.tubitak.gov.tr, image-1.png, June 2011); the current
operator render 'rasat-g-1-500X.png' (uzay.tubitak.gov.tr/en/rasat); the red-bordered launch-era render (tubitak.gov.tr
'RASAT, Uzaydan Görüntü Almaya Başladı', and the 'RASAT turns 5' header, uzay.tubitak.gov.tr, 2016); the 'RASAT 10 yaşında' banner
(tubitak.gov.tr). The flight photograph decides the colours (near-black cells, gold rails); the current render decides the layout.
Sizes: GCAT (planet4589.org satcat, read 22 Dec 2026): MS-100 bus, 95 kg, length 0.6 m, diameter 0.6 m ('Box + Ant'); TÜBİTAK UZAY's
catalogue (2026) gives ~93 kg. GCAT's 6.6 m span does not fit any picture (no wings, no boom); we do not draw it.
WHAT IS OURS: the cube's exact 0.60 m (GCAT rounds; the photograph shows the side faces about as tall as wide), the cell count and
border widths, the star-sensor cut-out's size and place (the two renders disagree on which corner; we follow the current one),
the camera aperture's 0.22 m and its depth, every antenna's length (whips 0.75 m and 0.40 m, coils 0.30 m), the cone sizes, and the
space-face layout (the photographs never show it clearly; read off the launch-era render).
Metres, the app's axes: Earth face (camera) +Z, cell faces +/-X and +/-Y, star-sensor face -Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "rasat"

CELL = "#16181F"        # near-black cells (the flight photograph)
KAPTON = "#B9852C"      # the gold Kapton border and cut-out patch
RAIL = "#C9A456"        # the brass/gold corner rails
WHITE = "#E4E6E8"       # the Earth deck, rail brackets
SILVER = "#BFC4CA"      # the space deck, cones
DARK = "#24272D"        # camera well, ports, star tracker, black whips
PATCH = "#6E5A4C"       # the brown patch-antenna radomes
ROD = "#C8CCD1"         # steel whips and coils

S = 0.60                # the cube
H = S / 2


def rect(c, u, v, su, sv):
    return lib.grid(c, u, v, su, sv)


def side_face(m, n, u, v, seed):
    """A side panel: cells and the Kapton border/gaps as one flush plane (lib.tiled_face); n is the outward normal."""
    c = V(n) * H
    cells, rest = lib.tiled_face(c, u, v, S, S, (11, 4), 0.004, border=0.028)
    m.add("cells", "solar-panel", CELL, cells)
    m.add("kapton", "body", KAPTON, rest)


def star_face(m):
    """-Y: the cell field steps round a cell-free gold patch near the top (-Z) +X corner holding the star-sensor window."""
    u, v = V(1, 0, 0), V(0, 0, 1)                      # (1,0,0)x(0,0,1) = (0,-1,0): the face looks -Y
    y = -H
    w_patch, h_patch = 0.20, 0.24                     # the patch: +X end, -Z (top) end
    # the main field: x from -H to H - w_patch, full height
    wm = S - w_patch
    c1 = V(-H + wm / 2, y, 0)
    cells, rest = lib.tiled_face(c1, u, v, wm, S, (8, 4), 0.004, border=0.028)
    m.add("cells", "solar-panel", CELL, cells)
    m.add("kapton", "body", KAPTON, rest)
    # the strip below the patch: cells
    hs = S - h_patch
    c2 = V(H - w_patch / 2, y, -H + h_patch + hs / 2)
    cells, rest = lib.tiled_face(c2, u, v, w_patch, hs, (3, 3), 0.004, border=0.028)
    m.add("cells", "solar-panel", CELL, cells)
    m.add("kapton", "body", KAPTON, rest)
    # the patch itself
    cp = V(H - w_patch / 2, y, -H + h_patch / 2)
    m.add("kapton", "body", KAPTON, rect(cp, u, v, w_patch, h_patch))
    # the star-sensor port: an open gold collar standing 25 mm proud, the dark window inside it 12 mm proud
    m.add("port-collar", "body", RAIL, lib.frustum(cp, cp + V(0, -0.025, 0), 0.07, 0.068, 20, caps=False))
    m.add("port", "body", DARK, lib.disc(cp + V(0, -0.012, 0), (0, -1, 0), 0.069, 20))


def frame(m):
    """The corner rails, 6 mm past each deck (flush ends fought the decks), and white bracket blocks along them."""
    rails, br = [], []
    for sx in (-1, 1):
        for sy in (-1, 1):
            rails.append(lib.box((sx * H, sy * H, 0), (0.016, 0.016, S + 0.012)))
            for z in (-0.18, 0.0, 0.18):
                br.append(lib.box((sx * H, sy * H, z), (0.026, 0.026, 0.07)))  # 5 mm round the rail
    # rails round the two decks' edges
    for sz in (-1, 1):
        for sx in (-1, 1):
            rails.append(lib.box((sx * H, 0, sz * H), (0.014, S - 0.02, 0.014)))
            rails.append(lib.box((0, sx * H, sz * H), (S - 0.02, 0.014, 0.014)))
    m.add("rails", "body", RAIL, lib.merge(rails))
    m.add("brackets", "body", WHITE, lib.merge(br))


def earth_deck(m):
    """+Z: a white deck cut round the square camera aperture (a dark well 40 mm deep), patches, a port, cones with coils, black whips."""
    z = H
    u, v = V(1, 0, 0), V(0, 1, 0)                      # u x v = +Z
    a = 0.22                                          # aperture
    ax, ay = 0.02, -0.02                              # its centre, a little off the middle (the render)
    x0, x1, y0, y1 = ax - a / 2, ax + a / 2, ay - a / 2, ay + a / 2
    pieces = [((-H + x0) / 2, 0, x0 + H, S),          # left of the hole, full depth
              ((x1 + H) / 2, 0, H - x1, S),           # right
              (ax, (-H + y0) / 2, a, y0 + H),         # below
              (ax, (y1 + H) / 2, a, H - y1)]          # above
    m.add("earth-deck", "body", WHITE, lib.merge([rect((cx, cy, z), u, v, su, sv) for cx, cy, su, sv in pieces]))
    d = 0.04
    walls = lib.box((ax, ay, z - d / 2), (a, a, d), faces="xXyY")
    walls = (walls[0], walls[1][:, ::-1])             # seen from inside the well
    m.add("well", "body", DARK, lib.merge([walls, rect((ax, ay, z - d), u, v, a, a)]))
    # the window frame: a thin dark ring 8 mm proud round the aperture (the render's black bezel)
    bez = [lib.box((ax, y, z + 0.004), (a + 0.03, 0.015, 0.008)) for y in (y0 - 0.0075, y1 + 0.0075)]
    bez += [lib.box((x, ay, z + 0.004), (0.015, a, 0.008)) for x in (x0 - 0.0075, x1 + 0.0075)]
    m.add("bezel", "body", DARK, lib.merge(bez))
    # two brown patch antennas in gold flanges, on opposite corners of the aperture
    fl, pa = [], []
    for px, py in ((-0.18, -0.2), (0.21, 0.15)):
        fl.append(lib.frustum((px, py, z), (px, py, z + 0.006), 0.055, 0.055, 16))
        pa.append(lib.frustum((px, py, z + 0.006), (px, py, z + 0.014), 0.046, 0.044, 16))
    m.add("flanges", "body", RAIL, lib.merge(fl))
    m.add("patches", "body", PATCH, lib.merge(pa))
    # a dark round port in an open white collar, and a small red-capped sensor
    m.add("port-collar", "body", SILVER, lib.frustum((-0.17, 0.2, z), (-0.17, 0.2, z + 0.012), 0.05, 0.05, 16, caps=False))
    m.add("port", "body", DARK, lib.disc((-0.17, 0.2, z + 0.005), (0, 0, 1), 0.05, 16))
    # four cones at the corners, each with a coiled rod (a lathe with ridges)
    cones, coils, brs, whips = [], [], [], []
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (H - 0.04), sy * (H - 0.04), z)
            cones.append(lib.frustum(p, p + V(0, 0, 0.12), 0.042, 0.009, 14))
            prof = [(0.0, 0.006)] + [(0.012 + 0.036 * k + (0.018 if j else 0), 0.009 if j else 0.005) for k in range(8) for j in (0, 1)]
            coils.append(lib.lathe(p + V(0, 0, 0.12), (0, 0, 1), prof, seg=5, closed=True))
    # black whips from small brackets near the middle of each edge, slanting out
    for k in range(4):
        ang = math.pi / 2 * k
        o = V(math.cos(ang), math.sin(ang), 0)
        t = V(-math.sin(ang), math.cos(ang), 0)
        p = o * (H - 0.09) + t * 0.08 + V(0, 0, z)
        brs.append(lib.box(p + V(0, 0, 0.012), (0.03, 0.03, 0.024)))
        d = lib.unit(o * 0.45 + V(0, 0, 1))
        whips.append(lib.rod(p + V(0, 0, 0.024), p + V(0, 0, 0.024) + d * 0.40, 0.004, 6))
    m.add("cones", "body", SILVER, lib.merge(cones))
    m.add("coils", "body", ROD, lib.merge(coils))
    m.add("whip-brackets", "body", SILVER, lib.merge(brs))
    m.add("black-whips", "body", DARK, lib.merge(whips))


def space_deck(m):
    """-Z: the silver deck, a black star-tracker box with its shade at the +X+Y corner, a silver cone antenna, four long whips."""
    z = -H
    m.add("space-deck", "body", SILVER, rect((0, 0, z), V(0, 1, 0), V(1, 0, 0), S, S))
    st = V(0.17, 0.17, z)
    m.add("st-box", "body", DARK, lib.box(st + V(0, 0, -0.05), (0.10, 0.12, 0.10)))
    d = lib.unit(V(0.3, 0.3, -1))
    m.add("st-shade", "body", SILVER, lib.frustum(st + V(0, 0, -0.10), st + V(0, 0, -0.10) + d * 0.07, 0.035, 0.05, 16, caps=False))
    m.add("st-eye", "body", DARK, lib.disc(st + V(0, 0, -0.101), d, 0.034, 16))
    m.add("cone-ant", "body", SILVER, lib.frustum((-0.05, -0.12, z), (-0.05, -0.12, z - 0.16), 0.055, 0.004, 18))
    m.add("gps", "body", WHITE, lib.frustum((-0.17, 0.15, z), (-0.17, 0.15, z - 0.018), 0.04, 0.032, 14))
    whips, bases = [], []
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (H - 0.07), sy * (H - 0.07), z)
            d = lib.unit(V(sx * 0.2, sy * 0.2, -1))
            bases.append(lib.frustum(p, p + d * 0.03, 0.012, 0.008, 8))
            whips.append(lib.rod(p + d * 0.03, p + d * 0.75, 0.003, 6))
    m.add("whip-bases", "body", DARK, lib.merge(bases))
    m.add("whips", "body", ROD, lib.merge(whips))


def build():
    m = Model("rasat")
    side_face(m, (1, 0, 0), V(0, 1, 0), V(0, 0, 1), 1)     # (0,1,0)x(0,0,1) = +X
    side_face(m, (-1, 0, 0), V(0, 0, 1), V(0, 1, 0), 2)    # (0,0,1)x(0,1,0) = -X
    side_face(m, (0, 1, 0), V(0, 0, 1), V(1, 0, 0), 3)     # (0,0,1)x(1,0,0) = +Y
    star_face(m)
    frame(m)
    earth_deck(m)
    space_deck(m)
    return m
