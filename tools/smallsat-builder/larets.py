"""LARETS (smallsat batch 6, 22 Dec 2026): Russia's 21.5 cm laser-ranging ball (IPIE, Moscow; NORAD 27944, 2003-042F, Kosmos-3M from
Plesetsk, 27 Sep 2003, ~690 km, 98.2 deg), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT LARETS (written down before building, and read off IPIE's photograph of the flight-type ball on its stand):
  1. a matt white ball about 21.5 cm across, closely packed with 60 round wells, each holding one corner-cube prism SUNK into the body (the
     makers recessed the cubes instead of fitting WESTPAC's baffle tubes): from outside a ring of white, a dark wall, and down in it a
     hexagonal glass face split into six bright and dark triangles;
  2. the wells nearly touch: only small three-cornered white gaps between them;
  3. in a few of those gaps a small round hole with brass showing inside (the brass body under the white skin), and in others a small white
     button.
Sizes and sources (read 22 Dec 2026):
  - V.B. Burmistrov, N.N. Parkhomenko, V.D. Shargorodsky, V.P. Vasiliev (IPIE), 'REFLECTOR, LARETS and METEOR-3M(1): what did we learn from
    tracking campaign results', 14th International Workshop on Laser Ranging, San Fernando 2004
    (https://ilrs.cddis.eosdis.nasa.gov/lw14/docs/papers/tar3a_vbm.pdf): LARETS is a modified GFZ-1/WESTPAC, 'a spherical brass body 21.5 cm in
    diameter, 23.9 kg mass, carrying 60 cube corner retroreflectors. The CCRs are recessed in the brass body'; Figure 5 is the photograph.
  - ILRS mission page (https://ilrs.gsfc.nasa.gov/missions/satellite_missions/current_missions/lare_general.html): '60 prism corner cube
    retroreflectors', diameter 24 cm, mass 23.28 kg; its photograph 'Courtesy of IPIE' (the same ball, the same stand).
  - NASA NSSDCA 2003-042F (Internet Archive copy): launch, reflectors 'for ground based laser rangers'. GCAT: 0.2 m, 10 kg?, maker NIIKP.
  We take the makers' 21.5 cm (the ILRS page's 24 cm is not in their paper).
Pictures, looked at only (nothing traced, nothing shipped): the IPIE photograph as above (ILRS page and LW14 paper Figure 5; IPIE, no licence
stated).
WHAT IS OURS: THE CUBES' PLACEMENT (no source read gives it: we spread 60 wells evenly by a repulsion fit, which gives the photograph's
close packing and three-cornered gaps, but not IPIE's own pattern); the wells' size (opening 36 mm across, 10 mm deep, the prism's hexagon
29 mm across, scaled off the photograph against the 21.5 cm ball); the brass holes (six, 10 mm across, in the six widest gaps) and the
white buttons (twelve, 7 mm across, in the next widest), their counts read off one side of the photograph and doubled; the white's shade
(the photograph's ball is white over brass; whether it is paint or a coating is not stated). No separation fitting is drawn: none shows in
the photograph and none is described.
Metres, the app's axes: a passive ball has no Earth face; the pattern is drawn about Z.
"""
import itertools
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "larets"

WHITE = "#E2E4E3"      # the matt white skin
WALL = "#2B2F36"       # the dark wall of a well
GLASS_L = "#B9C5D0"    # a prism's bright facets (mirror role)
GLASS_D = "#6E7D8C"    # a prism's dark facets (mirror role)
BRASS = "#B48C3E"      # brass in the small holes
BRASS_D = "#7E6128"    # the floor of a hole

R = 0.215 / 2          # the makers' 21.5 cm
N_CCR = 60
WELL_R = 0.018         # opening radius of a well
WELL_D = 0.010         # depth of a well (to the prism's face)
HEX_R = 0.0145         # circumradius of the prism's hexagonal face
WELL_SEG = 10
PORT_R = 0.005         # a brass hole
PORT_D = 0.006
PORT_SEG = 8
N_PORT = 6
N_BUTTON = 12
BUTTON_R = 0.0035
EDGE_SPLIT = 14.0      # degrees: Voronoi edges longer than this get a middle point


def spread(n, iters=3000, seed=7):
    """n points spread evenly on the unit ball: a Fibonacci start, then a repulsion fit (deterministic)."""
    k = np.arange(n) + 0.5
    phi = np.arccos(1 - 2 * k / n)
    th = math.pi * (1 + 5 ** 0.5) * k
    P = np.stack([np.cos(th) * np.sin(phi), np.sin(th) * np.sin(phi), np.cos(phi)], axis=1)
    for it in range(iters):
        d = P[:, None, :] - P[None, :, :]
        r2 = (d ** 2).sum(-1) + np.eye(n)
        f = (d / r2[..., None] ** 2).sum(1)
        P = P + f * (0.002 * (1 - it / iters) + 1e-5)
        P /= np.linalg.norm(P, axis=1)[:, None]
    return P


def hull(P):
    """The convex hull of points on the unit ball (brute force; n < 100): triangles, outward."""
    tris = []
    n = len(P)
    for a, b, c in itertools.combinations(range(n), 3):
        nv = np.cross(P[b] - P[a], P[c] - P[a])
        if np.linalg.norm(nv) < 1e-12:
            continue
        if nv @ P[a] < 0:
            nv = -nv
            b, c = c, b
        if np.all(P @ nv - nv @ P[a] <= 1e-9):
            tris.append((a, b, c))
    return np.array(tris)


def ring_strip(A, angA, B, angB, out):
    """Triangles joining two closed rings round one axis (A outer, B inner, each sorted by angle), merged by angle; turned to face `out`."""
    def unwrap(ang):
        ang = np.asarray(ang) % (2 * math.pi)
        o = np.argsort(ang)
        return o, ang[o]
    oa, aa = unwrap(angA)
    ob, ab = unwrap(angB)
    A, B = A[oa], B[ob]
    na, nb = len(A), len(B)
    aa = np.append(aa, aa[0] + 2 * math.pi)
    ab = np.append(ab, ab[0] + 2 * math.pi)
    P = np.vstack([A, B])
    F = []
    i = j = 0
    while i < na or j < nb:
        if j >= nb or (i < na and aa[i + 1] <= ab[j + 1]):
            F.append([i % na, (i + 1) % na, na + j % nb])
            i += 1
        else:
            F.append([i % na, na + (j + 1) % nb, na + j % nb])
            j += 1
    F = np.array(F)
    nrm = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
    flip = nrm @ out < 0
    F[flip] = F[flip][:, [0, 2, 1]]
    return P, F


def azimuths(pts, c, u, v):
    d = pts - c[None, :] * (pts @ c)[:, None]
    return np.arctan2(d @ v, d @ u)


def build():
    m = Model("larets")
    ccr = spread(N_CCR)
    # the gaps: Voronoi corners of the 60 wells, widest first
    T = hull(ccr)
    cc = np.array([lib.unit(np.cross(ccr[b] - ccr[a], ccr[c] - ccr[a])) for a, b, c in T])
    gap = np.array([np.arccos(np.clip(cc[t] @ ccr[T[t][0]], -1, 1)) for t in range(len(T))])
    order = np.argsort(-gap)
    ports, buttons = [], []
    for t in order:
        p = cc[t]
        if len(ports) < N_PORT and all(p @ q < math.cos(math.radians(40)) for q in ports):
            ports.append(p)
        elif len(buttons) < N_BUTTON and all(p @ q < math.cos(math.radians(20)) for q in ports + buttons):
            buttons.append(p)
    sites = np.vstack([ccr, np.array(ports)])
    T = hull(sites)
    vor = np.array([lib.unit(np.cross(sites[b] - sites[a], sites[c] - sites[a])) for a, b, c in T])
    rng = np.random.default_rng(11)
    skin, walls, floors_l, floors_d, pwalls, pfloors = [], [], [], [], [], []
    for i, s in enumerate(sites):
        is_ccr = i < N_CCR
        u, v = lib.frame(s)
        corners = vor[[t for t in range(len(T)) if i in T[t]]]
        corners = corners[np.argsort(azimuths(corners, s, u, v))]
        # the tile's edge: its Voronoi corners and each long edge's middle (shared exactly with the neighbour's tile)
        edge = []
        for k in range(len(corners)):
            a, b = corners[k], corners[(k + 1) % len(corners)]
            edge.append(a)
            if a @ b < math.cos(math.radians(EDGE_SPLIT)):   # a long edge gets its middle too, so the tile hugs the round lip
                edge.append(lib.unit(a + b))
        edge = np.array(edge) * R
        rr = WELL_R if is_ccr else PORT_R
        seg = WELL_SEG if is_ccr else PORT_SEG
        rho = math.asin(rr / R)
        t0 = rng.uniform(0, 2 * math.pi)
        ang = t0 + np.arange(seg) * 2 * math.pi / seg
        lip = np.array([R * (math.cos(rho) * s + math.sin(rho) * (math.cos(a) * u + math.sin(a) * v)) for a in ang])
        skin.append(ring_strip(edge, azimuths(edge, s, u, v), lip, ang, s))
        depth = WELL_D if is_ccr else PORT_D
        h = R * math.cos(rho) - depth
        if is_ccr:
            # the prism's hexagonal face, a random turn per well; the wall runs from the round lip down to its six corners
            ha = t0 + np.arange(6) * math.pi / 3 + rng.uniform(0, math.pi / 3)
            hexp = np.array([h * s + HEX_R * (math.cos(a) * u + math.sin(a) * v) for a in ha])
            walls.append(ring_strip(lip, ang, hexp, ha, s))   # a funnel narrowing downward: its open side faces the axis and up
            ctr = h * s
            for k in range(6):
                tri = (np.array([ctr, hexp[k], hexp[(k + 1) % 6]]), np.array([[0, 1, 2]]))
                (floors_l if k % 2 == 0 else floors_d).append(tri)
        else:
            low = np.array([h * s + rr * 0.8 * (math.cos(a) * u + math.sin(a) * v) for a in ang])
            pwalls.append(ring_strip(lip, ang, low, ang, s))
            pfloors.append(lib.disc(h * s, s, rr * 0.8, seg))
    m.add("skin", "body", WHITE, lib.merge(skin))
    m.add("well", "body", WALL, lib.merge(walls))
    m.add("prism", "mirror", GLASS_L, fix_up(lib.merge(floors_l)))
    m.add("prism", "mirror", GLASS_D, fix_up(lib.merge(floors_d)))
    m.add("hole", "body", BRASS, lib.merge(pwalls))
    m.add("hole-floor", "body", BRASS_D, lib.merge(pfloors))
    m.add("button", "body", WHITE, lib.merge([lib.dome(R * 0.9995 * b, BUTTON_R, axis=b, nlat=1, nlon=6, height=0.0015) for b in buttons]))
    return m


def fix_up(mesh):
    P, F = mesh
    t = P[F]
    n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
    out = t.mean(1)
    F = F.copy()
    flip = np.einsum("ij,ij->i", n, out) < 0
    F[flip] = F[flip][:, [0, 2, 1]]
    return P, F
