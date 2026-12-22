"""FORTE (S24920, 1997-047A), Los Alamos and Sandia's Fast On-orbit Recording of Transient Events satellite of 1997; built in models/usmil-2 (2026-12-22).

Metres, the app's axes: +Z the Earth side (the antenna boom points to the Earth, as gravity holds it), +Y and the rest round the body.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), S24920: 212 kg, 'Length' 2.1 m, 'Span' 11 m, shape 'Cyl + 2 Ant';
Los Alamos: an 11 m log-periodic antenna on a deployable boom.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): Los Alamos National Laboratory's illustration on Wikimedia Commons (public domain): an
octagonal body tapering at both ends, its faces tiled with dark blue cells, a white end cap, and from the other end a long orange lattice boom threaded with
grey rings carrying pairs of orange dipole elements that shorten toward the tip.
WHAT IS OURS (ESTIMATED): the body's 1.0 m across, the taper, the boom's 0.25 m section, the rings' and elements' sizes and count.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum  # noqa: E402

FILE_ID = "forte"
ORANGE = "#D9772E"


def build(wings=True):
    m = Model(FILE_ID)
    drum(m, 8, 0.52, 1.2, z0=-1.0, cells=(2, 5), top="#8F97A3", bottom="#8F97A3")
    m.add("aft-taper", "solar-panel", "#1F2A55", lib.frustum((0, 0, -1.6), (0, 0, -2.0), 0.52, 0.38, 8, caps=False))
    m.add("end-cap", "body", WHITE, lib.disc((0, 0, -2.0), (0, 0, -1), 0.38, 8))
    m.add("fore-taper", "solar-panel", "#1F2A55", lib.frustum((0, 0, -0.4), (0, 0, -0.1), 0.52, 0.36, 8, caps=False))
    m.add("fore-deck", "body", "#8F97A3", lib.disc((0, 0, -0.1), (0, 0, 1), 0.36, 8))
    m.add("port", "body", "#C3C9D0", lib.frustum((0.45, 0, -0.75), (0.55, 0, -0.75), 0.08, 0.08, 12))
    truss(m, (0, 0, -0.1), (0, 0, 9.0), w=0.25, bay=0.45, r=0.012, col=ORANGE, label="boom")
    for k in range(9):
        z = 0.5 + k * 0.95
        m.add("ring", "body", "#9AA1AC", lib.frustum((0, 0, z - 0.06), (0, 0, z + 0.06), 0.3, 0.3, 16, caps=False))
        L = 5.0 * (1 - k / 11)
        a = k * math.pi / 2 % math.pi
        dx, dy = math.cos(a), math.sin(a)
        m.add("element", "body", ORANGE, lib.rod((-dx * L / 2, -dy * L / 2, z + 0.2), (dx * L / 2, dy * L / 2, z + 0.2), 0.01, 5))
        m.add("element", "body", ORANGE, lib.rod((dy * L / 2, -dx * L / 2, z - 0.2), (-dy * L / 2, dx * L / 2, z - 0.2), 0.01, 5))
    return palette(m, {**COMMON_FOLDS})
