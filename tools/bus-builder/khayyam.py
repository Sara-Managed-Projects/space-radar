"""Khayyam (NORAD 53370, 2022), Iran's imaging satellite built in Russia by VNIIEM on its Kanopus-V lines, built in models/big-7
(2026-12-22) to the rendering of the craft the Islamic Republic News Agency released at its launch (as published by Asia Times), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck, +X the wing axis.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S53370: 650 kg, Length 1.0 m, Diameter 0.6 m, Span 6.0 m, bus 'Kanopus?', shape 'Box+ 2 pan'.
WHAT THE PICTURE SHOWS: a box with a silver panelled deck and gold blanket on its walls, small fittings on the deck; on each side an open
ladder boom carrying three panels of dark cells, each two cells wide, with gaps between them.
WHAT IS OURS (ESTIMATED): the box's sizes within GCAT's envelope, the Earth deck's camera tubes, dishes and horns (the picture shows the
other deck), the ladder's rungs, the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "khayyam"
G, GS = "#C9A23A", "#7A5E22"


def build(wings=True):
    m = Model(FILE_ID)
    S = (0.8, 0.7, 0.95)
    sx, sy, sz = S
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (sx - 0.1, sy - 0.1, sz - 0.1)))
    quilt(m, S, "xXyY", G, GS, cushion=0.24, crinkle=0.016, seed=8, label="mli")
    # the anti-Earth deck: silver panels with fittings, a tracker pair and a whip
    el, st = flush_field((0, 0, -sz / 2 - 0.006), (1, 0, 0), (0, 1, 0), sx, sy, 3, 3, margin=0.02, gap=0.014)
    m.add("deck-panels", "body", "#C3C9D0", el)
    m.add("deck-seams", "body", "#8F97A3", st)
    for (x, y) in ((0.22, 0.2), (-0.22, 0.2)):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, y, -sz / 2 - 0.06), (0.1, 0.1, 0.1)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, y, -sz / 2 - 0.11), (x, y, -sz / 2 - 0.2), 0.035, 0.06, 10, caps=False))
    m.add("fitting", "body", "#E9EBEE", lib.box((0.0, -0.2, -sz / 2 - 0.04), (0.16, 0.1, 0.06)))
    whip(m, (-0.3, -0.25, -sz / 2), (-0.3, -0.25, -sz / 2 - 0.5), r=0.004)
    # the Earth deck: the camera's long and short tubes, two gold dishes, horns
    zt = sz / 2
    m.add("earth-deck", "body", "#8F97A3", lib.box((0, 0, zt + 0.006), (sx, sy, 0.012)))
    m.add("camera-tube", "body", "#D8833A", lib.frustum((-0.12, 0.05, zt + 0.012), (-0.12, 0.05, zt + 0.45), 0.17, 0.17, 18))
    m.add("camera-mouth", "body", BLACK, lib.frustum((-0.12, 0.05, zt + 0.45), (-0.12, 0.05, zt + 0.52), 0.17, 0.19, 18, caps=False))
    m.add("camera-tube", "body", "#D8833A", lib.frustum((0.22, 0.16, zt + 0.012), (0.22, 0.16, zt + 0.22), 0.1, 0.1, 14))
    m.add("camera-mouth", "body", BLACK, lib.frustum((0.22, 0.16, zt + 0.22), (0.22, 0.16, zt + 0.27), 0.1, 0.11, 14, caps=False))
    for (x, y) in ((0.24, -0.2), (-0.26, -0.22)):
        m.add("dish-post", "body", "#9AA1AC", lib.rod((x, y, zt + 0.012), (x, y, zt + 0.12), 0.015, 6))
        dish(m, (x, y, zt + 0.17), (0, 0, 1), 0.09, 0.03, front="#D8B23A", back="#B8862E", seg=14, label="x-dish")
    for (x, y) in ((0.32, 0.0),):
        m.add("horn", "body", "#2A2C31", lib.frustum((x, y, zt + 0.012), (x, y, zt + 0.12), 0.03, 0.06, 8))
    for (x, z) in ((0.3, 0.35), (-0.3, 0.35)):
        pod(m, (x, sy / 2 + 0.04, z), (0, 1, 0), w=0.07)
    if wings:
        L, pl, pw, gap = 2.85, 0.72, 0.62, 0.2
        for s in (-1, 1):
            x0 = s * (sx / 2 + 0.02)
            m.add("drive", "body", "#8F97A3", lib.box((s * (sx / 2 + 0.04), 0, 0), (0.06, 0.16, 0.16)))
            for y in (-0.08, 0.08):
                m.add("ladder-rail", "body", "#C3C9D0", lib.rod((x0 + s * 0.04, y, -0.012), (s * (sx / 2 + L), y, -0.012), 0.012, 5))
            for i in range(int(L / 0.25)):
                x = s * (sx / 2 + 0.1 + 0.25 * i)
                m.add("ladder-rung", "body", "#C3C9D0", lib.rod((x, -0.08, -0.012), (x, 0.08, -0.012), 0.008, 4))
            for i in range(3):
                xr = s * (sx / 2 + 0.25 + i * (pl + gap))
                wing(m, (xr, 0.0, 0.03), (s, 0, 0), (0, 0, -1), 1, pl, pw, cells=(2, 6), cell="#22408A", frame="#9AA1AC")
    return palette(m, {**COMMON_FOLDS})
