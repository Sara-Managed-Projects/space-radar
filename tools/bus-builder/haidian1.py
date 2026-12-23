"""Zhiwei Space's Haidian-1 (NORAD 101557, 2026), the joined DEAR-6 and DEAR-11 test craft (the orbiting module and the return capsule of its B300
small cargo craft, with a node module between), drawn in models/named-1 (2026-12-23) to Zhiwei's photograph of the stack in its hall, which
Science and Technology Daily published on 2026-12-02 (all rights reserved, LOOKED AT ONLY), made 'dimensions'.

Metres, the app's axes: +Y the long axis (the capsule's end), +X the wing axis, +Z the Earth side.

WHAT IS PUBLISHED, AND USED AS THE SIZE: Xinhua and Science and Technology Daily, 2026-12-02: launch mass about 1 400 kg, 76 instruments and devices
of about 600 kg, a 360 km, 41.5 degree orbit; GCAT S101557: 'DEAR A10' bus, shape 'Box+2 pan'. The photograph has a 170 cm figure beside the stack,
which gives its width (about 1.7 m) and its length (about 5.4 m) to a tenth of a metre.
WHAT THE PHOTOGRAPH SHOWS: a silver, round-topped capsule over a white collar; a long cylinder in white blanket, banded in rings, its wall covered in
experiment plates (green, copper and dark circuit boards, grids of cells, two round windows, a cluster of hexagonal sensors, a camera tube with a
black mouth, a docking-style mechanism); two dark plates hinged out near the top; two long folded panel stacks low on the sides; a ring at the base.
WHAT IS OURS (ESTIMATED): the two low stacks are drawn deployed, as wings of three 0.6 m x 1.3 m panels (GCAT gives two panels and no size), the
upper plates' angle, the plates' exact places round the wall (the far side is not in the photograph: it is drawn with the same kinds of plates),
and every small part's size.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402

FILE_ID = "haidian-1"
WB = "#E3E5E8"       # the white blanket
WB_SEAM = "#A9AEB6"


def on_wall(m, label, role, col, mesh, ang, R0):
    """Place a part built at the +X wall (normal +X at radius R0, Y along the axis) round the cylinder to angle `ang` (degrees from +X towards +Z)."""
    m.add(label, role, col, lib.xf(mesh, R=lib.rot("y", -ang)))


def build(wings=True):
    m = Model(FILE_ID)
    R0 = 0.85
    y0, y1 = -2.7, 0.9                           # the long cylinder
    n = 24
    for k in range(6):                           # blanket rings, each a band of 24 flats, seams between them
        a, b = y0 + k * (y1 - y0) / 6, y0 + (k + 1) * (y1 - y0) / 6
        m.add("blanket", "foil", WB, lib.frustum((0, a + 0.015, 0), (0, b - 0.015, 0), R0, R0, n, caps=False))
        m.add("blanket-seam", "foil", WB_SEAM, lib.frustum((0, b - 0.015, 0), (0, b + 0.015, 0), R0 - 0.004, R0 - 0.004, n, caps=False))
    m.add("core", "body", BLACK, lib.frustum((0, y0, 0), (0, y1, 0), R0 - 0.02, R0 - 0.02, n))
    m.add("base-ring", "body", "#8F97A3", lib.frustum((0, y0 - 0.2, 0), (0, y0, 0), R0 - 0.05, R0 - 0.02, n))
    m.add("base-deck", "body", "#5A606A", lib.disc((0, y0 - 0.206, 0), (0, -1, 0), R0 - 0.08, n))
    for k in range(8):                           # the base's engine nozzles and fittings
        a = 2 * math.pi * k / 8
        p = (0.55 * math.cos(a), y0 - 0.2, 0.55 * math.sin(a))
        m.add("aft-nozzle", "body", "#3A3F48", lib.frustum(p, (p[0], p[1] - 0.12, p[2]), 0.03, 0.06, 10, caps=False))
    # the collar and the capsule: white band, silver round-topped capsule with a hatch disc on top
    m.add("collar", "body", WHITE, lib.frustum((0, y1, 0), (0, y1 + 0.4, 0), R0, 0.8, n))
    cap = lib.lathe((0, y1 + 0.4, 0), (0, 1, 0), [(0.0, 0.78), (0.45, 0.74), (0.85, 0.62), (1.08, 0.42), (1.17, 0.2), (1.19, 0.0)], seg=n)
    m.add("capsule", "body", "#C3C9D0", cap)
    m.add("capsule-hatch", "body", "#8F97A3", lib.disc((0, y1 + 1.596, 0), (0, 1, 0), 0.12, 14))
    m.add("capsule-lug", "body", "#5A606A", lib.box((0.0, y1 + 0.45, 0.8), (0.16, 0.14, 0.1)))
    # experiment plates on the wall: built at +X, then turned round the axis
    plates = [  # (angle, y, w along the wall, h along the axis, colour, label)
        (0, -0.6, 0.5, 0.42, "#3E8A5A", "plate-green"),
        (25, -0.75, 0.62, 0.32, "#6E4A2E", "plate-copper"),
        (-22, -0.2, 0.36, 0.5, "#2A2C31", "plate-cells"),
        (40, 0.05, 0.36, 0.5, "#2A2C31", "plate-cells"),
        (-50, -1.3, 0.55, 0.3, "#6E4A2E", "plate-copper"),
        (150, -0.5, 0.5, 0.42, "#3E8A5A", "plate-green"),
        (190, -1.1, 0.62, 0.32, "#6E4A2E", "plate-copper"),
        (215, 0.1, 0.36, 0.5, "#2A2C31", "plate-cells"),
        (120, -1.6, 0.4, 0.4, "#2A2C31", "plate-cells"),
    ]
    for (ang, y, w, h, col, label) in plates:
        mesh = lib.box((R0 + 0.025, y, 0), (0.03, h, w))
        on_wall(m, label, "body", col, mesh, ang, R0)
        if label == "plate-cells":
            el, st = flush_field((R0 + 0.046, y, 0), (0, 0, 1), (0, 1, 0), w - 0.02, h - 0.02, 3, 4, margin=0.01, gap=0.01)
            on_wall(m, "test-cells", "solar-panel", CELL, el, ang, R0)
            on_wall(m, "test-cell-grid", "body", SILVER_D, st, ang, R0)
    for (ang, y) in ((10, -2.2), (200, -2.0)):   # round windows with rims
        on_wall(m, "window", "body", "#2A2C31", lib.disc((R0 + 0.02, y, 0), (1, 0, 0), 0.13, 16), ang, R0)
        on_wall(m, "window-rim", "body", "#9AA1AC", lib.torus((R0 + 0.02, y, 0), (1, 0, 0), 0.14, 0.018, 16, 4), ang, R0)
    on_wall(m, "hex-cluster", "body", "#2A2C31", lib.xf(lib.frustum((R0, -1.45, 0), (R0 + 0.08, -1.45, 0), 0.13, 0.13, 6)), -35, R0)
    on_wall(m, "mechanism", "body", "#B8963E", lib.frustum((R0, -1.75, 0), (R0 + 0.16, -1.75, 0), 0.09, 0.06, 12), 5, R0)
    on_wall(m, "mechanism-head", "body", "#3A3F48", lib.frustum((R0 + 0.16, -1.75, 0), (R0 + 0.24, -1.75, 0), 0.06, 0.04, 12), 5, R0)
    # the camera tube with its black mouth, pointing out of the wall
    on_wall(m, "camera-tube", "body", WHITE, lib.frustum((R0 - 0.05, -0.55, 0), (R0 + 0.32, -0.55, 0), 0.14, 0.14, 16), 70, R0)
    on_wall(m, "camera-mouth", "body", BLACK, lib.disc((R0 + 0.325, -0.55, 0), (1, 0, 0), 0.1, 16), 70, R0)
    on_wall(m, "camera-hood", "body", "#C3C9D0", lib.box((R0 + 0.12, -0.55, 0.0), (0.24, 0.34, 0.06)), 95, R0)
    # the two upper dark plates, hinged out 35 degrees from the wall, at +X and -X
    for s in (-1, 1):
        hinge = (s * (R0 + 0.03), 0.25, 0.0)
        pl = lib.box((s * (R0 + 0.03 + 0.02), 0.25 - 0.38, 0.0), (0.03, 0.76, 0.56))
        pl = lib.xf(pl, R=lib.rot("z", s * 35.0), about=hinge)
        m.add("upper-plate", "body", "#1F2A4A", pl)
        m.add("upper-hinge", "body", GREY, lib.box(hinge, (0.06, 0.08, 0.4)))
    m.add("whip", "body", SILVER_D, lib.rod((0.0, 0.6, -R0), (0.0, 0.6, -R0 - 0.5), 0.005, 5))
    if wings:
        for s in (-1, 1):                         # the two low stacks, deployed: three panels each, cells facing -Z
            x0 = s * (R0 + 0.05)
            m.add("wing-root", "body", GREY, lib.box((x0, -1.6, 0), (0.1, 0.2, 0.1)))
            for i in range(3):
                xc = x0 + s * (0.08 + 0.3 + i * 0.63)
                m.add("panel-back", "body", BLACK, lib.box((xc, -1.6, 0), (0.6, 1.3, 0.025), faces="xXyYZ"))
                el, st = flush_field((xc, -1.6, -0.0125), (1, 0, 0), (0, -1, 0), 0.6, 1.3, 4, 8, margin=0.02, gap=0.012)
                m.add("cells", "solar-panel", CELL, el)
                m.add("cell-frame", "body", SILVER_D, st)
                panel_back(m, (xc, -1.6, 0), (0, 0, -1), (1, 0, 0), (0, 1, 0), 0.6, 1.3, 0.025, 1, 2)
    return palette(m, {**COMMON_FOLDS})
