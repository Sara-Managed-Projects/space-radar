"""Apex's Aries bus (Apex Aries 1, NORAD 59129, 2024, and ANDURIL-216, NORAD 69879), built in models/big-2 (2026-12-22) to Apex's own pictures
on its LEO Aries page and home page (the deployed view and the photograph of a bus with its panels), LOOKED AT ONLY.

Metres, the app's axes: +Z the payload (Earth) deck, +X the wing axis; the separation ring is on -Z.

WHAT IS PUBLISHED, AND USED AS THE SIZE: Apex: bus 125 kg, payload volume 865 x 1170 x 550 mm on a rideshare full plate, single- or dual-panel
arrays; GCAT S59129: Length 0.6 m, Diameter 1.1 m, shape 'Box + 2 pan'.
WHAT THE PICTURES SHOW: a bare-aluminium box whose sides lean out towards the ring end, its walls in panels with rows of bolts, a 3 x 3 patch array
and small square ports; a ring with a bolt circle on one end; two cream A-frame brackets on the ring end, each with a strut to the outer end of a
panel; two black-cell panels with gold edges hinged level with the other end, as long as the box is wide.
WHAT IS OURS (ESTIMATED): the box's exact sizes inside GCAT's, the panels' cell grid, the ports' places, the brackets' and struts' sections.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402

FILE_ID = "apex-aries"
AL = "#C9CED6"


def build(wings=True):
    m = Model(FILE_ID)
    wb, wt, d, h = 0.80, 1.00, 1.10, 0.55  # X width at the payload end and at the ring end, Y depth, Z height
    zb, zt = h / 2, -h / 2  # payload end (+Z), ring end (-Z)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (wb - 0.06, d - 0.06, h - 0.06)))  # hidden, inside the narrow end
    # leaning X walls: panels with lines, bolts
    for s in (-1, 1):
        a = math.atan2((wt - wb) / 2, h)
        xc = s * (wb + wt) / 4
        n = V((s * math.cos(a), 0, math.sin(a)))  # the wall narrows towards the payload end, so its normal tilts to +Z
        u = V((0, 1, 0)) if s > 0 else V((0, -1, 0))
        v = unit(V(np.cross(n, u)))
        L = math.hypot(h, (wt - wb) / 2)
        el, st = flush_field((xc, 0, 0), tuple(u), tuple(v), d, L, 3, 2, margin=0.012, gap=0.008)
        m.add("wall", "body", AL, el)
        m.add("wall-lines", "body", "#7C838E", st)
        for k in range(7):
            p = V((xc, 0, 0)) + u * (-d / 2 + 0.06 + k * (d - 0.12) / 6) + n * 0.008
            m.add("bolt", "body", "#8F97A3", lib.box(tuple(p), (0.014, 0.014, 0.014)))
    # Y walls (trapezoids drawn as a panel field on the mean width, with the leaning edges covered by the X walls' thickness)
    for s in (-1, 1):
        y = s * d / 2
        u, v = ((0, 0, 1), (1, 0, 0)) if s > 0 else ((1, 0, 0), (0, 0, 1))
        su, sv = (h, wb) if s > 0 else (wb, h)
        yp = s * (d / 2 - 0.008)
        m.add("wall-plate", "body", "#B9BEC6", lib.quad((-wt / 2 + 0.006, yp, zt + 0.006), (wt / 2 - 0.006, yp, zt + 0.006), (wb / 2 - 0.006, yp, zb - 0.006), (-wb / 2 + 0.006, yp, zb - 0.006), 1, 1, outward=(0, s, 0)))
        el, st = flush_field((0, y, 0), u, v, su, sv, 2, 2, margin=0.012, gap=0.008)
        m.add("wall", "body", AL, el)
        m.add("wall-lines", "body", "#7C838E", st)
        m.add("patch-array-base", "body", "#E6E2D8", lib.box((0.2 * s, y + s * 0.008, 0.02), (0.2, 0.016, 0.2)))
        for i in range(3):
            for j in range(3):
                m.add("patch", "body", "#B9BEC6", lib.box((0.2 * s - 0.065 + 0.065 * i, y + s * 0.02, -0.045 + 0.065 * j), (0.045, 0.012, 0.045)))
        for (x, z) in ((-0.22 * s, 0.1), (-0.22 * s, -0.1)):
            m.add("port", "body", "#EEF0F2", lib.box((x, y + s * 0.008, z), (0.07, 0.016, 0.07)))
        m.add("connector-bay", "body", "#2A2C31", lib.box((0.0, y + s * 0.006, -0.17), (0.1, 0.012, 0.1)))
    # payload deck (+Z) and ring deck (-Z)
    el, st = flush_field((0, 0, zb), (1, 0, 0), (0, 1, 0), wb, d, 3, 4, margin=0.012, gap=0.008)
    m.add("payload-deck", "body", "#B9BEC6", el)
    m.add("payload-deck-lines", "body", "#7C838E", st)
    for (x, y) in ((0.2, 0.3), (-0.2, -0.3), (0.2, -0.3), (-0.2, 0.3)):
        m.add("payload-insert", "body", "#8F97A3", lib.frustum((x, y, zb + 0.006), (x, y, zb + 0.026), 0.02, 0.02, 8))
    m.add("ring-deck", "body", "#8F97A3", lib.box((0, 0, zt - 0.006), (wt, d, 0.012)))
    m.add("ring", "body", "#C3C9D0", lib.frustum((0, 0, zt - 0.012), (0, 0, zt - 0.06), 0.33, 0.33, 32, caps=False))
    m.add("bolt-circle", "body", "#8F97A3", lib.torus((0, 0, zt - 0.06), (0, 0, 1), 0.33, 0.012, 32, 4))
    m.add("ring-floor", "body", "#2A2C31", lib.disc((0, 0, zt - 0.018), (0, 0, -1), 0.31, 32))
    for (x, y) in ((0.36, 0.42), (-0.36, -0.42)):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, y, zt - 0.06), (0.08, 0.08, 0.08)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, y, zt - 0.1), (x, y, zt - 0.17), 0.025, 0.04, 10, caps=False))
    whip(m, (0.0, 0.48, zt - 0.012), (0.0, 0.48, zt - 0.4), r=0.004)
    if wings:
        pl, pw, t = 1.05, d - 0.05, 0.03
        for s in (-1, 1):
            xc = s * (wb / 2 + 0.04 + pl / 2)
            zc = zb - 0.02
            m.add("panel-back", "body", "#2A2C31", lib.box((xc, 0, zc), (pl, pw, t), faces="xXyYZ"))
            el, st = flush_field((xc, 0, zc - t / 2), (0, 1, 0), (1, 0, 0), pw, pl, 5, 10, margin=0.03, gap=0.01)
            m.add("cells", "solar-panel", "#16181D", el)
            m.add("cell-edge", "body", "#B8862E", st)
            panel_back(m, (xc, 0, zc - t / 2), (0, 0, -1), (0, 1, 0), (1, 0, 0), pw, pl, t, 2, 2)
            m.add("hinge", "body", GREY, lib.box((s * (wb / 2 + 0.02), 0.3, zc), (0.04, 0.06, 0.04)))
            m.add("hinge", "body", GREY, lib.box((s * (wb / 2 + 0.02), -0.3, zc), (0.04, 0.06, 0.04)))
            # the A-frame bracket on the ring end and its strut to the panel's outer end
            top = V((s * (wt / 2 - 0.05), 0, zt - 0.45))
            for y in (-0.25, 0.25):
                m.add("a-frame", "body", "#D8CCB0", lib.rod((s * (wt / 2 - 0.1), y, zt - 0.012), tuple(top), 0.02, 6))
            m.add("a-frame-head", "body", "#D8CCB0", lib.box(tuple(top), (0.06, 0.08, 0.06)))
            m.add("strut", "body", "#3A3F48", lib.rod(tuple(top + V((s * 0.03, 0, 0))), (s * (wb / 2 + 0.04 + pl - 0.03), 0.0, zc - t / 2 - 0.01), 0.008, 6))
    return palette(m, {**COMMON_FOLDS})
