"""Thuraya 4-NGS (NORAD 62483, 2025), Space42's L-band mobile communications satellite, built by Airbus on its Eurostar Neo platform with a
12 m reflector by L3Harris, built in models/big-8 (2026-12-22) to Airbus's rendering of the craft (published with the press), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: Airbus and Space42: Eurostar Neo, a 12 m L-band reflector. GCAT S62483: 5 000 kg, Length 8.0 m,
Diameter 3.0 m, Span 40.0 m, bus 'Eurostar NEO', shape 'Box + 2 Pan'.
WHAT THE PICTURE SHOWS: a box in gold blanket with a white band and white radiator edges, a gold Earth deck with a feed cluster and small
antennas; the large orange mesh reflector on a long boom off one side, opening toward the Earth, with its ribs standing past the rim; on each
side a long bare boom out to a wing of three square panels of dark cells.
WHAT IS OURS (ESTIMATED): the box's sizes within GCAT's envelope, the boom's path and the reflector's tilt, the panels' size from GCAT's span,
the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "thuraya-4"
G, GS = "#C9A23A", "#7A5E22"
MESH, MESH_B, RIB = "#C8783A", "#9A5A2A", "#E6E9EE"


def build(wings=True):
    m = Model(FILE_ID)
    S = (2.6, 3.0, 4.0)
    sx, sy, sz = S
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (sx - 0.14, sy - 0.14, sz - 0.14)))
    quilt(m, S, "yYzZ", G, GS, cushion=0.7, crinkle=0.02, seed=4, label="gold-mli")
    # north and south walls: white radiators with a gold band at the top and bottom
    for s in (-1, 1):
        el, st = flush_field((s * (sx / 2 + 0.006), 0, 0), (0, 1, 0), (0, 0, 1), sy, sz, 6, 10, margin=0.03, gap=0.014)
        m.add("radiator-tiles", "body", "#E9EBEE", el)
        m.add("radiator-seams", "body", "#9AA1AC", st)
        for (y, z) in ((1.2, 1.7), (-1.2, 1.7), (1.2, -1.7), (-1.2, -1.7)):
            pod(m, (s * (sx / 2 + 0.05), y, z), (s, 0, 0), w=0.08)
    m.add("white-band", "body", "#E9EBEE", lib.box((0, 0, -sz / 2 + 0.35), (sx + 0.04, sy + 0.04, 0.3)))
    # Earth deck: a feed cluster under the reflector's line of sight, two small dishes, omni and trackers
    zt = sz / 2 + 0.006
    m.add("feed-deck", "body", "#E9EBEE", lib.box((0, 0.5, zt + 0.15), (1.2, 1.2, 0.3)))
    for i in range(4):
        for j in range(4):
            x, y = -0.42 + 0.28 * i, 0.08 + 0.28 * j
            m.add("feed-cup", "body", "#B8862E", lib.frustum((x, y, zt + 0.3), (x, y, zt + 0.5), 0.07, 0.11, 10))
    for (x, y) in ((-0.8, -0.9), (0.8, -0.9)):
        m.add("dish-post", "body", "#9AA1AC", lib.rod((x, y, zt), (x, y, zt + 0.45), 0.03, 6))
        dish(m, (x, y, zt + 0.6), (0, 0, 1), 0.35, 0.09, front="#E9EBEE", back="#B9BEC6", seg=18, label="small-dish")
    m.add("omni", "body", "#E9EBEE", lib.frustum((0.9, 1.2, zt), (0.9, 1.2, zt + 0.4), 0.03, 0.07, 8))
    m.add("tracker", "body", "#2A2C31", lib.box((-0.9, 1.2, zt + 0.08), (0.16, 0.16, 0.16)))
    # the 12 m mesh reflector: a boom off the east wall's top, the reflector opening toward the Earth and back at the feeds, ribs past the rim
    hub = V((0.0, sy / 2 + 7.0, sz / 2 + 2.6))
    m.add("boom", "body", "#E6E9EE", lib.rod((0.0, sy / 2, sz / 2 - 0.3), (0.0, sy / 2 + 2.5, sz / 2 + 1.2), 0.06, 8))
    m.add("boom", "body", "#E6E9EE", lib.rod((0.0, sy / 2 + 2.5, sz / 2 + 1.2), tuple(hub + V((0, -0.9, -0.6))), 0.06, 8))
    m.add("hinge", "body", "#8F97A3", lib.box((0.0, sy / 2 + 2.5, sz / 2 + 1.2), (0.2, 0.2, 0.2)))
    ax = unit(V((0, -0.55, 1.0)))
    dish(m, tuple(hub), tuple(ax), 6.0, 1.3, front=MESH, back=MESH_B, seg=24, label="reflector")
    u = unit(np.cross(ax, V((1, 0, 0))))
    w_ = np.cross(ax, u)
    for k in range(24):
        a = 2 * math.pi * k / 24
        d = math.cos(a) * u + math.sin(a) * w_
        root = hub - ax * 1.36
        tip = hub - ax * 0.05 + d * 6.7
        m.add("rib", "body", RIB, lib.rod(tuple(root + d * 0.3), tuple(tip), 0.02, 4))
    m.add("hub", "body", "#8F97A3", lib.frustum(tuple(hub - ax * 1.55), tuple(hub - ax * 1.3), 0.35, 0.3, 12))
    # aft: the electric thrusters on two arms
    for s in (-1, 1):
        m.add("thruster-arm", "body", "#9AA1AC", lib.rod((s * 0.6, -sy / 2, -sz / 2 + 0.2), (s * 0.9, -sy / 2 - 0.6, -sz / 2 - 0.2), 0.04, 6))
        m.add("thruster", "body", "#3A3F48", lib.frustum((s * 0.9, -sy / 2 - 0.6, -sz / 2 - 0.2), (s * 0.9, -sy / 2 - 0.75, -sz / 2 - 0.35), 0.1, 0.13, 10))
    whip(m, (0.0, -1.0, -sz / 2), (0.0, -1.0, -sz / 2 - 0.6), r=0.006)
    if wings:
        bl = 6.0
        for s in (-1, 1):
            m.add("drive", "body", "#8F97A3", lib.box((s * (sx / 2 + 0.08), 0, 0), (0.14, 0.4, 0.4)))
            m.add("wing-boom", "body", "#E6E9EE", lib.rod((s * (sx / 2 + 0.15), 0, 0), (s * (sx / 2 + bl), 0, 0), 0.05, 8))
            m.add("boom-yoke", "body", "#E6E9EE", lib.rod((s * (sx / 2 + bl), 0, -1.6), (s * (sx / 2 + bl), 0, 1.6), 0.04, 6))
        side_panels(m, (sx + 2 * (bl + 0.03), sy, sz), 4.1, 3.4, n=3, cells=(12, 10), cell="#1E2530", frame="#9AA1AC")
    return palette(m, {**COMMON_FOLDS})
