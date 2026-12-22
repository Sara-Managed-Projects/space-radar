"""STARS-X, named 'Shiraito' (Space Tether Utilization Technology Experiment Satellite; Shizuoka University, Nohmi laboratory; JAXA Innovative Satellite
Technology Demonstration-3 / -4 rideshare; smallsat batch, 22 Dec 2026): a ~60 kg pair of near-equal boxes, a mother and a daughter, to be split in orbit on a
1 km tether with a climber robot running along it and a net that catches dummy debris. Launched on H3 F6 in June 2026 (GCAT 2026-132A, NORAD 69502,
'STARS-X Mother'). On the part library of tools/stage-builder/lib.py.

WHAT WE DREW: THE DOCKED PAIR, as launched and as every photograph of the flight unit shows it. Whether and when the pair has split is not published
(December 2026); once split, this model is the mother with the daughter still on it, i.e. twice the length of the tracked object, and GCAT's 'Box+box+tether'
form (mother 0.3 x 0.6 m) would be the right one. The tether, the climber and the ring on posts that JAXA's render shows between the separated halves are
stowed between the halves when docked and are not drawn.

WHAT MAKES IT STARS-X (written down before building, read off JAXA's render and the photographs of the flight unit):
  1. a squat near-cube (560 x 580 x 600 mm) cut across the middle into two near-equal halves, each a cream-white box;
  2. on the side faces, cell panels in gold frames: a long two-row strip on one face, a 3 x 7 block on the next, an L of cells with two gold-foil boxes and a
     round port on the lower half;
  3. white domed patch-antenna radomes at the corners next to the seam;
  4. the outer ends: green-grey machined aluminium plates with raised ribs, one carrying the grey bolted separation ring round a dark disc.
References, looked at only (nothing traced, nothing shipped; JAXA's and Shizuoka University's, all rights reserved):
  - JAXA, 'STARS-X' on the Innovative Satellite Technology Demonstration-3 page (https://www.kenkai.jaxa.jp/kakushin/kakushin03.html, read 2026-12-22): the
    render of the two halves apart with the climber and the tether (images/project/03/starsx.png) and the size 'about 560 x 580 x 600 mm, about 65 kg'.
  - JAXA interview with the STARS-X team (https://www.kenkai.jaxa.jp/kakushin/interview/03/interview03_12.html): photograph 12_01.jpg (credit: Shizuoka
    University) of the docked structure on a vibration table, two halves, no panels yet -- the docked form and the split line.
  - Shizuoka University press release 'Completion of the micro-satellite STARS-X', 5 Sep 2023 (https://www.shizuoka.ac.jp/cms/files/shizudai/MASTER/0100/R6U4Kq0u.pdf):
    50 kg class, 1 km tether, climber, net; a render of the two halves apart.
  - Shizuoka University Techno Festa 2025 lab sheet (https://www.eng.shizuoka.ac.jp/festa2025/pdf/lab/K1-L9.pdf): photograph of the flight unit, docked,
    in its display case (cream walls, dark cell panels in gold frames).
Sizes: 560 x 580 x 600 mm and 65 kg are JAXA's page above; GCAT (planet4589.org, read 2026-12-22) gives the mother 30 kg of 65, 0.3 x 0.6 m, span 1000 m.
WHAT IS OURS: which axis is which of 560/580/600 (600 along the split, Z); the halves' heights (equal, 295 mm, and a 10 mm seam); the faces the render does
not show (we repeat the shown faces' panels turned round); every panel's cell count and position (read off a small render), the domes' size, the ribs'
pattern, the size of the separation ring (0.28 m across), the far end's plate (the render does not show it: ribs and a small dark port, ours).
Metres, the app's axes: the split along Z, the separation-ring end -Z, cells on all four side faces (+Y included).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "stars-x"

CREAM = "#E2DBC8"      # the side walls
RAIL = "#C8BFA6"       # the edge rails
CELL = "#263262"       # cells
GOLD = "#C9A24A"       # panel frames, gold-foil boxes
END = "#8F9B87"        # green-grey machined end plates
RIB = "#A7B2A0"        # raised ribs on the end plates
RING = "#7D8288"       # the separation ring
DARK = "#25282E"       # ports, the ring's disc, the seam
DOME = "#EEEEEA"       # radomes

SX, SY, SZ = 0.560, 0.580, 0.600
SEAM = 0.010
H = (SZ - SEAM) / 2            # one half's height
RW = 0.016


def half(m, zc, lower):
    """One half: a core, edge rails, cream side walls (flush faces cut round their cell panels), domes at the seam corners."""
    m.add("core", "body", DARK, lib.box((0, 0, zc), (SX - 0.03, SY - 0.03, H - 0.02)))
    rails = [lib.box((sx * (SX / 2 - RW / 2), sy * (SY / 2 - RW / 2), zc), (RW, RW, H)) for sx in (-1, 1) for sy in (-1, 1)]
    rails += [lib.box((0, sy * (SY / 2 - RW / 2), zc + sz * (H / 2 - RW / 2)), (SX - 2 * RW, RW, RW)) for sy in (-1, 1) for sz in (-1, 1)]
    rails += [lib.box((sx * (SX / 2 - RW / 2), 0, zc + sz * (H / 2 - RW / 2)), (RW, SY - 2 * RW, RW)) for sx in (-1, 1) for sz in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))
    # side walls: each a cream face 1 mm inside the rails' outer faces, with its panel as a flush cell face in a gold frame
    hz = H - 2 * RW
    seam_side = 1 if lower else -1   # the seam is at +Z of the lower half, -Z of the upper
    for n, w, panel in ((V(1, 0, 0), SY - 2 * RW, ("strip" if lower else "block")),
                        (V(-1, 0, 0), SY - 2 * RW, ("ell" if lower else "strip")),
                        (V(0, 1, 0), SX - 2 * RW, "block"),
                        (V(0, -1, 0), SX - 2 * RW, ("block" if lower else "strip"))):
        u = V(0, 0, 1)
        v = np.cross(n, u)
        c = V(0, 0, zc) + n * (abs(np.dot(n, V(SX, SY, 0))) / 2 - 0.001)
        wall(m, c, n, u, v, hz, w, panel, seam_side)
    # the domes: two on each of the +/-Y faces, at the corners by the seam
    zd = zc + seam_side * (H / 2 - 0.06)
    domes = [lib.dome(V(sx * (SX / 2 - 0.07), sy * SY / 2, zd), 0.034, axis=(0, sy, 0), nlat=4, nlon=16, height=0.03) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("domes", "body", DOME, lib.merge(domes))


def wall(m, c, n, u, v, hz, w, kind, seam_side):
    """One side wall: the cream face cut round a gold-framed cell panel (no layer on another): the panel is its own flush face."""
    if kind == "block":
        ph, pw, cells, off = 0.20, 0.36, (3, 7), (0.0, 0.03)
    elif kind == "strip":
        ph, pw, cells, off = 0.13, 0.48, (2, 9), (0.02, 0.0)
    else:  # the lower half's: a 2 x 6 strip by the seam, two gold-foil boxes and a port below it
        ph, pw, cells, off = 0.12, 0.40, (2, 6), (-0.05, 0.06)
    off = (off[0] * -seam_side, off[1])
    pc = c + u * off[0] + v * off[1]
    # the cream wall as four strips round the panel's frame (flush with it)
    fr = 0.012
    oh, ow = ph + 2 * fr, pw + 2 * fr
    zlo, zhi = off[0] - oh / 2, off[0] + oh / 2
    ylo, yhi = off[1] - ow / 2, off[1] + ow / 2
    strips = []
    for (a0, a1, b0, b1) in ((-hz / 2, zlo, -w / 2, w / 2), (zhi, hz / 2, -w / 2, w / 2), (zlo, zhi, -w / 2, ylo), (zlo, zhi, yhi, w / 2)):
        if a1 - a0 > 1e-4 and b1 - b0 > 1e-4:
            strips.append(lib.grid(c + u * (a0 + a1) / 2 + v * (b0 + b1) / 2, u, v, a1 - a0, b1 - b0))
    m.add("wall", "body", CREAM, lib.merge(strips))
    cm, gm = lib.tiled_face(pc, u, v, oh, ow, cells, 0.006, border=fr)
    m.add("cells", "solar-panel", CELL, cm)
    m.add("frame", "body", GOLD, gm)
    if kind == "ell":
        # two gold-foil boxes and a dark round port standing out of the wall below the strip
        lo = c + u * (-0.07 * seam_side)
        R = np.column_stack([u, v, n])
        boxes = [lib.box(lo + v * dy + u * dz + n * 0.012, (0.08, 0.08, 0.024), R) for dy, dz in ((-0.17, 0.0), (-0.04, -0.03))]
        m.add("foil-boxes", "foil", GOLD, lib.merge(boxes))
        m.add("port", "body", DARK, lib.frustum(lo + v * 0.2 + n * 0.0, lo + v * 0.2 + n * 0.008, 0.02, 0.02, 14))


def ends(m):
    """The two outer ends: green-grey plates with raised ribs; the -Z end carries the bolted separation ring round a dark disc."""
    for s in (-1, 1):
        z = s * (SZ / 2 + 0.002)
        m.add("end-plate", "body", END, lib.box((0, 0, z), (SX - 2 * RW, SY - 2 * RW, 0.004)))
        ribs = []
        zr = z + s * 0.005
        for x in (-0.2, -0.1, 0.1, 0.2):
            for y0, y1 in ((-0.25, -0.16), (0.16, 0.25)):
                ribs.append(lib.box((x, (y0 + y1) / 2, zr), (0.008, y1 - y0, 0.006)))
        for y in (-0.2, 0.2):
            ribs.append(lib.box((0, y, zr), (0.3, 0.008, 0.006)))
        for x in (-0.24, 0.24):
            ribs.append(lib.box((x, 0, zr), (0.008, 0.3, 0.006)))
        m.add("ribs", "body", RIB, lib.merge(ribs))
        if s < 0:
            zb = z - 0.002
            m.add("sep-ring", "body", RING, lib.frustum((0, 0, zb), (0, 0, zb - 0.02), 0.14, 0.14, 32, caps=False))
            m.add("sep-ring-face", "body", RING, lib.disc((0, 0, zb - 0.02), (0, 0, -1), 0.14, 32, r_in=0.10))
            m.add("sep-ring-in", "body", RING, lib.frustum((0, 0, zb - 0.02), (0, 0, zb), 0.10, 0.10, 32, caps=False))
            m.add("sep-disc", "body", DARK, lib.disc((0, 0, zb - 0.004), (0, 0, -1), 0.10, 32))
            bolts = [lib.frustum((0.12 * math.cos(a), 0.12 * math.sin(a), zb - 0.02), (0.12 * math.cos(a), 0.12 * math.sin(a), zb - 0.026), 0.006, 0.006, 6)
                     for a in np.linspace(0, 2 * math.pi, 16, endpoint=False)]
            m.add("bolts", "body", RIB, lib.merge(bolts))
        else:
            m.add("port", "body", DARK, lib.box((0, 0, z + 0.006), (0.09, 0.09, 0.008)))


def build():
    m = Model("stars-x")
    zl = -SZ / 2 + H / 2
    zu = SZ / 2 - H / 2
    half(m, zl, True)
    half(m, zu, False)
    m.add("seam", "body", DARK, lib.box((0, 0, 0), (SX - 0.03, SY - 0.03, SEAM + 0.004)))
    ends(m)
    return m
