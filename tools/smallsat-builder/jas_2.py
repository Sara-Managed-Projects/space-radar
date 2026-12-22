"""JAS-2 / Fuji-OSCAR 29 (smallsat batch, 22 Dec 2026): the Japan Amateur Radio League's third amateur satellite (NORAD 24278, COSPAR 1996-046B,
launched 17 Aug 1996 on H-II F4 with ADEOS; built by NEC for JARL), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT JAS-2 (written down before building, read off JARL's own outline drawing of the craft):
  1. a squat 26-faced polyhedron: an upright band of eight tall rectangles (an octagon in plan), closed top and bottom by a square face, four
     sloping rectangles and four corner triangles each (a stretched rhombicuboctahedron);
  2. almost every face covered in a fine grid of GaAs cells in aluminium frames, with bolts at the frame corners;
  3. on the top four thin whips rising out of the corner triangles on white insulators, their tips bent outward;
  4. under the base a big wire ring wider than the body, held off it by four struts from the lower corner triangles, with two small blocks on it.
Picture looked at (nothing traced, nothing shipped): JARL, 'Outline of JAS-2', outer-view line drawing gaikan.gif,
https://jarl.org/English/5_Fuji/espec.htm (JARL, all rights reserved; read 22 Dec 2026). JAS-1 (FO-12) and JAS-1b (FO-20) used the same
26-face form (JARL / AMSAT pages), but were not checked against a drawing, so this file is offered for FO-29 only.
Sizes: '26 panels, about 44 cm wide and 47 cm high, 50 kg' and 'GaAs cells of 2 x 2 cm and 2 x 1 cm' are JARL's outline page (same URL, read
22 Dec 2026). GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026): 50 kg, 0.5 x 0.4 m, 'Poly + Ant'.
WHAT IS OURS: the band's height (the drawing's proportions with JARL's 44 x 47 cm: band 0.21 m, slopes 0.13 m each), the cell grid (the real
2 cm cells are drawn as strings of cells, 3 to 4 per face side, to keep the triangle count), the whips' length (0.30 m) and bend, the ring's
diameter (0.64 m) and height, the strut and block sizes, the base ring. Which antenna is which band is not drawn; we do not say.
Metres, the app's axes: top (whips) on +Z, base (ring) on -Z. JAS-2 spins with its axis square to the orbit plane, so it has no Earth face.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "jas-2"

FRAME = "#9EA3A9"       # aluminium face frames
BODY = "#6E747C"        # the structure between frames, triangles' rims
CELL = "#22304F"        # GaAs cells, dark blue
WHITE = "#E4E2DA"       # antenna insulators
ROD = "#C3C7CC"         # whips, ring, struts
DARK = "#2A2D33"        # base ring, blocks' faces
BOLT = "#D2D5D8"

W, H = 0.44, 0.47                       # JARL: about 44 cm wide, 47 cm high
S = W * math.tan(math.radians(22.5))    # octagon side = top square side
HB = 0.21                               # the band's height (ours)
ZS = H / 2                              # top face
ZB = HB / 2                             # top of the band


def oct_pts(z):
    R = W / 2 / math.cos(math.radians(22.5))
    return [V(R * math.cos(math.radians(22.5 + 45 * k)), R * math.sin(math.radians(22.5 + 45 * k)), z) for k in range(8)]


def sq_pts(z):
    h = S / 2
    return [V(h, h, z), V(-h, h, z), V(-h, -h, z), V(h, -h, z)]


def fan(pts, out):
    """A flat convex polygon, wound to face `out`."""
    P = np.array(pts)
    c = P.mean(axis=0)
    Vv = np.vstack([P, c])
    k = len(P)
    F = np.array([[k, i, (i + 1) % k] for i in range(k)], dtype=np.int64)
    n = np.cross(P[1] - P[0], P[2] - P[0])
    if np.dot(n, out) < 0:
        F = F[:, ::-1]
    return Vv, F


def faces():
    """The 26 faces: (kind, points). Kinds: 'sq' (top/bottom), 'slope', 'tri', 'band'."""
    out = []
    ob, ot = oct_pts(-ZB), oct_pts(ZB)
    for k in range(8):
        j = (k + 1) % 8
        out.append(("band", [ob[k], ob[j], ot[j], ot[k]]))
    for sgn in (1, -1):
        sq, oc = sq_pts(sgn * ZS), (ot if sgn > 0 else ob)
        out.append(("sq", sq))
        # octagon vertex k sits at 22.5 + 45k deg; the flat between k=7 and k=0 faces +X, matching the square edge sq[3]-sq[0]
        for e in range(4):
            a, b = sq[(e + 3) % 4], sq[e]          # square edge facing direction 90*e deg
            o0, o1 = oc[(2 * e + 7) % 8], oc[2 * e]  # the octagon flat facing the same way
            out.append(("slope", [o0, o1, b, a]))
            out.append(("tri", [o1, oc[2 * e + 1], b]))
    return out


def outward(pts):
    c = np.mean(pts, axis=0)
    return lib.unit(c)


def body(m):
    shell, tris, bolts = [], [], []
    for kind, pts in faces():
        n = outward(pts)
        if kind == "tri":
            shell.append(fan(pts, n))
            c = np.mean(pts, axis=0)
            inner = [c + (p - c) * 0.72 for p in pts]
            tris.append(lib.plate([p + n * 0.004 for p in inner], 0.008, n))   # cells on a plate 8 mm proud
            continue
        shell.append(fan(pts, n))
        if kind == "sq" and pts[0][2] < 0:
            continue   # the base: the interface ring, no cells
        P = np.array(pts)
        # a rectangle: u along its first edge, v up the other
        u = lib.unit(P[1] - P[0])
        su = np.linalg.norm(P[1] - P[0])
        sv = np.linalg.norm(P[3] - P[0])
        v = np.cross(n, u)
        c = P.mean(axis=0)
        cells = (5, 5) if kind == "sq" else ((4, 2) if kind == "slope" else (4, 5))
        t = 0.008
        for role, col, mesh in lib.cell_panel(c + n * (t / 2), u, v, su - 0.012, sv - 0.012, cells, 0.004, FRAME, cell_col=CELL,
                                             thick=t, border=0.008, flush=True):
            m.add("panel", role, col, mesh)
        if kind == "band":   # two frame bolts at the top corners of each band face
            for du in (-1, 1):
                q = c + u * du * (su / 2 - 0.010) + v * (sv / 2 - 0.010) + n * t
                bolts.append(lib.frustum(q, q + n * 0.004, 0.0035, 0.0035, 4))
    m.add("shell", "body", BODY, lib.merge(shell))
    m.add("tri-cells", "solar-panel", CELL, lib.merge(tris))
    m.add("bolts", "body", BOLT, lib.merge(bolts))
    # a connector strip on one band face (the drawing's small upright slot) and the base interface ring
    m.add("strip", "body", DARK, lib.box(V(W / 2 + 0.008 + 0.006, -0.05, -0.01), (0.012, 0.018, 0.07)))
    m.add("base-ring", "body", DARK, lib.frustum((0, 0, -ZS), (0, 0, -ZS - 0.02), 0.075, 0.075, 20, caps=True))


def tri_centres(sgn):
    ot = oct_pts(sgn * ZB)
    sq = sq_pts(sgn * ZS)
    out = []
    for e in range(4):
        pts = [ot[2 * e], ot[2 * e + 1], sq[e]]
        out.append((np.mean(pts, axis=0), outward(pts)))
    return out


def whips(m):
    """Four whips out of the top corner triangles, on white insulators, rising and leaning out, the last bit bent outward."""
    ins, rods = [], []
    for c, n in tri_centres(1):
        ins.append(lib.frustum(c, c + n * 0.035, 0.011, 0.008, 10))
        radial = lib.unit(V(c[0], c[1], 0))
        d = lib.unit(V(0, 0, 1) + radial * 0.35)
        p0 = c + n * 0.035
        p1 = p0 + d * 0.24
        p2 = p1 + lib.unit(radial + V(0, 0, 0.25)) * 0.08
        rods += [lib.rod(p0, p1, 0.003, 6), lib.rod(p1, p2, 0.003, 6)]
    m.add("insulators", "body", WHITE, lib.merge(ins))
    m.add("whips", "body", ROD, lib.merge(rods))


def ring(m):
    """The wire ring under the base, on four struts from the lower corner triangles, two small blocks on it."""
    R, z = 0.32, -ZS + 0.01
    m.add("ring", "body", ROD, lib.torus((0, 0, z), (0, 0, 1), R, 0.004, 40, 4))
    struts, ins = [], []
    for c, n in tri_centres(-1):
        radial = lib.unit(V(c[0], c[1], 0))
        ins.append(lib.frustum(c, c + n * 0.025, 0.010, 0.008, 10))
        p0 = c + n * 0.025
        struts.append(lib.rod(p0, V(radial[0] * R, radial[1] * R, z), 0.003, 6))
    m.add("ring-insulators", "body", WHITE, lib.merge(ins))
    m.add("struts", "body", ROD, lib.merge(struts))
    blocks = []
    for a in (math.radians(200), math.radians(290)):
        d = V(math.cos(a), math.sin(a), 0)
        t = V(-math.sin(a), math.cos(a), 0)
        Rm = np.column_stack([t, d, V(0, 0, 1)])
        blocks.append(lib.box(d * R + V(0, 0, z), (0.04, 0.018, 0.018), Rm))
    m.add("ring-blocks", "body", WHITE, lib.merge(blocks))


def build():
    m = Model("jas-2")
    body(m)
    whips(m)
    ring(m)
    return m
