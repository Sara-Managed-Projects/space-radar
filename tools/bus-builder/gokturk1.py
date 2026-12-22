"""Gokturk-1A (NORAD 41875, 2016), Turkey's high-resolution imaging satellite built by Telespazio and Thales Alenia Space with TUSAS,
built in models/big-6 (2026-12-22) to the photograph of the makers' model at IDEF 2015 on Wikimedia Commons (File:TaiIDEF2015 (9).JPG,
by CeeGee, CC BY-SA 4.0), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck (the telescope's mouth), +X the wing axis, -Z the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: the makers: about 1 t, a sub-metre camera, two solar arrays fixed to the craft. GCAT S41875:
1 060 kg, Length 4.2 m, Diameter 1.6 m, Span 10.0 m, bus 'PROTEUS', shape 'Box + 2 panels'.
WHAT THE PICTURE SHOWS: a long six-sided body in gold blanket narrowing to a short box and a bright round adapter at its far end; a
wider gold housing at the near end round the telescope's round mouth (a copper mirror inside a ring); one large panel of dark cells
with chamfered corners on each side of the housing, swept back a little; a small antenna above.
WHAT IS OURS (ESTIMATED): the sections' sizes within GCAT's envelope, the panels' size and sweep (one panel a side as the model shows, so
our span is shorter than GCAT's 10 m), the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "gokturk-1"
G, GS = "#C9A23A", "#7A5E22"


def build(wings=True):
    m = Model(FILE_ID)
    hexbody(m, 0.72, -1.6, 0.9, col=G, seam=GS, cushion=0.45, seed=5, ends=(None, "#8F97A3"))
    # the housing round the telescope's mouth
    H = (1.7, 1.7, 0.6)
    ch = (0, 0, 1.2)
    m.add("housing-core", "body", BLACK, lib.box(ch, (H[0] - 0.08, H[1] - 0.08, H[2] - 0.08)))
    quilt(m, H, "xXyYz", G, GS, cushion=0.42, crinkle=0.016, seed=9, c=ch, label="housing-mli")
    zt = ch[2] + H[2] / 2
    for (cx, cy, w, h) in ((0, 0.725, H[0], 0.25), (0, -0.725, H[0], 0.25), (0.725, 0, 0.25, 1.2), (-0.725, 0, 0.25, 1.2)):
        el, st = flush_field((cx, cy, zt), (1, 0, 0), (0, 1, 0), w, h, max(1, round(w / 0.4)), 1, margin=0.006, gap=0.012, crinkle=0.008, seed=2, div=2)
        m.add("front-mli", "foil", G, el)
        m.add("front-seams", "foil", GS, st)
    m.add("front-corners", "foil", GS, lib.disc((0, 0, zt - 0.005), (0, 0, 1), 0.86, 32, r_in=0.6))
    m.add("mouth-ring", "foil", "#B8862E", lib.torus((0, 0, zt + 0.06), (0, 0, 1), 0.66, 0.06, 32, 6))
    m.add("mouth", "body", "#16181D", lib.frustum((0, 0, zt - 0.3), (0, 0, zt + 0.08), 0.6, 0.6, 32, caps=False))
    m.add("mirror", "body", "#A8673A", lib.disc((0, 0, zt - 0.3), (0, 0, 1), 0.6, 32))
    m.add("secondary", "body", "#C3C9D0", lib.frustum((0, 0, zt - 0.05), (0, 0, zt + 0.02), 0.12, 0.08, 14))
    for k in range(3):
        a = 2 * math.pi * k / 3 + math.pi / 2
        m.add("spider", "body", "#9AA1AC", lib.rod((0, 0, zt - 0.02), (0.6 * math.cos(a), 0.6 * math.sin(a), zt - 0.02), 0.01, 5))
    # the far end: a short box and the adapter
    B = (1.0, 1.0, 0.5)
    cb = (0, 0, -1.6 - 0.25 - 0.012)
    m.add("aft-core", "body", BLACK, lib.box(cb, (B[0] - 0.12, B[1] - 0.12, B[2] - 0.12)))
    quilt(m, B, "xXyY", G, GS, cushion=0.33, crinkle=0.012, seed=3, c=cb, label="aft-mli")
    za = cb[2] - B[2] / 2
    m.add("aft-deck", "body", "#8F97A3", lib.box((0, 0, za - 0.006), (B[0], B[1], 0.012)))
    m.add("adapter", "body", "#D8DCE1", lib.frustum((0, 0, za - 0.012), (0, 0, za - 0.3), 0.38, 0.4, 28, caps=False))
    m.add("adapter-ring", "body", "#8F97A3", lib.torus((0, 0, za - 0.3), (0, 0, 1), 0.4, 0.02, 28, 4))
    m.add("adapter-floor", "body", "#3A3F48", lib.disc((0, 0, za - 0.2), (0, 0, -1), 0.37, 28))
    for (x, y) in ((0.36, 0.36), (-0.36, -0.36)):
        pod(m, (x, y, za - 0.05), (0, 0, -1), w=0.07)
    # small parts on the body
    m.add("antenna-mast", "body", "#9AA1AC", lib.rod((0.55, 0.55, zt), (0.55, 0.55, zt + 0.35), 0.015, 6))
    m.add("antenna", "body", "#E9EBEE", lib.frustum((0.55, 0.55, zt + 0.35), (0.55, 0.55, zt + 0.45), 0.06, 0.03, 10))
    m.add("star-tracker", "body", "#2A2C31", lib.box((0.0, 0.79, 0.4), (0.12, 0.12, 0.12)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((0.0, 0.85, 0.4), (0.0, 0.95, 0.45), 0.04, 0.06, 10, caps=False))
    m.add("x-band", "body", "#E9EBEE", lib.frustum((0.0, -0.66, -1.0), (0.0, -0.85, -1.0), 0.05, 0.08, 10))
    if wings:
        for s in (-1, 1):
            m.add("drive", "body", "#8F97A3", lib.box((s * (H[0] / 2 + 0.05), 0, 1.15), (0.1, 0.2, 0.2)))
            along = (s * math.cos(math.radians(20)), 0, -math.sin(math.radians(20)))
            wing(m, (s * (H[0] / 2 + 0.1), 0, 1.15), along, (0, 0, -1), 1, 2.7, 1.8, cells=(16, 10), cell="#1E2530", frame="#B8862E", yoke=0.1)
    return palette(m, {**COMMON_FOLDS, (None, "#A8673A"): "#B8862E", (None, "#D8DCE1"): "#E9EBEE"})
