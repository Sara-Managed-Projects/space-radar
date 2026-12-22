"""Parts shared by the civil Earth-observation builders of the cn_ group (cn_fy3e, cn_fy3fh, cn_fy3g, cn_haiyang*, cn_yunhai*): no
FILE_ID, no model of its own. Metres, the app's axes: +Z the Earth face, +X the wing axis, cells to +Y.

Everything here is OURS (a shape helper); what each craft's file draws from it, and why, is in that file's head note.
"""
import math

import numpy as np

from flib import *  # noqa: F401,F403
import lib
from clib import dish

WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
LIGHT = "#C3C9D0"
APER = "#0B0D10"
CELL = "#24346E"
NOZ = "#6E6458"


def foil_block(m, label, c, size, tones, faces="xXyYzZ", seed=1, core=DARK, cut=0.16, crinkle=0.018, panels=(1, 1)):
    """An instrument or equipment box in blanket on the named faces, over a dark core."""
    # the core stands 40 mm inside each face that is in blanket (the folds never reach it) and 10 mm inside each bare face, as before
    c = V(c)
    lo = [-s / 2 + (0.04 if f in faces else 0.01) for s, f in zip(size, "xyz")]
    hi = [s / 2 - (0.04 if f in faces else 0.01) for s, f in zip(size, "XYZ")]
    m.add(label + "-core", "body", core, box(c + V([(a + b) / 2 for a, b in zip(lo, hi)]), tuple(b - a for a, b in zip(lo, hi))))
    blanket_box(m, label, c, size, tones, faces=faces, seed=seed, cut=cut, crinkle=crinkle, panels=panels)


def plate_panel(m, label, c, size, colour=WHITE, frame=GREY, ribs=0, axis=0, R=None):
    """A flat radiator or cover plate with a thin frame and optional ribs (along `axis`, 0 = x, 1 = y, 2 = z of the plate)."""
    m.add(label, "body", colour, box(c, size, R))
    if ribs:
        c = V(c)
        s = list(size)
        thin = int(np.argmin(s))
        rib = []
        for k in range(ribs):
            off = [0.0, 0.0, 0.0]
            span = [x for x in s]
            if axis == thin:
                continue
            off[axis] = -s[axis] / 2 + s[axis] * (k + 0.5) / ribs
            span[axis] = 0.02
            off[thin] = s[thin] / 2 + 0.005
            span[thin] = 0.012
            rib.append(box(c + V(*off) if R is None else c + R @ V(*off), tuple(span), R))
        m.add(label + "-rib", "body", frame, merge(rib))


def thruster_cones(m, pts, axis, r=0.05, length=0.12, colour=NOZ):
    """Small attitude thrusters: bells pointing along axis from each point."""
    a = unit(V(axis))
    m.add("thruster", "body", colour, merge([frustum(V(p), V(p) + a * length, r * 0.45, r, 8, caps=False) for p in pts]))


def adapter_ring(m, c, n, r=0.6, depth=0.16, colour="#9AA1AB"):
    """The launch adapter ring with its flange, standing out along n."""
    c, n = V(c), unit(V(n))
    m.add("adapter", "body", colour, frustum(c, c + n * depth, r, r * 0.97, 28, caps=False))
    m.add("adapter-flange", "body", GREY, disc(c + n * depth, n, r * 1.05, 28, r_in=r * 0.88))


def slotted_panel(m, label, c, u, v, su, sv, slots, colour="#EDEEEA", slot_col="#9AA1AB", rim=GREY, thick=0.05):
    """A slotted-waveguide radar panel: a white plate on the +n face crossed by `slots` thin dark grooves along u."""
    c, u, v = V(c), unit(V(u)), unit(V(v))
    n = np.cross(u, v)
    R = np.column_stack([u, v, n])
    m.add(label, "body", colour, box(c, (su, sv, thick), R))
    m.add(label + "-slot", "body", slot_col, merge([box(c + v * (-sv / 2 + sv * (k + 0.5) / slots) + n * (thick / 2 + 0.003), (su * 0.94, 0.018, 0.006), R)
                                                    for k in range(slots)]))
    m.add(label + "-rim", "body", rim, merge([box(c + v * s * sv / 2, (su + 0.03, 0.03, thick + 0.02), R) for s in (-1, 1)] +
                                             [box(c + u * s * su / 2, (0.03, sv - 0.03, thick + 0.02), R) for s in (-1, 1)]))  # overlapping corners: no end on the plate's faces


def offset_reflector(m, label, vertex, axis, r, depth, colour=WHITE, back=LIGHT, seg=24, squash=1.0):
    """A solid reflector (front and back) with a rim, vertex at `vertex`, opening along axis."""
    vertex, axis = V(vertex), unit(V(axis))
    m.add(label, "body", colour, dish(vertex, axis, r, depth, seg=seg, rim=0.0, rings=4))
    m.add(label + "-rim", "body", back, torus(vertex + axis * depth, axis, r, 0.015, seg, 4))


def tripod(m, label, base_pts, top, r=0.018, colour=DARK):
    m.add(label, "body", colour, merge([rod(V(p), V(top), r, 5) for p in base_pts]))


def patch_grid(m, label, c, n, u, rows, cols, pitch, size, colour="#D9DBD6", base=GREY):
    """A small array of square patch antennas (GNOS-type) on a base plate."""
    c, n, u = V(c), unit(V(n)), unit(V(u))
    v = np.cross(n, u)
    R = np.column_stack([u, v, n])
    m.add(label + "-base", "body", base, box(c, (cols * pitch + 0.04, rows * pitch + 0.04, 0.03), R))
    tiles = []
    for i in range(cols):
        for j in range(rows):
            p = c + u * (-(cols - 1) / 2 + i) * pitch + v * (-(rows - 1) / 2 + j) * pitch + n * 0.03
            tiles.append(box(p, (size, size, 0.03), R))
    m.add(label, "body", colour, merge(tiles))


def lattice(m, label, a, b, c, d, n_bays=3, r=0.02, colour="#B9BEC6"):
    """A flat truss over a quad a-b-c-d (a-b one long edge, d-c the other): longerons, battens and X-braces in each bay."""
    a, b, c, d = V(a), V(b), V(c), V(d)
    rods = [rod(a, b, r, 5), rod(d, c, r, 5)]
    for k in range(n_bays + 1):
        t = k / n_bays
        rods.append(rod(a + (b - a) * t, d + (c - d) * t, r * 0.8, 5))
    for k in range(n_bays):
        t0, t1 = k / n_bays, (k + 1) / n_bays
        p0, p1 = a + (b - a) * t0, a + (b - a) * t1
        q0, q1 = d + (c - d) * t0, d + (c - d) * t1
        rods += [rod(p0, q1, r * 0.7, 4), rod(q0, p1, r * 0.7, 4)]
    m.add(label, "body", colour, merge(rods))


def mli_dome(m, label, c, n, r, colour=WHITE):
    """A small white radome or sensor dome."""
    c, n = V(c), unit(V(n))
    m.add(label, "body", colour, frustum(c, c + n * r * 0.6, r, r * 0.75, 12))
    m.add(label, "body", colour, frustum(c + n * r * 0.6, c + n * r * 1.1, r * 0.75, 0.0, 12, caps=False))
