"""AMOS-3 (NORAD 32794, 2008), Spacecom's communications satellite built by IAI on its AMOS bus, built in models/big-8 (2026-12-22) to
IAI's own rendering of the craft (on the Hebrew Wikipedia's AMOS-3 article, IAI's picture used there as fair use), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S32794: 1 360 kg, Length 2.7 m, Diameter 2.0 m, Span 11.0 m, bus 'Amos', shape 'Box + 2 Pan'.
WHAT THE PICTURE SHOWS: a box whose north and south walls are dark radiator grids, its east wall in silver blanket over a gold lower band
carrying two white dishes (one with a feed tripod) and a small one below; a large white dish raised on the west side above the Earth deck;
a gold Earth deck with feed horns, towers and a tracker; on each side a gold triangular yoke to two wide panels of dark cells.
WHAT IS OURS (ESTIMATED): the box's sizes within GCAT's envelope, the dishes' sizes and tilts, the panels' size from GCAT's span, the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "amos-3"
G, GS = "#C9A23A", "#7A5E22"
SV, SVS = "#C3C9D0", "#8F97A3"


def build(wings=True):
    m = Model(FILE_ID)
    S = (2.0, 2.2, 2.4)
    sx, sy, sz = S
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (sx - 0.12, sy - 0.12, sz - 0.12)))
    # east (+Y) and west walls: silver blanket; a gold band over the east wall's lower half; the Earth deck and aft end in gold
    quilt(m, S, "yY", SV, SVS, cushion=0.6, crinkle=0.018, seed=3, label="silver-mli")
    quilt(m, S, "zZ", G, GS, cushion=0.6, crinkle=0.014, seed=7, label="gold-mli")
    m.add("east-gold-band", "foil", G, lib.box((0, sy / 2 + 0.05, -0.55), (sx - 0.1, 0.06, 1.1), crinkle=0.01, seed=5))
    # north and south walls: dark radiator grids
    for s in (-1, 1):
        el, st = flush_field((s * (sx / 2 + 0.006), 0, 0), (0, 1, 0), (0, 0, 1), sy, sz, 8, 10, margin=0.03, gap=0.012)
        m.add("radiator-tiles", "body", "#2A2D33", el)
        m.add("radiator-grid", "body", "#5A606A", st)
        for (y, z) in ((0.75, 0.85), (-0.75, 0.85), (0.75, -0.85), (-0.75, -0.85)):
            pod(m, (s * (sx / 2 + 0.05), y, z), (s, 0, 0), w=0.07)
    # east wall: two 0.6 m dishes low, one with a feed tripod, and a small one below
    ye = sy / 2 + 0.08
    dish(m, (-0.45, ye + 0.35, -0.35), (0.25, 1, 0.15), 0.6, 0.14, front="#EDEBE2", back="#D8D5CA", seg=24, label="east-dish")
    dish(m, (0.4, ye + 0.3, -0.25), (-0.2, 1, 0.1), 0.55, 0.13, front="#EDEBE2", back="#D8D5CA", seg=24, label="east-dish")
    for k in range(3):
        a = 2 * math.pi * k / 3
        p = (-0.45 + 0.5 * math.cos(a), ye + 0.42, -0.35 + 0.5 * math.sin(a))
        m.add("feed-strut", "body", "#B8862E", lib.rod(p, (-0.3, ye + 0.95, -0.27), 0.012, 5))
    m.add("feed", "body", "#B8862E", lib.frustum((-0.3, ye + 0.95, -0.27), (-0.32, ye + 0.85, -0.28), 0.04, 0.06, 8))
    dish(m, (0.15, ye + 0.15, -1.0), (0, 1, -0.3), 0.27, 0.07, front="#EDEBE2", back="#D8D5CA", seg=18, label="small-dish")
    for (x, z) in ((-0.45, -0.35), (0.4, -0.25), (0.15, -1.0)):
        m.add("dish-arm", "body", "#B8862E", lib.rod((x, sy / 2 + 0.08, z), (x, ye + 0.12, z), 0.025, 6))
    # the big dish raised over the west side of the Earth deck
    zt = sz / 2
    m.add("tower", "body", "#2A2C31", lib.box((0.0, -0.75, zt + 0.35), (0.5, 0.4, 0.7)))
    m.add("dish-arm", "body", "#9AA1AC", lib.rod((0.0, -0.75, zt + 0.7), (0.0, -1.1, zt + 1.25), 0.04, 6))
    dish(m, (0.0, -1.2, zt + 1.4), (0, 1, 0.55), 1.25, 0.3, front="#EDEBE2", back="#D8D5CA", seg=32, label="big-dish")
    # Earth deck: feed horns, two towers, a tracker
    for (x, y) in ((-0.6, 0.6), (-0.2, 0.75), (0.6, 0.55)):
        m.add("horn-post", "body", "#B8862E", lib.rod((x, y, zt + 0.006), (x, y, zt + 0.35), 0.03, 6))
        m.add("horn", "body", "#B8862E", lib.frustum((x, y, zt + 0.35), (x, y, zt + 0.55), 0.05, 0.1, 10))
    m.add("deck-box", "body", "#E9EBEE", lib.box((0.55, 0.0, zt + 0.12), (0.35, 0.3, 0.24)))
    m.add("tracker", "body", "#2A2C31", lib.box((-0.55, -0.1, zt + 0.08), (0.14, 0.14, 0.16)))
    # aft: the apogee engine and a ring
    m.add("aft-ring", "body", "#9AA1AC", lib.torus((0, 0, -sz / 2 - 0.03), (0, 0, 1), 0.55, 0.025, 28, 4))
    m.add("engine", "body", "#3A3F48", lib.frustum((0, 0, -sz / 2), (0, 0, -sz / 2 - 0.35), 0.08, 0.22, 14, caps=False))
    if wings:
        yk = 0.9
        for s in (-1, 1):
            m.add("drive", "body", "#8F97A3", lib.box((s * (sx / 2 + 0.06), 0, 0), (0.1, 0.3, 0.3)))
            for k in (-1, 1):
                m.add("yoke", "body", "#B8862E", lib.rod((s * (sx / 2 + 0.11), 0, 0), (s * (sx / 2 + yk), 0, k * 0.85), 0.025, 6))
            m.add("yoke-bar", "body", "#B8862E", lib.rod((s * (sx / 2 + yk), 0, -0.87), (s * (sx / 2 + yk), 0, 0.87), 0.025, 6))
        side_panels(m, (sx + 2 * (yk + 0.02), sy, sz), 1.75, 2.0, n=2, cells=(10, 11), cell="#1E2530", frame="#B8862E")
    return palette(m, {**COMMON_FOLDS, (None, "#D8D5CA"): "#C3C9D0", (None, "#2A2D33"): "#2A2C31", (None, "#3A3F48"): "#2A2C31"})
