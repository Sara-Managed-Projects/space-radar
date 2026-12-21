"""Shared parts for the Jilin-1 Gaofen and Kuanfu builds (jilin1_gf02, jilin1_gf03, jilin1_kuanfu01, jilin1_kuanfu02): forge #174.

panel(): one flat solar panel in any plane: a frame, a dark back, a field of cells on the face u x v, cut by light lines.
"""
import numpy as np
import flib
from flib import *  # noqa: F401,F403

DARK = "#2A2D33"


def panel(m, c, u, v, lu, lv, cells, cell_col, frame_col="#C9CED4", back_col="#3A3F48", line_col="#6A78A8", thick=0.025, bd=0.03, label="panel"):
    c, u, v = V(c), unit(u), unit(v)
    n = np.cross(u, v)
    R = np.stack([u, v, n], axis=1)
    m.add(label + "-frame", "body", frame_col, box(c, (lu, lv, thick), R, faces="xXyYZ"))
    m.add(label + "-back", "body", back_col, box(c, (lu, lv, thick), R, faces="z"))
    nu, nv = cells
    cu, cv = (lu - 2 * bd) / nu, (lv - 2 * bd) / nv
    tiles = []
    for a in range(nu):
        for b in range(nv):
            tiles.append(grid(c + n * (thick / 2 + 0.004) + u * (-lu / 2 + bd + cu * (a + 0.5)) + v * (-lv / 2 + bd + cv * (b + 0.5)), u, v, cu - 0.01, cv - 0.01))
    m.add("solar-panel", "solar-panel", cell_col, merge(tiles))
    m.add(label + "-line", "body", line_col, grid(c + n * (thick / 2 + 0.002), u, v, lu - 2 * bd, lv - 2 * bd))


def fold(m):
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})
