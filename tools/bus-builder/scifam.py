"""Parts for the one-off high-orbit science and amateur craft of models/highorbit (2026-12-22): spinning drums covered in cells, despun
platforms, masts and booms. Same rule as geofam.py: no two faces of different colours share a plane (tools/stage-builder/coplanar.py).

Metres, the app's axes: the spin axis is Z.
"""
import math
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402


from math import cos, sin  # noqa: E402


def rot_z(a):
    return np.array([[cos(a), -sin(a), 0.0], [sin(a), cos(a), 0.0], [0.0, 0.0, 1.0]])


def drum(m, n, r, h, z0=0.0, cells=(3, 2), top=SILVER_FOIL, bottom=SILVER_FOIL, cell=CELL, frame=SILVER_D, label="drum", role="solar-panel"):
    """An n-sided prism of circumradius r and height h centred at z0, each side a flat field of cells and the strips between them; the
    end decks are discs of n sides at the ends (perpendicular to the sides, so nothing lies in a side's plane); the core is 5 cm inside."""
    a = r * math.cos(math.pi / n)
    w = 2 * r * math.sin(math.pi / n)
    for k in range(n):
        th = math.pi * (2 * k + 1) / n
        nrm = np.array([math.cos(th), math.sin(th), 0.0])
        u = np.array([-math.sin(th), math.cos(th), 0.0])
        c = nrm * a + np.array([0, 0, z0])
        el, st = flush_field(tuple(c), tuple(u), (0, 0, 1), w, h, cells[0], cells[1], margin=0.03, gap=0.02)
        m.add(label + "-cells", role, cell, el)
        m.add(label + "-frame", "body", frame, st)
    m.add(label + "-core", "body", BLACK, lib.frustum((0, 0, z0 - h / 2 + 0.05), (0, 0, z0 + h / 2 - 0.05), r - 0.08, r - 0.08, n, caps=False))
    m.add(label + "-top", "foil", top, lib.disc((0, 0, z0 + h / 2), (0, 0, 1), r, n))
    m.add(label + "-bottom", "foil", bottom, lib.disc((0, 0, z0 - h / 2), (0, 0, -1), r, n))


def mast(m, a, b, r=0.03, col=SILVER_D, label="mast"):
    m.add(label, "body", col, lib.rod(a, b, r, 6))


def tipped_mast(m, a, b, r=0.03, tip=0.08, col=SILVER_D, tip_col=WHITE, label="mast"):
    """A mast with a sensor cylinder at its tip (a magnetometer or a search coil)."""
    a, b = np.array(a, float), np.array(b, float)
    d = (b - a) / np.linalg.norm(b - a)
    m.add(label, "body", col, lib.rod(tuple(a), tuple(b - d * 0.12), r, 6))
    m.add(label + "-tip", "body", tip_col, lib.frustum(tuple(b - d * 0.12), tuple(b + d * 0.12), tip, tip, 10))


def sci_model(fid):
    return Model(fid)


def finish(m, folds=None):
    return palette(m, {**COMMON_FOLDS, **(folds or {})})


def truss(m, a, b, w=0.2, bay=0.5, r=0.012, col=SILVER_D, label="truss"):
    """A triangular lattice boom from a to b: three longerons, a batten triangle at every bay and one diagonal per side per bay."""
    a, b = np.array(a, float), np.array(b, float)
    L = float(np.linalg.norm(b - a))
    d = (b - a) / L
    u, v = lib.frame(d)
    rr = w / math.sqrt(3)
    corners = [rr * (math.cos(t) * u + math.sin(t) * v) for t in (0.0, 2 * math.pi / 3, 4 * math.pi / 3)]
    n = max(1, int(round(L / bay)))
    rods = []
    for c in corners:
        rods.append(lib.rod(tuple(a + c), tuple(b + c), r * 1.3, 4))
    for i in range(n + 1):
        p = a + d * (L * i / n)
        for k in range(3):
            rods.append(lib.rod(tuple(p + corners[k]), tuple(p + corners[(k + 1) % 3]), r, 4))
        if i < n:
            q = a + d * (L * (i + 1) / n)
            for k in range(3):
                rods.append(lib.rod(tuple(p + corners[k]), tuple(q + corners[(k + 1) % 3]), r * 0.8, 4))
    m.add(label, "body", col, lib.merge(rods))


def helix(m, a, b, R, turns, r=0.012, col=GOLD, seg=8, label="helix", R2=None):
    """A wire helix round the axis a->b, radius R (tapering to R2), made of short rods."""
    a, b = np.array(a, float), np.array(b, float)
    L = float(np.linalg.norm(b - a))
    d = (b - a) / L
    u, v = lib.frame(d)
    R2 = R if R2 is None else R2
    N = int(turns * seg)
    pts = []
    for i in range(N + 1):
        t = i / N
        ang = 2 * math.pi * turns * t
        rad = R + (R2 - R) * t
        pts.append(a + d * (L * t) + rad * (math.cos(ang) * u + math.sin(ang) * v))
    m.add(label, "body", col, lib.merge([lib.rod(tuple(pts[i]), tuple(pts[i + 1]), r, 4) for i in range(N)]))


def pad(m, c, n, u, su, sv, t, col, label, role="foil", crinkle=0.0, seed=0):
    """A thin plate lying on a surface: its back face is left open and sits on the surface, its front is t proud of it (never in its plane)."""
    c, n, u = np.array(c, float), unit(V(n)), unit(V(u))
    v = np.cross(n, u)
    R = np.column_stack([u, v, n])
    m.add(label, role, col, lib.box(tuple(c + n * (t / 2)), (su, sv, t), R=R, faces="xXyYZ", crinkle=crinkle, seed=seed, div=0.3 if crinkle else None))
