"""LUCAS (JDRS-1, NORAD 47202, 2020), JAXA's laser-relay payload on the Cabinet Satellite Intelligence Center's data relay satellite, a
Mitsubishi Electric DS2000, built in models/big-6 (2026-12-22) to JAXA's own rendering of the craft (lucas_main_001.jpg on JAXA's LUCAS
page), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: JAXA and Mitsubishi Electric: a DS2000 relay satellite with an optical (laser) terminal and a
Ka-band dish. GCAT S47202: 3 800 kg, Length 2.2 m, Diameter 2.4 m, Span 17.0 m, bus 'DS-2000', shape 'Box + 2 Pan'.
WHAT THE PICTURE SHOWS: a box all in dark crinkled blanket with a pale ring and a small port on its east face, small thrusters at its
corners; a large dark dish of crinkled blanket off the Earth side of one wall; the laser terminal's bright silver head on a gimbal at the
Earth deck's corner; two wings of panels of dark cells, each on a triangular white yoke.
WHAT IS OURS (ESTIMATED): the box's sizes within GCAT's envelope, the dish's size and tilt, the terminal's size, the panels' size and
count from GCAT's span, the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "lucas"
DK, DKS = "#40454E", "#70757E"


def build(wings=True):
    m = Model(FILE_ID)
    S = (2.2, 2.4, 2.2)
    sx, sy, sz = S
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (sx - 0.1, sy - 0.1, sz - 0.1)))
    quilt(m, S, "xXyYzZ", DK, DKS, cushion=0.5, crinkle=0.02, seed=11, label="mli")
    m.add("ring", "body", "#C3C9D0", lib.torus((0.0, sy / 2 + 0.03, 0.1), (0, 1, 0), 0.5, 0.015, 32, 4))
    m.add("port", "body", "#D8DCE1", lib.frustum((0.0, sy / 2 + 0.01, 0.1), (0.0, sy / 2 + 0.06, 0.1), 0.09, 0.07, 14))
    for (x, z) in ((0.9, 0.9), (-0.9, 0.9), (0.9, -0.9), (-0.9, -0.9)):
        pod(m, (x, sy / 2 + 0.05, z), (0, 1, 0), w=0.08)
        pod(m, (x, -sy / 2 - 0.05, z), (0, -1, 0), w=0.08)
    # the dish off the -Y wall, facing the Earth and tilted out
    m.add("dish-arm", "body", "#9AA1AC", lib.rod((0.0, -sy / 2, 0.6), (0.0, -sy / 2 - 0.9, 1.3), 0.04, 6))
    m.add("dish-arm", "body", "#9AA1AC", lib.rod((0.4, -sy / 2, 0.9), (0.0, -sy / 2 - 0.9, 1.3), 0.03, 6))
    dish(m, (0.0, -sy / 2 - 1.1, 1.45), (0, -0.35, 1), 1.1, 0.3, front="#2A2C31", back="#3A3F48", seg=32, label="dish")
    m.add("feed", "body", "#9AA1AC", lib.frustum((0.0, -sy / 2 - 0.1, sz / 2 + 0.006), (0.0, -sy / 2 - 0.35, sz / 2 + 0.45), 0.08, 0.05, 10))
    # the laser terminal on the Earth deck's corner
    zt = sz / 2
    m.add("lct-base", "body", "#8F97A3", lib.box((0.5, -0.75, zt + 0.1), (0.4, 0.4, 0.2)))
    m.add("lct-fork", "body", "#C3C9D0", lib.box((0.5, -0.75, zt + 0.32), (0.1, 0.36, 0.24)))
    m.add("lct-head", "body", "#E9EBEE", lib.frustum((0.5, -0.75, zt + 0.42), (0.5, -1.0, zt + 0.62), 0.16, 0.16, 18))
    m.add("lct-window", "body", "#5C626C", lib.disc((0.5, -1.003, zt + 0.622), (0, -0.62, 0.78), 0.12, 18))
    # other Earth-deck parts: an omni and a small dish
    m.add("omni", "body", "#E9EBEE", lib.frustum((-0.6, 0.6, zt), (-0.6, 0.6, zt + 0.35), 0.03, 0.06, 8))
    m.add("ka-boom", "body", "#9AA1AC", lib.rod((-0.4, -0.2, zt), (-0.4, -0.2, zt + 0.3), 0.02, 6))
    m.add("ka-dish", "body", "#E9EBEE", lib.frustum((-0.4, -0.2, zt + 0.3), (-0.4, -0.2, zt + 0.42), 0.04, 0.3, 16, caps=False))
    # the anti-Earth end: the engine
    m.add("engine", "body", "#3A3F48", lib.frustum((0, 0, -sz / 2), (0, 0, -sz / 2 - 0.3), 0.08, 0.2, 14, caps=False))
    if wings:
        for s in (-1, 1):
            m.add("drive", "body", "#8F97A3", lib.box((s * (sx / 2 + 0.05), 0, 0), (0.1, 0.3, 0.3)))
            for k in (-1, 1):
                m.add("yoke", "body", "#E9EBEE", lib.rod((s * (sx / 2 + 0.1), 0, 0), (s * (sx / 2 + 1.3), 0, k * 0.9), 0.03, 6))
            m.add("yoke-bar", "body", "#E9EBEE", lib.rod((s * (sx / 2 + 1.3), 0, -0.92), (s * (sx / 2 + 1.3), 0, 0.92), 0.03, 6))
        side_panels(m, (sx + 2 * 1.32, sy, sz), 2.85, 2.0, n=2, cells=(12, 9), cell="#1E2530", frame="#9AA1AC")
    return palette(m, {**COMMON_FOLDS})
