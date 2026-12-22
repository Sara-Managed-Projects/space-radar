"""Shared parts for the Chinese civil Earth-observation and science craft of models/cn-gov 9 (HJ, ZY, ASO-S): a blanketed box, a
camera barrel with its hood and dark port, a curved mesh strip with a truss behind it. Metres, the app's axes: the Earth face on +Z,
the wings along X, the cells to +Y. Built on flib (the flush blanket) and cn_syparts (wings, whips, sensors, radiators)."""
import math

import numpy as np

import flib
from flib import V, box, frustum, disc, rod, merge, blanket_box, blanket, FOIL_GOLD, FOIL_SILVER
from cn_syparts import DARK, GREY, WHITE

PORT = "#1A2230"


def body(m, sx, sy, sz, foil=FOIL_GOLD, faces="xXyYZ", seed=11, top=None, crinkle=0.014, label="blanket"):
    """The structure inside, the blanket on `faces`; `top` (a foil) on the Earth face if given, flush with the walls' film."""
    m.add("structure", "body", DARK, box((0, 0, 0), (sx - 0.02, sy - 0.02, sz - 0.02)))
    blanket_box(m, label, (0, 0, 0), (sx, sy, sz), foil, faces=faces, seed=seed, cut=0.22, crinkle=crinkle, panels=(2, 2))
    if top is not None:
        blanket(m, "deck", V(0, 0, sz / 2 + 0.012), (1, 0, 0), (0, 1, 0), sx, sy, top, seed=seed + 2, cut=0.2, crinkle=0.01, panels=(2, 2))


def barrel(m, label, base, axis, r, length, hood=DARK, tube="#C5CCD6", lip=0.12):
    """A camera: a tube from `base` along `axis`, a hood ring at its mouth, the dark port set back inside the hood."""
    a = flib.unit(V(axis))
    base = V(base)
    end = base + a * length
    m.add(label + "-tube", "body", tube, frustum(base, end, r, r, 20))
    m.add(label + "-hood", "body", hood, frustum(end - a * 0.002, end + a * lip, r * 1.06, r * 1.12, 20, caps=False))
    m.add(label + "-port", "mirror", PORT, disc(end + a * 0.02, a, r * 0.9, 20))


def grid_sheet(pts):
    """A sheet through a grid of points (rows x cols x 3): two triangles a cell, facing the side the row/column order gives."""
    P = np.asarray(pts, dtype=float)
    nr, nc = P.shape[:2]
    verts = P.reshape(-1, 3)
    faces = []
    for i in range(nr - 1):
        for j in range(nc - 1):
            a, b, c, d = i * nc + j, i * nc + j + 1, (i + 1) * nc + j + 1, (i + 1) * nc + j
            faces += [(a, b, c), (a, c, d)]
    return verts, np.asarray(faces, dtype=np.int64)


def two_sided(mesh, offset):
    """The sheet and its back, the back moved by `offset` and wound the other way (no shared plane)."""
    v, f = mesh
    return (np.vstack([v, v + V(offset)]), np.vstack([f, f[:, ::-1] + len(v)]))


def mesh_strip(m, label, c, u, w, length, width, sag, n=(16, 4), mesh="#D8C48A", truss="#9AA1AB", depth=0.3):
    """A curved rectangular mesh reflector: `length` along u, curved by `sag` toward w at its middle, `width` across; a truss of
    rods behind it (away from w)."""
    c, u, w = V(c), flib.unit(V(u)), flib.unit(V(w))
    v = np.cross(w, u)
    nl, nw = n
    pts = [[c + u * (length * (i / nl - 0.5)) + v * (width * (j / nw - 0.5)) + w * (sag * (1 - (2 * i / nl - 1) ** 2))
            for j in range(nw + 1)] for i in range(nl + 1)]
    m.add(label, "body", mesh, two_sided(grid_sheet(pts), -w * 0.01))
    back = [[p - w * depth for p in row] for row in pts]
    rods = []
    for i in range(0, nl + 1, 2):
        rods.append(rod(back[i][0], back[i][nw], 0.018, 4))
        rods.append(rod(pts[i][0] - w * 0.03, back[i][0], 0.014, 4))
        rods.append(rod(pts[i][nw] - w * 0.03, back[i][nw], 0.014, 4))
    for j in (0, nw):
        for i in range(nl):
            rods.append(rod(back[i][j], back[i + 1][j], 0.018, 4))
    for i in range(0, nl, 2):
        rods.append(rod(back[i][0], back[i + 2 if i + 2 <= nl else nl][nw], 0.012, 4))
    m.add(label + "-truss", "body", truss, merge(rods))
    return back[nl // 2][nw // 2]


__all__ = ["body", "barrel", "mesh_strip", "grid_sheet", "two_sided", "PORT", "DARK", "GREY", "WHITE", "math"]
