"""An illustrative form: Lingqiao (2014), a Tsinghua University communications test satellite. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): Tsinghua University (TSHUA), LQ bus, 135 kg, 1.0 / 1.0 / 2.0 m, 'Box?'.
DRAWN: a 0.8 x 0.8 x 1.0 m box in gold film, two short single-panel wings for GCAT's 2 m, a patch plate, a horn and whips.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "lingqiao-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.8, 0.8, 1.0, seed=801, wings=(1, 0.45, 0.6), cells=(3, 4), yoke=0.08, trackers=1)
    cm.patch_panel(m, V(-0.15, 0.1, 0.516), 0.3, 0.3, 3, 3)
    k_ = V(0.25, -0.22, 0.512)
    m.add("x-horn", "body", WHITE, frustum(k_ + V(0, 0, 0.04), k_ + V(0, 0, 0.14), 0.025, 0.06, 10, caps=False))
    m.add("x-post", "body", GREY, frustum(k_, k_ + V(0, 0, 0.04), 0.02, 0.02, 6))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
