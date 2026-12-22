"""Apex's Nova bus (NOVA-1, NORAD 69921), built in models/big-4 (2026-12-22) to Apex's own picture on its Nova page (the deployed view from the
front), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: Apex: bus 300 kg, payload volume 935 x 1185 x 1000 mm on a rideshare XL plate, single-axis array
drives, 1 kW for the payload; GCAT S69921: 250 kg, Length 1.2 m, Diameter 0.8 m, Span 4.9 m.
WHAT THE PICTURE SHOWS: a bare-aluminium box a little taller than wide, small fittings on its top and bottom ends; on each side a diamond-shaped
yoke of black and red struts to one long panel of blue cells about four times as long as the body is wide.
WHAT IS OURS (ESTIMATED): the scale (the body's width from the payload volume, the rest in the picture's proportions; GCAT's 4.9 m span is
shorter than the picture), the body's depth, the fittings, the backs of the panels.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402

FILE_ID = "apex-nova"
AL = "#C9CED6"


def build(wings=True):
    m = Model(FILE_ID)
    S = (0.94, 1.19, 1.2)
    sx, sy, sz = S
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (sx - 0.06, sy - 0.06, sz - 0.06)))
    panelled(m, S, "xXyY", AL, tile=0.4, label="walls")
    radiator(m, (0.0, -sy / 2 - 0.006, 0.0), (0, -1, 0), (1, 0, 0), (0, 0, 1), 0.7, 0.9, nu=3, pipes=3)
    for (x, z) in ((0.25, 0.35), (-0.25, -0.35)):
        m.add("port", "body", "#EEF0F2", lib.box((x, sy / 2 + 0.012, z), (0.1, 0.024, 0.1)))
    el, st = flush_field((0, 0, sz / 2), (1, 0, 0), (0, 1, 0), sx, sy, 3, 3, margin=0.01, gap=0.008)
    m.add("payload-deck", "body", "#B9BEC6", el)
    m.add("payload-deck-lines", "body", "#7C838E", st)
    m.add("top-fitting", "body", "#9AA1AC", lib.box((0.12, 0.1, sz / 2 + 0.05), (0.14, 0.2, 0.1)))
    m.add("ring-deck", "body", "#8F97A3", lib.box((0, 0, -sz / 2 - 0.006), (sx, sy, 0.012)))
    m.add("ring", "body", "#C3C9D0", lib.frustum((0, 0, -sz / 2 - 0.012), (0, 0, -sz / 2 - 0.06), 0.3, 0.3, 28, caps=False))
    m.add("ring-floor", "body", "#2A2C31", lib.disc((0, 0, -sz / 2 - 0.018), (0, 0, -1), 0.28, 28))
    m.add("antenna", "body", "#E9EBEE", lib.frustum((-0.05, -0.35, -sz / 2 - 0.012), (-0.05, -0.35, -sz / 2 - 0.1), 0.05, 0.03, 10))
    for (x, y) in ((0.32, 0.42), (-0.32, 0.42)):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, y, -sz / 2 - 0.06), (0.08, 0.08, 0.08)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, y, -sz / 2 - 0.1), (x, y, -sz / 2 - 0.17), 0.025, 0.04, 10, caps=False))
    pod(m, (0.3, -0.42, -sz / 2 - 0.05), (0, 0, -1), w=0.08)
    pod(m, (-0.3, -0.42, -sz / 2 - 0.05), (0, 0, -1), w=0.08)
    whip(m, (0.0, 0.5, sz / 2), (0.0, 0.5, sz / 2 + 0.4), r=0.004)
    for (x, z) in ((sx / 2 + 0.012, 0.45), (sx / 2 + 0.012, -0.45), (-sx / 2 - 0.012, 0.45), (-sx / 2 - 0.012, -0.45)):
        m.add("hinge", "body", GREY, lib.box((x, 0, z), (0.024, 0.06, 0.06)))
    if wings:
        yoke = 1.25
        for s in (-1, 1):
            a = V((s * (sx / 2 + 0.03), 0, 0)); b = V((s * (sx / 2 + yoke), 0, 0))
            for zz, col in ((0.45, "#2A2C31"), (-0.45, "#8E2A2A")):
                mid = V((s * (sx / 2 + yoke / 2), 0, zz))
                m.add("yoke-strut", "body", col, lib.rod(tuple(a), tuple(mid), 0.012, 6))
                m.add("yoke-strut", "body", "#2A2C31" if col != "#2A2C31" else "#8E2A2A", lib.rod(tuple(mid), tuple(b), 0.012, 6))
            m.add("drive", "body", "#8F97A3", lib.box((s * (sx / 2 + 0.03), 0, 0), (0.06, 0.12, 0.12)))
        side_panels(m, (sx + 2 * yoke, sy, sz), 5.1, 1.35, n=1, cells=(28, 4), frame="#E9EBEE")
    return palette(m, {**COMMON_FOLDS})
