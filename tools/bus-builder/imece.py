"""IMECE (NORAD 56178, 2023), Turkey's high-resolution imaging satellite designed and built by TUBITAK UZAY, built in models/big-5
(2026-12-22) to TUBITAK UZAY's own rendering of the craft on its web site (imece-g-2-500X.png), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck (the telescope), +X the wing axis, -Z the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: TUBITAK UZAY: about 800 kg, a sub-metre electro-optical camera, launched on Transporter-7.
GCAT S56178: 800 kg, Length 3.0 m, Diameter 1.0 m, Span 8.0 m, shape 'Hex cyl + 2 pan'.
WHAT THE PICTURE SHOWS: a box of dark body-mounted cells on its zenith end and sides, one side a white grid radiator, gold edges and small
fittings; below it a lattice of struts holding the telescope's silver barrel with gold rings and a wide ring at its mouth, three thruster
legs round the mouth; one long panel of dark cells on each side on a strut and two braces.
WHAT IS OURS (ESTIMATED): the box's and barrel's sizes within GCAT's envelope, the panels' size from the picture's proportions (the span
is shorter than GCAT's 8 m), the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "imece"
G = "#C9A23A"


def build(wings=True):
    m = Model(FILE_ID)
    S = (1.15, 1.15, 0.95)
    sx, sy, sz = S
    zc = -0.45
    c = (0, 0, zc)
    m.add("core", "body", BLACK, lib.box(c, (sx - 0.06, sy - 0.06, sz - 0.06)))
    for f in "zyY":
        n_, u_, v_ = (V(q) for q in AX[f])
        half = abs(n_ @ V(S)) / 2 + 0.006
        su, sv = abs(u_ @ V(S)), abs(v_ @ V(S))
        el, st = flush_field(tuple(V(c) + n_ * half), tuple(u_), tuple(v_), su, sv, max(1, round(su / 0.12)), max(1, round(sv / 0.12)), margin=0.03, gap=0.01)
        m.add("body-cells", "solar-panel", "#1E2A44", el)
        m.add("body-cell-lines", "body", "#9AA1AC", st)
    radiator(m, (sx / 2 + 0.006, 0, zc), (1, 0, 0), (0, 1, 0), (0, 0, 1), 0.8, 0.6, nu=4, pipes=3)
    panelled(m, S, "x", "#E9EBEE", tile=0.3, c=c, label="side")
    for (x, y) in ((sx / 2, sy / 2), (-sx / 2, sy / 2), (sx / 2, -sy / 2), (-sx / 2, -sy / 2)):
        m.add("gold-edge", "foil", G, lib.box((x, y, zc), (0.03, 0.03, sz + 0.03)))
    m.add("earth-deck", "body", "#8F97A3", lib.box((0, 0, zc + sz / 2 + 0.006), (sx, sy, 0.012)))
    m.add("fitting", "foil", G, lib.box((0.3, -0.3, zc - sz / 2 - 0.05), (0.18, 0.14, 0.1), crinkle=0.005, seed=2))
    m.add("star-tracker", "body", "#2A2C31", lib.box((-0.35, 0.35, zc - sz / 2 - 0.06), (0.1, 0.1, 0.1)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((-0.35, 0.35, zc - sz / 2 - 0.11), (-0.35, 0.35, zc - sz / 2 - 0.2), 0.035, 0.06, 10, caps=False))
    whip(m, (0.45, 0.45, zc - sz / 2), (0.45, 0.45, zc - sz / 2 - 0.4), r=0.004)
    # the lattice and the telescope
    zt = zc + sz / 2 + 0.012
    k0 = len(m.parts)
    truss(m, 0.0, 0.55, 0.52, 0.42, n=6, col="#B9BEC6", rod_r=0.016)
    turn(m, k0, t=(0, 0, zt))
    m.add("barrel", "foil", "#C3C9D0", lib.frustum((0, 0, zt), (0, 0, zt + 0.95), 0.3, 0.3, 24, caps=False))
    for z in (0.2, 0.55):
        m.add("barrel-ring", "foil", G, lib.torus((0, 0, zt + z), (0, 0, 1), 0.31, 0.016, 24, 4))
    m.add("mouth-ring", "body", "#2A2C31", lib.frustum((0, 0, zt + 0.95), (0, 0, zt + 1.0), 0.42, 0.42, 28, caps=False))
    m.add("mouth-ring-top", "foil", G, lib.torus((0, 0, zt + 0.97), (0, 0, 1), 0.43, 0.02, 28, 4))
    m.add("baffle", "body", BLACK, lib.disc((0, 0, zt + 0.951), (0, 0, 1), 0.29, 24))
    for k in range(3):
        a = 2 * math.pi * k / 3 + 0.5
        p = (0.42 * math.cos(a), 0.42 * math.sin(a), zt + 0.98)
        m.add("leg", "body", "#B9BEC6", lib.rod((0.48 * math.cos(a), 0.48 * math.sin(a), zt + 0.2), p, 0.015, 6))
        m.add("thruster", "body", "#3A3F48", lib.frustum(p, (p[0] * 1.05, p[1] * 1.05, p[2] + 0.1), 0.02, 0.045, 10, caps=False))
    if wings:
        for s in (-1, 1):
            m.add("drive", "body", "#8F97A3", lib.box((s * (sx / 2 + 0.04), 0, zc), (0.08, 0.14, 0.14)))
            for dz in (-0.3, 0.3):
                m.add("brace", "body", "#B9BEC6", lib.rod((s * sx / 2, 0, zc + dz), (s * (sx / 2 + 0.6), 0, zc), 0.012, 6))
            wing(m, (s * (sx / 2 + 0.08), 0, zc), (s, 0, 0), (0, 0, -1), 1, 2.3, 1.0, cells=(16, 7), cell="#1E2530", frame="#8E2A2A", yoke=0.5)
    return palette(m, {**COMMON_FOLDS, (None, "#E6E9EE"): "#E9EBEE"})
