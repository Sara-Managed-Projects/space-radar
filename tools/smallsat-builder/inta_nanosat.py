"""INTA NANOSAT-01 and NANOSAT-1B (smallsat batch, 22 Dec 2026): Spain's National Institute of Aerospace Technology's 19 to 22 kg store-and-forward
nanosatellites, NANOSAT-01 launched 18 Dec 2004 on an Ariane 5G+ with Helios 2A (GCAT 2004-049B, NORAD 28493) and NANOSAT-1B 29 Jul 2009 on a Dnepr
with DubaiSat-1 and Deimos-1 (GCAT 2009-041E, NORAD 35685), on the part library of tools/stage-builder/lib.py. One look for both (1B is a rebuild of
the same structure).

WHAT MAKES IT NANOSAT (written down before building, read off the photographs):
  1. a fourteen-faced polyhedron, nearly a ball: two hexagonal 'hemispheres' (a hexagonal top and bottom, each ringed by six trapezoids sloping out to the
     equator) joined by a short vertical hexagonal belt, the central tray;
  2. the faces are the structure: tan (chromate-coated) aluminium plates, each trapezoid and the top almost covered by rows of dark GaAs cells that
     narrow with the face, a thin tan border, red Kapton-wrapped harness lines down the slanted edges, screw heads along every edge;
  3. four long thin gold UHF monopoles standing up and out from the corners of the top hexagon;
  4. under the bottom hexagon a short, wide aluminium separation ring; the belt carries silver sensor and connector blocks.
Photographs, looked at only (nothing traced or shipped): 'Nanosat 01, INTA, Madrid, 2015.jpg' (Wikimedia Commons, Benjamin Nunez Gonzalez, CC BY-SA 4.0:
the flight spare / display unit at an INTA stand, three-quarter view from above) and 'Nanosat1b.jpg' (Wikimedia Commons, Jorge Montes Fernandez,
CC BY 3.0: NANOSAT-1B hanging in INTA's integration hall, seen from below).
Sizes: 'from base to base 600 mm, maximum radius 540 mm', about 19 kg, fourteen faces, two hemispheres of one hexagonal and six trapezoidal sides, four
antennas on the top face: English Wikipedia 'Nanosat 01'; 22 kg, fourteen sides all with cells but the bottom (UHF four-wire antenna and two patches
there), four UHF monopoles on top: English Wikipedia 'Nanosat-1B' (both read 22 Dec 2026). GCAT (J. McDowell, read 22 Dec 2026): 20 kg / 22 kg,
0.5 m long, 0.5 m across, 'Nanosat' bus.
WHAT IS OURS: 'maximum radius 540 mm' read as 0.54 m across the equator's corners (a radius of 0.54 m would make a 1.1 m craft of 20 kg; GCAT gives 0.5 m),
the top and bottom hexagons 0.32 m across the corners and the belt 40 mm tall (the photographs' proportions), the cell rows and counts, the monopoles'
length (0.45 m; the photograph crops them) and cant, and the bottom's antenna (drawn as a short four-arm helix inside the separation ring, from
Wikipedia's 'four-wire antenna') and patches. The cells are drawn in one dark blue-grey that sits between NANOSAT-01's GaAs grey-blue and 1B's
near-black.
Metres, the app's axes: the axis through the hexagons is Z, the top (monopoles) on -Z, the bottom with the separation ring and its antennas on +Z (Earth).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "inta-nanosat"

TAN = "#C4A562"         # the chromate-coated (tan-gold) aluminium faces
CELL = "#272E3E"        # dark GaAs cells
RED = "#B8352E"         # red Kapton-wrapped harness along the edges
ALU = "#C6CACF"         # separation ring, belt blocks
ALU_D = "#8F959C"       # screw heads, ring inner
GOLDROD = "#C9A447"     # the gold monopoles
WHITE = "#E4E4DE"       # patch antennas, helix

R_EQ = 0.27             # equator, centre to corner
R_END = 0.16            # top and bottom hexagons, centre to corner
BELT = 0.04
HALF = 0.30             # base to base 0.60 m
ZE = BELT / 2           # the belt runs from -ZE to +ZE
CW, CH, G = 0.040, 0.046, 0.004   # one cell, gap
MX = 0.008              # border from a slanted edge


def corners(R, z):
    """Hexagon corners at 30 + 60k degrees, so flats face +/-X etc. (the same phase top, equator and bottom: the trapezoids are flat)."""
    return [V(R * math.cos(math.radians(30 + 60 * k)), R * math.sin(math.radians(30 + 60 * k)), z) for k in range(6)]


def poly(points, n):
    """A convex flat polygon (fan) wound so its face looks along n."""
    P = np.array(points)
    F = np.array([[0, i, i + 1] for i in range(1, len(P) - 1)], dtype=np.int64)
    if np.dot(np.cross(P[1] - P[0], P[2] - P[0]), n) < 0:
        F = F[:, ::-1]
    return P, F


def interp(prof, y):
    for (y0, w0), (y1, w1) in zip(prof, prof[1:]):
        if y0 - 1e-12 <= y <= y1 + 1e-12:
            return w0 + (w1 - w0) * (y - y0) / (y1 - y0) if y1 > y0 else w0
    return prof[-1][1]


def cell_face(o, u, v, n, prof, rows, cells, frame):
    """One flat face, symmetric about the v axis through o: its half-width along v is the piecewise-linear `prof` [(y, hw), ...]. Cut into
    non-overlapping pieces of one plane: the cell rows `rows` [(y0, y1)], each filled with as many CW-wide cells as fit, and the rest (border,
    gaps, the slivers along the slanted edges) as frame. Nothing lies on anything."""
    P = lambda x, y: o + u * x + v * y
    kinks = [y for y, _ in prof]
    ys = [prof[0][0]]
    for y0, y1 in rows:
        ys += [y0, y1]
    ys.append(prof[-1][0])

    def band(ya, yb, xl=None):
        """The frame across [ya, yb]: full width, or only outside +/-xl (two slivers)."""
        yk = [ya] + [k for k in kinks if ya < k < yb] + [yb]
        if xl is None:
            pts = [P(-interp(prof, y), y) for y in yk] + [P(interp(prof, y), y) for y in reversed(yk)]
            frame.append(poly(pts, n))
            return
        for s in (-1, 1):
            pts = [P(s * interp(prof, y), y) for y in yk] + [P(s * xl, yb), P(s * xl, ya)]
            frame.append(poly(pts, n))

    prev = prof[0][0]
    for y0, y1 in rows:
        if y0 > prev + 1e-9:
            band(prev, y0)
        hw = min(interp(prof, y) for y in [y0, y1] + [k for k in kinks if y0 < k < y1]) - MX
        k = int((2 * hw + G) // (CW + G))
        if k < 1:
            band(y0, y1)
            prev = y1
            continue
        xl = (k * CW + (k - 1) * G) / 2
        band(y0, y1, xl)
        for i in range(k):
            x0 = -xl + i * (CW + G)
            cells.append(poly([P(x0, y0), P(x0 + CW, y0), P(x0 + CW, y1), P(x0, y1)], n))
            if i < k - 1:
                frame.append(poly([P(x0 + CW, y0), P(x0 + CW + G, y0), P(x0 + CW + G, y1), P(x0 + CW, y1)], n))
        prev = y1
    if prof[-1][0] > prev + 1e-9:
        band(prev, prof[-1][0])


def rows_in(y_lo, y_hi, border):
    rows, y = [], y_lo + border
    while y + CH <= y_hi - border + 1e-9:
        rows.append((y, y + CH))
        y += CH + G
    # centre the stack
    if rows:
        off = ((y_hi - border) - rows[-1][1]) / 2
        rows = [(a + off, b + off) for a, b in rows]
    return rows


def body(m):
    eq_top, eq_bot = corners(R_EQ, -ZE), corners(R_EQ, ZE)
    top, bot = corners(R_END, -HALF), corners(R_END, HALF)
    cells, frame, red, screws = [], [], [], []
    for ring_eq, ring_end in ((eq_top, top), (eq_bot, bot)):
        for k in range(6):
            a, b = ring_eq[k], ring_eq[(k + 1) % 6]
            c, d = ring_end[(k + 1) % 6], ring_end[k]
            mid0, mid1 = (a + b) / 2, (c + d) / 2
            u = lib.unit(b - a)
            v = lib.unit(mid1 - mid0)
            n = lib.unit(np.cross(u, v))
            if np.dot(n, mid0 + mid1) < 0:
                u, n = -u, -n
            h = np.linalg.norm(mid1 - mid0)
            prof = [(0.0, R_EQ / 2), (h, R_END / 2)]
            cell_face(mid0, u, v, n, prof, rows_in(0, h, 0.008), cells, frame)
            # red harness lines down both slanted edges, 3 mm proud
            for s in (-1, 1):
                p0 = mid0 + u * s * (R_EQ / 2 - 0.007) + v * 0.02 + n * 0.003
                p1 = mid0 + u * s * (R_END / 2 - 0.007) + v * (h - 0.02) + n * 0.003
                red.append(lib.rod(p0, p1, 0.0028, 4))
            for t in (0.1, 0.9):
                q = mid0 + v * h * t
                hw = R_EQ / 2 + (R_END / 2 - R_EQ / 2) * t
                for s in (-1, 1):
                    p = q + u * s * (hw - 0.004)
                    screws.append(lib.frustum(p - n * 0.001, p + n * 0.004, 0.0035, 0.003, 4))
    # the top hexagon (-Z): cells; the bottom (+Z): bare tan plate, antennas in the ring
    apo = R_END * math.cos(math.pi / 6)
    prof = [(-apo, R_END / 2), (0.0, R_END), (apo, R_END / 2)]
    n = V(0, 0, -1)
    cell_face(V(0, 0, -HALF), V(0, 1, 0), V(1, 0, 0), n, prof, rows_in(-apo, apo, 0.012), cells, frame)
    frame.append(poly(bot, V(0, 0, 1)))
    # the belt: six vertical rectangles
    belt = []
    for k in range(6):
        a, b = eq_top[k], eq_top[(k + 1) % 6]
        nn = lib.unit((a + b) / 2 * V(1, 1, 0))
        belt.append(poly([a, b, b + V(0, 0, BELT), a + V(0, 0, BELT)], nn))
    m.add("cells", "solar-panel", CELL, lib.merge(cells))
    m.add("faces", "body", TAN, lib.merge(frame + belt))
    m.add("harness", "body", RED, lib.merge(red))
    m.add("screws", "body", ALU_D, lib.merge(screws))
    return eq_top


def details(m, eq_top):
    # belt blocks: a silver sensor / connector block standing on every face of the belt
    blocks = []
    for k in range(6):
        a, b = eq_top[k], eq_top[(k + 1) % 6]
        mid = (a + b) / 2 + V(0, 0, ZE)
        nn = lib.unit(mid * V(1, 1, 0))
        t = lib.unit(b - a)
        R = np.column_stack([t, V(0, 0, 1), nn])
        off = 0.05 if k % 2 else -0.04
        blocks.append(lib.box(mid + t * off + nn * 0.006, (0.05, 0.026, 0.012), R))
    m.add("belt-blocks", "body", ALU, lib.merge(blocks))
    # separation ring under the bottom (+Z), and inside it the four-arm helix and two patches
    z = HALF
    m.add("sep-ring", "body", ALU, lib.merge([lib.frustum((0, 0, z - 0.002), (0, 0, z + 0.045), 0.15, 0.15, 30, caps=False),
                                              lib.frustum((0, 0, z + 0.045), (0, 0, z + 0.05), 0.158, 0.158, 30, caps=False),
                                              lib.disc((0, 0, z + 0.045), (0, 0, 1), 0.158, 30, r_in=0.15),
                                              lib.disc((0, 0, z + 0.05), (0, 0, 1), 0.158, 30, r_in=0.142)]))
    m.add("sep-inner", "body", ALU_D, lib.merge([lib.frustum((0, 0, z + 0.05), (0, 0, z - 0.001), 0.142, 0.142, 30, caps=False)]))
    hel = []
    for arm in range(4):
        pts = []
        for i in range(9):
            t = i / 8
            a = arm * math.pi / 2 + t * math.pi * 1.5
            pts.append(V(0.028 * math.cos(a), 0.028 * math.sin(a), z + 0.004 + 0.07 * t))
        hel += [lib.rod(p, q, 0.0018, 3) for p, q in zip(pts, pts[1:])]
    hel.append(lib.frustum((0, 0, z), (0, 0, z + 0.01), 0.034, 0.034, 12))
    hel += [lib.box((x, 0.07, z + 0.004), (0.05, 0.05, 0.008)) for x in (-0.06, 0.06)]
    m.add("bottom-antennas", "body", WHITE, lib.merge(hel))
    # the four UHF monopoles from four corners of the top hexagon, standing up (-Z) and a little out
    rods, bases = [], []
    top = corners(R_END, -HALF)
    for k in (0, 1, 3, 4):
        p = top[k] * V(0.86, 0.86, 1)
        d = lib.unit(p * V(1, 1, 0) * 0.35 + V(0, 0, -1))
        bases.append(lib.frustum(p + V(0, 0, 0.002), p - V(0, 0, 0.016), 0.008, 0.007, 8))
        rods.append(lib.rod(p - V(0, 0, 0.014), p - V(0, 0, 0.014) + d * 0.45, 0.002, 5))
    m.add("monopoles", "body", GOLDROD, lib.merge(rods))
    m.add("monopole-bases", "body", ALU_D, lib.merge(bases))


def build():
    m = Model("inta-nanosat")
    eq = body(m)
    details(m, eq)
    return m
