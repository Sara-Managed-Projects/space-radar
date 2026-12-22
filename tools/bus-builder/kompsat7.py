"""KOMPSAT-7 (Arirang-7, NORAD 66820, 2025), KARI's very-high-resolution imaging satellite with the AEISS-HR camera, built in models/big-5
(2026-12-22) to KARI's own rendering of the craft (File:Arirang_7.jpg on Wikimedia Commons, KOGL Type 1, from KARI's site), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck (the telescope's mouth), -Z the side the cells face; the three panels fan round the Z axis.

WHAT IS PUBLISHED, AND USED AS THE SIZE: KARI: about 1.8 t, AEISS-HR with 0.3 m resolution, three solar panels (about 2.25 kW). GCAT
S66820: 1 800 kg, Length 5.0 m, Diameter 2.5 m, Span 7.0 m, shape 'Hex + 3 panels'.
WHAT THE PICTURE SHOWS: a long body all in crinkled gold blanket: the telescope's wide barrel in front with a thick rim round its black
mouth, a three-legged spider and a small secondary mirror inside; a box behind it with a grey radiator window and small fittings (thruster
pods, antennas); three panels round the back end, splayed out, each held by a strut, their backs grey with dark patches.
WHAT IS OURS (ESTIMATED): the barrel's and box's sizes within GCAT's envelope, the panels' size and tilt, the struts' places, the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "kompsat-7"
G, GS = "#C9A23A", "#7A5E22"


def build(wings=True):
    m = Model(FILE_ID)
    # the box behind the telescope
    S = (1.8, 1.8, 2.0)
    c = (0.0, 0.0, -0.7)
    m.add("core", "body", BLACK, lib.box(c, (S[0] - 0.1, S[1] - 0.1, S[2] - 0.1)))
    quilt(m, S, "xXyY", G, GS, cushion=0.42, crinkle=0.02, seed=7, c=c, label="mli")
    el, st = flush_field((0.0, S[1] / 2 + 0.008, -1.0), (0, 0, 1), (1, 0, 0), 1.0, 0.5, 1, 1, margin=0.02, gap=0.02)
    m.add("radiator", "body", "#B9BEC6", el)
    m.add("radiator-frame", "body", "#5C626C", st)
    el, st = flush_field((S[0] / 2 + 0.008, 0.2, -1.2), (0, 1, 0), (0, 0, 1), 0.5, 0.8, 1, 1, margin=0.02, gap=0.02)
    m.add("radiator", "body", "#B9BEC6", el)
    m.add("radiator-frame", "body", "#5C626C", st)
    m.add("front-deck", "foil", G, lib.box((0, 0, 0.3 + 0.006), (S[0], S[1], 0.012), crinkle=0.006, seed=3))
    # the telescope's barrel, its rim, the mouth, the spider and the secondary
    zb, zm = 0.312, 1.5
    m.add("barrel", "foil", G, lib.frustum((0, 0, zb), (0, 0, zm), 0.84, 0.8, 28, caps=False))
    for z in (0.7, 1.1):
        m.add("barrel-seam", "foil", GS, lib.torus((0, 0, z), (0, 0, 1), 0.83, 0.012, 28, 4))
    m.add("rim", "foil", G, lib.torus((0, 0, zm), (0, 0, 1), 0.84, 0.1, 28, 6))
    m.add("mouth", "body", "#16181D", lib.frustum((0, 0, zm - 0.6), (0, 0, zm), 0.72, 0.74, 28, caps=False))
    m.add("mouth-floor", "body", "#2A2C31", lib.disc((0, 0, zm - 0.6), (0, 0, 1), 0.72, 28))
    for k in range(3):
        a = 2 * math.pi * k / 3 + math.pi / 2
        m.add("spider", "body", "#C3C9D0", lib.rod((0, 0, zm - 0.25), (0.72 * math.cos(a), 0.72 * math.sin(a), zm - 0.2), 0.012, 5))
    m.add("secondary", "body", "#D8DCE1", lib.frustum((0, 0, zm - 0.32), (0, 0, zm - 0.22), 0.16, 0.08, 16))
    # small parts: thruster pods by the mouth, antennas and fittings on the box
    for k in range(3):
        a = 2 * math.pi * k / 3 + 0.3
        pod(m, (0.95 * math.cos(a), 0.95 * math.sin(a), zm - 0.3), (math.cos(a), math.sin(a), 0.4), w=0.07)
    for (x, y) in ((0.45, -0.3), (-0.4, 0.5)):
        m.add("antenna-mast", "body", "#9AA1AC", lib.rod((x, y, -1.72), (x, y, -1.85), 0.015, 6))
        m.add("antenna", "foil", G, lib.frustum((x, y, -1.85), (x, y, -1.95), 0.05, 0.03, 10))
    m.add("fitting", "body", "#C3C9D0", lib.box((-S[0] / 2 - 0.04, 0.4, -0.3), (0.08, 0.12, 0.12)))
    m.add("star-tracker", "body", "#2A2C31", lib.box((0.5, 0.55, -1.77), (0.1, 0.1, 0.1)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((0.5, 0.55, -1.81), (0.5, 0.55, -1.9), 0.035, 0.055, 10, caps=False))
    whip(m, (-0.6, -0.6, -1.712), (-0.6, -0.6, -2.2), r=0.004)
    if wings:
        star_wings(m, 3, -1.75, 1.0, 2.4, 1.7, cells=(4, 3))
        for k in range(3):
            a = 2 * math.pi * k / 3 + math.pi / 2
            u = V((math.cos(a), math.sin(a), 0.0))
            m.add("strut", "body", "#B9BEC6", lib.rod(tuple(u * 0.92 + V((0, 0, -0.4))), tuple(u * 2.3 + V((0, 0, -1.73))), 0.015, 6))
        m.add("rear-deck", "body", "#8F97A3", lib.box((0, 0, -1.7 - 0.006), (S[0], S[1], 0.012)))
    else:
        m.add("rear-deck", "body", "#8F97A3", lib.box((0, 0, -1.7 - 0.006), (S[0], S[1], 0.012)))
    return palette(m, {**COMMON_FOLDS})
