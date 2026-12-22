"""Kondor-FKA (S56756, 2023-075A; S62138, 2024-218A), NPO Mashinostroyeniya's S-band radar satellites for Roscosmos on the Kondor platform; built in models/rumil-1
(2026-12-22).

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), S56756 and S62138: 1 050 kg, 'Length' 2.5 m, 'Span' 5.0 m,
bus 'Kondor', shape 'Box+2 pan+dish'; the radar antenna a 6 m reflector (NPO Mashinostroyeniya's and Roscosmos' launch notes).
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): the Kondor-E full-scale model at the MAKS-2021 air show (Wikimedia Commons,
CC BY-SA 4.0): a gold-blanket box with a white nameplate and a grey side panel, two wings of four panels of blue cells in white frames, a long gold boom from the
box to the back of a large truss-backed silver reflector above it, and a jointed gold boom to a feed box beside and below the body.
WHAT IS OURS (ESTIMATED): the box's 1.2 x 1.0 x 1.4 m, the panels' 1.0 x 1.25 m, the reflector's 6.0 x 4.6 m and its depth, the boom joints, the backing trusses.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "kondor-fka"
BLUE = "#23408C"


def build(wings=True):
    m = Model(FILE_ID)
    SX, SY, SZ = 1.2, 1.0, 1.4
    m.add("structure", "body", BLACK, lib.box((0, 0, 0), (SX - 0.1, SY - 0.1, SZ - 0.1)))
    m.add("blanket", "foil", GOLD, lib.box((0, 0, 0), (SX, SY, SZ), faces="xXyzZ", crinkle=0.015, seed=5))
    m.add("side-panel", "body", "#9EA4AD", lib.box((0, SY / 2, 0), (SX, 0.001, SZ), faces="Y"))
    pad(m, (-0.15, SY / 2 + 0.001, 0.15), (0, 1, 0), (1, 0, 0), 0.55, 0.4, 0.03, WHITE, "nameplate", role="body")
    m.add("deck-ring", "body", GREY, lib.frustum((0, 0, SZ / 2), (0, 0, SZ / 2 + 0.12), 0.3, 0.3, 16))
    m.add("sensor", "body", "#C9CDD3", lib.sphere((0.3, -0.2, SZ / 2 + 0.2), 0.1, 6, 10))
    m.add("sensor-post", "body", GREY, lib.rod((0.3, -0.2, SZ / 2), (0.3, -0.2, SZ / 2 + 0.12), 0.03, 6))
    # the radar reflector over the anti-Earth end, opening toward the Earth
    zc = -3.4
    odish(m, "reflector", (0.6, 0, zc), (0, 0, 1), 3.0, 2.3, ribs=12, front="#C8CDD4", back="#A3A9B2", depth=0.55, seg=36)
    for y in (-1.3, 0.0, 1.3):
        truss(m, (-2.2, y, zc - 0.25), (3.4, y, zc - 0.25), w=0.18, bay=0.45, col="#B9BEC6", label="backing-truss")
    for x in (-1.0, 2.2):
        truss(m, (x, -1.7, zc - 0.47), (x, 1.7, zc - 0.47), w=0.14, bay=0.45, col="#B9BEC6", label="backing-truss")
    boom(m, [(0.3, 0, -SZ / 2), (0.45, 0, -2.0), (0.6, 0, zc + 0.02)], r=0.05, col=GOLD, label="reflector-boom")
    boom(m, [(-SX / 2, 0, 0.3), (-1.9, 0, 0.3), (-1.9, 0, 1.6)], r=0.05, col=GOLD, label="feed-boom")
    m.add("feed", "body", "#8A8F98", lib.box((-1.9, 0, 1.8), (0.32, 0.28, 0.36)))
    m.add("feed-horn", "body", GREY, lib.frustum((-1.9, 0, 1.98), (-1.9, 0, 2.12), 0.1, 0.16, 12, caps=False))
    if wings:
        wing_set(m, SX, 10.6, 4, 1.25, z=0.1, yoke=0.5, kind="boom", cells=(5, 4), cell_col=BLUE, frame=WHITE)
    return palette(m, {**COMMON_FOLDS})
