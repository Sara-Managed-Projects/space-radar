"""ASNARO-2 (NORAD 43152, 2018), NEC's small X-band radar satellite on its NEXTAR-300L bus, built in models/big-5 (2026-12-22) to the
photographs of NEC's scale model at JA2024 on Wikimedia Commons (three views by Hunini, CC BY-SA 4.0), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck (the reflector's hollow), +X the wing axis, -Z the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: NEC and JAXA: about 570 kg, an X-band SAR with a deployable reflector, NEXTAR-300L bus.
GCAT S43152: 570 kg, Length 3.5 m, Diameter 2.5 m, Span 3.5 m, shape 'Cyl+2 pan + dish'.
WHAT THE PICTURES SHOW: two boxes in gold blanket end to end, each side with a large grey radiator and small fittings; on one end a long
oval reflector curved like a trough, with its feed on a short tube in front of it; on the other end two wings of three square panels of
dark cells in gold frames.
WHAT IS OURS (ESTIMATED): the boxes' sizes within GCAT's envelope, the reflector's depth and stand, the feed's tube, the panels' size, the
small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "asnaro-2"
G, GS = "#C9A23A", "#7A5E22"


def build(wings=True):
    m = Model(FILE_ID)
    S = (0.95, 0.95, 0.88)
    for k, zc in enumerate((-0.45, 0.45)):
        c = (0.0, 0.0, zc)
        m.add("core", "body", BLACK, lib.box(c, (S[0] - 0.12, S[1] - 0.12, S[2] - 0.12)))
        quilt(m, S, "xXyY", G, GS, cushion=0.32, crinkle=0.014, seed=3 + k, c=c, label="mli")
        for s in (-1, 1):
            el, st = flush_field((0.0, s * (S[1] / 2 + 0.008), zc), (1, 0, 0), (0, 0, 1), 0.62, 0.56, 2, 2, margin=0.01, gap=0.012)
            m.add("radiator", "body", "#9EA4AD", el)
            m.add("radiator-frame", "body", "#B9BEC6", st)
        m.add("fitting", "foil", G, lib.box((0.3, -S[1] / 2 - 0.03, zc + 0.3), (0.1, 0.06, 0.1), crinkle=0.004, seed=k))
    m.add("joint-ring", "body", "#8F97A3", lib.box((0, 0, 0), (0.97, 0.97, 0.03)))
    m.add("top-deck", "body", "#8F97A3", lib.box((0, 0, 0.9 + 0.006), (0.95, 0.95, 0.012)))
    m.add("aft-deck", "body", "#8F97A3", lib.box((0, 0, -0.9 - 0.006), (0.95, 0.95, 0.012)))
    # the reflector: an oval trough on a stand on the Earth end, the feed on its tube in front
    m.add("stand", "body", "#9AA1AC", lib.frustum((0, 0, 0.912), (0, 0, 1.05), 0.16, 0.1, 12))
    for (x, y) in ((0.3, 0.3), (-0.3, 0.3), (0.3, -0.3), (-0.3, -0.3)):
        m.add("stand-strut", "body", "#9AA1AC", lib.rod((x, y, 0.912), (x * 0.6, y * 1.4, 1.0), 0.018, 6))
    dish(m, (0.0, 0.0, 1.32), (0, 0, 1), 0.62, 0.3, oval=2.2, up=(0, 1, 0), front="#E9EBEE", back="#B9BEC6", seg=32, label="reflector")
    m.add("feed-tube", "body", "#E9EBEE", lib.frustum((0.0, -0.2, 1.06), (0.0, -0.05, 1.75), 0.05, 0.05, 12))
    m.add("feed-arm", "body", "#E9EBEE", lib.box((0.0, -0.02, 1.8), (0.1, 0.16, 0.12)))
    m.add("feed", "body", "#D8DCE1", lib.frustum((0.0, 0.0, 1.86), (0.0, 0.0, 1.9), 0.13, 0.13, 20))
    # the aft end: star trackers, thruster pods, a whip and the X-band antenna
    for (x, y) in ((0.28, 0.3), (-0.28, 0.3)):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, y, -0.96), (0.09, 0.09, 0.1)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, y, -1.01), (x, y, -1.1), 0.03, 0.05, 10, caps=False))
    for (x, y) in ((0.3, -0.3), (-0.3, -0.3)):
        pod(m, (x, y, -0.957), (0, 0, -1), w=0.08)
    m.add("x-band", "body", "#E9EBEE", lib.frustum((0.0, -0.1, -0.912), (0.0, -0.1, -1.02), 0.07, 0.04, 10))
    whip(m, (0.4, -0.42, -0.912), (0.4, -0.42, -1.4), r=0.005)
    if wings:
        for s in (-1, 1):
            m.add("drive", "body", "#8F97A3", lib.box((s * 0.52, 0.0, -0.72), (0.09, 0.16, 0.16)))
            wing(m, (s * 0.565, 0.0, -0.72), (s, 0, 0), (0, 0, -1), 3, 0.62, 0.62, cells=(5, 5), cell="#1E2530", frame="#B8862E", yoke=0.12)
    return palette(m, {**COMMON_FOLDS})
