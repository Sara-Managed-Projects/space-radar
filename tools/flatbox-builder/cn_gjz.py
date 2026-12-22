"""An illustrative form: a GJZ (Gaosu Jiguang Zuanzhi, high-speed laser) satellite of 2024, GJZ 01 to 05, built by HIT on its flat bus. NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker HITSAT, HarbFlat bus, 150 kg, 3.0 m over the panels, 'Box + 2 pan?' (marked
uncertain). The name is a high-speed laser link.
DRAWN: a flat bus 1.0 x 0.8 x 0.25 m in gold film, two laser terminals on its Earth face, two wings of one panel for GCAT's 3 m.
OURS: every part, its size and its place; the terminals (the name is the source)."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "gjz-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 0.8, 0.25, seed=501, wings=(1, 0.8, 0.6), cells=(4, 4), yoke=0.1, trackers=1, ring_r=0.15)
    for x in (-0.25, 0.25):
        cm.laser_terminal(m, V(x, 0.05, 0.137), r=0.06)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
