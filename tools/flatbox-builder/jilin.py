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
    m.add(label + "-frame", "body", frame_col, box(c, (lu, lv, thick), R, faces="xXyY"))
    m.add(label + "-back", "body", back_col, box(c, (lu, lv, thick), R, faces="z"))
    # the +n face itself cut into cells, lines and border (flib.flush_cells): flush, so nothing fights under the log depth buffer
    cm, lm, bm = flush_cells(c + n * (thick / 2), u, v, lu, lv, cells, 0.01, bd + 0.005)
    m.add("solar-panel", "solar-panel", cell_col, cm)
    if lm is not None:
        m.add(label + "-line", "body", line_col, lm)
    m.add(label + "-frame", "body", frame_col, bm)

def fold(m):
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})
