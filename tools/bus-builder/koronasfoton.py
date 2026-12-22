"""Koronas-Foton (CORONAS-Photon, NORAD 33504, 2009), the Russian solar observatory VNIIEM built on its Meteor-M bus, built in models/big-5
(2026-12-22) to the rendering of the craft on Wikimedia Commons (File:Coronas-photon.png, CC0), LOOKED AT ONLY.

Metres, the app's axes: the drum's axis is Z with its instrument deck at -Z, which is also the side the cells face (the craft points its
instruments and its wings at the Sun); +X the wing axis.

WHAT IS PUBLISHED, AND USED AS THE SIZE: VNIIEM and IKI: about 1.9 t, the instruments about 540 kg, a Meteor-M bus. GCAT S33504: 2 250 kg,
Length 6.5 m, Diameter 2.4 m, Span 12.7 m, bus 'Meteor-3', shape 'Cyl + 2 Pan'.
WHAT THE PICTURE SHOWS: a drum in orange blanket with small grey patches and a white band near its lower end, a narrower orange skirt below;
on the instrument deck a wide orange drum, five small cylinders with gold lids, a white box and a camera; on one side a tall instrument
box in gold blanket under a white box; a long thin boom from the deck's edge; two long wings of three strip panels of dark cells.
WHAT IS OURS (ESTIMATED): the drum's sections within GCAT's envelope (its 6.5 m length counts the parts below), the instruments' sizes and
places, the patches, the boom's length, the panels' size.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "koronas-foton"
OR, ORS = "#D9822B", "#8A4A16"
G = "#C9A23A"


def build(wings=True):
    m = Model(FILE_ID)
    R0 = 0.78
    # the drum: instrument deck at z=-1.3, orange blanket down to 0.75, a white band, a narrower orange skirt
    m.add("drum", "foil", OR, lib.frustum((0, 0, -1.3), (0, 0, 0.75), R0, R0, 24, caps=False))
    for z in (-0.8, -0.2, 0.4):
        m.add("drum-seam", "foil", ORS, lib.torus((0, 0, z), (0, 0, 1), R0 + 0.004, 0.01, 24, 4))
    m.add("band", "body", "#E9EBEE", lib.frustum((0, 0, 0.75), (0, 0, 1.1), R0 + 0.01, R0 + 0.01, 24, caps=False))
    m.add("band-edge", "body", "#9AA1AC", lib.torus((0, 0, 0.75), (0, 0, 1), R0 + 0.012, 0.012, 24, 4))
    m.add("skirt", "foil", OR, lib.frustum((0, 0, 1.1), (0, 0, 1.6), R0 - 0.06, R0 - 0.12, 24, caps=False))
    m.add("skirt-floor", "body", "#3A3F48", lib.disc((0, 0, 1.6), (0, 0, 1), R0 - 0.12, 24))
    m.add("core-ends", "body", "#3A3F48", lib.disc((0, 0, 1.1), (0, 0, 1), R0 + 0.01, 24, r_in=R0 - 0.06))
    for k, (a, z, w, h) in enumerate(((0.3, -0.95, 0.22, 0.3), (1.2, -0.5, 0.18, 0.4), (2.3, 0.1, 0.25, 0.2), (3.6, -0.3, 0.2, 0.32), (4.6, 0.45, 0.22, 0.18), (5.4, -1.0, 0.16, 0.22))):
        n = V((math.cos(a), math.sin(a), 0.0))
        t = V((-math.sin(a), math.cos(a), 0.0))
        el, st = flush_field(tuple(n * (R0 + 0.008) + V((0, 0, z))), tuple(t), (0, 0, 1), w, h, 1, 1, margin=0.0, gap=0.0)
        m.add("patch", "body", "#9AA1AC", el)
    m.add("deck", "body", "#8A4A16", lib.disc((0, 0, -1.3), (0, 0, -1), R0, 24))
    m.add("deck-rim", "foil", OR, lib.torus((0, 0, -1.3), (0, 0, 1), R0, 0.025, 24, 4))
    # the instruments on the deck
    m.add("big-drum", "foil", OR, lib.frustum((0.05, 0.05, -1.3), (0.05, 0.05, -1.55), 0.36, 0.36, 20))
    m.add("big-drum-lid", "body", "#D8D2C0", lib.disc((0.05, 0.05, -1.556), (0, 0, -1), 0.3, 20))
    for k in range(5):
        a = 2 * math.pi * k / 5 + 0.9
        p = (0.6 * math.cos(a), 0.6 * math.sin(a))
        m.add("tube", "foil", OR, lib.frustum((p[0], p[1], -1.3), (p[0], p[1], -1.5), 0.11, 0.11, 12))
        m.add("tube-lid", "foil", "#B5B23A", lib.sphere((p[0], p[1], -1.5), 0.1, 4, 12, top=90.0, axis=(0, 0, -1)))
    m.add("white-box", "body", "#EEF0F2", lib.box((-0.35, -0.5, -1.41), (0.22, 0.18, 0.2)))
    m.add("camera", "body", "#C3C9D0", lib.box((0.45, -0.25, -1.39), (0.16, 0.16, 0.16)))
    m.add("camera-lens", "body", "#2A2C31", lib.frustum((0.45, -0.25, -1.465), (0.45, -0.25, -1.51), 0.05, 0.05, 10))
    m.add("whip", "body", "#9AA1AC", lib.rod((-0.55, 0.3, -1.3), (-0.6, 0.35, -1.75), 0.006, 5))
    # the gold instrument box on the side, its white box on top
    x0 = R0 + 0.2
    m.add("gold-box", "foil", G, lib.box((x0 * 0.7, -x0 * 0.7, -0.35), (0.34, 0.34, 1.3), crinkle=0.012, seed=4, R=lib.rot("z", -45)))
    m.add("gold-box-top", "body", "#EEF0F2", lib.box((x0 * 0.7, -x0 * 0.7, -1.11), (0.36, 0.36, 0.2), R=lib.rot("z", -45)))
    m.add("gold-box-lens", "body", "#2A2C31", lib.disc((x0 * 0.7, -x0 * 0.7, -1.218), (0, 0, -1), 0.07, 12))
    # the boom
    m.add("boom", "body", "#C3C9D0", lib.rod((-0.5, -0.55, -1.3), (-2.6, -2.2, -2.9), 0.014, 6))
    m.add("boom-tip", "body", "#9AA1AC", lib.box((-2.6, -2.2, -2.9), (0.08, 0.08, 0.08)))
    # the lower end: thruster pods and a ring
    for k in range(4):
        a = math.pi / 2 * k + math.pi / 4
        pod(m, ((R0 - 0.25) * math.cos(a), (R0 - 0.25) * math.sin(a), 1.65), (0, 0, 1), w=0.09)
    m.add("antenna", "body", "#E9EBEE", lib.frustum((0, 0, 1.6), (0, 0, 1.8), 0.12, 0.06, 12))
    if wings:
        for s in (-1, 1):
            m.add("drive", "body", "#8F97A3", lib.box((s * (R0 + 0.04), 0, -0.95), (0.1, 0.16, 0.16)))
            wing(m, (s * (R0 + 0.09), 0, -0.95), (s, 0, 0), (0, 0, -1), 3, 1.85, 0.95, cells=(22, 7), cell="#24294A", frame="#9AA1AC", yoke=0.12)
    return palette(m, {**COMMON_FOLDS, (None, "#E6E9EE"): "#E9EBEE", (None, "#D8D2C0"): "#E9EBEE"})
