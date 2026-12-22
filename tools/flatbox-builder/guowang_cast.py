"""Guowang Type 1, built by CAST (the China Academy of Space Technology): AN ILLUSTRATIVE FORM-FACTOR MODEL (internal #173; see guowang.py).

PUBLISHED: nothing of the craft. Gunter's Space Page (hwd-01.htm, read 2026-12-21): Type 1 is built by CAST, 'technical parameters such as
mass, power, and dimensions have not been published', power 'Solar array, batteries'; launched ten to a Long March 5B with the YZ-2 upper
stage, nine to a Long March 8A, five to a Long March 6A. KeepTrack's write-up (keeptrack.space, deep-dive/guowang-digui-05, read
2026-12-21), with no source given: 'a box-shaped body with two deployable solar panels', 'roughly 3 meters long by 1 meter wide with a
10-meter wingspan when the arrays are deployed', built on CAST's 'Xingwang CL bus'.
OURS: everything drawn. A 3.0 x 1.1 x 1.0 m box in white and gold film with phased-array faces to the Earth and two gateway dishes, two
wings of three panels (about 10 m tip to tip), a star tracker pair, a laser terminal, a thruster. The form of a CAST low-orbit broadband
box with two wings; not this craft's look, which nobody has shown.
"""
import flib
from flib import *  # noqa: F401,F403
from guowang import WHITE, GOLD, BLACK, GREY, SILVER, DARK, tiles, panels, FOLDS

FILE_ID = "guowang-cast"
BX, BY, BZ = 3.0, 1.1, 1.0


def build():
    m = Model("guowang-cast")
    # the long sides in gold film, the Earth and sky faces white, each the box's own face (no film laid over a face); tape seams as ribs
    m.add("bus", "body", WHITE, box((0, 0, 0), (BX, BY, BZ), faces="zZ"))
    m.add("bus-foil", "foil", GOLD, box((0, 0, 0), (BX, BY, BZ), faces="yY"))
    m.add("bus-seam", "body", GREY, merge([box((x, sy * (BY / 2 + 0.006), 0), (0.03, 0.012, BZ - 0.06), faces="xXzZ" + ("Y" if sy > 0 else "y")) for x in (-0.5, 0.5) for sy in (-1, 1)]))
    m.add("bus-end", "body", DARK, box((0, 0, 0), (BX, BY, BZ), faces="xX"))
    m.add("rail", "body", GREY, merge([box((0, sy * BY / 2, sz * BZ / 2), (BX - 0.02, 0.04, 0.04), faces="yYzZ") for sy in (-1, 1) for sz in (-1, 1)]))
    # the Earth face: two phased-array faces and two gateway dishes
    tiles(m, (-0.7, 0, BZ / 2), 1.2, 0.9, 6, 4)
    tiles(m, (0.55, 0, BZ / 2), 0.9, 0.9, 4, 4)
    gimbal_dish(m, "gateway", (1.25, 0.25, BZ / 2), (0.2, 0.1, 1), 0.2, 0.07, arm=0.16, dish_col=SILVER, back_col=WHITE, arm_col=BLACK, mirror=True)
    gimbal_dish(m, "gateway", (1.25, -0.28, BZ / 2), (0.2, -0.1, 1), 0.2, 0.07, arm=0.16, dish_col=SILVER, back_col=WHITE, arm_col=BLACK, mirror=True)
    # the sky face: a radiator, trackers, a laser terminal; a thruster on the side
    m.add("radiator", "body", SILVER, box((-0.3, 0, -BZ / 2 - 0.006), (1.8, 0.9, 0.012), faces="z"))
    tracker_clear(m, (1.1, 0.35, -BZ / 2), (0.2, 0.4, -1), up=(1, 0, 0), body_col=BLACK, baffle_col=BLACK)
    tracker_clear(m, (1.1, -0.35, -BZ / 2), (0.2, -0.4, -1), up=(1, 0, 0), body_col=BLACK, baffle_col=BLACK)
    m.add("laser-base", "body", GREY, frustum((-1.2, 0, -BZ / 2), (-1.2, 0, -BZ / 2 - 0.08), 0.12, 0.1, 12))
    m.add("laser-head", "body", BLACK, sphere((-1.2, 0, -BZ / 2 - 0.16), 0.1, 6, 12, axis=(0, 0, -1)))
    m.add("thruster", "body", BLACK, frustum((-0.6, BY / 2, 0.2), (-0.6, BY / 2 + 0.1, 0.2), 0.05, 0.07, 12))
    # two wings of three panels off the +/-X ends, cells to +Y
    for s in (-1, 1):
        panels(m, s * BX / 2, s, 3, 1.15, 2.2, cells=(3, 7))
    return palette(m, FOLDS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
