"""China's CHASE (Xihe) solar H-alpha spectroscopic telescope satellite 2021-091B (NORAD 49316, 2021), for Nanjing University on SAST's bus, built
in models/big-2 (2026-12-22) to the pictures in the mission's overview paper (Li et al. 2022, arXiv 2205.05962, figure 1: the design view and the
photograph at assembly), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the Sun side (the telescope's aperture and the cells face it).

WHAT IS PUBLISHED, AND USED AS THE SIZE: the paper: 508 kg, 1210 x 1210 x 1350 mm; GCAT S49316: bus 'CHASE', two panels.
WHAT THE PICTURES SHOW: a cube wrapped in gold blanket; the telescope's round aperture with a dark-red cover high on the Sun face, small white
radiator windows on it; two wings of three black-cell panels as tall as the body, hinged at its sides; a disc antenna on a short mast and
launch-lock cones on the top; the separation ring under the body.
WHAT IS OURS (ESTIMATED): the cushions' size, the windows' and sensors' places, the panels' cell grid, the aft-end parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402

FILE_ID = "chase"
S = (1.21, 1.21, 1.35)


def build(wings=True):
    m = Model(FILE_ID)
    sx, sy, sz = S
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (sx - 0.06, sy - 0.06, sz - 0.06)))
    quilt(m, S, "xXyYzZ", "#C9A23A", "#7A5E22", cushion=0.4, crinkle=0.014, seed=9, label="mli")
    # the Sun face: the telescope aperture with its cover, three radiator windows, a sun sensor
    y = sy / 2
    m.add("aperture-hood", "body", "#E9EBEE", lib.frustum((-0.22, y, 0.33), (-0.22, y + 0.05, 0.33), 0.17, 0.17, 20))
    m.add("aperture-cover", "body", "#6E1418", lib.disc((-0.22, y + 0.056, 0.33), (0, 1, 0), 0.15, 20))
    m.add("cover-hinge", "body", "#9AA1AC", lib.box((-0.02, y + 0.025, 0.33), (0.04, 0.04, 0.08)))
    for (x, z, a) in ((0.05, -0.05, 0.08), (-0.42, -0.5, 0.06), (0.47, -0.5, 0.06), (-0.33, 0.05, 0.05)):
        m.add("osr-window", "body", "#EEF0F2", lib.box((x, y + 0.02, z), (a, 0.012, a)))
        m.add("window-frame", "body", "#2A2C31", lib.box((x, y + 0.004, z), (a + 0.03, 0.008, a + 0.03)))
    m.add("sun-sensor", "body", "#1B1E3A", lib.box((0.38, y + 0.015, 0.5), (0.05, 0.03, 0.05)))
    # the top: launch-lock cones, a disc antenna on a mast, a star tracker pair
    top = sz / 2
    for (x, yy) in ((0.42, 0.42), (-0.42, -0.42)):
        m.add("lock-base", "body", "#9AA1AC", lib.frustum((x, yy, top), (x, yy, top + 0.04), 0.05, 0.05, 10))
        m.add("lock-cone", "body", "#C3C9D0", lib.frustum((x, yy, top + 0.04), (x, yy, top + 0.26), 0.045, 0.01, 10))
    m.add("antenna-mast", "body", "#9AA1AC", lib.rod((0.05, -0.1, top), (0.05, -0.1, top + 0.14), 0.02, 8))
    m.add("antenna-disc", "body", "#C3C9D0", lib.disc((0.05, -0.1, top + 0.15), (0, 0, 1), 0.17, 18))
    m.add("antenna-disc-back", "body", "#9AA1AC", lib.disc((0.05, -0.1, top + 0.144), (0, 0, -1), 0.17, 18))
    for (x, yy) in ((-0.25, 0.2), (-0.38, 0.05)):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, yy, top + 0.05), (0.09, 0.09, 0.1)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, yy, top + 0.1), (x, yy, top + 0.19), 0.03, 0.05, 10, caps=False))
    m.add("data-antenna", "body", "#E9EBEE", lib.frustum((0.3, 0.1, top), (0.3, 0.1, top + 0.08), 0.04, 0.025, 10))
    # the aft end: separation ring, thruster pods, a GPS patch, a whip
    bot = -sz / 2
    m.add("adapter-cone", "body", "#8F97A3", lib.frustum((0, 0, bot), (0, 0, bot - 0.12), 0.5, 0.42, 24, caps=False))
    m.add("separation-ring", "body", "#C3C9D0", lib.torus((0, 0, bot - 0.12), (0, 0, 1), 0.42, 0.025, 24, 6))
    for (x, yy) in ((0.5, -0.5), (-0.5, 0.5)):
        pod(m, (x, yy, bot - 0.045), (0, 0, -1), w=0.08)
    m.add("gps-patch", "body", WHITE, lib.box((0.45, 0.45, bot - 0.006), (0.08, 0.08, 0.012)))
    whip(m, (-0.45, -0.45, bot), (-0.45, -0.45, bot - 0.45), r=0.004)
    if wings:
        # two wings of three panels, 0.83 m along X by 1.30 m tall, black cells facing the Sun; booms to the body's sides
        side_panels(m, S, 0.83, 1.3, n=3, cells=(4, 6), cell="#16181D", frame="#9AA1AC")
        for s in (-1, 1):
            for z in (-0.4, 0.4):
                m.add("hold-down", "body", "#C9CDD3", lib.box((s * (sx / 2 + 0.03 + 0.83 * 0.5), 0.03, z), (0.05, 0.03, 0.05)))
    return palette(m, {**COMMON_FOLDS})

