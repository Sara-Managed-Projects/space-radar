"""ASNARO (ASNARO-1, NORAD 40298, 2014), NEC's small high-resolution optical satellite on its NEXTAR-300L bus, built in models/big-6
(2026-12-22) to NEC's own renderings of the craft and of the NEXTAR bus with its optical sensor (NEC's company sheet on JAXA's
aerospacebiz site, nec.pdf, page 3), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck (the telescope's mouth), +X the wing axis, -Z the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: NEC: about 500 kg, a NEXTAR-300L bus with an optical sensor of under 0.5 m resolution. GCAT
S40298: 495 kg, Length 3.5 m, Diameter 2.5 m, Span 3.5 m, bus 'Nextar-300L', shape 'Cyl+2 pan'.
WHAT THE PICTURES SHOW: the NEXTAR bus, a box in gold blanket with dark radiator windows, and on it the optical sensor, a gold tube with
a deck and a small dish; the telescope's mouth with a dark ring at the far end; two wings of two by two panels of dark cells on the
bus's other end.
WHAT IS OURS (ESTIMATED): the bus's and sensor's sizes within GCAT's envelope, the mouth's ring, the dish's arm, the panels' size, the
small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "asnaro-1"
G, GS = "#C9A23A", "#7A5E22"


def build(wings=True):
    m = Model(FILE_ID)
    # the bus
    S = (0.95, 0.95, 0.95)
    c = (0, 0, -0.6)
    m.add("core", "body", BLACK, lib.box(c, (S[0] - 0.1, S[1] - 0.1, S[2] - 0.1)))
    quilt(m, S, "xXyY", G, GS, cushion=0.3, crinkle=0.014, seed=4, c=c, label="mli")
    for s in (-1, 1):
        el, st = flush_field((0.0, s * (S[1] / 2 + 0.022), c[2] - 0.1), (1, 0, 0), (0, 0, 1), 0.5, 0.45, 1, 1, margin=0.01, gap=0.01)
        m.add("radiator", "body", "#24272E", el)
        m.add("radiator-frame", "foil", "#B8862E", st)
    m.add("aft-deck", "body", "#8F97A3", lib.box((0, 0, c[2] - S[2] / 2 - 0.006), (S[0], S[1], 0.012)))
    m.add("mid-deck", "body", "#8F97A3", lib.box((0, 0, c[2] + S[2] / 2 + 0.006), (S[0] + 0.02, S[1] + 0.02, 0.012)))
    # the optical sensor: a gold tube with a deck, the mouth's ring, a small dish
    z0 = c[2] + S[2] / 2 + 0.012
    m.add("sensor-tube", "foil", G, lib.frustum((0, 0, z0), (0, 0, z0 + 1.1), 0.36, 0.36, 20, caps=False))
    for z in (0.3, 0.7):
        m.add("sensor-seam", "foil", GS, lib.torus((0, 0, z0 + z), (0, 0, 1), 0.365, 0.01, 20, 4))
    m.add("sensor-deck", "body", "#8F97A3", lib.box((0, 0, z0 + 0.55), (0.82, 0.82, 0.03)))
    m.add("mouth-ring", "body", "#2A2C31", lib.torus((0, 0, z0 + 1.1), (0, 0, 1), 0.36, 0.05, 20, 6))
    m.add("mouth", "body", "#16181D", lib.disc((0, 0, z0 + 0.95), (0, 0, 1), 0.36, 20))
    m.add("dish-arm", "body", "#9AA1AC", lib.rod((0.3, -0.3, z0 + 0.57), (0.5, -0.5, z0 + 0.9), 0.015, 6))
    dish(m, (0.5, -0.5, z0 + 0.92), (0.3, -0.3, 1), 0.2, 0.06, front="#C9A23A", back="#8F97A3", seg=16, label="x-dish")
    for (x, y) in ((-0.3, 0.3), (0.32, 0.3)):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, y, z0 + 0.61), (0.08, 0.08, 0.08)))
    for (x, y) in ((0.3, 0.3), (-0.3, -0.3)):
        pod(m, (x, y, c[2] - S[2] / 2 - 0.05), (0, 0, -1), w=0.07)
    whip(m, (0.0, 0.4, c[2] - S[2] / 2 - 0.012), (0.0, 0.4, c[2] - S[2] / 2 - 0.45), r=0.004)
    if wings:
        for s in (-1, 1):
            m.add("drive", "body", "#8F97A3", lib.box((s * 0.52, 0.0, -0.95), (0.09, 0.5, 0.12)))
            for dy in (-0.34, 0.34):
                wing(m, (s * 0.565, dy, -0.95), (s, 0, 0), (0, 0, -1), 2, 0.66, 0.66, cells=(5, 5), cell="#1E2530", frame="#9AA1AC", yoke=0.1)
    return palette(m, {**COMMON_FOLDS})
