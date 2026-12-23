"""ALOS (DAICHI) (S28931, 2006-002A), JAXA's Advanced Land Observing Satellite, built in models/layers-17 (2026-12-22) from JAXA's published sizes and
its configuration drawing, and the flight-spare structure shown at Tsukuba Space Center.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (the paddle on +X, PALSAR on -X), +Y the flight direction.

WHAT IS PUBLISHED, AND USED AS THE SIZE: JAXA's ALOS brochure for H-IIA F8 ('Outline of the Advanced Land Observing Satellite', alos_e.pdf): main body
about 6.5 m x 3.5 m x 4.5 m, solar array paddle about 3 m x 22 m, about 4 tons; Wikipedia's infobox: 8.9 m x 27.4 m x 6.2 m deployed (PALSAR's
length along the flight path, the span across it, the height).
WHAT IS READ OFF A PICTURE (LOOKED AT ONLY, nothing of it is in the file): the configuration drawing in JAXA's brochure; 'Daichi satellite graph.jpg'
(Wikimedia Commons, attribution); the Tsukuba Space Center exhibit, 'JAXA advanced land observing satelite.jpg' (Polimerek, CC BY-SA 3.0) and
'ALOS だいち ＠筑波宇宙センター (5683906011).jpg' (uchi neko, CC BY 2.0): a box in crinkled gold blanket on its PRISM end and silver blanket on the other, PRISM's
black-blanketed telescope housing with its three looks on the Earth side at the front, AVNIR-2's gold box beside it, star trackers above PRISM,
the data-relay dish on a mast over the aft top, PALSAR's long dark antenna on the -X side tilted to look off-nadir, one long paddle of nine blue
panels on +X.
WHAT IS OURS (ESTIMATED): PALSAR's 8.9 x 3.1 m read as the antenna itself and its tilt (34 degrees, its usual off-nadir look), its 2 x 8 tile fields
and its hinge; the paddle as nine panels of 2.3 x 3.0 m on a 0.5 m boom (the 22 m read as the panels and the boom); PRISM's 1.8 x 2.2 x 0.9 m
housing and its three barrels, AVNIR-2's box, the dish's 0.8 m and its 0.6 m mast, which end of the box is gold and which silver (read off the stowed exhibit, standing on its aft end), and every small part.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import mast  # noqa: E402

FILE_ID = "alos"
SX, SY, SZ = 3.5, 6.5, 4.5
GOLDF = "#C9A24A"
SILVERF = "#BFC5CD"
BLACKF = "#2A2C31"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (SX - 0.2, SY - 0.2, SZ - 0.2)))
    # the blanket, as the Tsukuba exhibit wears it: crinkled gold on the front half (PRISM's end, +Y) and the front face, silver on the aft half
    # and the aft face, black on the -X side where PALSAR stows
    quilt(m, (SX, SY / 2, SZ), "XzZ", GOLDF, "#9C7A34", cushion=0.7, crinkle=0.02, seed=11, c=(0, SY / 4, 0), label="gold-blanket")
    quilt(m, (SX, SY, SZ), "Y", GOLDF, "#9C7A34", cushion=0.7, crinkle=0.02, seed=12, label="gold-front")
    quilt(m, (SX, SY / 2, SZ), "XzZ", SILVERF, "#8F97A3", cushion=0.8, crinkle=0.02, seed=13, c=(0, -SY / 4, 0), label="silver-blanket")
    quilt(m, (SX, SY, SZ), "y", SILVERF, "#8F97A3", cushion=0.8, crinkle=0.02, seed=16, label="silver-aft")
    quilt(m, (SX, SY, SZ), "x", BLACKF, "#3A3F48", cushion=0.8, crinkle=0.015, seed=14, label="black-blanket")
    # PRISM: the black housing at the front of the Earth deck, three barrels (forward, nadir, backward)
    pc = (-0.5, 2.0, SZ / 2 + 0.45)
    m.add("prism-core", "body", BLACK, lib.box(pc, (1.75, 2.15, 0.85)))
    m.add("prism", "foil", BLACKF, lib.box(pc, (1.8, 2.2, 0.9), faces="xXyYZ", crinkle=0.02, seed=21))
    for ang, y in ((-24, 2.9), (0, 2.0), (24, 1.1)):
        a = math.radians(ang)
        d = V(0, math.sin(a), math.cos(a))
        base = V(-0.5, y, SZ / 2 + 0.9)
        m.add("prism-barrel", "body", "#3A3F48", lib.frustum(tuple(base), tuple(base + d * 0.2), 0.22, 0.24, 14, caps=False))
        m.add("prism-lens", "body", "#14161B", lib.disc(tuple(base + d * 0.19), tuple(d), 0.2, 14))
    # AVNIR-2 beside it, its window to the Earth
    m.add("avnir2", "foil", GOLDF, lib.box((0.95, 2.3, SZ / 2 + 0.4), (0.9, 0.9, 0.8), crinkle=0.015, seed=22))
    m.add("avnir2-window", "body", "#14161B", lib.box((0.95, 2.3, SZ / 2 + 0.81), (0.4, 0.3, 0.02)))
    m.add("avnir2-mirror", "body", "#9AA1AC", lib.box((0.95, 2.78, SZ / 2 + 0.4), (0.5, 0.06, 0.5)))
    # star trackers on a bracket over PRISM, the GPS antennas, the thruster pods
    for x in (-1.0, -0.2):
        m.add("tracker", "body", "#2A2C31", lib.box((x, SY / 2 + 0.16, SZ / 2 - 0.2), (0.25, 0.3, 0.25)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, SY / 2 + 0.3, SZ / 2 - 0.2), (x, SY / 2 + 0.6, SZ / 2 - 0.35), 0.1, 0.16, 12, caps=False))
    for y in (-1.0, 0.4):
        omni(m, (0.6, y, -SZ / 2 - 0.01), (0, 0, -1), 0.25)
    for (x, y) in ((1.4, -3.1), (-1.4, -3.1), (1.4, 3.1), (-1.4, 3.1)):
        m.add("thruster", "body", "#5A606A", lib.frustum((x, y, SZ / 2), (x, y, SZ / 2 + 0.15), 0.03, 0.07, 10, caps=False))
    # the data-relay antenna: a dish on a mast over the aft top
    mast(m, (0.6, -2.4, -SZ / 2 - 0.01), (0.6, -2.4, -SZ / 2 - 0.6), r=0.06, col=SILVER_D)
    m.add("drts-gimbal", "foil", GOLDF, lib.box((0.6, -2.4, -SZ / 2 - 0.7), (0.35, 0.35, 0.25), crinkle=0.01, seed=23))
    odish(m, "drts-dish", (0.6, -2.8, -SZ / 2 - 0.85), (0, -1, -0.35), 0.4, 0.4, arm_from=(0.6, -2.4, -SZ / 2 - 0.75), up=(1, 0, 0), arm_col=SILVER_D)
    # PALSAR: the long antenna on the -X side, hinged at the body's lower edge and tilted to look 34 degrees off nadir
    t = math.radians(34)
    n = V(-math.sin(t), 0, math.cos(t))          # its face, to the Earth and the -X side
    w = V(-math.cos(t), 0, -math.sin(t))         # across it, out and up from the hinge
    L, W, T = 8.9, 3.1, 0.12
    hinge = V(-SX / 2 - 0.15, 0.0, SZ / 2 - 0.6)
    pcen = hinge + w * (W / 2)
    m.add("palsar-back", "body", "#4A505A", lib.grid(tuple(pcen - n * T / 2), tuple(w), tuple(V(0, 1, 0)), W, L, 2, 4))
    for s in (-1, 1):
        m.add("palsar-edge", "body", "#4A505A", lib.grid(tuple(pcen + V(0, 1, 0) * (s * L / 2)), tuple(n), tuple(w), T, W, 1, 1, both=True))
        m.add("palsar-edge", "body", "#4A505A", lib.grid(tuple(pcen + w * (s * W / 2)), tuple(V(0, 1, 0)), tuple(n), L, T, 1, 1, both=True))
    el, st = flush_field(tuple(pcen + n * T / 2), tuple(V(0, 1, 0)), tuple(w), L, W, 8, 2, margin=0.04, gap=0.05)
    m.add("palsar-tiles", "body", "#2E3238", el)
    m.add("palsar-harness", "body", "#B8913E", st)
    for y in (-3.0, 0.0, 3.0):
        m.add("palsar-arm", "body", SILVER_D, lib.rod(tuple(hinge + V(0.15, y, -0.1)), tuple(hinge + V(0, y, 0) + w * 0.9 - n * 0.08), 0.05, 6))
    m.add("palsar-hinge", "body", GREY, lib.rod(tuple(hinge + V(0, -4.0, 0)), tuple(hinge + V(0, 4.0, 0)), 0.06, 8))
    if wings:
        # the paddle: a boom from the +X face, nine panels of 2.3 x 3.0 m, cells to the sky (-Z), a white square on each as the drawing shows
        z = -0.6
        m.add("paddle-boom", "body", SILVER_D, lib.rod((SX / 2 + 0.25, 0, z), (SX / 2 + 0.6, 0, z), 0.08, 8))
        m.add("paddle-drive", "body", GREY, lib.frustum((SX / 2 + 0.01, 0, z), (SX / 2 + 0.25, 0, z), 0.22, 0.2, 12))
        for i in range(9):
            xc = SX / 2 + 0.6 + 1.15 + i * 2.33
            c = (xc, 0, z)
            m.add("panel-edge", "body", BLACK, lib.box(c, (2.3, 3.0, 0.035), faces="xXyY"))
            el, st = flush_field((xc, 0, z - 0.0175), (0, 1, 0), (1, 0, 0), 3.0, 2.3, 6, 4, margin=0.04, gap=0.02)
            m.add("cells", "solar-panel", "#27468F", el)
            m.add("cell-frame", "body", "#C3C9D0", st)
            panel_back(m, c, (0, 0, -1), (0, 1, 0), (1, 0, 0), 3.0, 2.3, 0.035, 2, 2)
            if i < 8:
                m.add("panel-hinge", "body", GREY, lib.box((xc + 1.165, 0, z), (0.04, 2.4, 0.05)))
    return palette(m, {**COMMON_FOLDS, (None, "#4A505A"): "#3A3F48", ("body", "#2A2C31"): BLACK, (None, "#14161B"): BLACK, (None, "#5A606A"): GREY,
                       (None, "#9AA1AC"): SILVER_D, (None, "#2E3238"): "#3A3F48", (None, "#D2D5D8"): "#C3C9D0"})
