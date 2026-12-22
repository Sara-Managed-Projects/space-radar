"""The Arab Satellite 813 (NORAD 66994, 2025), the hyperspectral Earth-observing satellite of the Arab states led by the UAE Space Agency,
with the UAE University's National Space Science and Technology Center, built in models/big-7 (2026-12-22) to the NSSTC's exploded drawing of
the craft on its 813 page, LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck, +X and +Y across.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S66994: 260 kg, Length 1.0 m, Diameter 1.0 m, Span 6.0 m (all flagged uncertain), shape 'Box+ pan?'.
WHAT THE PICTURE SHOWS: a box of grey walls, one carrying cells and one a ribbed frame, over its equipment; on its Earth deck the payload: a
dark camera block with a blue rounded lens housing, a pale louvred radiator standing over it, and a gold blanket hood round three sides.
The drawing shows no deployed wings; GCAT's 6 m span is flagged uncertain, so the panels here are the body's.
WHAT IS OURS (ESTIMATED): the sizes within GCAT's envelope, the second wall of cells, the aft end's parts, the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "arab-satellite-813"
G, GS = "#C9A23A", "#7A5E22"
WALL = "#B9BEC6"


def build(wings=True):
    m = Model(FILE_ID)
    S = (0.95, 0.95, 0.75)
    sx, sy, sz = S
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (sx - 0.06, sy - 0.06, sz - 0.06)))
    panelled(m, S, "xX", WALL, tile=0.32, label="walls")
    for s in (-1, 1):
        el, st = flush_field((0, s * (sy / 2 + 0.006), 0), (1, 0, 0), (0, 0, 1), sx, sz, 8, 6, margin=0.03, gap=0.012)
        m.add("wall-cells", "solar-panel", "#22408A", el)
        m.add("wall-frame", "body", "#8F97A3", st)
    # the ribbed frame on the +X wall
    for z in (-0.2, 0.0, 0.2):
        m.add("rib", "body", "#6C737E", lib.box((sx / 2 + 0.02, 0, z), (0.02, sy - 0.2, 0.03)))
    for y in (-0.3, 0.0, 0.3):
        m.add("rib", "body", "#6C737E", lib.box((sx / 2 + 0.025, y, 0), (0.02, 0.03, sz - 0.15)))
    for (x, y) in ((sx / 2 + 0.012, sy / 2 + 0.012), (-sx / 2 - 0.012, sy / 2 + 0.012), (sx / 2 + 0.012, -sy / 2 - 0.012), (-sx / 2 - 0.012, -sy / 2 - 0.012)):
        m.add("corner-rail", "body", "#8F97A3", lib.box((x, y, 0), (0.024, 0.024, sz)))
    zt = sz / 2
    m.add("earth-deck", "body", "#E9EBEE", lib.box((0, 0, zt + 0.006), (sx, sy, 0.012)))
    m.add("aft-deck", "body", "#8F97A3", lib.box((0, 0, -zt - 0.006), (sx, sy, 0.012)))
    # the payload: camera block, blue lens housing, louvred radiator, gold hood on three sides
    zp = zt + 0.012
    m.add("camera-block", "body", "#24272E", lib.box((0.0, -0.05, zp + 0.17), (0.5, 0.42, 0.34)))
    m.add("lens-housing", "body", "#3E6E9E", lib.frustum((0.05, -0.05, zp + 0.34), (0.05, -0.05, zp + 0.48), 0.16, 0.15, 16))
    m.add("lens", "body", "#1A1C20", lib.disc((0.05, -0.05, zp + 0.486), (0, 0, 1), 0.12, 16))
    for i in range(4):
        m.add("feet", "body", "#2A2C31", lib.box((-0.2 + 0.13 * i, -0.3, zp + 0.025), (0.05, 0.05, 0.05)))
    k0 = len(m.parts)
    m.add("radiator", "body", "#D8D0BC", lib.box((0, 0, 0), (0.36, 0.02, 0.3)))
    for i in range(5):
        m.add("louvre", "body", "#9A927E", lib.box((0, 0.016, -0.11 + 0.055 * i), (0.3, 0.012, 0.02)))
    turn(m, k0, R=lib.rot("x", -35), t=(0.0, 0.28, zp + 0.5))
    m.add("radiator-post", "body", "#8F97A3", lib.rod((0.0, 0.2, zp + 0.34), (0.0, 0.26, zp + 0.42), 0.02, 6))
    for (c, size) in (((-0.36, 0.0, zp + 0.2), (0.04, 0.8, 0.4)), ((0.36, 0.0, zp + 0.2), (0.04, 0.8, 0.4)), ((0.0, -0.38, zp + 0.2), (0.68, 0.04, 0.4))):
        m.add("hood", "foil", G, lib.box(c, size, crinkle=0.008, seed=3))
    # aft: adapter ring, thrusters, tracker, whip, an S-band patch
    m.add("adapter", "body", "#C3C9D0", lib.frustum((0, 0, -zt - 0.012), (0, 0, -zt - 0.1), 0.3, 0.3, 24, caps=False))
    for (x, y) in ((0.32, 0.32), (-0.32, -0.32)):
        pod(m, (x, y, -zt - 0.05), (0, 0, -1), w=0.06)
    m.add("star-tracker", "body", "#2A2C31", lib.box((-0.32, 0.3, -zt - 0.06), (0.09, 0.09, 0.09)))
    m.add("s-patch", "body", "#E9EBEE", lib.box((0.32, -0.3, -zt - 0.018), (0.1, 0.1, 0.012)))
    whip(m, (0.0, 0.38, -zt - 0.012), (0.0, 0.38, -zt - 0.45), r=0.004)
    return palette(m, {**COMMON_FOLDS})
