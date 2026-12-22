"""Small parts shared by the Shiyan / Shijian / Chuangxin builders (cn_sj6_large.py, cn_sy_leo_form.py and the rest of that group).

Not a model: helpers on flib (and through it lib, clib, glib, wlib) so that the twenty-odd test craft of the group wear the same
cell panels, whips, thrusters and blanket in the same way. Metres, the app's axes: +Z the Earth face, wings along X, cells to +Y.
"""
import math

import numpy as np

import flib
from flib import V, unit, box, frustum, rod, disc, grid, merge, lib, blanket_box, up_frame  # noqa: F401

CELL = "#24386E"        # the app's dark panel blue, a little darker than glib's
FRAME = "#2A2D33"
BACK = "#3A3F48"
LINE = "#9AA3B2"
WHITE = "#E6E8E6"
GREY = "#8F97A3"
DARK = "#1E2126"


def panel(m, c, u, v, su, sv, cells, cell_col=CELL, frame_col=FRAME, back_col=BACK, thick=0.03, gap=0.012, border=0.035, label="panel"):
    """One flat solar panel centred on c, su along u and sv along v; the cells on the u x v side in a grid `cells` = (along u, along v)."""
    c, u, v = V(c), unit(V(u)), unit(V(v))
    n = np.cross(u, v)
    R = np.column_stack([u, v, n])
    # the cell face is cut flush (flib.flush_cells: cells, the lines between them, the frame round them, all in the panel's own face), so no
    # layer lies over another (the coplanar rule of 21 Dec)
    m.add(label + "-frame", "body", frame_col, box(c, (su, sv, thick), R, faces="xXyY"))
    m.add(label + "-back", "body", back_col, box(c, (su, sv, thick), R, faces="z"))
    cl, ln, bd = flib.flush_cells(c + n * (thick / 2), u, v, su, sv, cells, gap, border)
    m.add("solar-panel", "solar-panel", cell_col, cl)
    m.add(label + "-frame", "body", frame_col, merge([p for p in (ln, bd) if p is not None]))


def wing(m, sgn, x0, n, plen, pw, cells, z=0.0, y=0.0, yoke=0.3, gap=0.05, cell_col=CELL, frame_col=FRAME, back_col=BACK, sada_col=DARK, sada_r=0.08):
    """A deployed wing out of the +/-X face at x0 (sgn = +1 / -1): a drive, a V yoke, then n panels along X with the cells to +Y.
    `cells` = (along the wing, across) per panel. Returns the tip's x."""
    s = sgn
    m.add("sada", "body", sada_col, frustum((x0, y, z), (x0 + s * 0.14, y, z), sada_r, sada_r * 0.8, 10))
    xa = x0 + s * 0.14
    xe = xa + s * yoke
    m.add("yoke", "body", frame_col, merge([rod((xa, y, z), (xe, y, z + k * pw * 0.4), 0.016, 5) for k in (-1, 1)]))
    xs = xe
    for i in range(n):
        xc = xs + s * plen / 2
        panel(m, (xc, y, z), (1, 0, 0), (0, 0, -1), plen, pw, cells, cell_col, frame_col, back_col)
        if i < n - 1:
            m.add("hinge", "body", frame_col, merge([box((xs + s * (plen + gap / 2), y, z + k * pw * 0.3), (gap + 0.02, 0.04, 0.06)) for k in (-1, 1)]))
        xs += s * (plen + gap)
    return xs


def whip(m, base, d, length, r=0.007, col=WHITE, label="whip"):
    b = V(base)
    d = unit(V(d))
    m.add(label + "-base", "body", GREY, frustum(b, b + d * 0.04, 0.02, 0.015, 6))
    m.add(label, "body", col, rod(b + d * 0.04, b + d * length, r, 4))


def thrusters(m, pts, n, r=0.018, length=0.06, col=GREY):
    n = unit(V(n))
    m.add("thruster", "body", col, merge([frustum(V(p), V(p) + n * length, r * 0.6, r, 8, caps=False) for p in pts]))


def sensor(m, c, n, r=0.05, h=0.05, body_col=WHITE, face_col=DARK, label="sun-sensor"):
    """A small round sensor (sun or earth sensor): a short drum and its dark face."""
    c, n = V(c), unit(V(n))
    m.add(label, "body", body_col, frustum(c, c + n * h, r, r * 0.85, 10, caps=False))
    m.add(label, "body", body_col, disc(c + n * h, n, r * 0.85, 10, r_in=r * 0.6))  # the drum's top round the face, in one plane with it
    m.add(label + "-face", "mirror", face_col, disc(c + n * h, n, r * 0.6, 10))


def ring(m, z, r, h=0.08, col=GREY, label="adapter"):
    """The launch adapter ring under the body (the anti-Earth side, -Z)."""
    m.add(label, "body", col, frustum((0, 0, z), (0, 0, z - h), r, r, 24, caps=False))
    m.add(label + "-flange", "body", col, disc((0, 0, z - h), (0, 0, -1), r + 0.03, 24, r_in=r - 0.04))


def radiator(m, c, n, u, su, sv, col="#C5CCD6", line_col=GREY, nl=4, label="radiator"):
    """An optical-solar-reflector radiator panel on a face: a pale plate and a few dark joint lines across it."""
    c, n, u = V(c), unit(V(n)), unit(V(u))
    v = np.cross(n, u)
    R = np.column_stack([u, v, n])
    # the plate's face and the joint lines in one plane (flib.flush_cells with no border)
    cl, ln, _bd = flib.flush_cells(c + n * 0.012, u, v, su, sv, (nl, 1), 0.012, 0.0)
    m.add(label, "body", col, cl)
    if ln is not None:
        m.add(label + "-line", "body", line_col, ln)


def counts(m):
    """(triangles, colours) the model would export, for a quick look while building."""
    g = m.groups()
    return sum(len(F) for (_V, F) in g.values()), len(g)
