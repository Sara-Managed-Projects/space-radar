"""China's TJS-27A and TJS-27B (NORAD 100174 and 100176, 2026), two 'communications technology test' satellites launched together on a Long March
6A into a 1 150 km, 65 degree orbit, drawn in models/named-1 (2026-12-23) as an ILLUSTRATIVE FORM (made 'form'): no picture of either is public.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S100174 (TJS 27A, CAST, 3 000 kg, flagged uncertain) and S100176 (TJS 27B, SAST, 1 000 kg, flagged
uncertain): both Length 4.0 m, Diameter 2.0 m, Span 10.0 m, shape 'Box + 2 Pan'. GCAT gives them one size, so one form is drawn for both.
WHAT IS A FORM, NOT A PICTURE: a 2.0 x 1.8 x 3.6 m box in gold blanket with white radiator walls; on its Earth deck a flat array of tiles on a frame,
a steerable dish, a horn cluster and an omni mast; at the far end a ring, thruster pods and trackers; two wings of three panels on yokes.
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope and every finish; nothing says what either craft carries.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402

FILE_ID = "tjs-27-form"


def build(wings=True):
    m = Model(FILE_ID)
    S = (2.0, 1.8, 3.6)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (1.96, 1.76, 3.56)))
    quilt(m, S, "xX", GOLD, "#7A5E22", cushion=0.5, crinkle=0.014, seed=27, label="mli")
    panelled(m, S, "yY", OSR, seam=OSR_D, tile=0.45, label="radiator-panels")
    for s in (-1, 1):
        for z in (-0.9, 0.9):
            m.add("heat-pipe-box", "body", "#9AA1AC", lib.box((0.6 * s, s * 0.93, z), (0.3, 0.05, 0.2)))
    zt, zf = 1.806, -1.806
    m.add("earth-deck", "body", "#8F97A3", lib.box((0, 0, zt - 0.003), (2.0, 1.8, 0.006)))
    # the flat array on a frame, 1.6 x 1.2 m
    m.add("array-frame-back", "body", "#3A3F48", lib.box((-0.15, 0, zt + 0.25), (1.6, 1.2, 0.08), faces="xXyYz"))
    el, st = flush_field((-0.15, 0, zt + 0.29), (1, 0, 0), (0, 1, 0), 1.6, 1.2, 8, 6, margin=0.03, gap=0.015)
    m.add("array-tiles", "body", "#C3C9D0", el)
    m.add("array-lines", "body", "#5A606A", st)
    for (x, y) in ((0.5, 0.45), (-0.8, 0.45), (0.5, -0.45), (-0.8, -0.45)):
        m.add("array-strut", "body", "#9AA1AC", lib.rod((x, y, zt), (x, y, zt + 0.21), 0.025, 6))
    odish(m, "dish", (0.82, -0.62, zt + 0.42), (0.3, 0, 1), 0.22, 0.22, arm_from=(0.82, -0.62, zt), up=(1, 0, 0), ribs=6, front=WHITE, back=DISH_BACK, seg=20)
    for k in range(3):
        m.add("horn", "body", "#C3C9D0", lib.frustum((0.8, 0.3 + k * 0.17, zt), (0.8, 0.3 + k * 0.17, zt + 0.2), 0.035, 0.07, 10, caps=False))
    m.add("omni-mast", "body", "#9AA1AC", lib.rod((0.85, 0.82, zt), (0.85, 0.82, zt + 0.7), 0.012, 6))
    m.add("omni", "body", WHITE, lib.frustum((0.85, 0.82, zt + 0.7), (0.85, 0.82, zt + 0.82), 0.04, 0.015, 10))
    # the far end
    m.add("far-deck", "foil", GOLD, lib.box((0, 0, zf + 0.003), (2.0, 1.8, 0.006), crinkle=0.004, seed=3))
    m.add("ring", "body", "#8F97A3", lib.torus((0, 0, zf - 0.04), (0, 0, 1), 0.55, 0.04, 28, 6))
    m.add("engine", "body", "#3A3F48", lib.frustum((0, 0, zf), (0, 0, zf - 0.3), 0.08, 0.2, 14, caps=False))
    for (x, y) in ((0.85, 0.75), (-0.85, 0.75), (0.85, -0.75), (-0.85, -0.75)):
        pod(m, (x, y, zf - 0.045), (0, 0, -1), w=0.09)
    for x in (-0.4, -0.15):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, 0.75, zf - 0.06), (0.1, 0.1, 0.1)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, 0.75, zf - 0.11), (x, 0.75, zf - 0.22), 0.035, 0.06, 10, caps=False))
    if wings:
        wing_set(m, 2.0, 10.0, 3, 1.6, z=0.3, yoke=0.6, kind="v", cells=(6, 8), sada=0.25)
    return palette(m, {**COMMON_FOLDS})
