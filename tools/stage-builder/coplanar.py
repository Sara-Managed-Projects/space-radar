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


def fights(model, tol=0.003, chunk=2_000_000):
    """Binned (2026-12-22): faces are binned by (rounded normal, plane offset // tol); only faces of the same normal bin and the same or a
    neighbouring offset bin are compared, pairs whose boxes (grown by tol) do not overlap are dropped, and the inside test is vectorised over
    all remaining pairs at once. Near-linear for real models: a few seconds where the first version took minutes."""
    P, N, C, A = tris_of(model)
    if not len(P):
        return {}
    _, Ci = np.unique(C, return_inverse=True)
    cen = P.mean(axis=1)
    S = np.stack([cen] + [(cen + P[:, k]) / 2 for k in range(3)], axis=1)  # (n,4,3): sample points inside each triangle
    D = np.einsum("ij,ij->i", N, P[:, 0])
    lo, hi = P.min(axis=1) - tol, P.max(axis=1) + tol
    nk = np.round(N * 20).astype(np.int64)
    dk = np.floor(D / tol).astype(np.int64)
    bins = defaultdict(list)
    for i in range(len(P)):
        bins[(nk[i, 0], nk[i, 1], nk[i, 2], dk[i])].append(i)
    bins = {k: np.array(v) for k, v in bins.items()}
    out = defaultdict(float)
    names = np.unique(C)
    for (x, y, z, d), J in bins.items():
        I = np.concatenate([bins[k] for k in ((x, y, z, d - 1), (x, y, z, d), (x, y, z, d + 1)) if k in bins])
        # every ordered pair (i over j): i's sample points tested inside j
        ii, jj = np.repeat(I, len(J)), np.tile(J, len(I))
        for s0 in range(0, len(ii), chunk):
            i, j = ii[s0:s0 + chunk], jj[s0:s0 + chunk]
            keep = (Ci[i] != Ci[j]) & (np.abs(D[i] - D[j]) < tol) & (np.einsum("ij,ij->i", N[i], N[j]) > 0.995)
            keep &= (lo[i] <= hi[j]).all(1) & (lo[j] <= hi[i]).all(1)
            i, j = i[keep], j[keep]
            if not len(i):
                continue
            pts = S[i] - (np.einsum("kpj,kj->kp", S[i], N[j]) - D[j][:, None])[..., None] * N[j][:, None, :]
            a, b, c = P[j, 0], P[j, 1], P[j, 2]
            v0, v1, v2 = b - a, c - a, pts - a[:, None]
            d00, d01, d11 = (v0 * v0).sum(1), (v0 * v1).sum(1), (v1 * v1).sum(1)
            d20, d21 = np.einsum("kpj,kj->kp", v2, v0), np.einsum("kpj,kj->kp", v2, v1)
            den = d00 * d11 - d01 * d01
            ok = np.abs(den) >= 1e-18
            den = np.where(ok, den, 1.0)[:, None]
            v = (d11[:, None] * d20 - d01[:, None] * d21) / den
            w = (d00[:, None] * d21 - d01[:, None] * d20) / den
            e = 1e-3
            frac = (((v > e) & (w > e) & (v + w < 1 - e)) & ok[:, None]).mean(1)
            m = frac > 0
            for ci, cj, ar in zip(Ci[i[m]], Ci[j[m]], A[i[m]] * frac[m] / 2):  # each fight is seen from both sides
                out[tuple(sorted((names[ci], names[cj])))] += ar
    return {(str(a), str(b)): v for (a, b), v in out.items()}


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
