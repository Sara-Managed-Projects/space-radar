"""Shared parts for the Chinese civil Earth-observation and science craft of models/cn-gov 9 (HJ, ZY, ASO-S): a blanketed box, a
camera barrel with its hood and dark port, a curved mesh strip with a truss behind it. Metres, the app's axes: the Earth face on +Z,
the wings along X, the cells to +Y. Built on flib (the flush blanket) and cn_syparts (wings, whips, sensors, radiators)."""
import math

import numpy as np

import flib
from flib import V, box, frustum, disc, rod, merge, blanket_box, blanket, FOIL_GOLD, FOIL_SILVER
from cn_syparts import DARK, GREY, WHITE

PORT = "#1A2230"


def body(m, sx, sy, sz, foil=FOIL_GOLD, faces="xXyYZ", seed=11, top=None, crinkle=0.02, label="blanket", rails=True, dress=True):
    """The structure inside, the crinkled blanket on `faces` (taped panels), `top` (a foil) on the Earth face if given; the edge
    rails turned 45 degrees (cn_clear.rail) and the small dress of a real bus (`dress_box`)."""
    m.add("structure", "body", DARK, box((0, 0, 0), (sx - 0.02, sy - 0.02, sz - 0.02)))
    blanket_box(m, label, (0, 0, 0), (sx, sy, sz), foil, faces=faces, seed=seed, cut=0.26, crinkle=crinkle, panels=(2, 3))
    if top is not None:
        blanket(m, "deck", V(0, 0, sz / 2 + 0.012), (1, 0, 0), (0, 1, 0), sx, sy, top, seed=seed + 2, cut=0.24, crinkle=0.014, panels=(2, 2))
    if rails:
        import cn_clear
        f = min(1.0, sx, sy, sz)  # a small craft's rails are thinner (1.0 at a metre and over: the 1809 models unchanged)
        t = 0.035 * max(0.45, f)
        e = 0.01 + t
        r = []
        for a in (-1, 1):
            for b in (-1, 1):
                r.append(cn_clear.rail(V(a * (sx / 2 + e), b * (sy / 2 + e), 0), (t, t, sz + 0.06)))
                r.append(cn_clear.rail(V(a * (sx / 2 + e), 0, b * (sz / 2 + e)), (t, sy + 0.06, t)))
                r.append(cn_clear.rail(V(0, a * (sy / 2 + e), b * (sz / 2 + e)), (sx + 0.06, t, t)))
        m.add("edge-rail", "body", "#D7DBDF", merge(r))
    if dress:
        dress_box(m, sx, sy, sz, seed)


def dress_box(m, sx, sy, sz, seed=11):
    """What a real bus carries on its walls: harness runs with clips, equipment boxes in film, lifting lugs at the top corners,
    test connectors and a vent patch; placed by `seed` so two craft differ."""
    from flib import harness, FOIL_SILVER as SIL
    rng = np.random.default_rng(seed)
    f = min(1.0, sx, sy, sz)  # sized to the craft under a metre (1.0 at a metre and over)
    ex = sx / 2 + 0.02
    ey = sy / 2 + 0.02
    z0, z1 = -sz / 2 + 0.15, sz / 2 - 0.15
    harness(m, [(ex, -sy / 2 + 0.18, z0), (ex, -sy / 2 + 0.18, z1 * 0.4), (ex, sy * 0.15, z1 * 0.4), (ex, sy * 0.15, z1)], 0.014 * max(0.5, f), "#C9C6BC")
    harness(m, [(-ex, sy / 2 - 0.2, z1), (-ex, sy / 2 - 0.2, 0.0), (-ex, -sy * 0.2, 0.0), (-ex, -sy * 0.2, z0)], 0.014 * max(0.5, f), "#C9C6BC")
    for k in range(2):
        x = (rng.uniform(-0.3, 0.3)) * sx
        z = rng.uniform(-0.3, 0.2) * sz
        c = V(x, ey + 0.01 + 0.06 * f, z)
        m.add("equip-core", "body", DARK, box(c, (0.2 * f, 0.1 * f, 0.16 * f)))
        blanket_box(m, "equip-film", c, (0.22 * f, 0.12 * f, 0.18 * f), SIL, faces="xXYzZ", seed=seed + 7 + k, cut=0.2, crinkle=0.006, panels=(1, 1))
    m.add("lug", "body", GREY, merge([box(V(a * (sx / 2 - 0.08 * f), b * (sy / 2 + 0.01 + 0.04 * f), sz / 2 - 0.06 * f), (0.06 * f, 0.04 * f, 0.08 * f)) for a in (-1, 1) for b in (-1, 1)]))
    m.add("connector", "body", "#8E959F", merge([frustum(V(-ex, y * f, -sz / 2 + 0.3 * f), V(-ex - 0.05 * f, y * f, -sz / 2 + 0.3 * f), 0.02 * f, 0.02 * f, 8) for y in (-0.12, 0.0, 0.12)]))
    m.add("vent", "body", "#E9EBEE", box(V(ex + 0.006, -sy * 0.25, -sz * 0.25), (0.008, 0.16 * f, 0.1 * f)))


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


def mesh_strip(m, label, c, u, w, length, width, sag, n=(16, 4), mesh="#C9B37A", truss="#9AA1AB", depth=0.3, weave=(3, 2)):
    """A curved rectangular deployable mesh reflector: `length` along u, curved by `sag` toward w at its middle, `width` across. The
    mesh is drawn as its knitted weave (fine gold lines `weave` to a bay, so it reads see-through as a real mesh does), stiffened by
    ribs on the bay lines, with a deep truss of chords, posts and diagonals behind it (away from w)."""
    c, u, w = V(c), flib.unit(V(u)), flib.unit(V(w))
    v = np.cross(w, u)
    nl, nw = n
    fl, fw = nl * weave[0], nw * weave[1]
    P = lambda i, j: c + u * (length * (i / fl - 0.5)) + v * (width * (j / fw - 0.5)) + w * (sag * (1 - (2 * i / fl - 1) ** 2))
    fine = []
    for j in range(fw + 1):
        if j % weave[1]:
            fine += [rod(P(i, j), P(i + 1, j), 0.006, 3) for i in range(fl)]
    for i in range(fl + 1):
        if i % weave[0]:
            fine += [rod(P(i, j), P(i, j + 1), 0.006, 3) for j in range(fw)]
    m.add(label, "body", mesh, merge(fine))
    pts = [[P(i * weave[0], j * weave[1]) for j in range(nw + 1)] for i in range(nl + 1)]
    ribs = []
    for j in range(nw + 1):
        ribs += [rod(pts[i][j], pts[i + 1][j], 0.016, 4) for i in range(nl)]
    for i in range(nl + 1):
        ribs += [rod(pts[i][j], pts[i][j + 1], 0.012, 4) for j in range(nw)]
    m.add(label + "-rib", "body", "#B9A46A", merge(ribs))
    back = [[p - w * depth for p in row] for row in pts]
    rods = []
    for j in (0, nw // 2, nw):
        rods += [rod(back[i][j], back[i + 1][j], 0.02, 4) for i in range(nl)]
    for i in range(nl + 1):
        rods.append(rod(back[i][0], back[i][nw], 0.016, 4))
        for j in (0, nw // 2, nw):
            rods.append(rod(pts[i][j] - w * 0.02, back[i][j], 0.012, 4))
    for i in range(nl):
        for j in (0, nw // 2, nw):
            a, b = (i, i + 1) if i % 2 else (i + 1, i)
            rods.append(rod(pts[a][j] - w * 0.02, back[b][j], 0.01, 4))
        rods.append(rod(back[i][0], back[i + 1][nw], 0.01, 4))
    m.add(label + "-truss", "body", truss, merge(rods))
    return back[nl // 2][nw // 2]


__all__ = ["body", "barrel", "mesh_strip", "grid_sheet", "two_sided", "PORT", "DARK", "GREY", "WHITE", "math"]
