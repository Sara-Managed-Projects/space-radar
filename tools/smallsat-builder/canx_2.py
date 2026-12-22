"""CanX-2 (smallsat batch 6, 22 Dec 2026): the University of Toronto Institute for Aerospace Studies Space Flight Laboratory's (UTIAS/SFL) 3U
CubeSat, launched 28 Apr 2008 on PSLV-C9 from its XPOD (GCAT 2008-021H, NORAD 32790). On the part library of tools/stage-builder/lib.py and the
CubeSat rails/end plates of tools/cubesat-builder/cube.py (imported, not changed). Also the small shared parts of this batch's CubeSats
(`side_face`, `whip`, `patch`): tools/smallsat-builder/nee_pegaso.py, snap_3.py, range_a.py, elo_alpha.py, monolith.py and cz11_stage4.py import them.

WHAT MAKES IT CanX-2 (written down before building, read off the photographs below):
  1. a plain 3U stick on four bright aluminium rails, every long face covered by ONE column of wide black cells stacked along the body (five or
     six a face), the board between them showing copper-red edges;
  2. two long, thin wire monopoles out of the top end, one much longer than the body is wide (the gloved hand in the clean-room photograph holds
     its tip far out to the side), the other short;
  3. a square silver GPS patch antenna high on one side face, where a cell would be;
  4. at the foot of the front face a lighter instrument panel (the Argus spectrometer's window) in place of the bottom cell.
Pictures, looked at only (nothing traced, nothing shipped): the clean-room photograph of the CanX-2 flight unit, the photograph of CanX-2 in its
XPOD on PSLV-C9's upper stage, and the CanX-2 mission patch, all as figures in E. Kahr, 'In-Orbit Performance of the CanX-2 Nanosatellite's GPS
Receiver', MSc thesis, University of Calgary, 2011 (UCGE Report 20329, https://www.ucalgary.ca/engo_webdocs/KOK/11.20329_erinkahr.pdf; figures
credited there to UTIAS/SFL; all rights reserved).
Sizes: the body is the CubeSat Design Specification 3U (100 x 100 x 340.5 mm, cubesat.org, rev. 14.1); GCAT (J. McDowell, planet4589.org, read
2026-12-22) gives 3 kg, 0.3 x 0.1 m, 'Box + Ant'; Wikipedia ('Canadian Advanced Nanospace eXperiment Program', read 2026-12-22) gives 10 x 10 x 34 cm,
3.5 kg.
WHAT IS OURS: the cell count (six rows a face, five where the GPS patch or the window sits), the antennas' lengths (0.50 m and 0.17 m) and their
angle, the patch's size (40 mm square), the window's size and the small end-plate fittings (sun sensor, separation switch).
Metres, the app's axes: long axis Z, the antenna end +Z, cells on the four long faces.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
sys.path.insert(0, os.path.join(HERE, "..", "cubesat-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
import cube  # noqa: E402

FILE = "canx-2"

RAIL = cube.RAIL          # bright aluminium rails
PLATE = cube.PLATE
CELL = "#1A1D2B"          # near-black cells
COPPER = "#7A3E2C"        # the copper-red board edges between the cells
SILVER = "#C3C7CD"        # GPS patch
WINDOW = "#8E9A94"        # the lighter instrument panel
DARK = "#24272E"
WIRE = "#CFD3D8"

RW = cube.RW


def side_face(m, X, Y, Z, n, segs, cols=1, gap=0.003, cell=CELL, board=COPPER, lift=0.002, span=None, name="face"):
    """One long face of a CubeSat body, between its rails, `lift` proud of the rails' faces: cut along the body (Z) into segments, each either
    a column grid of cells ('cells', rows) or a plain panel ('plain', colour). All are faces of ONE plane and none overlaps another (no depth
    fight). n is the face's outward axis (+-X or +-Y). `segs` run from -Z to +Z; lengths are fractions of the face's length unless they sum
    past 1 (then metres). Returns the face's plane offset."""
    n = V(n)
    u = V(0, 0, 1)
    v = np.cross(n, u)
    half = abs(np.dot(n, V(X, Y, Z))) / 2
    across = abs(np.dot(v, V(X, Y, Z))) - 2 * RW
    lo, hi = span if span else (-(Z / 2 - RW), Z / 2 - RW)
    L = hi - lo
    tot = sum(s[0] for s in segs)
    z = lo
    for length, kind, arg in segs:
        ln = length / tot * L
        c = n * (half + lift) + u * (z + ln / 2)
        if kind == "cells":
            cm, gm = lib.tiled_face(c, u, v, ln, across, (arg, cols), gap, border=gap)
            m.add(name + "-cells", "solar-panel", cell, cm)
            m.add(name + "-board", "body", board, gm)
        else:
            m.add(name + "-panel", "body", arg, lib.grid(c, u, v, ln, across))
        z += ln
    return half + lift


def whip(m, base, d, length, r=0.0012, col=WIRE, socket=DARK, name="whip"):
    """A wire monopole from a small socket at `base` along direction d."""
    d = lib.unit(V(d))
    base = V(base)
    m.add(name + "-socket", "body", socket, lib.frustum(base - d * 0.002, base + d * 0.008, 0.0045, 0.0035, 8))
    m.add(name, "body", col, lib.rod(base + d * 0.008, base + d * length, r, 4))


def patch(m, c, n, size, col, base_col=None, h=0.006, name="patch"):
    """A square patch antenna standing proud of a face (its foot sunk 1 mm into the face, so nothing grazes it)."""
    n = lib.unit(V(n))
    u, v = lib.frame(n)
    R = np.column_stack([u, v, n])
    c = V(c)
    m.add(name, "body", col, lib.box(c + n * (h / 2 - 0.001), (size, size, h), R))
    if base_col:
        m.add(name + "-pin", "body", base_col, lib.frustum(c + n * (h - 0.001), c + n * (h + 0.004), size * 0.08, size * 0.08, 8))


def build():
    X, Y, Z = cube.DIMS["3u"]
    m = Model("canx-2")
    cube.frame(m, X, Y, Z)
    # four long faces: six cells a face; the -X face's top cell is the GPS patch's silver plate, the +Y face's bottom cell the instrument window
    side_face(m, X, Y, Z, (1, 0, 0), [(6, "cells", 6)], name="fx")
    off = side_face(m, X, Y, Z, (-1, 0, 0), [(5, "cells", 5), (1, "plain", PLATE)], name="fxm")
    side_face(m, X, Y, Z, (0, 1, 0), [(1, "plain", WINDOW), (5, "cells", 5)], name="fy")
    side_face(m, X, Y, Z, (0, -1, 0), [(6, "cells", 6)], name="fym")
    seg = (Z - 2 * RW) / 6
    patch(m, (-off, 0, Z / 2 - RW - seg / 2), (-1, 0, 0), 0.04, SILVER, DARK, name="gps-patch")
    # the window's aperture: a dark lens barrel standing out of the instrument panel
    yc = Y / 2 + 0.002
    zc = -Z / 2 + RW + seg / 2
    m.add("argus-barrel", "body", DARK, lib.frustum((0.018, yc - 0.001, zc), (0.018, yc + 0.006, zc), 0.009, 0.009, 12))
    m.add("argus-glass", "body", "#2B3A55", lib.frustum((0.018, yc + 0.005, zc), (0.018, yc + 0.010, zc), 0.005, 0.005, 12))
    # +Z end: the two monopoles from opposite corners, a sun sensor, the separation switch
    zt = Z / 2 + 0.0005
    whip(m, (-0.028, -0.028, zt), (-0.35, -0.12, 1.0), 0.50, name="vhf-whip")
    whip(m, (0.028, 0.028, zt), (0.55, 0.25, 1.0), 0.17, name="uhf-whip")
    m.add("sun-sensor", "body", DARK, lib.box((0.026, -0.026, zt + 0.002), (0.014, 0.014, 0.006)))
    m.add("sep-switch", "body", cube.GREY, lib.box((0, -0.03, -zt - 0.002), (0.012, 0.012, 0.006)))
    m.add("access-port", "body", DARK, lib.frustum((0.025, 0.02, -zt + 0.001), (0.025, 0.02, -zt - 0.005), 0.009, 0.009, 12))
    return m
