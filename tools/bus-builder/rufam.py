"""Shared pieces for the Russian military LEO set (models/rumil-1, 2026-12-22): a box whose chosen faces carry flush cell fields, a whip, a flat strip wing."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

AX = {"x": ((-1, 0, 0), (0, 0, 1), (0, 1, 0)), "X": ((1, 0, 0), (0, 1, 0), (0, 0, 1)), "y": ((0, -1, 0), (1, 0, 0), (0, 0, 1)),
      "Y": ((0, 1, 0), (0, 0, 1), (1, 0, 0)), "z": ((0, 0, -1), (0, 1, 0), (1, 0, 0)), "Z": ((0, 0, 1), (1, 0, 0), (0, 1, 0))}


def cellbox(m, c, size, cell_faces, wall, cells=(3, 3), cell=CELL, frame=SILVER_D, label="bus", crinkle=0.0):
    """A box: the faces in `cell_faces` are flush fields of cells, the others plain `wall`; a core 5 mm inside closes it."""
    c = V(c)
    sx, sy, sz = size
    plain = "".join(f for f in "xXyYzZ" if f not in cell_faces)
    if plain:
        m.add(label + "-wall", "body", wall, lib.box(tuple(c), size, faces=plain, crinkle=crinkle, seed=3))
    m.add(label + "-core", "body", BLACK, lib.box(tuple(c), (sx - 0.01, sy - 0.01, sz - 0.01)))
    dim = {"x": sx, "y": sy, "z": sz}
    for f in cell_faces:
        n, u, v = (V(a) for a in AX[f])
        half = dim[f.lower()] / 2
        su = abs(u @ V((sx, sy, sz)))
        sv = abs(v @ V((sx, sy, sz)))
        el, st = flush_field(tuple(c + n * half), tuple(u), tuple(v), su, sv, cells[0], cells[1], margin=0.02, gap=0.012)
        m.add(label + "-cells", "solar-panel", cell, el)
        m.add(label + "-cell-frame", "body", frame, st)


def whip(m, a, b, r=0.006, col=SILVER_D, label="whip"):
    m.add(label, "body", col, lib.rod(a, b, r, 5))


def strip_wing(m, x0, s, y, z, length, width, n_strips, gap, cells=(10, 2), cell=CELL, frame=SILVER_D, back=BLACK, label="strip"):
    """A wing of `n_strips` long parallel strips along X (side s), stacked in Z, cells facing +Y, on a spar."""
    th = 0.03
    tot = n_strips * width + (n_strips - 1) * gap
    m.add(label + "-spar", "body", GREY, lib.rod((x0, y - 0.1, z), (x0 + s * (length + 0.4), y - 0.1, z), 0.03, 6))
    for k in range(n_strips):
        zc = z - tot / 2 + width / 2 + k * (width + gap)
        xc = x0 + s * (0.4 + length / 2)
        m.add(label + "-back", "body", back, lib.box((xc, y, zc), (length, th, width), faces="xXyzZ"))
        el, st = flush_field((xc, y + th / 2, zc), (0, 0, 1), (1, 0, 0), width, length, cells[1], cells[0], margin=0.02, gap=0.015)
        m.add(label + "-cells", "solar-panel", cell, el)
        m.add(label + "-frame", "body", frame, st)
