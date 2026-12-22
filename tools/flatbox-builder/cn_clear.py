"""The inside faces a blanket hides, taken out (the coplanar rule of 21 Dec): shared by the cn_ builders. Not a model.

A builder draws an inside box (`structure`, an instrument's `-core`) and wraps it in crinkled blanket a centimetre or two out. Where a fold
comes within a few millimetres of the box's face, the two faces of different colours fight in the app's log depth buffer. The box's face is
not seen there (the blanket covers it), so `hidden()` drops each triangle of an inside part that lies, facing the same way, within `tol` of a
face of another colour that covers it: the same test as tools/stage-builder/coplanar.py, used to take away a face no one sees, never to move
or recolour one that shows.
"""
from collections import defaultdict

import numpy as np

INSIDE = ("structure", "bus", "aft-plate")


def _inside(pts, tri, e=1e-3):
    a, b, c = tri
    v0, v1, v2 = b - a, c - a, pts - a
    d00, d01, d11 = v0 @ v0, v0 @ v1, v1 @ v1
    d20, d21 = v2 @ v0, v2 @ v1
    den = d00 * d11 - d01 * d01
    if abs(den) < 1e-18:
        return np.zeros(len(pts), bool)
    v = (d11 * d20 - d01 * d21) / den
    w = (d00 * d21 - d01 * d20) / den
    return (v > e) & (w > e) & (v + w < 1 - e)


def hidden(m, inside=INSIDE, tol=0.006):
    """Drop the triangles of the inside parts (labels in `inside`, or ending in -core) that a face of another colour covers. Returns m."""
    rows = []
    for k, (label, role, colour, (Vv, F)) in enumerate(m.parts):
        t = Vv[F]
        n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
        a = np.linalg.norm(n, axis=1)
        n = n / np.maximum(a, 1e-18)[:, None]
        rows.append((t, n, a > 1e-12))
    inner = [k for k, p in enumerate(m.parts) if p[0] in inside or p[0].endswith("-core")]
    outer = [k for k in range(len(m.parts)) if k not in inner]
    if not inner or not outer:
        return m
    OP = np.concatenate([rows[k][0][rows[k][2]] for k in outer])
    ON = np.concatenate([rows[k][1][rows[k][2]] for k in outer])
    OC = np.concatenate([[m.parts[k][2].upper()] * int(rows[k][2].sum()) for k in outer])
    OD = np.einsum("ij,ij->i", ON, OP[:, 0])
    buckets = defaultdict(list)
    for i, key in enumerate(map(tuple, np.round(ON * 20).astype(int))):
        buckets[key].append(i)
    buckets = {k: np.array(v) for k, v in buckets.items()}
    parts = list(m.parts)
    for k in inner:
        label, role, colour, (Vv, F) = parts[k]
        P, N, ok = rows[k]
        keep = np.ones(len(F), bool)
        for i in np.nonzero(ok)[0]:
            cand = buckets.get(tuple(np.round(N[i] * 20).astype(int)))
            if cand is None:
                continue
            d = N[i] @ P[i, 0]
            cand = cand[(OC[cand] != colour.upper()) & (np.abs(OD[cand] - d) < tol) & (ON[cand] @ N[i] > 0.99)]
            cen = P[i].mean(axis=0)
            mine = np.vstack([cen] + [(cen + P[i, q]) / 2 for q in range(3)])
            for j in cand:
                pj = mine - np.outer(mine @ ON[j] - OD[j], ON[j])
                if _inside(pj, OP[j]).any():
                    keep[i] = False
                    break
                cj = OP[j].mean(axis=0)
                theirs = np.vstack([cj] + [(cj + OP[j, q]) / 2 for q in range(3)])
                if _inside(theirs - np.outer(theirs @ N[i] - d, N[i]), P[i]).any():
                    keep[i] = False
                    break
        parts[k] = (label, role, colour, (Vv, F[keep]))
    m.parts = parts
    return m


def rail(c, size):
    """An edge rail along the long axis of `size`, turned 45 degrees about that axis: a corner bar whose faces never lie parallel to the
    blanket on the walls either side of it (a square bar's face 2 cm out from a crinkled wall reads as a fight to coplanar.py)."""
    from flib import box, rot
    k = int(np.argmax(size))
    ax = [(1, 0, 0), (0, 1, 0), (0, 0, 1)][k]
    return box(c, size, rot(ax, 45))
