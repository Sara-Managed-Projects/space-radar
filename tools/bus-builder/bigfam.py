"""Shared parts for the craft of 200 kg and more built in models/big-5 on (2026-12-22): a turn for the parts added since a mark, a dish
(round or oval) with a separate back, a wing of n panels along any axis, and a lattice adapter. Same rule as tvfam.py: no two faces of
different colours share a plane within 3 mm (tools/stage-builder/coplanar.py).

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.
"""
import math
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402


def basis(x, y):
    """The rotation that takes +X to x and +Y to y (y is made square to x), +Z to x cross y."""
    x = unit(V(x))
    y = V(y)
    y = unit(y - x * (x @ y))
    return np.column_stack([x, y, np.cross(x, y)])


def turn(m, k0, R=None, t=(0, 0, 0)):
    """Turn every part added since mark k0 (len(m.parts) taken before) by R about the origin, then move it by t."""
    out = m.parts[:k0]
    for label, role, colour, mesh in m.parts[k0:]:
        out.append((label, role, colour, lib.xf(mesh, R=R, t=t)))
    m.parts = out


def dish(m, c, axis, r, depth, oval=1.0, up=None, front="#E9EBEE", back="#B9BEC6", seg=28, label="dish"):
    """A dish of radius r (along `up` times `oval` the other way) and depth `depth`, its hollow facing `axis`, the rim's centre at c; the back is
    a second shell 25 mm behind the front, with a rim band joining them."""
    k0 = len(m.parts)
    prof = [(depth * (t * t) - depth, r * t) for t in np.linspace(0.02, 1.0, 9)]
    m.add(label, "body", front, lib.lathe((0, 0, 0), (0, 0, 1), prof, seg=seg))
    back_prof = [(s - 0.025, rr) for s, rr in prof]
    m.add(label + "-back", "body", back, lib.lathe((0, 0, 0), (0, 0, -1), [(-s, rr) for s, rr in back_prof], seg=seg))
    m.add(label + "-rim", "body", back, lib.frustum((0, 0, -0.025), (0, 0, 0.0), r, r, seg, caps=False))
    S = np.diag([1.0, oval, 1.0])
    a = unit(V(axis))
    u = V(up) if up is not None else (V((0, 0, 1)) if abs(a[2]) < 0.9 else V((0, 1, 0)))
    R = basis(np.cross(u - a * (a @ u), a), u - a * (a @ u)) @ S
    turn(m, k0, R=R, t=c)


def wing(m, root, along, face, n, pl, pw, cells=(6, 4), cell=CELL, frame=SILVER_D, yoke=0.0):
    """A wing of n panels pl long (along `along`) and pw wide, hinged at `root`, cells facing `face`, closed backs, hinges; `yoke` adds a two-strut
    yoke of that length first."""
    k0 = len(m.parts)
    if yoke:
        for k in (-1, 1):
            m.add("yoke", "body", "#9AA1AC", lib.rod((0.0, 0.0, 0.0), (yoke, 0.0, k * pw * 0.35), 0.018, 6))
    side_panels(m, (2 * yoke - 0.06, 0.1, 0.1), pl, pw, n=n, cells=cells, cell=cell, frame=frame, sides=(1,))
    turn(m, k0, R=basis(along, face), t=root)


def truss(m, z0, z1, r0, r1, n=6, col="#9AA1AC", rod_r=0.02, axis="z", label="truss"):
    """A lattice adapter of n zig-zag struts between a ring of radius r0 at z0 and r1 at z1 (along Z, or Y with axis='y')."""
    k0 = len(m.parts)
    for k in range(n):
        a0 = 2 * math.pi * k / n
        a1 = 2 * math.pi * (k + 0.5) / n
        a2 = 2 * math.pi * (k + 1) / n
        p = (r0 * math.cos(a0), r0 * math.sin(a0), z0)
        q = (r1 * math.cos(a1), r1 * math.sin(a1), z1)
        s = (r0 * math.cos(a2), r0 * math.sin(a2), z0)
        m.add(label, "body", col, lib.rod(p, q, rod_r, 6))
        m.add(label, "body", col, lib.rod(q, s, rod_r, 6))
    if axis == "y":
        turn(m, k0, R=basis((1, 0, 0), (0, 0, -1)))


def helix(m, c, axis, r, h, turns=4, col="#C9A23A", label="helix"):
    """A helix antenna: a coil of rod along `axis` from c, with a small ground disc."""
    k0 = len(m.parts)
    pts = [(r * math.cos(2 * math.pi * turns * t), r * math.sin(2 * math.pi * turns * t), h * t) for t in np.linspace(0, 1, turns * 6 + 1)]
    for a, b in zip(pts, pts[1:]):
        m.add(label, "body", col, lib.rod(a, b, 0.006, 4))
    m.add(label + "-mast", "body", "#9AA1AC", lib.rod((0, 0, -0.04), (0, 0, h), 0.008, 5))
    a = unit(V(axis))
    u = V((1, 0, 0)) if abs(a[0]) < 0.9 else V((0, 1, 0))
    turn(m, k0, R=basis(u - a * (a @ u), np.cross(a, u - a * (a @ u))), t=c)


def hexbody(m, r, z0, z1, col="#C9A23A", seam="#7A5E22", cushion=0.4, seed=0, ends=("#8F97A3", "#8F97A3"), label="hex"):
    """A six-sided body along Z (flat-to-flat radius r, from z0 to z1): a dark core and every wall in quilted blanket (crinkled tiles and
    seams on the wall's own plane), with end decks."""
    n = 6
    h = z1 - z0
    zc = (z0 + z1) / 2
    side = 2 * r * math.tan(math.pi / n)
    R = lib.rot("z", 180.0 / n)
    m.add(label + "-core", "body", BLACK, lib.xf(lib.frustum((0, 0, z0 + 0.02), (0, 0, z1 - 0.02), (r - 0.04) / math.cos(math.pi / n), (r - 0.04) / math.cos(math.pi / n), n), R=R))
    for k in range(n):
        a = 2 * math.pi * k / n
        nrm = np.array([math.cos(a), math.sin(a), 0.0])
        t = np.array([-math.sin(a), math.cos(a), 0.0])
        el, st = flush_field(tuple(nrm * r + np.array([0, 0, zc])), tuple(t), (0, 0, 1), side - 0.01, h - 0.01, max(1, round(side / cushion)), max(1, round(h / cushion)),
                             margin=0.01, gap=0.016, crinkle=0.014, seed=seed + k * 13, div=3)
        m.add(label + "-mli", "foil", col, el)
        m.add(label + "-seams", "foil", seam, st)
    for z, s, cz in ((z1, 1, ends[0]), (z0, -1, ends[1])):
        if cz:
            m.add(label + "-deck", "body", cz, lib.xf(lib.disc((0, 0, z + s * 0.006), (0, 0, s), r / math.cos(math.pi / n), n), R=R))
