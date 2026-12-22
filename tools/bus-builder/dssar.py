"""DS-SAR (NORAD 57481, 2023), Singapore's radar imaging satellite of DSTA and ST Engineering with IAI's radar, built in models/big-7
(2026-12-22) to ISRO's photograph of the craft on its launch adapter (PSLV-C56 mission page), LOOKED AT ONLY; the photograph shows the
reflector furled and the panels stowed, their deployed shapes are ours.

Metres, the app's axes: +Z the Earth deck, +X the wing axis.

WHAT IS PUBLISHED, AND USED AS THE SIZE: ISRO: 360 kg, IAI's radar. GCAT S57481: 352 kg, Length 2.0 m, Diameter 2.0 m (both flagged
uncertain), Span 2.0 m, shape 'Box+2 pan+ dish'.
WHAT THE PICTURE SHOWS: a six-sided bus about 1.2 m across whose walls carry panels of dark cells in silver frames, a band of crinkled gold
blanket round its top, and above it the radar's large reflector furled into a tall bundle of dark ribs.
WHAT IS OURS (ESTIMATED): the bus's sizes within GCAT's envelope, the reflector opened to 3 m with its ribs and feed, the two deployed
panels, the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "ds-sar"
G, GS = "#C9A23A", "#7A5E22"


def build(wings=True):
    m = Model(FILE_ID)
    r, z0, z1 = 0.58, -0.6, 0.45
    n6 = 6
    side = 2 * r * math.tan(math.pi / n6)
    m.add("core", "body", BLACK, lib.xf(lib.frustum((0, 0, z0 + 0.02), (0, 0, z1 - 0.02), (r - 0.04) / math.cos(math.pi / n6), (r - 0.04) / math.cos(math.pi / n6), n6), R=lib.rot("z", 30)))
    # walls: body-mounted panels of dark cells in silver frames, under a band of gold blanket
    zb = z1 - 0.15
    for k in range(n6):
        a = 2 * math.pi * k / n6
        nrm = V((math.cos(a), math.sin(a), 0.0))
        t = V((-math.sin(a), math.cos(a), 0.0))
        h = zb - z0
        el, st = flush_field(tuple(nrm * r + V((0, 0, (z0 + zb) / 2))), tuple(t), (0, 0, 1), side - 0.01, h - 0.01, 6, 9, margin=0.03, gap=0.012)
        m.add("wall-cells", "solar-panel", "#1E2530", el)
        m.add("wall-frame", "body", "#B9BEC6", st)
        el, st = flush_field(tuple(nrm * r + V((0, 0, (zb + z1) / 2))), tuple(t), (0, 0, 1), side - 0.01, z1 - zb - 0.01, 2, 1, margin=0.01, gap=0.016, crinkle=0.014, seed=k * 7, div=3)
        m.add("band-mli", "foil", G, el)
        m.add("band-seams", "foil", GS, st)
    R = lib.rot("z", 30)
    rc = r / math.cos(math.pi / n6)
    m.add("top-deck", "body", "#8F97A3", lib.xf(lib.disc((0, 0, z1 + 0.006), (0, 0, 1), rc, n6), R=R))
    m.add("aft-deck", "body", "#8F97A3", lib.xf(lib.disc((0, 0, z0 - 0.006), (0, 0, -1), rc, n6), R=R))
    # the radar's reflector opened toward the Earth: hub, mesh, ribs past the rim, a feed on a tripod
    zh = z1 + 0.25
    m.add("mast", "body", "#9AA1AC", lib.frustum((0, 0, z1 + 0.012), (0, 0, zh), 0.16, 0.12, 12))
    D = 1.5
    hub = V((0, 0, zh + 0.45))
    dish(m, tuple(hub), (0, 0, 1), D, 0.42, front="#3A3F48", back="#2A2C31", seg=24, label="reflector")
    for k in range(18):
        a = 2 * math.pi * k / 18
        d = V((math.cos(a), math.sin(a), 0.0))
        m.add("rib", "body", "#9A8A5A", lib.rod(tuple(V((0, 0, zh + 0.02)) + d * 0.15), tuple(hub + d * (D + 0.12) + V((0, 0, 0.02))), 0.012, 4))
    for k in range(3):
        a = 2 * math.pi * k / 3
        m.add("feed-strut", "body", "#B9BEC6", lib.rod((0.95 * D * math.cos(a), 0.95 * D * math.sin(a), hub[2] - 0.02), (0, 0, hub[2] + 0.75), 0.01, 5))
    m.add("feed", "body", "#E9EBEE", lib.frustum((0, 0, hub[2] + 0.75), (0, 0, hub[2] + 0.62), 0.09, 0.06, 10))
    # aft: adapter ring, thrusters, tracker, whip
    m.add("adapter", "body", "#C3C9D0", lib.frustum((0, 0, z0 - 0.012), (0, 0, z0 - 0.14), 0.38, 0.4, 28, caps=False))
    for (x, y) in ((0.4, 0.15), (-0.4, 0.15)):
        pod(m, (x, y, z0 - 0.05), (0, 0, -1), w=0.07)
    m.add("star-tracker", "body", "#2A2C31", lib.box((0.0, -0.42, z0 - 0.06), (0.1, 0.1, 0.1)))
    whip(m, (0.2, -0.4, z0), (0.2, -0.4, z0 - 0.45), r=0.004)
    if wings:
        for s in (-1, 1):
            m.add("hinge", "body", "#8F97A3", lib.box((s * (r + 0.03), 0, (z0 + zb) / 2), (0.06, 0.12, 0.12)))
            wing(m, (s * (r + 0.06), 0, (z0 + zb) / 2), (s, 0, 0), (0, 0, -1), 1, 0.85, 0.62, cells=(5, 6), cell="#1E2530", frame="#B9BEC6")
    return palette(m, {**COMMON_FOLDS})
