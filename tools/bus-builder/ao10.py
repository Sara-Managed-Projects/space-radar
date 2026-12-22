"""AMSAT-OSCAR 10 (AMSAT's Phase 3B, 1983-058B, NORAD 14129): a photo-matched build, routed by catalogue number from
site/js/data/familyroutes.js (models/highorbit-6, 2026-12-22).

Metres, the app's axes: the spin axis is +Z (the antennas' face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0): length 1.3 m, diameter 0.4 m, span 1.3 m, 155 kg, bus 'AMSAT Phase 3',
shape 'Star'. Wikipedia (AMSAT-OSCAR 10): a star-shaped satellite.
PICTURES, LOOKED AT ONLY (nothing of them is in the file): the Phase 3 model photographed hanging in a museum (Wikimedia Commons,
File:AMSAT_OSCAR_10_Modell.jpg): three box arms at 120 degrees, solar cells on their long sides, bare aluminium ends and edges, gold Kapton
on the faces between the arms, a round plate on the antenna face with a mast carrying ring antennas, a whip at each arm's root, the gold
kick-motor case on the other face.
WHAT IS OURS (ESTIMATED): the arms' 0.36 m width, the plate's 0.3 m, the mast's 0.45 m and its rings, the whips' 0.5 m, the motor's size.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scifam import *  # noqa: F401,F403,E402

FILE_ID = "ao10"
ALU = "#C9CDD2"


def build(wings=True):
    m = sci_model(FILE_ID)
    h, w, R = 0.4, 0.36, 0.65
    # the gold Kapton between the arms: a three-sided hub, its corners between the arms, 3 cm short of the arms' faces
    m.add("hub", "foil", GOLD, lib.prism((0, 0, -h / 2 + 0.03), (0, 0, 1), 3, 0.5, h - 0.06, start=(0, 1, 0)))
    for k in range(3):
        a = math.radians(90 + 120 * k)
        u = np.array((math.cos(a), math.sin(a), 0.0))
        v = np.array((-math.sin(a), math.cos(a), 0.0))
        r0 = 0.08
        L = R - r0
        c = u * (r0 + L / 2)
        # the arm's top, bottom and end in bare aluminium; its two long sides ARE the cell fields
        m.add("arm", "body", ALU, lib.box(tuple(c), (L, w, h), R=rot_z(a), faces="X"))
        m.add("arm-under", "foil", GOLD, lib.box(tuple(c), (L, w, h), R=rot_z(a), faces="z"))
        m.add("arm-top", "body", ALU, lib.box(tuple(c), (L, w, h), R=rot_z(a), faces="Z"))
        for sg in (-1, 1):
            ax = ((0, 0, 1), tuple(u), h - 0.01, L - 0.01, 2, 4) if sg > 0 else (tuple(u), (0, 0, 1), L - 0.01, h - 0.01, 4, 2)
            el, st = flush_field(tuple(c + v * sg * w / 2), ax[0], ax[1], ax[2], ax[3], ax[4], ax[5], margin=0.025, gap=0.015)
            m.add("cells", "solar-panel", CELL, el)
            m.add("cell-frame", "body", ALU, st)
        # a whip at the root of each arm, off the antenna face
        m.add("whip", "body", WHITE, lib.rod(tuple(u * 0.3 + v * 0.1 + np.array((0, 0, h / 2 - 0.02))), tuple(u * 0.42 + v * 0.1 + np.array((0, 0, h / 2 + 0.5))), 0.007, 4))
    # the antenna face (+Z): a round plate a centimetre proud, a mast with ring antennas
    zt = h / 2
    m.add("antenna-plate", "body", ALU, lib.frustum((0, 0, zt - 0.01), (0, 0, zt + 0.012), 0.3, 0.3, 24))
    m.add("antenna-mast", "body", BLACK, lib.box((0, 0, zt + 0.25), (0.07, 0.07, 0.48), faces="xXyYZ"))
    for k in range(4):
        m.add("ring-antenna", "body", WHITE, lib.torus((0, 0, zt + 0.12 + 0.1 * k), (0, 0, 1), 0.11, 0.008, 14, 4))
    # the kick motor under the hub (-Z), in gold blanket, its nozzle below
    m.add("motor-case", "foil", GOLD_L, lib.frustum((0, 0, -zt + 0.02), (0, 0, -zt - 0.22), 0.16, 0.14, 16))
    m.add("nozzle", "body", BROWN, lib.frustum((0, 0, -zt - 0.22), (0, 0, -zt - 0.38), 0.04, 0.1, 14, caps=False))
    return finish(m)
