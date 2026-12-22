"""Haiyang-3A (CAST, launched 2023-11-16): the first of the HY-3 ocean series. Its bus is not published in an open
source; Wikipedia's Haiyang lists a SAR, the launch report (gmw.cn, 16 Nov 2023) three ocean-colour imagers.

Metres, the app's axes: +Z the Earth face (the payload stack), the wings along X, the cells to +Y.

PUBLISHED: en.wikipedia.org Haiyang (satellite) (CC BY-SA 4.0); Guangming Daily, gmw.cn (facts only): launched 16 Nov 2023 from
Jiuquan, three imagers, 8-year life; GCAT (J. McDowell, CC BY 4.0) S58349: DFHS, CAST-968?, 1500 kg.
READ OFF PICTURES, LOOKED AT ONLY: a CAST render (no longer cited: no open page carrying it was found, 2026-12-22): a box in silver and gold blanket, a stepped payload stack
on its Earth face (two blocks with gridded radiator faces, a side plate, a round-ended turret on top), small feet at the far corners,
and two wings of three panels each on short arms.
OURS (not published): the body's 1.7 x 1.5 x 1.4 m, the stack's sizes, the panels' 1.3 x 1.3 m (to about 10 m span), every
radiator, sensor and thruster; the SAR's own antenna does not show in the render and is not drawn as a separate panel.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_civil_kit import *  # noqa: F401,F403

FILE_ID = "haiyang-3a"
BX, BY, BZ = 1.7, 1.5, 1.4


def build():
    m = Model(FILE_ID)
    zt = BZ / 2
    m.add("structure", "body", DARK, box(V(0, 0, 0), (BX - 0.06, BY - 0.06, BZ - 0.06)))
    blanket_box(m, "foil", V(0, 0, 0), (BX, BY, BZ), FOIL_SILVER, faces="xXyYz", seed=3, cut=0.2, crinkle=0.016)
    blanket(m, "foil-top", V(0, 0, zt + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_GOLD, seed=4, cut=0.2, crinkle=0.016)
    # the payload stack: a lower block with a gridded radiator face, an upper block, a side plate, the round-ended turret
    foil_block(m, "stack-lower", V(0.05, 0.0, zt + 0.25), (1.2, 1.1, 0.5), FOIL_GOLD, faces="xXyYZ", seed=11, panels=(1, 1))
    plate_panel(m, "grid-face", V(0.05, -0.57, zt + 0.25), (1.0, 0.02, 0.4), LIGHT, GREY, ribs=8, axis=0, side=-1)
    foil_block(m, "stack-upper", V(-0.1, 0.1, zt + 0.7), (0.8, 0.75, 0.4), FOIL_SILVER, faces="xXyYZ", seed=13, panels=(1, 1))
    plate_panel(m, "grid-face", V(-0.1, -0.29, zt + 0.7), (0.65, 0.02, 0.32), LIGHT, GREY, ribs=6, axis=0, side=-1)
    m.add("side-plate", "body", WHITE, box(V(0.62, 0.15, zt + 0.75), (0.03, 0.6, 0.5)))
    m.add("turret", "body", LIGHT, frustum(V(-0.3, 0.25, zt + 0.9), V(-0.3, 0.25, zt + 1.15), 0.16, 0.16, 16))
    m.add("turret-cap", "body", WHITE, frustum(V(-0.3, 0.25, zt + 1.15), V(-0.3, 0.25, zt + 1.22), 0.16, 0.1, 16))
    m.add("turret-eye", "body", APER, frustum(V(-0.3, 0.09, zt + 1.02), V(-0.3, 0.02, zt + 1.02), 0.07, 0.08, 12))
    tracker(m, V(0.4, 0.45, zt + 0.5), (0.3, 0.3, 1), up=(1, 0, 0))
    m.add("ant", "body", WHITE, merge([rod(V(x, -0.6, zt), V(x, -0.6, zt + 0.25), 0.012, 5) for x in (-0.6, 0.65)]))
    # the far end: four feet at the corners (the render), the adapter, thrusters
    m.add("foot", "body", DARK, merge([frustum(V(sx * 0.7, sy * 0.6, -BZ / 2), V(sx * 0.75, sy * 0.65, -BZ / 2 - 0.18), 0.03, 0.03, 6) for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("foot-pad", "body", GREY, merge([disc(V(sx * 0.75, sy * 0.65, -BZ / 2 - 0.18), (0, 0, -1), 0.06, 8) for sx in (-1, 1) for sy in (-1, 1)]))
    adapter_ring(m, V(0, 0, -BZ / 2 - 0.01), (0, 0, -1), r=0.45, depth=0.08)
    thruster_cones(m, [V(sx * 0.5, sy * 0.5, -BZ / 2) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.03, length=0.08)
    for s in (-1, 1):
        array_wing(m, s, s * BX / 2, 3, 1.3, 1.3, (8, 8), yoke=0.12, cell_col="#2C3F86", frame_col="#C9CDD2", back_col=DARK, line_col="#C9CDD2", z=0.1)
    return palette(m, {(None, FOIL_SILVER[2]): FOIL_SILVER[0], (None, FOIL_GOLD[2]): FOIL_GOLD[0], (None, TAPE): GREY, (None, "#9AA1AB"): GREY,
                       (None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#C9CDD2"): LIGHT,
                       ("mirror", "#1A2230"): APER, (None, NOZ): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
