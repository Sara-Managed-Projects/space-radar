"""Guowang Type 2, built by SECM (the Shanghai Engineering Center for Microsatellites of the Innovation Academy for Microsatellites, CAS):
AN ILLUSTRATIVE FORM-FACTOR MODEL (internal #173; see guowang.py).

PUBLISHED: nothing of the craft. McDowell's GCAT (CC BY 4.0, read 2026-12-22): Type 2 is built by SECM (bus Xingwang S);
the first five launched in June 2025 on a Long March 6A; by April 2026, 51 on seven launches of Long March 6A, 8A and 12 (GCAT;
Wikipedia's Guowang).
THE FORM: SECM also builds Qianfan's flat-panel satellites, whose layout its animation shows (tools/flatbox-builder/qianfan.py: a long
plate, units on its Earth face, dishes at one end, one wing at the other). This file is that flat-panel kind, larger (five to a
Long March 6A against Qianfan's eighteen), with phased-array faces: the kind of satellite SECM builds, not this craft's look.
OURS: everything drawn. A 3.4 x 1.6 x 0.14 m plate, one wing of five 1.2 x 3.0 m panels.
"""
import flib
from flib import *  # noqa: F401,F403
from guowang import WHITE, GOLD, BLACK, GREY, SILVER, DARK, tiles, panels, FOLDS

FILE_ID = "guowang-secm"
PL, PW, PT = 3.4, 1.6, 0.14


def build():
    m = Model("guowang-secm")
    zt = PT / 2
    m.add("plate", "body", WHITE, box((0, 0, 0), (PL, PW, PT), faces="zZ"))
    m.add("plate-rim", "body", DARK, box((0, 0, 0), (PL, PW, PT), faces="xXyY"))
    isogrid(m, "sky-rib", (0, 0, -zt), (0, 1, 0), (1, 0, 0), PW * 0.94, PL * 0.96, 4, 9, rib=0.02, height=0.025, colour=GREY, diag=False)
    # the Earth face: two phased-array faces, gold-wrapped units, a tank
    tiles(m, (-0.55, 0.15, zt), 1.1, 1.0, 5, 5)
    tiles(m, (0.75, 0.15, zt), 1.1, 1.0, 5, 5)
    m.add("tank", "foil", GOLD, lathe((-0.4, -PW / 2 + 0.17, zt + 0.14), (1, 0, 0),
                                       [(0, 0.0), (0.05, 0.09), (0.12, 0.13), (0.85, 0.13), (0.92, 0.09), (0.97, 0.0)], 14))
    m.add("tank-saddle", "body", GREY, merge([box((x, -PW / 2 + 0.17, zt + 0.03), (0.05, 0.22, 0.06)) for x in (-0.2, 0.3)]))
    for x, y in ((0.95, -0.55), (1.3, -0.55), (-1.0, -0.5)):
        m.add("unit", "foil", GOLD, box((x, y, zt + 0.07), (0.24, 0.2, 0.14)))
    gimbal_dish(m, "dish", (-PL / 2 + 0.25, 0.45, zt), (-0.3, 0.2, 1), 0.22, 0.08, arm=0.18, dish_col=SILVER, back_col=WHITE, arm_col=BLACK, mirror=True)
    gimbal_dish(m, "dish", (-PL / 2 + 0.25, -0.35, zt), (-0.3, -0.2, 1), 0.22, 0.08, arm=0.18, dish_col=SILVER, back_col=WHITE, arm_col=BLACK, mirror=True)
    m.add("end-unit", "body", BLACK, box((-PL / 2 - 0.08, 0, 0.0), (0.16, 0.4, 0.26)))
    tracker_clear(m, (-1.0, PW / 2 - 0.12, -zt), (0.0, 0.5, -1), up=(1, 0, 0), body_col=BLACK, baffle_col=BLACK)
    tracker_clear(m, (-0.7, PW / 2 - 0.12, -zt), (0.3, 0.5, -1), up=(1, 0, 0), body_col=BLACK, baffle_col=BLACK)
    m.add("thruster", "body", BLACK, frustum((-0.2, -PW / 2, -0.01), (-0.2, -PW / 2 - 0.1, -0.01), 0.05, 0.07, 12))
    lugs(m, "release-lug", [(sx * (PL / 2 - 0.3), sy * (PW / 2 - 0.15), -zt) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), size=(0.08, 0.08, 0.05), colour=BLACK)
    # one wing off the +X end
    m.add("wing-hinge", "body", BLACK, box((PL / 2 + 0.06, 0, 0), (0.12, 0.22, 0.22)))
    panels(m, PL / 2 + 0.12, 1, 5, 1.2, 3.0, cells=(3, 9))
    return palette(m, FOLDS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
