"""Arase (JAXA/ISAS's Exploration of energization and Radiation in Geospace, ERG, 2016-080A, NORAD 41896): a photo-matched build, routed by
catalogue number from site/js/data/familyroutes.js (models/highorbit-6, 2026-12-22).

Metres, the app's axes: the spin axis is +Z (the sunward end).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0): length 1.7 m, diameter 1.5 m, span 30 m, 350 kg, bus 'SPRINT-B',
shape 'Box+4 pan+6 ant'. Wikipedia (Arase (satellite)): about 350 kg, about 1.5 x 1.5 x 2.7 m at launch.
PICTURES, LOOKED AT ONLY (nothing of them is in the file): ISAS/JAXA's rendering of Arase in orbit (Wikimedia Commons, File:Arase_ISAS.png):
a black-blanketed box spinning about its sunward axis, a round plate with radial ribs on the sunward end, four paddles of two panels each on
two-strut arms in a cross, their cells facing the Sun, a lattice magnetometer mast and a search-coil mast, wire antennas in the spin plane.
WHAT IS OURS (ESTIMATED): the paddles' 0.75 x 0.55 m panels and their arms, the masts' 5 m, the sensor boxes. The wire antennas are drawn
15 m each (GCAT's 30 m span) and thinner than a pixel at most sizes.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scifam import *  # noqa: F401,F403,E402

FILE_ID = "arase"


def build(wings=True):
    m = sci_model(FILE_ID)
    sx, sy, sz = 1.5, 1.5, 1.7
    m.add("body", "foil", BLANKET_BLACK, lib.box((0, 0, 0), (sx, sy, sz), crinkle=0.025, seed=3, div=0.3))
    zt = sz / 2
    # the sunward plate: a ribbed disc on a short collar
    m.add("sun-collar", "body", GREY, lib.frustum((0, 0, zt - 0.02), (0, 0, zt + 0.08), 0.62, 0.62, 24, caps=False))
    m.add("sun-plate", "body", SILVER_FOIL, lib.disc((0, 0, zt + 0.08), (0, 0, 1), 0.66, 24))
    for k in range(8):
        a = math.pi * k / 4
        m.add("sun-rib", "body", GREY, lib.rod((0.1 * math.cos(a), 0.1 * math.sin(a), zt + 0.1), (0.62 * math.cos(a), 0.62 * math.sin(a), zt + 0.1), 0.018, 4))
    m.add("sun-hub", "body", GREY, lib.frustum((0, 0, zt + 0.07), (0, 0, zt + 0.16), 0.12, 0.1, 12))
    # four paddles of two panels in a cross, cells sunward (+Z)
    zp = zt - 0.25
    for k in range(4):
        a = math.pi / 2 * k
        u = np.array((math.cos(a), math.sin(a), 0.0))
        v = np.array((-math.sin(a), math.cos(a), 0.0))
        e = 0.75
        for sv in (-1, 1):
            mast(m, tuple(u * (e - 0.02) + v * sv * 0.35 + np.array((0, 0, zp))), tuple(u * (e + 0.55) + v * sv * 0.18 + np.array((0, 0, zp))), 0.02, label="paddle-strut")
        rr = e + 0.55
        for i in range(2):
            cc = u * (rr + 0.375 + i * 0.8) + np.array((0, 0, zp))
            m.add("panel-back", "body", BLACK, lib.box(tuple(cc), (0.75, 0.55, 0.03), R=rot_z(a), faces="xXyYz"))
            el, st = flush_field(tuple(cc + np.array((0, 0, 0.015))), tuple(u), tuple(v), 0.75, 0.55, 3, 2, margin=0.03, gap=0.02)
            m.add("cells", "solar-panel", CELL, el)
            m.add("cell-frame", "body", SILVER_D, st)
        mast(m, tuple(u * (rr + 0.75) + np.array((0, 0, zp))), tuple(u * (rr + 0.8) + np.array((0, 0, zp))), 0.02, label="paddle-hinge")
    # the lattice magnetometer mast and the search-coil mast, on the diagonals
    d1 = np.array((math.cos(math.pi / 4), math.sin(math.pi / 4), 0.0))
    z0 = np.array((0, 0, -0.2))
    truss(m, tuple(d1 * 0.95 + z0), tuple(d1 * 5.6 + z0), w=0.12, bay=0.35, r=0.008, label="mgf-mast")
    m.add("mgf-sensor", "body", WHITE, lib.box(tuple(d1 * 5.7 + z0), (0.14, 0.14, 0.14)))
    tipped_mast(m, tuple(-d1 * 0.95 + z0), tuple(-d1 * 5.6 + z0), 0.025, 0.06, label="search-coil-mast")
    # four wire antennas in the spin plane, between the paddles and the masts, 15 m each
    for k, ang in enumerate((3 * math.pi / 8, 7 * math.pi / 8, 11 * math.pi / 8, 15 * math.pi / 8)):
        d = np.array((math.cos(ang), math.sin(ang), 0.0))
        m.add("wire-antenna", "body", WHITE, lib.rod(tuple(d * 0.9 + z0 * 0.5), tuple(d * 15.0 + z0 * 0.5), 0.006, 4))
        m.add("wire-deployer", "body", GREY, lib.box(tuple(d * 0.8 + z0 * 0.5), (0.12, 0.12, 0.12), R=rot_z(ang)))
    # particle sensors on the walls: boxes proud of the blanket
    for k, (n, uu, c, w, hh, col) in enumerate((((1, 0, 0), (0, 1, 0), (0.75, 0.3, 0.2), 0.35, 0.3, SILVER_FOIL), ((0, 1, 0), (1, 0, 0), (-0.3, 0.75, -0.3), 0.3, 0.35, GOLD),
                                                 ((-1, 0, 0), (0, 1, 0), (-0.75, -0.2, 0.1), 0.4, 0.3, SILVER_FOIL), ((0, -1, 0), (1, 0, 0), (0.25, -0.75, -0.4), 0.3, 0.3, GREY))):
        pad(m, c, n, uu, w, hh, 0.18, col, "particle-sensor", crinkle=0.006, seed=k)
    return finish(m)
