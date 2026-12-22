"""Shared parts of the two photographed CubeSats of models/layers-17 (2026-12-22), DUPLEX (duplex.py) and KNACKSAT-2 (knacksat2.py): a CubeSat body
whose long faces are each one plane of flush fields (cells, boards, strips side by side, never one over another), four rails proud of the faces,
end plates. Sizes: the CubeSat Design Specification rev. 14.1 (cubesat.org, 2022-02-09): a 3U is 100 x 100 x 340.5 mm, a 6U 226.3 x 100 x 366 mm.

Metres, the app's axes: the long axis is Z, the Earth end +Z."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402

RW = 0.0085


def face(m, sx, sy, sz, f, bands, label="face"):
    """The long face `f` ('x', 'X', 'y', 'Y') as bands along Z, each band (z0, z1, kind, colour, frame, nu, nv): kind 'cells' a flush field of
    nu x nv elements in `colour` with `frame` strips between, kind 'plate' one plain rectangle. The bands must tile z0..z1 without overlap."""
    n, u = {"x": ((-1, 0, 0), (0, -1, 0)), "X": ((1, 0, 0), (0, 1, 0)), "y": ((0, -1, 0), (1, 0, 0)), "Y": ((0, 1, 0), (-1, 0, 0))}[f]
    n, u = V(n), V(u)
    v = V(0, 0, 1)
    if np.dot(np.cross(u, v), n) < 0:
        u = -u
    half = (sx if f in "xX" else sy) / 2
    w = (sy if f in "xX" else sx) - 2 * RW
    for (z0, z1, kind, col, frame, nu, nv) in bands:
        c = n * half + v * ((z0 + z1) / 2)
        if kind == "cells":
            el, st = flush_field(tuple(c), tuple(u), tuple(v), w, z1 - z0, nu, nv, margin=0.004, gap=0.003)
            m.add(label + "-cells", "solar-panel" if col.startswith("cell:") else "body", col.split(":")[-1], el)
            m.add(label + "-frame", "body", frame, st)
        else:
            m.add(label + "-plate", "body", col, lib.grid(tuple(c), tuple(u), tuple(v), w, z1 - z0, 1, 1))


def body(m, sx, sy, sz, rail, end):
    """The core, the four rails (proud of the faces by 1 mm, 5 mm past each end) and the two end plates."""
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (sx - 0.006, sy - 0.006, sz - 0.006)))
    for ex in (-1, 1):
        for ey in (-1, 1):
            m.add("rail", "body", rail, lib.box((ex * (sx / 2 - RW / 2 + 0.001), ey * (sy / 2 - RW / 2 + 0.001), 0), (RW, RW, sz + 0.01)))
    for s in (-1, 1):
        m.add("end-plate", "body", end, lib.grid((0, 0, s * sz / 2), (s, 0, 0), (0, 1, 0), sx - 2 * RW, sy - 2 * RW, 1, 1))
