"""Pion-NKS (14F139; TsSKB-Progress bus of the Yantar family, KB Arsenal payload, NPO Vega radar), the radar and ELINT component
of Russia's Liana naval reconnaissance system; one on the map (COSMOS 2550, launched 2021).

Metres, the app's axes: the stack's axis along Z with the nadir platform at +Z (the Earth), the wings along X, the cells toward +Y,
the two radar reflectors out to +-Y. The origin is near the stack's middle.

PUBLISHED: GCAT (J. McDowell, planet4589.org, satcat row of COSMOS 2550): 7231 kg, 8.0 m long, 2.7 m across, span 8.5 m, shape
"Cyl + 2 Pan"; the TsSKB-Progress bus of the Yantar family, KB Arsenal's payload, ELINT sensors and an
active radar (RussianSpaceWeb, liana.html); RussianSpaceWeb (russianspaceweb.com/liana.html): the radar antenna by NPO Vega, the craft carries two radar
antennas and deployable panels with receiving sensors like Lotos-S's.
READ OFF PICTURES, LOOKED AT ONLY (no licence for reuse; nothing of them is in the file): KB Arsenal's render of Pion-NKS
(RussianSpaceWeb pion_nks_2.jpg): the Lotos-S stack of white drums but longer, a wing of panels a side from
the top drum, two large faceted mesh reflectors (dark olive) on deep white truss backs held out on lattice booms either side of the
body, and four long jointed tube booms from the nadir end that run out and bend back up, each with a long green panel at its tip;
TsNIRTI's promotional image (pion_2.jpg): one large lattice reflector beside a white cylinder. The Lotos-S pictures for the shared
stack, among them the open photograph of KB Arsenal's Lotos-S model at MAKS-2021 (see lotos_s.py). REDRAWN 22 Dec 2026 (the licence
rule): no picture from a source this repository no longer uses is drawn from; the shape is unchanged.
OURS (not published): the sections' lengths below the 2.7 m top drum (the lower drum stretched to make the 8.0 m), both reflectors
deployed (3.0 x 3.6 m each, 0.3 m deep, tilted 37 deg off nadir, placed so the pair spans the published 8.5 m), their truss and
booms, the nadir booms' lengths and bends and the tip panels' sizes, the wings (as on lotos_s.py), the colours.
"""
import math

import numpy as np

import flib
from liana import *  # noqa: F401,F403
from lotos_s import stack

FILE_ID = "pion-nks"
MESH = "#5E6450"      # the render's dark olive mesh
GREEN = "#4E7A3C"     # the render's green tip panels


def reflector(m, sgn, c, nrm, w=3.0, h=3.6, depth=0.3, back=0.35, nu=6, nv=6, ribs=3):
    """A faceted mesh reflector, w along X and h across, its hollow along nrm, on a deep truss back (a rim, a back grid, posts)."""
    c, n = V(c), unit(V(nrm))
    u = V(1, 0, 0)
    v = unit(np.cross(n, u))
    def pt(a, b):
        s = ((2 * a / w) ** 2 + (2 * b / h) ** 2) / 2
        return c + u * a + v * b + n * depth * s
    P, F = [], []
    for i in range(nu + 1):
        for j in range(nv + 1):
            P.append(pt(-w / 2 + w * i / nu, -h / 2 + h * j / nv))
    for i in range(nu):
        for j in range(nv):
            p0 = i * (nv + 1) + j
            p1, p2, p3 = p0 + nv + 1, p0 + nv + 2, p0 + 1
            F += [[p0, p1, p2], [p0, p2, p3]]
    F = np.array(F, dtype=np.int64)
    P = np.array(P)
    m.add("reflector-mesh", "body", MESH, merge([(P, F), (P - n * 0.004, F[:, ::-1])]))
    # the rim and the facet ribs over the mesh
    rods = []
    for i in range(0, nu + 1, nu // ribs):
        rods += [rod(pt(-w / 2 + w * i / nu, -h / 2 + h * j / nv), pt(-w / 2 + w * i / nu, -h / 2 + h * (j + 1) / nv), 0.014 if 0 < i < nu else 0.03, 3) for j in range(nv)]
    for j in range(0, nv + 1, nv // ribs):
        rods += [rod(pt(-w / 2 + w * i / nu, -h / 2 + h * j / nv), pt(-w / 2 + w * (i + 1) / nu, -h / 2 + h * j / nv), 0.014 if 0 < j < nv else 0.03, 3) for i in range(nu)]
    # the truss back: a 3 x 3 grid of nodes behind the dish, posts and diagonals to the ribs
    bk = lambda a, b: c + u * a * 0.8 + v * b * 0.8 - n * back
    nodes = [(-w / 2 + w * i / 2, -h / 2 + h * j / 2) for i in range(3) for j in range(3)]
    for a, b in nodes:
        rods.append(rod(bk(a, b), pt(a, b), 0.018, 4))
        for da, db in ((w / 2, 0), (0, h / 2)):
            if (a + da) <= w / 2 + 1e-6 and (b + db) <= h / 2 + 1e-6:
                rods.append(rod(bk(a, b), bk(a + da, b + db), 0.02, 4))
                rods.append(rod(bk(a, b), pt(a + da / 2, b + db / 2), 0.012, 3))
                rods.append(rod(bk(a + da, b + db), pt(a + da / 2, b + db / 2), 0.012, 3))
    m.add("reflector-truss", "body", WHITE, merge(rods))
    m.add("reflector-feed", "body", DARK, box(c + n * (depth + 0.9), (0.3, 0.2, 0.2), up_frame(n, (1, 0, 0))))
    m.add("feed-strut", "body", SILVER, merge([rod(pt(sa * w * 0.3, sb * h * 0.3), c + n * (depth + 0.85), 0.012, 3) for sa, sb in ((-1, -1), (1, -1), (0, 1))]))
    return c - n * back


def nadir_boom(m, a0, z):
    """One jointed tube boom from the nadir platform: out along the platform, a joint, then out and back up, a green panel at its tip."""
    d = V(math.cos(a0), math.sin(a0), 0)
    p0 = d * 0.74 + V(0, 0, z)
    p1 = d * 2.6 + V(0, 0, z + 0.15)
    p2 = d * 4.0 + V(0, 0, z - 1.7)
    tubes = [rod(p0, p1, 0.035, 6), rod(p1, p2, 0.03, 6), rod(p0 + V(0, 0, -0.25), p1 - d * 0.4, 0.015, 4)]
    m.add("boom", "body", SILVER, merge(tubes))
    for p in (p0, p1, p2):
        t = up_frame(unit(np.cross(d, V(0, 0, 1))), (0, 0, 1))
        m.add("boom-joint", "body", WHITE, frustum(p - unit(np.cross(d, V(0, 0, 1))) * 0.07, p + unit(np.cross(d, V(0, 0, 1))) * 0.07, 0.07, 0.07, 8))
    t = unit(p2 - p1)
    s = unit(np.cross(t, d))
    R = np.column_stack([t, s, np.cross(t, s)])
    m.add("boom-panel", "body", GREEN, box(p2 + t * 0.75, (1.5, 0.34, 0.05), R))
    m.add("boom-panel-frame", "body", DARK, box(p2 + t * 0.75 - np.cross(t, s) * 0.03, (1.56, 0.38, 0.02), R))


def build():
    m = Model(FILE_ID)
    zp = stack(m, -3.83, 3.85, cross=False)
    # the two radar reflectors on lattice booms off the middle drum, tilted 37 deg off nadir and out to +-Y
    for sgn in (-1, 1):
        n = unit(V(0, sgn * 0.6, 0.8))
        back = reflector(m, sgn, V(0, sgn * 2.6, 0.2), n)
        root = V(0, sgn * 1.2, -1.5)
        elbow = V(0, sgn * 2.3, -1.9)
        m.add("boom-root", "body", DARK, box(root, (0.4, 0.3, 0.4)))
        truss_arm(m, root, elbow, 0.2, bays=3, label="reflector-boom")
        truss_arm(m, elbow, back, 0.2, bays=4, label="reflector-boom")
        m.add("boom-joint", "body", WHITE, sphere(elbow, 0.16, 4, 8))
    for k in range(4):
        nadir_boom(m, math.pi / 4 + k * math.pi / 2, zp + 0.02)
    return palette(m, {(None, "#9AA1AB"): GREY, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#1A2230"): DARK, (None, "#3A3F48"): DARK,
                       (None, "#2A2D33"): DARK, (None, "#B9BEC6"): SILVER, (None, "#8E959F"): GREY, (None, "#E9EBEE"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
