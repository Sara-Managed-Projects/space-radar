"""Guowang Type 3, built by Galaxy Space (Yinhe Hangtian, Beijing): AN ILLUSTRATIVE FORM-FACTOR MODEL (internal #173; see guowang.py).

PUBLISHED: nothing of the craft. McDowell's GCAT (CC BY 4.0, read 2026-12-22): Galaxy Space (bus Xingwang Y) built the
nine launched on 4 August 2025 on a Long March 12 and the nine of 19 January 2026; the route gives Type 3 eight Long March 12 launches
to December 2026 (Wikipedia's Guowang lists them), not all of them in GCAT yet.
THE FORM: Galaxy Space's own published kind of satellite. Its flat-panel design lets 'dozens of satellites be stacked on top of each
other like tablet personal computers', and 'each stackable satellite can carry a flexible solar wing' (Xinhua, 2022-12-23); its
Lingxi-03 (2023) was the first in China with a flexible wing, 'about 9 meters long and over 2.5 meters wide when working in orbit',
the folded wing's main body 'less than 5 cm in thickness' (Xinhua via People's Daily, 2023-07-24). This file is that kind: a flat
plate with a phased-array Earth face and one thin flexible blanket wing on a mast: the kind of satellite Galaxy Space builds, not this
craft's look.
OURS: everything drawn but the wing's 9 x 2.5 m. The plate 3.0 x 1.7 x 0.16 m.
"""
import flib
from flib import *  # noqa: F401,F403
from guowang import WHITE, GOLD, BLACK, GREY, SILVER, DARK, CELL, tiles, FOLDS

FILE_ID = "guowang-galaxy"
PL, PW, PT = 3.0, 1.7, 0.16
WL, WW = 9.0, 2.5     # the flexible wing (Lingxi-03's published size)


def build():
    m = Model("guowang-galaxy")
    zt = PT / 2
    m.add("plate", "body", WHITE, box((0, 0, 0), (PL, PW, PT), faces="xXyYZ"))
    # the Earth face: one large phased-array face over most of it, a gateway dish at one end
    tiles(m, (-0.15, 0, zt), 2.5, 1.55, 10, 6)
    gimbal_dish(m, "gateway", (1.3, 0.5, zt + 0.02), (0.2, 0.2, 1), 0.16, 0.06, arm=0.14, dish_col=SILVER, back_col=WHITE, arm_col=BLACK, mirror=True)
    # the sky face: gold film, a radiator, black units, trackers; a thruster on the side
    m.add("sky-foil", "foil", GOLD, box((0, 0, 0), (PL, PW, PT), faces="z"))   # the sky face is the film, no film over a face
    m.add("radiator", "body", SILVER, box((0.6, 0, -zt - 0.02), (0.9, 1.1, 0.012), faces="z"))
    for x, y in ((-0.8, 0.45), (-0.8, -0.45), (-0.25, 0.45)):
        m.add("unit", "body", BLACK, box((x, y, -zt - 0.08), (0.3, 0.26, 0.14)))
    tracker_clear(m, (-1.3, 0.5, -zt), (-0.3, 0.4, -1), up=(1, 0, 0), body_col=BLACK, baffle_col=BLACK)
    tracker_clear(m, (-1.3, -0.5, -zt), (-0.3, -0.4, -1), up=(1, 0, 0), body_col=BLACK, baffle_col=BLACK)
    m.add("thruster", "body", BLACK, frustum((0.2, -PW / 2, 0), (0.2, -PW / 2 - 0.1, 0), 0.05, 0.07, 12))
    # the flexible wing: a drive and a box off the +X end, a lattice mast, the blanket standing along +X (cells to +Y), a tip bar
    x0 = PL / 2
    m.add("wing-drive", "body", GREY, frustum((x0, 0, 0), (x0 + 0.2, 0, 0), 0.09, 0.08, 12))
    m.add("wing-box", "body", BLACK, box((x0 + 0.32, 0, 0), (0.24, 0.12, WW + 0.1)))
    xa, xb = x0 + 0.44, x0 + 0.44 + WL
    m.add("wing-mast", "body", GREY, merge([rod((xa, -0.04, k * 0.04), (xb, -0.04, k * 0.04), 0.012, 4) for k in (-1, 1)] +
                                          [rod((xa + 0.3 * i, -0.04, -0.04), (xa + 0.3 * i + 0.3, -0.04, 0.04), 0.006, 3) for i in range(int(WL / 0.3))]))
    m.add("wing-tip", "body", BLACK, box((xb + 0.03, 0, 0), (0.06, 0.06, WW + 0.06)))
    m.add("wing-back", "body", DARK, grid(((xa + xb) / 2, -0.002, 0), (1, 0, 0), (0, 0, 1), WL, WW))
    cl = []
    nseg, nrow = 12, 4
    sw, sh = WL / nseg, WW / nrow
    for i in range(nseg):
        for j in range(nrow):
            cl.append(grid((xa + sw * (i + 0.5), 0.004, -WW / 2 + sh * (j + 0.5)), (0, 0, 1), (1, 0, 0), sh - 0.03, sw - 0.03))
    m.add("solar-panel", "solar-panel", CELL, merge(cl))
    return palette(m, FOLDS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
