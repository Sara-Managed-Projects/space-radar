"""Parts for the photo-matched high-orbit builds of models/highorbit (2026-12-22): Inmarsat-3, UFO, MEV and the Astranis MicroGEO, each drawn to its
maker's published renders or photographs at the catalogue's sizes. Same rule as geofam.py: no two faces of different colours share a plane
(tools/stage-builder/coplanar.py). The lattice, helix and pad helpers are those of the science craft's scifam.py.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).
"""
import math
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geofam import *  # noqa: F401,F403,E402


def odish(m, label, c, n, rx, ry, arm_from=None, up=(1, 0, 0), ribs=8, front=DISH_FRONT, back=DISH_BACK, depth=None, drop_hub=True, arm_col=GOLD, seg=28):
    """An offset (elliptical) reflector: geofam.dish's rules (the rim in the front's tone, no hub cap in the shell's vertex, the hinge a collar)."""
    k0 = len(m.parts)
    reflector(m, label, c, n, rx, ry, depth if depth is not None else max(rx, ry) * 0.22, up=up, arm_from=None, feed=False, ribs=ribs, front_col=front, back_col=back, seg=seg)
    m.parts[k0:] = [(lb, rl, front if lb == label + "-rim" else col, mesh) for lb, rl, col, mesh in m.parts[k0:]]
    if drop_hub:
        m.parts[k0:] = [p for p in m.parts[k0:] if p[0] != label + "-hub"]
    if arm_from is not None:
        hub = V(c) - unit(V(n)) * 0.04
        ap = V(arm_from)
        w = unit(hub - ap)
        m.add(label + "-arm", "foil", arm_col, lib.frustum(ap, hub - w * 0.06, 0.035, 0.035, 8, caps=False))
        m.add(label + "-hinge", "body", GREY, lib.frustum(ap + w * 0.03, ap + w * 0.15, 0.06, 0.05, 10, caps=False))


def wing_set(m, sx, span, npn, pw, z=0.0, yoke=1.0, kind="v", cells=(4, 6), cell_col=CELL, frame=SILVER_D, back=BLACK, yoke_col=SILVER_D, sada=0.35,
             stripes=None, y=0.0):
    """Two wings. kind 'v': two tubes from the drive to the first panel's root; 'boom': one long tube and a short V at the panel; 'a': an A-frame with a
    cross-brace and diagonals; 'truss': a triangular lattice yoke. `stripes` = (colour, n) draws n string lines across each panel's cells, flush."""
    gap, th = 0.06, 0.03
    pl = round(((span - sx) / 2 - 0.05 - sada - yoke - (npn - 1) * gap) / npn, 3)
    for s in (-1, 1):
        x0 = s * (sx / 2 + 0.06)
        m.add("sada", "body", GREY, lib.frustum((x0, y, z), (x0 + s * sada, y, z), 0.14, 0.14, 12))
        xa, xe = x0 + s * sada, x0 + s * (sada + yoke)
        if kind == "v":
            for k in (-1, 1):
                m.add("yoke", "body", yoke_col, lib.rod((xa, y, z + k * 0.06), (xe - s * 0.03, y, z + k * pw * 0.36), 0.028, 6))
            m.add("yoke-brace", "body", yoke_col, lib.rod((xe - s * 0.03, y, z - pw * 0.36), (xe - s * 0.03, y, z + pw * 0.36), 0.022, 6))
        elif kind == "boom":
            xm = xe - s * 0.45
            m.add("yoke", "body", yoke_col, lib.rod((xa, y, z), (xm, y, z), 0.035, 8))
            for k in (-1, 1):
                m.add("yoke-v", "body", yoke_col, lib.rod((xm, y, z), (xe - s * 0.03, y, z + k * pw * 0.36), 0.025, 6))
            m.add("yoke-brace", "body", yoke_col, lib.rod((xe - s * 0.03, y, z - pw * 0.36), (xe - s * 0.03, y, z + pw * 0.36), 0.022, 6))
        elif kind == "a":
            for k in (-1, 1):
                m.add("yoke", "body", yoke_col, lib.rod((xa, y, z + k * 0.07), (xe - s * 0.03, y, z + k * pw * 0.42), 0.026, 6))
                m.add("yoke-diag", "body", yoke_col, lib.rod((xa, y, z - k * 0.07), (xe - s * 0.03, y, z + k * pw * 0.42), 0.02, 6))
            m.add("yoke-brace", "body", yoke_col, lib.rod((xe - s * 0.03, y, z - pw * 0.42), (xe - s * 0.03, y, z + pw * 0.42), 0.022, 6))
            xm = (xa + xe) / 2
            m.add("yoke-cross", "body", yoke_col, lib.rod((xm, y, z - pw * 0.22), (xm, y, z + pw * 0.22), 0.018, 6))
        else:
            truss(m, (xa, y, z), (xe - s * 0.03, y, z), w=0.22, bay=0.3, col=yoke_col, label="yoke-truss")
            m.add("yoke-brace", "body", yoke_col, lib.rod((xe - s * 0.03, y, z - pw * 0.36), (xe - s * 0.03, y, z + pw * 0.36), 0.022, 6))
        xs = xe
        for i in range(npn):
            xc = xs + s * pl / 2
            m.add("panel-back", "body", back, lib.box((xc, y, z), (pl, th, pw), faces="xXyzZ"))
            el, st = flush_field((xc, y + th / 2, z), (0, 0, 1), (1, 0, 0), pw, pl, cells[0], cells[1], margin=0.03, gap=0.02)
            m.add("cells", "solar-panel", cell_col, el)
            m.add("cell-frame", "body", frame, st)
            if stripes:
                col, ns = stripes
                for j in range(ns):
                    zz = z - pw / 2 + pw * (j + 1) / (ns + 1)
                    m.add("cell-string", "body", col, lib.box((xc, y + th / 2 + 0.006, zz), (pl * 0.94, 0.008, 0.025), faces="xXyYzZ"))
            if i < npn - 1:
                m.add("hinge", "body", GREY, lib.box((xs + s * (pl + gap / 2), y, z), (gap * 0.8, th * 1.6, pw * 0.9)))
            xs = xs + s * (pl + gap)
    return pl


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


def mesh_reflector(m, label, c, n, d, up=(1, 0, 0), kind="ring", ribs=12, mesh=GOLD_L, mesh_back=GOLD_D, frame=SILVER_D, truss_h=None, depth=None, seg=36):
    """A large deployable mesh reflector: the mesh as a shallow shell (front and back in their own tones). kind 'ring': a perimeter truss (two rims,
    verticals and diagonals) round the mesh, as the ring-truss reflectors of the makers' renders; 'umbrella': radial ribs on the back running past the
    rim a little, as the unfurlable rib reflectors. Returns the hub point (the back of the shell's vertex)."""
    c, n = V(c), unit(V(n))
    r = d / 2
    dep = depth if depth is not None else d * 0.09
    front, back, rim, R = dish_parts(c, n, r, r, dep, up, seg, rings=6)
    m.add(label + "-mesh", "body", mesh, front)
    m.add(label + "-mesh-back", "body", mesh_back, back)
    rim_pts = [(np.array([math.cos(a) * r, math.sin(a) * r, dep]) @ R.T) + c for a in np.linspace(0, 2 * math.pi, seg, endpoint=False)]
    rods = []
    if kind == "ring":
        th = truss_h if truss_h is not None else d * 0.08
        nb = ribs
        top = [(np.array([math.cos(a) * r * 1.01, math.sin(a) * r * 1.01, dep + 0.02]) @ R.T) + c for a in np.linspace(0, 2 * math.pi, nb, endpoint=False)]
        bot = [p - n * th for p in top]
        for i in range(nb):
            j = (i + 1) % nb
            rods += [lib.rod(top[i], top[j], d * 0.0025 + 0.01, 4), lib.rod(bot[i], bot[j], d * 0.0025 + 0.01, 4), lib.rod(top[i], bot[i], d * 0.002 + 0.008, 4),
                     lib.rod(top[i], bot[j], d * 0.0015 + 0.006, 4)]
    else:
        for k in range(ribs):
            a = 2 * math.pi * k / ribs
            pts = []
            for s in np.linspace(0.05, 1.04, 7):
                pts.append((np.array([math.cos(a) * r * s, math.sin(a) * r * s, dep * s * s]) @ R.T) + c - n * 0.09)
            for i in range(len(pts) - 1):
                rods.append(lib.rod(pts[i], pts[i + 1], d * 0.003 + 0.01, 4))
        for i in range(len(rim_pts)):
            rods.append(lib.rod(rim_pts[i] + n * 0.01, rim_pts[(i + 1) % len(rim_pts)] + n * 0.01, 0.015, 4))
    m.add(label + "-frame", "body", frame, lib.merge(rods))
    hub = c - n * 0.12
    m.add(label + "-hub", "body", GREY, lib.frustum(hub, c - n * 0.35, max(0.12, d * 0.012), max(0.1, d * 0.01), 12))
    return c - n * 0.35


def boom(m, pts, r=0.05, col=SILVER_D, label="boom"):
    """A jointed boom through the points, with a hinge at every joint."""
    pts = [V(p) for p in pts]
    for i in range(len(pts) - 1):
        m.add(label, "body", col, lib.rod(pts[i], pts[i + 1], r, 8))
    for p in pts[1:-1]:
        m.add(label + "-hinge", "body", GREY, lib.box(p, (r * 3.2, r * 3.2, r * 3.2)))
