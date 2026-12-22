"""EOS-05 (GISAT-1A, ISRO modified I-2K, 2026): India's geostationary imaging satellite, routed by catalogue number from site/js/data/familyroutes.js, drawn in
models/highorbit-7 (2026-12-22) TO THE MAKER'S PUBLISHED DRAWING.

Metres, the app's axes: +Z the Earth deck (the telescope's side), +X the wing axis, +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: Wikipedia (GEO Imaging Satellite; EOS-05): a 700 mm Ritchey-Chretien telescope on the design of Cartosat-2A's, on a modified
I-2K bus, about 2 300 kg. ISRO (GSAT-6 page): the I-2K's overall size 2.1 x 2.5 x 4.1 m.
THE PICTURES, LOOKED AT ONLY (nothing of them is in the file): ISRO's drawing of GISAT-1 in its deployed configuration and its clean-room photograph (Wikimedia
Commons, File:I-2K based GISAT-1 spacecraft in deployed configuration..png and File:GISAT-1 spacecraft in the cleanroom before encapsulation.jpg). They show: a
gold box, the telescope as a BLACK BARREL with a PALE BAFFLE TUBE out of one face, a radiator box beside it, a top deck with sensors, and ONE WING of three
panels. The drawing's flat CAD colours (a pale-blue deck, magenta spheres, a copper box) are not hardware colours, so they are drawn as the
flight hardware would be: the deck in gold blanket like the walls, the spheres as silver sensor heads, the box as a white radiator.
WHAT IS OURS (ESTIMATED): the box's 2.0 x 2.2 x 2.4 m, the barrel's 1.0 m and the baffle's 0.95 m by 1.2 m, the single wing's 2.0 m panels.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "eos-05"
SX, SY, SZ = 2.0, 2.2, 2.4
P = {"id": FILE_ID, "box": (SX, SY, SZ), "wall": "#D6C04A", "tape": "#A8902E", "deck": "#C9A93E", "aft": "#D6C04A",
     "rad_tiles": (3, 4), "crinkle": 0.03}


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf = SZ / 2
    m.add("telescope-mount", "body", GREY, lib.frustum((0.1, 0.0, zf + 0.002), (0.1, 0.0, zf + 0.15), 0.6, 0.55, 20, caps=False))
    m.add("telescope", "body", BLACK, lib.frustum((0.1, 0.0, zf + 0.15), (0.1, 0.0, zf + 1.15), 0.52, 0.52, 24))
    m.add("telescope-ring", "body", SILVER_D, lib.torus((0.1, 0.0, zf + 1.15), (0, 0, 1), 0.52, 0.03, 24, 5))
    m.add("baffle", "body", "#C8A27A", lib.frustum((0.1, 0.0, zf + 1.18), (0.1, 0.0, zf + 2.35), 0.47, 0.47, 24, caps=False))
    m.add("baffle-lip", "body", "#A9845E", lib.torus((0.1, 0.0, zf + 2.35), (0, 0, 1), 0.48, 0.04, 24, 5))
    m.add("baffle-in", "body", BLACK, lib.disc((0.1, 0.0, zf + 1.17), (0, 0, 1), 0.45, 24))
    m.add("radiator-box", "foil", "#D5DAE1", lib.box((-0.55, 0.75, zf + 0.35), (0.6, 0.5, 0.7), crinkle=0.015, seed=3, div=0.2, faces="xXyYZ"))
    for y in (-0.6, -0.2):
        m.add("sensor-sphere", "body", "#C9CDD3", lib.sphere((0.75, y - 0.3, zf + 0.2), 0.16, 12, 8))
    omni(m, (0.8, 0.9, zf), (0, 0, 1), 0.4)
    aft(m, {"box": (SX, SY, SZ), "ring": 0.6})
    if wings:
        # one wing only, on the -X side, as the drawing shows
        gap, th, pl, pw = 0.06, 0.03, 2.0, 1.7
        x0 = -(SX / 2 + 0.06)
        m.add("sada", "body", GREY, lib.frustum((x0, 0, -0.3), (x0 - 0.3, 0, -0.3), 0.13, 0.13, 12))
        for k in (-1, 1):
            m.add("yoke", "body", SILVER_D, lib.rod((x0 - 0.3, 0, -0.3 + k * 0.05), (x0 - 1.0, 0, -0.3 + k * pw * 0.36), 0.025, 6))
        xs = x0 - 1.0
        for i in range(3):
            xc = xs - pl / 2
            m.add("panel-back", "body", BLACK, lib.box((xc, 0, -0.3), (pl, th, pw), faces="xXyzZ"))
            el, st = flush_field((xc, th / 2, -0.3), (0, 0, 1), (1, 0, 0), pw, pl, 4, 5, margin=0.03, gap=0.02)
            m.add("cells", "solar-panel", "#1D2A8A", el)
            m.add("cell-frame", "body", SILVER_D, st)
            xs -= pl + gap
    return palette(m, {**COMMON_FOLDS})
