"""WT 1B (CelesTrak's name; Zhongdian wangtong 1B, 'Tianxiang 2'; smallsat batch, 22 Dec 2026): the second of the two 'Tianxiang' Ka-band
communications test satellites of CETC (China Electronics Technology Group) for its space-ground integrated information network ('Tiandi'),
launched 5 Jun 2019 on the first sea launch of a Long March 11 (CZ-11H) from the Yellow Sea with Bufeng-1A/B (NORAD 44316, 2019-032G),
on the part library of tools/stage-builder/lib.py. 'WT' is wangtong, 'network-communication'; it is not a Tianqi (that launch's Tianqi
Xingzuo 1-02 is a separate 6U cube).

ILLUSTRATIVE FORM, NOT PHOTO-MATCHED. No photograph, render or drawing of the Tianxiang test satellites was found that may be looked at
(Wikipedia and Commons carry none; the press reports found, Space.com and Spaceflight Now of 5 Jun 2019, show the launch only). So this is an
honest form from published numbers and the mission.
NAME (for the label): 'a box-shaped communications test microsatellite'.
Sizes and facts: GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026): 'Tianxiang 2 / Zhongdian wangtong 1B', 65 kg, length 1.0 m, diameter 1.0 m,
span 1.0 m, 'Box', owner and maker DKJ (CETC), bus 'Tiandi' (GCAT tags it 2019-032G, as CelesTrak does). Two Ka-band communications test
satellites for CETC: Space.com, 'China Gains New Flexible Launch Capabilities With First Sea Launch' (5 Jun 2019, read 22 Dec 2026).
WHAT IS OURS (all of the shape): the size (GCAT's three 1.0 m figures read as round placeholders: a 65 kg box is drawn at 0.60 x 0.55 x 0.60 m),
body-mounted cells on three side faces and gold foil with a radiator on the fourth, the Ka-band hardware (a flat phased-array tile panel and a
small steerable dish on the Earth face), the inter-satellite patch and TT&C whips, every size and colour.
Metres, the app's axes: Earth face +Z, cells +Y (and +/-X).
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
import cn_kit as K  # noqa: E402

FILE = "wt-1b"
KIND = "illustrative"
NAME = "a box-shaped communications test microsatellite"

SIZE = (0.60, 0.55, 0.60)
TILE = "#C9CCD0"        # phased-array tiles
TILE_GAP = "#4A5058"


def build():
    m = Model("wt-1b")
    sx, sy, sz = SIZE
    for key in "xXY":
        K.cells_on(m, SIZE, key, 0.07, 0.025)
    # -Y: gold foil round a white radiator, one plane (as microform.box_body)
    c, u, v, su, sv = K.face_frame(SIZE, "y")
    rw, rh = su * 0.62, sv * 0.62
    m.add("radiator", "body", K.WHITE, lib.grid(c, u, v, rw, rh))
    for (a, b, w, h) in (((su + rw) / 4, 0, (su - rw) / 2, sv), (-(su + rw) / 4, 0, (su - rw) / 2, sv),
                         (0, (sv + rh) / 4, rw, (sv - rh) / 2), (0, -(sv + rh) / 4, rw, (sv - rh) / 2)):
        m.add("foil", "foil", K.GOLD, lib.grid(c + u * a + v * b, u, v, w, h, 3, 3, crinkle=0.004, seed=int(a * 50 + b * 70) % 9))
    K.plain_faces(m, SIZE, "zZ", K.ALU)
    K.rails(m, SIZE, 0.016)
    # Earth face: the Ka phased array (a 4 x 4 tile panel, flush tiles) on a 20 mm plinth, a small dish on a gimbal, a GNSS patch
    zt = sz / 2
    m.add("array-plinth", "body", K.DARK, lib.box((-0.1, 0, zt + 0.01), (0.30, 0.30, 0.02), faces="xXyY"))
    cm, gm = lib.tiled_face((-0.1, 0, zt + 0.02), (1, 0, 0), (0, 1, 0), 0.30, 0.30, (4, 4), 0.008, 0.012)
    m.add("array-tiles", "body", TILE, cm)
    m.add("array-gaps", "body", TILE_GAP, gm)
    m.add("gimbal", "body", K.ALU, lib.frustum((0.19, 0.12, zt), (0.19, 0.12, zt + 0.07), 0.03, 0.025, 12))
    m.add("dish", "body", K.WHITE, lib.dome((0.19, 0.12, zt + 0.07), 0.09, axis=(0.3, 0, -1), nlat=4, nlon=20, height=0.03))
    m.add("feed", "body", K.ALU, lib.rod((0.19, 0.12, zt + 0.075), (0.21, 0.12, zt + 0.15), 0.006, 6))
    K.patch(m, (0.19, -0.16, zt), (0, 0, 1), 0.07)
    # zenith: separation ring, the inter-satellite patch, a star tracker, two TT&C whips
    K.sep_ring(m, -sz / 2, 0.16, h=0.025)
    K.patch(m, (0.2, 0.17, -sz / 2), (0, 0, -1), 0.08)
    K.tracker(m, (-0.2, 0.17, -sz / 2), (0.2, 0, -1), 0.025, 0.05)
    for s in (-1, 1):
        K.whip(m, (s * (sx / 2 - 0.04), -sy / 2 + 0.04, -sz / 2), (s * 0.3, -0.3, -1), 0.3)
    return m
