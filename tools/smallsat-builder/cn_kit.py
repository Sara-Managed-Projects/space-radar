"""Shared parts for the Chinese small satellites of builder brief 6 (smallsat batch, 22 Dec 2026): Bufeng-1, WT 1B, TianQin-1, Weilai-1R,
Shuntian, Xingshidai 20, JAMX01, BY70-4. Not a model: the modules bufeng_1.py, wt_1b.py, tianqin_1.py, weilai_1r.py, shuntian.py,
xingshidai_20.py, jamx01.py and by70_4.py build on it (each module's own docstring names its sources and what is ours).

Every cell grid and painted panel here is a face of its own surface (lib.tiled_face / lib.cell_panel(flush=True)); parts that stand on a
face stand at least 4 mm proud of it.
Metres, the app's axes: Earth face +Z, wings out of +/-X, cells +Y.
"""
import math

import numpy as np

import lib
from lib import V

CELL = "#1C2440"      # dark-blue/black cells
BOARD = "#3C424C"     # the board between body cells
ALU = "#B9BEC5"       # rails, decks, frames
WHITE = "#E4E6E8"
DARK = "#17191E"
GLASS = "#20304A"
GOLD = "#C99A3E"
BACK = "#D8D2C4"      # panel backs (white glass-fibre)
SUB = "#3A3F48"       # panel substrate

# face key -> (centre direction, u, v) with u x v outward, as microform.cell_face uses them
FACES = {
    "X": (V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)),
    "x": (V(-1, 0, 0), V(0, -1, 0), V(0, 0, 1)),
    "Y": (V(0, 1, 0), V(0, 0, 1), V(1, 0, 0)),
    "y": (V(0, -1, 0), V(0, 0, 1), V(-1, 0, 0)),
    "Z": (V(0, 0, 1), V(1, 0, 0), V(0, 1, 0)),
    "z": (V(0, 0, -1), V(1, 0, 0), V(0, -1, 0)),
}


def face_frame(size, key):
    """(centre, u, v, su, sv) of face `key` of a box of `size` centred on the origin."""
    n, u, v = FACES[key]
    half = np.asarray(size) / 2
    c = n * float(np.dot(np.abs(n), half))
    su = float(np.dot(np.abs(u), size))
    sv = float(np.dot(np.abs(v), size))
    return c, u, v, su, sv


def cells_on(m, size, key, pitch, border, gap_frac=0.1, cell=CELL, board=BOARD, label="body-cells"):
    """Face `key` of the box as one plane: a cell grid and the board between the cells."""
    c, u, v, su, sv = face_frame(size, key)
    nu = max(1, int((su - 2 * border) // pitch))
    nv = max(1, int((sv - 2 * border) // pitch))
    cm, gm = lib.tiled_face(c, u, v, su, sv, (nu, nv), pitch * gap_frac, border)
    m.add(label, "solar-panel", cell, cm)
    m.add(label + "-board", "body", board, gm)


def plain_faces(m, size, keys, colour=ALU, label="deck", role="body", crinkle=0.0, seed=1):
    if not keys:
        return
    div = 0.05 if crinkle else None
    m.add(label, role, colour, lib.box((0, 0, 0), size, faces=keys, crinkle=crinkle, seed=seed, div=div))


def rails(m, size, t, colour=ALU, axis=2, proud=0.004):
    """Corner rails along `axis`, standing `proud` past the box's faces both ways (more over crinkled foil)."""
    s = np.asarray(size, float)
    out = []
    a, b = [i for i in range(3) if i != axis]
    for sa in (-1, 1):
        for sb in (-1, 1):
            c = np.zeros(3)
            c[a] = sa * (s[a] / 2 - t / 2 + proud)
            c[b] = sb * (s[b] / 2 - t / 2 + proud)
            dims = np.zeros(3)
            dims[a] = dims[b] = t
            dims[axis] = s[axis] + 2 * proud
            out.append(lib.box(c, dims))
    m.add("rails", "body", colour, lib.merge(out))


def wing(m, sgn, x_root, y, z, pw, pl, cells, yoke=0.03, label="wing", cell=CELL, frame=SUB, back=BACK, thick=0.012, border=0.01, gap=0.004,
         yoke_col=ALU, panels=1, pgap=0.01):
    """A wing out of the sgn*X face: a short yoke rod, then `panels` panels pw (out, X) x pl (along Z), cells +Y."""
    x0 = sgn * (x_root + yoke)
    if yoke > 0.004:
        m.add("yoke", "body", yoke_col, lib.rod((sgn * (x_root - 0.002), y, z), (x0 + sgn * 0.004, y, z), 0.005, 8))
    for k in range(panels):
        xc = x0 + sgn * (pw * (k + 0.5) + pgap * k)
        for role, col, mesh in lib.cell_panel((xc, y, z), (0, 0, 1), (1, 0, 0), pl, pw, cells, gap, frame, cell_col=cell, thick=thick,
                                              back_col=back, border=border, flush=True):
            m.add(label, role, col, mesh)


def whip(m, p0, d, length, r=0.0018, base_r=0.007, col=ALU, base_col=DARK):
    d = lib.unit(d)
    p0 = V(*p0)
    m.add("whip-base", "body", base_col, lib.frustum(p0 - d * 0.002, p0 + d * 0.014, base_r, base_r * 0.8, 8))
    m.add("whip", "body", col, lib.rod(p0 + d * 0.014, p0 + d * length, r, 5))


def patch(m, c, n, s, t=0.008, col=WHITE, label="patch"):
    """A square patch antenna (radome) standing t proud of a face with outward normal n."""
    n = lib.unit(n)
    u, v = lib.frame(n)
    R = np.column_stack([u, v, n])
    m.add(label, "body", col, lib.box(V(*c) + n * (t / 2), (s, s, t), R))


def camera(m, c, n, r, length, body_col=DARK, glass=GLASS, label="camera"):
    """A lens barrel standing on a face, a glass puck 4 mm proud of its cap."""
    n = lib.unit(n)
    c = V(*c)
    m.add(label, "body", body_col, lib.frustum(c, c + n * length, r, r * 0.92, 18))
    m.add(label + "-glass", "body", glass, lib.frustum(c + n * (length - 0.002), c + n * (length + 0.004), r * 0.72, r * 0.72, 18))


def tracker(m, c, n, r, length, col=DARK, label="tracker"):
    """A star-tracker baffle: an open cone on a face (its foot sits in the face: no cap there)."""
    n = lib.unit(n)
    c = V(*c)
    m.add(label + "-foot", "body", ALU, lib.box(c + n * 0.008, (r * 2.4, r * 2.4, 0.016), np.column_stack([*lib.frame(n), n])))
    m.add(label, "body", col, lib.frustum(c + n * 0.016, c + n * (0.016 + length), r, r * 1.35, 14, caps=False))
    m.add(label + "-eye", "body", GLASS, lib.disc(c + n * 0.022, n, r * 0.98, 14))  # 6 mm above the foot, inside the open cone


def sep_ring(m, z, r, h=0.02, sgn=-1, col=ALU):
    m.add("sep-ring", "body", col, lib.frustum((0, 0, z), (0, 0, z + sgn * h), r, r, 24))
