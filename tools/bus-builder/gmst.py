"""GMS-T (NORAD 47346, 2021), a 50 kg prototype for a low-orbit broadband constellation, built and flown by OHB Sweden on its InnoSat platform, drawn
in models/named-1 (2026-12-23) to the small picture of it in OHB Sweden's InnoSat data sheet (April 2026; all rights reserved, LOOKED AT ONLY),
made 'renders'.

Metres, the app's axes: +Z the Earth deck, +X the long axis and the wing axis, -Z the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S47346: 50 kg, Length 1.0 m, Diameter 0.5 m, Span 3.0 m, bus 'KLA', shape 'Box+pan'; OHB Sweden's data
sheet lists GMS-T (telecom, 2021) among its InnoSat missions; the launch reports: Ku- and Ka-band transponders, a small electric thruster for
collision avoidance, 45 kg dry, launched on Electron on 2021-01-20.
WHAT THE PICTURE SHOWS: a low box in white and silver under one wide, flat panel of cells that covers it, on brackets at its corners.
WHAT IS OURS (ESTIMATED): the box (0.9 x 0.5 x 0.45 m); the panel's two hinged outer leaves that make GCAT's 3.0 m span (the picture is too small to
show the hinges); the Earth deck's two flat Ku and Ka arrays and horn; the thruster, tracker and small parts.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402

FILE_ID = "gms-t"


def build(wings=True):
    m = Model(FILE_ID)
    S = (0.9, 0.5, 0.45)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (0.88, 0.48, 0.43)))
    panelled(m, S, "xXyY", "#E9EBEE", tile=0.22, label="panels")
    # the Earth deck: a silver deck, the Ku array (8 x 4 patches), the Ka array (6 x 6) and a small horn
    zt = S[2] / 2
    m.add("earth-deck", "body", "#B9BEC6", lib.box((0, 0, zt + 0.006), (0.9, 0.5, 0.012)))
    for (x, w, h, nu, nv, col) in ((-0.2, 0.36, 0.36, 6, 6, "#3A3F48"), (0.2, 0.36, 0.36, 4, 4, "#C9A24A")):
        m.add("array-plate", "body", "#5A606A", lib.box((x, 0, zt + 0.03), (w + 0.02, h + 0.02, 0.036)))
        el, st = flush_field((x, 0, zt + 0.054), (1, 0, 0), (0, 1, 0), w, h, nu, nv, margin=0.015, gap=0.012)
        m.add("array-patches", "body", col, el)
        m.add("array-frame", "body", "#9AA1AC", st)
    m.add("horn", "body", "#C3C9D0", lib.frustum((0.0, 0.17, zt + 0.012), (0.0, 0.17, zt + 0.09), 0.02, 0.04, 10, caps=False))
    # the far deck and the aft end: tracker, GPS patch, the thruster on the -X end, a whip
    zf = -S[2] / 2
    m.add("star-tracker", "body", "#2A2C31", lib.box((0.3, 0.12, zt + 0.04), (0.06, 0.06, 0.05)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((0.3, 0.12, zt + 0.065), (0.3, 0.12, zt + 0.12), 0.024, 0.036, 10, caps=False))
    m.add("thruster-mount", "body", "#8F97A3", lib.box((-0.456, 0, -0.05), (0.012, 0.12, 0.12)))
    m.add("thruster", "body", "#5A606A", lib.frustum((-0.462, 0, -0.05), (-0.52, 0, -0.05), 0.035, 0.03, 12))
    m.add("thruster-face", "body", "#B8963E", lib.disc((-0.524, 0, -0.05), (-1, 0, 0), 0.025, 12))
    whip(m, (0.4, -0.22, zt), (0.4, -0.22, zt + 0.35), r=0.004)
    # the panel: a centre leaf on four brackets over the far deck, cells facing -Z
    zp = zf - 0.09
    for (x, y) in ((0.38, 0.2), (-0.38, 0.2), (0.38, -0.2), (-0.38, -0.2)):
        m.add("bracket", "body", "#9AA1AC", lib.box((x, y, zf - 0.04), (0.04, 0.04, 0.08)))
    leaves = [(0.0, 1.0)] + ([(-1.0, 1.0), (1.0, 1.0)] if wings else [])
    for (xc, w) in leaves:
        m.add("panel-back", "body", BLACK, lib.box((xc, 0, zp), (w - 0.02, 0.9, 0.02), faces="xXyYZ"))
        el, st = flush_field((xc, 0, zp - 0.01), (1, 0, 0), (0, -1, 0), w - 0.02, 0.9, 7, 6, margin=0.02, gap=0.01)
        m.add("cells", "solar-panel", "#3D5A8F", el)
        m.add("cell-frame", "body", SILVER_D, st)
        panel_back(m, (xc, 0, zp), (0, 0, -1), (1, 0, 0), (0, 1, 0), w - 0.02, 0.9, 0.02, 2, 2)
        if xc:
            m.add("hinge", "body", GREY, lib.box((xc / 2, 0, zp), (0.03, 0.7, 0.03)))
    return palette(m, {**COMMON_FOLDS})
