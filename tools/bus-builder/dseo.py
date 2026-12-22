"""DS-EO (NORAD 52935, 2022), Singapore's Earth-imaging satellite of DSTA and ST Engineering, built in models/big-7 (2026-12-22) to ISRO's
photograph of the craft before launch (PSLV-C53 gallery), LOOKED AT ONLY; the photograph shows the panels stowed, their deployed places are ours.

Metres, the app's axes: +Z the Earth deck, +X and +Y across.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S52935: 365 kg, Length 2.0 m, Diameter 2.0 m (both flagged uncertain), Span 2.0 m, shape 'Box+pan?'.
WHAT THE PICTURE SHOWS: a six-sided bus about 1.2 m across with three panels stowed on alternate walls (their backs silver in blue frames),
silver horn antennas between them and gold blanket on the walls behind; above it the telescope's housing in crinkled gold blanket, about as
wide as the bus and taller, with small fittings on its top rim; a separation ring under the bus.
WHAT IS OURS (ESTIMATED): the sizes within GCAT's envelope, the panels' hinge line and their deployed places, the telescope's mouth, the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "ds-eo"
G, GS = "#C9A23A", "#7A5E22"


def build(wings=True):
    m = Model(FILE_ID)
    r, z0, z1 = 0.6, -0.8, 0.1
    hexbody(m, r, z0, z1, col=G, seam=GS, cushion=0.3, seed=2, ends=("#8F97A3", "#8F97A3"))
    # the telescope housing in crinkled gold blanket, its mouth and rim fittings
    T = (0.9, 0.8, 1.0)
    k0 = len(m.parts)
    m.add("tube-core", "body", BLACK, lib.box((0, 0, 0), (T[0] - 0.1, T[1] - 0.1, T[2] - 0.1)))
    quilt(m, T, "xXyY", G, GS, cushion=0.3, crinkle=0.022, seed=6, label="tube-mli")
    turn(m, k0, t=(0, 0, z1 + 0.012 + T[2] / 2))
    zt = z1 + 0.012 + T[2]
    m.add("tube-top", "body", "#8F97A3", lib.box((0, 0, zt + 0.006), (T[0], T[1], 0.012)))
    m.add("mouth", "body", "#1A1C20", lib.disc((0, 0, zt + 0.022), (0, 0, 1), 0.3, 24))
    m.add("mouth-rim", "body", "#B9BEC6", lib.torus((0, 0, zt + 0.028), (0, 0, 1), 0.31, 0.012, 24, 4))
    for (x, y) in ((0.38, 0.33), (-0.38, 0.33), (0.38, -0.33), (-0.38, -0.33)):
        m.add("rim-fitting", "body", "#C3C9D0", lib.box((x, y, zt + 0.04), (0.05, 0.05, 0.05)))
    m.add("star-tracker", "body", "#2A2C31", lib.box((0.3, -0.3, zt + 0.07), (0.1, 0.1, 0.1)))
    # silver horns on the walls between the panels, white patches low
    for k in (1, 3, 5):
        a = 2 * math.pi * k / 6
        n = V((math.cos(a), math.sin(a), 0.0))
        base = n * (r + 0.01) + V((0, 0, -0.05 if k != 3 else -0.45))
        tip = base + n * 0.22 + V((0, 0, 0.12))
        m.add("horn-mount", "body", "#8F97A3", lib.box(tuple(base + n * 0.02), (0.08, 0.08, 0.08)))
        m.add("horn", "body", "#D0D4DA", lib.frustum(tuple(base + n * 0.05), tuple(tip), 0.04, 0.12, 14, caps=False))
        m.add("patch", "body", "#E9EBEE", lib.disc(tuple(n * (r + 0.03) + V((0, 0, -0.68))), tuple(n), 0.05, 12))
    # the separation ring and thrusters
    m.add("sep-ring", "body", "#B9BEC6", lib.frustum((0, 0, z0 - 0.006), (0, 0, z0 - 0.1), 0.42, 0.42, 30, caps=False))
    m.add("sep-floor", "body", "#3A3F48", lib.disc((0, 0, z0 - 0.05), (0, 0, -1), 0.41, 30))
    for k in (0, 2, 4):
        a = 2 * math.pi * k / 6 + 0.5
        pod(m, (0.5 * math.cos(a), 0.5 * math.sin(a), z0 - 0.045), (0, 0, -1), w=0.07)
    whip(m, (0.0, -0.5, z0), (0.0, -0.5, z0 - 0.45), r=0.004)
    if wings:
        # three panels, hinged at the bus's foot on alternate walls, deployed flat, cells away from the Earth
        for k in (0, 2, 4):
            a = 2 * math.pi * k / 6
            n = (math.cos(a), math.sin(a), 0.0)
            m.add("hinge", "body", "#8F97A3", lib.box((n[0] * (r + 0.03), n[1] * (r + 0.03), z0 + 0.06), (0.08, 0.08, 0.08)))
            wing(m, (n[0] * (r + 0.07), n[1] * (r + 0.07), z0 + 0.06), n, (0, 0, -1), 1, 0.95, 0.68, cells=(5, 7), cell="#1E2530", frame="#3A5AA8")
    return palette(m, {**COMMON_FOLDS})
