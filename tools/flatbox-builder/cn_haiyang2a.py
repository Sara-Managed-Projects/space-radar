"""Haiyang-2A and Haiyang-2B (CAST / DFH Satellite for NSOAS, launched 2011 and 2018): China's ocean-dynamics satellites on the CAST968
platform, with the dual-frequency radar altimeter, the rotating pencil-beam scatterometer, the scanning microwave radiometer, a
calibration radiometer, DORIS and a laser retroreflector, and ONE wing.

Metres, the app's axes: +Z the Earth face (the altimeter's dish and the scatterometer), the wing along +X, the cells to +Y.

PUBLISHED: eoPortal 'HY-2A' (three-axis stabilised on the CAST968 platform, about 1500 kg; the altimeter's antenna 1.4 m; the
scatterometer a rotating Ku-band pencil-beam instrument with an inner and an outer beam); Gunter's Space Page 'HY 2A, 2B' (the
instruments; a deployable solar array); GCAT (J. McDowell, CC BY 4.0) S37781, S43655: SISE, CAST-968?, 1500 kg.
READ OFF PICTURES, LOOKED AT ONLY: a visitor's photograph of the 1:3 model of the Haiyang satellite at an exhibition (Wikimedia
Commons, '海洋卫星（1：3）.jpg'): a tall box, a large dish low on the Earth face, a second dish on a short mount at the upper corner, a
small dish to one side, a white square plate, a gold cylinder on a bracket and a small boom out of the side, ONE wing of two wide
panels on two struts; CAST's render on Gunter's Space Page (the box in crinkled gold, the white altimeter dish, a silver round
reflector above (the radiometer's), a smaller reflector beside it, gold horn-like cylinders on the side, a white plate, one wing of
three panels on a truss).
OURS (not published): the body's 2.0 x 2.2 x 1.6 m, the wing's two panels of 1.9 x 2.2 m, every instrument's size and place except
the altimeter's 1.4 m, thrusters, trackers.
"""
import math

import flib
from flib import *  # noqa: F401,F403
from cn_civil_kit import *  # noqa: F401,F403

FILE_ID = "haiyang-2a"
BX, BY, BZ = 2.0, 2.2, 1.6


def hy2(m, second_batch=False):
    """The HY-2 body and Earth face; `second_batch` (HY-2C on): no radiometer, two wings."""
    zt = BZ / 2
    m.add("structure", "body", DARK, box(V(0, 0, 0), (BX - 0.04, BY - 0.04, BZ - 0.04)))
    blanket_box(m, "foil", V(0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXyYzZ", seed=7, cut=0.22, crinkle=0.026)
    # the altimeter: the 1.4 m white dish low on the Earth face, its feed on four struts
    ac = V(-0.25, -0.35, zt + 0.12)
    m.add("alt-mount", "body", GREY, frustum(V(-0.25, -0.35, zt), ac, 0.18, 0.15, 12))
    offset_reflector(m, "alt-dish", ac, (0, 0, 1), 0.7, 0.2, WHITE, LIGHT, seg=28)
    f = ac + V(0, 0, 0.62)
    m.add("alt-strut", "body", LIGHT, merge([rod(ac + V(0.66 * math.cos(t), 0.66 * math.sin(t), 0.19), f, 0.008, 4) for t in (0.6, 2.2, 3.8, 5.4)]))
    m.add("alt-feed", "body", DARK, frustum(f, f + V(0, 0, -0.1), 0.04, 0.07, 10))
    # the scatterometer: a rotating 1 m dish on a pedestal at the upper (+Y) corner, tilted out to its beams
    sp = V(0.45, 0.6, zt)
    m.add("scat-pedestal", "foil", FOIL_GOLD[1], frustum(sp, sp + V(0, 0, 0.35), 0.22, 0.18, 16))
    m.add("scat-drive", "body", DARK, frustum(sp + V(0, 0, 0.35), sp + V(0, 0, 0.45), 0.2, 0.2, 16))
    ax = unit(V(0.0, 0.55, 1))
    offset_reflector(m, "scat-dish", sp + V(0, 0, 0.5), ax, 0.5, 0.14, LIGHT if second_batch else WHITE, GREY, seg=24)
    m.add("scat-feed", "body", GREY, rod(sp + V(0, 0, 0.5), sp + V(0, 0, 0.5) + ax * 0.45, 0.015, 5))
    # the calibration radiometer: a small dish beside the altimeter
    cp = V(0.7, -0.55, zt)
    m.add("cmr-post", "body", GREY, frustum(cp, cp + V(0, 0, 0.12), 0.06, 0.06, 8))
    offset_reflector(m, "cmr-dish", cp + V(0, 0, 0.12), unit(V(0.2, 0, 1)), 0.2, 0.06, WHITE, GREY, seg=16)
    # the white plate low on the Earth face, the laser retroreflector, the DORIS antenna (a gold cylinder on a bracket, the model)
    m.add("white-plate", "body", WHITE, box(V(0.45, -0.1, zt + 0.02), (0.45, 0.35, 0.02)))
    m.add("lra", "body", GREY, frustum(V(-0.75, 0.75, zt - 0.01), V(-0.75, 0.75, zt + 0.08), 0.1, 0.08, 10))
    m.add("lra-cube", "mirror", "#2A3240", merge([disc(V(-0.75 + 0.04 * math.cos(t), 0.75 + 0.04 * math.sin(t), zt + 0.086), (0, 0, 1), 0.025, 6) for t in (0, 2.1, 4.2)]))
    dp = V(-BX / 2 - 0.2, -0.5, zt - 0.25)
    m.add("doris-bracket", "body", GREY, box(V(-BX / 2 - 0.1, -0.5, zt - 0.25), (0.2, 0.08, 0.08)))
    m.add("doris", "foil", FOIL_GOLD[2], frustum(dp, dp + V(0, 0, 0.45), 0.09, 0.09, 12))
    m.add("doris-tip", "body", WHITE, frustum(dp + V(0, 0, 0.45), dp + V(0, 0, 0.6), 0.09, 0.02, 12, caps=False))
    m.add("side-boom", "body", GREY, rod(V(-BX / 2, -0.9, -0.3), V(-BX / 2 - 0.35, -0.9, -0.35), 0.03, 6))
    m.add("side-boom-tip", "body", LIGHT, box(V(-BX / 2 - 0.4, -0.9, -0.35), (0.12, 0.1, 0.1)))
    if not second_batch:
        # the scanning microwave radiometer: a silver round reflector at the top corner on its drum, tilted to the Earth
        rp = V(-0.45, BY / 2 - 0.25, zt)
        m.add("rm-drum", "body", LIGHT, frustum(rp, rp + V(0, 0, 0.3), 0.3, 0.3, 18))
        m.add("rm-arm", "body", GREY, rod(rp + V(0, 0, 0.3), rp + V(0, 0.3, 0.75), 0.03, 6))
        offset_reflector(m, "rm-reflector", rp + V(0, 0.3, 0.75), unit(V(0, -0.8, 0.6)), 0.48, 0.12, FOIL_SILVER[0], GREY, seg=24)
        m.add("rm-horn", "body", DARK, frustum(rp + V(0, 0.0, 0.3), rp + V(0, -0.05, 0.45), 0.05, 0.08, 10))
    else:
        # the GPS / DORIS patch plate where the radiometer was
        patch_grid(m, "gnss", V(-0.45, BY / 2 - 0.3, zt + 0.02), (0, 0, 1), (1, 0, 0), 2, 2, 0.16, 0.12)
    # the far end and the sky face: adapter, thrusters, trackers, the S-band whip
    adapter_ring(m, V(0, 0, -BZ / 2 - 0.02), (0, 0, -1), r=0.5, depth=0.12)
    thruster_cones(m, [V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), -BZ / 2) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.04, length=0.1)
    tracker(m, V(0.3, -BY / 2 - 0.02, 0.2), (0.3, -1, -0.4), up=(0, 0, 1))
    tracker(m, V(-0.3, -BY / 2 - 0.02, 0.2), (-0.3, -1, -0.4), up=(0, 0, 1))
    m.add("whip", "body", LIGHT, rod(V(0.6, 0.6, -BZ / 2), V(0.6, 0.6, -BZ / 2 - 0.6), 0.012, 5))
    harness(m, [(BX / 2 + 0.02, -0.7, 0.5), (BX / 2 + 0.02, 0.7, 0.5)], 0.015, "#C9C6BC")


def folds():
    return {(None, FOIL_GOLD[2]): FOIL_GOLD[0], (None, TAPE): GREY, (None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK, (None, "#1E2025"): DARK,
            (None, "#2E3238"): DARK, (None, "#3A3F48"): DARK, (None, "#C9C6BC"): WHITE, (None, "#B9BEC6"): LIGHT, (None, "#9AA3B2"): GREY,
            (None, "#D9DBD6"): WHITE, (None, NOZ): GREY, ("mirror", "#1A2230"): "#2A3240", ("body", FOIL_SILVER[0]): LIGHT}


def build():
    m = Model(FILE_ID)
    hy2(m, second_batch=False)
    # ONE WING on +X: two wide panels on two struts (the model), cells to +Y
    x0 = BX / 2
    m.add("wing-strut", "body", DARK, merge([rod(V(x0, 0, s * 0.5), V(x0 + 0.75, 0, s * 0.15), 0.03, 6) for s in (-1, 1)]))
    array_wing(m, 1, x0 + 0.55, 2, 1.9, 2.2, (12, 10), yoke=0.0, cell_col=CELL, frame_col="#3A3F48", back_col=DARK, line_col="#9AA3B2", z=0.0)
    return palette(m, folds())


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
