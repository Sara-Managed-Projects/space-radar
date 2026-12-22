"""pad-builder's shared parts (batch layers-9, 2026-12-22): steel lattice towers and beams, concrete with a hole in it.

Metres, +Y up, the ground at y = 0. Rods are open tubes of four sides (no end caps: a lattice seen from a kilometre is its
silhouette, and caps would double the count), so a bay of a square tower is twelve rods, 96 triangles.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "vostok-builder"))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
from vlib import V, merge, box, frustum, rot  # noqa: E402,F401


def bar(a, b, r, seg=4):
    """An open tube from a to b: a lattice member."""
    return frustum(V(*a), V(*b), r, r, seg, caps=False)


def lattice(corners_lo, corners_hi, bays, r_leg, r_brace, x_brace=True, rings=True):
    """A lattice tower or beam between two polygons of corners (the same count, in order): legs along it, a ring of
    horizontals at each bay's end and one diagonal on each face per bay (alternating, a zig-zag), or a cross when `x_brace`."""
    lo = [np.asarray(c, float) for c in corners_lo]
    hi = [np.asarray(c, float) for c in corners_hi]
    n = len(lo)
    out = [bar(lo[k], hi[k], r_leg) for k in range(n)]
    at = [[lo[k] + (hi[k] - lo[k]) * j / bays for k in range(n)] for j in range(bays + 1)]
    for j in range(bays + 1):
        if rings:
            for k in range(n):
                out.append(bar(at[j][k], at[j][(k + 1) % n], r_brace))
        if j == bays:
            break
        for k in range(n):
            a0, a1 = at[j][k], at[j][(k + 1) % n]
            b0, b1 = at[j + 1][k], at[j + 1][(k + 1) % n]
            if x_brace:
                out.append(bar(a0, b1, r_brace))
                out.append(bar(a1, b0, r_brace))
            elif j % 2 == 0:
                out.append(bar(a0, b1, r_brace))
            else:
                out.append(bar(a1, b0, r_brace))
    return merge(out)


def square_tower(cx, cz, w_lo, w_hi, y0, y1, bays, r_leg, r_brace, x_brace=False):
    lo = [(cx + sx * w_lo / 2, y0, cz + sz * w_lo / 2) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    hi = [(cx + sx * w_hi / 2, y1, cz + sz * w_hi / 2) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    return lattice(lo, hi, bays, r_leg, r_brace, x_brace)


def tri_tower(cx, cz, w_lo, w_hi, y0, y1, bays, r_leg, r_brace):
    def ring(w, y):
        r = w / math.sqrt(3)
        return [(cx + r * math.cos(math.radians(a)), y, cz + r * math.sin(math.radians(a))) for a in (90, 210, 330)]
    return lattice(ring(w_lo, y0), ring(w_hi, y1), bays, r_leg, r_brace, x_brace=False)


def slab_with_hole(x0, x1, z0, z1, y0, y1, hx0, hx1, hz0, hz1):
    """A slab from (x0, z0) to (x1, z1), y0 to y1, with a rectangular hole (hx0..hx1, hz0..hz1) through it: four boxes that meet
    edge to edge (their touching side faces face each other, so nothing lies on a face of the same facing)."""
    t = y1 - y0
    yc = (y0 + y1) / 2
    parts = [box(((x0 + hx0) / 2, yc, (z0 + z1) / 2), (hx0 - x0, t, z1 - z0)),           # the side before the hole
             box(((hx1 + x1) / 2, yc, (z0 + z1) / 2), (x1 - hx1, t, z1 - z0)),           # after it
             box(((hx0 + hx1) / 2, yc, (z0 + hz0) / 2), (hx1 - hx0, t, hz0 - z0)),       # beside it, one way
             box(((hx0 + hx1) / 2, yc, (hz1 + z1) / 2), (hx1 - hx0, t, z1 - hz1))]       # and the other
    return merge(parts)


# ---- batch layers-12 (2026-12-22): solids between two outlines (berms, ramps, buildings) and wires -----------------------------
def loft(lo, hi, caps=True):
    """A solid between two convex outlines of the same count (lists of (x, y, z), in order round each): side faces, and the two
    ends when `caps`. Each face is turned to face away from the solid's centre (both outlines convex, so that is outward)."""
    lo = [np.asarray(p, float) for p in lo]
    hi = [np.asarray(p, float) for p in hi]
    n = len(lo)
    P = np.vstack(lo + hi)
    F = []
    for i in range(n):
        j = (i + 1) % n
        F += [[i, j, n + j], [i, n + j, n + i]]
    if caps:
        for k in range(1, n - 1):
            F += [[0, k + 1, k], [n, n + k, n + k + 1]]
    c = P.mean(axis=0)
    out = []
    for f in F:
        a, b, d = P[f[0]], P[f[1]], P[f[2]]
        nrm = np.cross(b - a, d - a)
        out.append(f if np.dot(nrm, (a + b + d) / 3 - c) >= 0 else [f[0], f[2], f[1]])
    return P, np.array(out, dtype=np.int64)


def rect(x0, x1, z0, z1, y):
    return [(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)]


def wire(a, b, sag, r=0.06, n=10):
    """A hanging wire from a to b: n straight rods along a parabola `sag` metres deep at its middle."""
    a, b = np.asarray(a, float), np.asarray(b, float)
    pts = [a + (b - a) * t - np.array([0, sag * 4 * t * (1 - t), 0]) for t in np.linspace(0, 1, n + 1)]
    return merge([bar(pts[i], pts[i + 1], r, 3) for i in range(n)])
