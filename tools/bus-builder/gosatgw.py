"""GOSAT-GW (IBUKI GW, NORAD 64694, 2025), JAXA's greenhouse-gas and water-cycle satellite built by Mitsubishi Electric, built in models/big-4
(2026-12-22) to JAXA's own pictures (the GOSAT-GW fact sheet's rendering and the satnavi page's model), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: JAXA's fact sheet: about 2.6 t, 5.1 m x 23.1 m x 5.1 m with the paddle and antennas deployed;
AMSR3's antenna about 2 m across. GCAT S64694: Length 6.0 m, Diameter 2.0 m, Span 16.5 m, bus 'GOSAT'.
WHAT THE PICTURES SHOW: a box in gold blanket with a smaller gold module stacked on its zenith end, white and black radiators on its sides;
AMSR3's large round reflector on a tower above a drum on the zenith end, tilted to look past the body; TANSO-3's box on the Earth deck; one
long paddle of four black-cell panels on a yoke from one side.
WHAT IS OURS (ESTIMATED): the body's sizes inside JAXA's envelope, the drum's and tower's sections, the radiators' places, the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402

FILE_ID = "gosat-gw"
G, GS = "#C9A23A", "#7A5E22"


def build(wings=True):
    m = Model(FILE_ID)
    S = (2.2, 2.4, 3.0)
    sx, sy, sz = S
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (sx - 0.24, sy - 0.24, sz - 0.24)))
    quilt(m, S, "xXyzZ", G, GS, cushion=0.5, crinkle=0.02, seed=3, label="mli")
    radiator(m, (0.0, sy / 2 + 0.006, 0.35), (0, 1, 0), (0, 0, 1), (1, 0, 0), 1.6, 1.6, nu=4, pipes=4)
    el, st = flush_field((0.0, sy / 2 + 0.006, -1.05), (0, 0, 1), (1, 0, 0), 0.6, 1.8, 1, 4, margin=0.02, gap=0.02)
    m.add("black-radiator", "body", "#24272E", el)
    m.add("black-radiator-frame", "body", "#9AA1AC", st)
    zt = -sz / 2
    M2 = (1.5, 1.7, 0.9)
    c2 = (0.1, 0, zt - 0.45)
    m.add("module-core", "body", BLACK, lib.box(c2, (M2[0] - 0.22, M2[1] - 0.22, M2[2] - 0.22)))
    quilt(m, M2, "xXyYz", G, GS, cushion=0.45, crinkle=0.016, seed=7, c=c2, label="module-mli")
    z2 = zt - 0.9
    m.add("drum-base", "body", "#8F97A3", lib.frustum((0.1, 0, z2), (0.1, 0, z2 - 0.08), 0.62, 0.62, 24))
    m.add("drum", "body", "#E9EBEE", lib.frustum((0.1, 0, z2 - 0.08), (0.1, 0, z2 - 0.6), 0.55, 0.55, 24))
    m.add("drum-band", "body", "#3A3F48", lib.torus((0.1, 0, z2 - 0.34), (0, 0, 1), 0.56, 0.02, 24, 4))
    for k in range(4):
        a = math.pi / 2 * k + math.pi / 4
        m.add("tower-leg", "body", "#D8D2C0", lib.rod((0.1 + 0.4 * math.cos(a), 0.4 * math.sin(a), z2 - 0.6), (0.1 + 0.12 * math.cos(a), -0.2 + 0.12 * math.sin(a), z2 - 1.5), 0.025, 6))
    m.add("feed-horns", "body", "#C3C9D0", lib.box((0.1, -0.2, z2 - 1.6), (0.3, 0.3, 0.2)))
    R = lib.rot("x", -40)
    dish = lib.lathe((0, 0, 0), (0, 0, 1), [(0.0, 0.001), (0.04, 0.5), (0.1, 0.8), (0.17, 1.0)], seg=24)
    m.add("reflector", "body", "#EEF0F2", lib.xf(dish, R=R, t=(0.1, 0.35, z2 - 2.05)))
    back = lib.lathe((0, 0, 0), (0, 0, -1), [(0.03, 0.001), (-0.01, 0.5), (-0.07, 0.8), (-0.14, 0.99)], seg=24)
    m.add("reflector-back", "body", "#C9CDD3", lib.xf(back, R=R, t=(0.1, 0.35, z2 - 2.05)))
    m.add("reflector-arm", "body", "#D8D2C0", lib.rod((0.1, -0.2, z2 - 1.7), (0.1, 0.3, z2 - 2.0), 0.03, 6))
    zb = sz / 2
    m.add("tanso-3", "body", "#E9EBEE", lib.box((-0.3, 0.2, zb + 0.32), (0.9, 0.8, 0.6)))
    m.add("tanso-3-port", "body", "#2A2C31", lib.box((-0.3, 0.2, zb + 0.626), (0.4, 0.3, 0.012)))
    m.add("tanso-3-mli", "foil", G, lib.box((-0.3, 0.2, zb + 0.17), (0.92, 0.82, 0.3), faces="xXyY", crinkle=0.008, seed=2))
    for (x, y) in ((0.7, -0.8), (-0.8, -0.8)):
        m.add("antenna-mast", "body", "#9AA1AC", lib.rod((x, y, zb), (x, y, zb + 0.3), 0.02, 6))
        m.add("antenna", "body", "#EEF0F2", lib.frustum((x, y, zb + 0.3), (x, y, zb + 0.4), 0.08, 0.05, 10))
    m.add("data-dish-boom", "body", "#9AA1AC", lib.rod((0.6, 0.75, zb), (0.6, 0.75, zb + 0.2), 0.02, 6))
    m.add("data-dish", "body", WHITE, lib.frustum((0.6, 0.75, zb + 0.2), (0.6, 0.75, zb + 0.36), 0.04, 0.25, 16, caps=False))
    for (x, y) in ((0.8, 0.95), (-0.8, 0.95)):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, y, zt - 0.07), (0.14, 0.14, 0.12)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, y, zt - 0.13), (x, y, zt - 0.27), 0.05, 0.08, 10, caps=False))
    for (x, y) in ((0.9, -1.0), (-0.9, -1.0)):
        pod(m, (x, y, zt - 0.06), (0, 0, -1), w=0.1)
    whip(m, (-0.9, -0.6, zt), (-0.9, -0.6, zt - 0.6), r=0.006)
    if wings:
        x0 = -sx / 2
        m.add("drive", "body", "#8F97A3", lib.box((x0 - 0.06, 0.0, 0.0), (0.1, 0.4, 0.4)))
        m.add("yoke-a", "body", "#9AA1AC", lib.rod((x0 - 0.1, -0.15, 0.0), (x0 - 1.4, -0.6, 0.0), 0.04, 6))
        m.add("yoke-b", "body", "#9AA1AC", lib.rod((x0 - 0.1, 0.15, 0.0), (x0 - 1.4, 0.6, 0.0), 0.04, 6))
        side_panels(m, (2 * (1.4 + sx / 2), sy, sz), 4.3, 2.2, n=4, cells=(10, 5), cell="#16181D", frame="#B8862E", sides=(-1,))
    return palette(m, {**COMMON_FOLDS})
