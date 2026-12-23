"""PRSC-S1 (NORAD 65055, 2025), Pakistan's radar remote-sensing satellite that SUPARCO built with CETC and MICROSAT China, drawn in models/big-7
(2026-12-22) as an ILLUSTRATIVE FORM: no picture of the craft on a source this project could reach was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the radar antenna's long axis (the flight direction).

WHAT IS PUBLISHED, AND USED AS THE SIZE: SUPARCO: a synthetic aperture radar satellite. GCAT S65055: 400 kg, Length 1.0 m, Diameter 1.0 m,
Span 4.0 m (all flagged uncertain), bus 'PRSS', shape 'Box+2 pan'.
WHAT IS A FORM, NOT A PICTURE: a small radar satellite of the usual kind: a box in black blanket with a silver radiator, under a long planar
radar antenna of three hinged leaves of dark tiles on a ribbed silver back frame, wider than the box so it reads from the side; two wings
of one panel each on yokes. The card names it as the kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): every size inside GCAT's envelope, the antenna's 3.3 x 1.1 m and its three leaves, the wings, the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "prsc-s1"
BK, BKS = "#2C2F36", "#555A63"


def build(wings=True):
    m = Model(FILE_ID)
    S = (1.0, 0.9, 0.8)
    sx, sy, sz = S
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (sx - 0.1, sy - 0.1, sz - 0.1)))
    quilt(m, S, "yY", BK, BKS, cushion=0.3, crinkle=0.016, seed=12, label="black-mli")
    for s in (-1, 1):
        el, st = flush_field((s * (sx / 2 + 0.006), 0, 0), (0, 1, 0), (0, 0, 1), sy, sz, 4, 4, margin=0.03, gap=0.014)
        m.add("radiator", "body", "#C3C9D0", el)
        m.add("radiator-seams", "body", "#8F97A3", st)
    m.add("aft-deck", "body", "#8F97A3", lib.box((0, 0, -sz / 2 - 0.006), (sx, sy, 0.012)))
    # the radar antenna: a ribbed back frame on posts, three leaves of dark tiles facing the Earth, hinge lines and edge rails
    zt = sz / 2
    m.add("earth-deck", "body", "#8F97A3", lib.box((0, 0, zt + 0.006), (sx, sy, 0.012)))
    for (x, y) in ((0.35, 0.3), (-0.35, 0.3), (0.35, -0.3), (-0.35, -0.3)):
        m.add("antenna-post", "body", "#9AA1AC", lib.rod((x, y, zt + 0.012), (x, y, zt + 0.16), 0.03, 6))
    AW, AL, AT = 1.1, 3.3, 0.09
    za = zt + 0.16 + AT / 2
    m.add("antenna-back", "body", "#B9BEC6", lib.box((0, 0, za), (AW, AL, AT)))
    for x in (-0.4, 0.0, 0.4):
        m.add("back-rib", "body", "#8F97A3", lib.box((x, 0, za - AT / 2 - 0.02), (0.04, AL - 0.1, 0.04)))
    for y in (-1.1, 0.0, 1.1):
        m.add("back-rib", "body", "#8F97A3", lib.box((0, y, za - AT / 2 - 0.02), (AW - 0.1, 0.04, 0.04)))
    lw = AL / 3
    for i in range(3):
        yc = -AL / 2 + lw * (i + 0.5)
        el, st = flush_field((0, yc, za + AT / 2 + 0.006), (1, 0, 0), (0, 1, 0), AW, lw - 0.03, 6, 6, margin=0.03, gap=0.016)
        m.add("radar-tiles", "body", "#33363D", el)
        m.add("tile-lines", "body", "#7A7F88", st)
    for y in (-lw / 2, lw / 2):
        m.add("hinge-line", "body", "#C9A23A", lib.box((0, y, za), (AW + 0.02, 0.025, AT + 0.02)))
    for s in (-1, 1):
        m.add("edge-rail", "body", "#C9A23A", lib.box((s * (AW / 2 + 0.012), 0, za), (0.024, AL, AT)))
    # aft: thrusters, tracker pair, a data dish, whip
    zb = -sz / 2 - 0.012
    for (x, y) in ((0.3, -0.3), (-0.3, -0.3)):
        pod(m, (x, y, zb - 0.04), (0, 0, -1), w=0.07)
    for (x, y) in ((0.3, 0.28), (-0.3, 0.28)):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, y, zb - 0.05), (0.1, 0.1, 0.1)))
    m.add("dish-post", "body", "#9AA1AC", lib.rod((0.0, 0.0, zb), (0.0, 0.0, zb - 0.15), 0.02, 6))
    dish(m, (0.0, 0.0, zb - 0.2), (0, 0, -1), 0.14, 0.04, front="#E9EBEE", back="#B9BEC6", seg=16, label="data-dish")
    whip(m, (0.0, -0.38, zb), (0.0, -0.38, zb - 0.45), r=0.004)
    if wings:
        for s in (-1, 1):
            m.add("drive", "body", "#8F97A3", lib.box((s * (sx / 2 + 0.05), 0, -0.1), (0.08, 0.14, 0.14)))
            wing(m, (s * (sx / 2 + 0.09), 0, -0.1), (s, 0, 0), (0, 0, -1), 1, 1.35, 0.85, cells=(6, 4), cell="#1E2530", frame="#9AA1AC", yoke=0.25)
    return palette(m, {**COMMON_FOLDS})
