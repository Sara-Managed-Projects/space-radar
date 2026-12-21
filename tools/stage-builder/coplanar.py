"""python3 tools/stage-builder/coplanar.py <builder dir> <module> [--tol 0.003] : find depth fights in a built model before it ships.

A depth fight (smallsat-1 review, 2026-12-21): two faces of DIFFERENT colours that face the same way, lie within `tol` metres of one plane
(3 mm by default), and overlap. Under the app's log depth buffer they speckle at map distance (grey through a cell grid, Vulcan's paint).
Prints each colour pair with the overlapping area it found and exits 1 if there is any; 0 when the model is clean."""
import importlib
import os
import sys
from collections import defaultdict

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)


def tris_of(model):
    P, N, C, A = [], [], [], []
    for label, role, colour, (Vv, F) in model.parts:
        t = Vv[F]
        n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
        a = np.linalg.norm(n, axis=1)
        ok = a > 1e-12
        P.append(t[ok]); N.append(n[ok] / a[ok, None]); A.append(a[ok] / 2)
        C += [f"{role}:{colour.upper()}" + (f":{label}" if os.environ.get("COPLANAR_LABELS") else "")] * int(ok.sum())
    return np.concatenate(P), np.concatenate(N), np.array(C), np.concatenate(A)


def inside(pts, tri):
    """pts (k,3) projected onto tri's plane: barycentric test, with a small margin inward so shared edges do not count."""
    a, b, c = tri
    v0, v1, v2 = b - a, c - a, pts - a
    d00, d01, d11 = v0 @ v0, v0 @ v1, v1 @ v1
    d20, d21 = v2 @ v0, v2 @ v1
    den = d00 * d11 - d01 * d01
    if abs(den) < 1e-18:
        return np.zeros(len(pts), bool)
    v = (d11 * d20 - d01 * d21) / den
    w = (d00 * d21 - d01 * d20) / den
    e = 1e-3
    return (v > e) & (w > e) & (v + w < 1 - e)


def fights(model, tol=0.003):
    P, N, C, A = tris_of(model)
    # sample points inside each triangle: the centroid and three points halfway to the corners
    cen = P.mean(axis=1)
    S = np.stack([cen] + [(cen + P[:, k]) / 2 for k in range(3)], axis=1)  # (n,4,3)
    D = np.einsum("ij,ij->i", N, P[:, 0])
    key = np.round(N * 20).astype(int)
    buckets = defaultdict(list)
    for i, k in enumerate(map(tuple, key)):
        buckets[k].append(i)
    out = defaultdict(float)
    for idx in buckets.values():
        if len(idx) < 2:
            continue
        idx = np.array(idx)
        cols = C[idx]
        if len(set(cols)) < 2:
            continue
        for jj, j in enumerate(idx):
            other = idx[(cols != C[j])]
            if not len(other):
                continue
            # planes within tol along j's normal, and normals nearly equal
            close = other[(np.abs(D[other] - D[j]) < tol) & (N[other] @ N[j] > 0.995)]
            for i in close:
                if C[i] <= C[j] and i < j:
                    pass
                pts = S[i] - np.outer(S[i] @ N[j] - D[j], N[j])
                hit = inside(pts, P[j])
                if hit.any():
                    pair = tuple(sorted((C[i], C[j])))
                    out[pair] += A[i] * hit.mean() / 2  # each fight is seen from both sides
    return dict(out)


if __name__ == "__main__":
    tol = float(sys.argv[sys.argv.index("--tol") + 1]) if "--tol" in sys.argv else 0.003
    args = [a for a in sys.argv[1:] if not a.startswith("--") and a != str(tol)]
    sys.path.insert(0, os.path.abspath(args[0]))
    import lib  # noqa: F401,E402
    m = importlib.import_module(args[1]).build()
    f = fights(m, tol)
    for (a, b), area in sorted(f.items(), key=lambda x: -x[1]):
        print(f"  {area * 1e4:9.1f} cm2  {a}  vs  {b}")
    print(f"{args[1]}: {'clean' if not f else str(len(f)) + ' colour pairs fight'} (tol {tol * 1000:.0f} mm)")
    sys.exit(1 if f else 0)
