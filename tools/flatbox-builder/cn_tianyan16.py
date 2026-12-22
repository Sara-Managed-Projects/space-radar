"""An illustrative form: Tianyan-16 (2023), an MN50-bus satellite. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): GMKK, MinoSpace MN50 bus, 165 kg, 1.0 / 1.0 / 6.0 m, 'Box + 2 pan'.
DRAWN: a 0.9 x 0.9 x 1.0 m bus in gold film, a camera and an X-band horn, two wings of two panels for GCAT's 6 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "tianyan-16-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.9, 0.9, 1.0, seed=781, wings=(2, 1.15, 0.75), cells=(5, 4), yoke=0.25, trackers=2)
    cm.camera(m, V(-0.1, 0.05, 0.512), 0.15, 0.3)
    k_ = V(0.28, -0.28, 0.512)
    m.add("x-horn", "body", WHITE, frustum(k_ + V(0, 0, 0.04), k_ + V(0, 0, 0.14), 0.025, 0.06, 10, caps=False))
    m.add("x-post", "body", GREY, frustum(k_, k_ + V(0, 0, 0.04), 0.02, 0.02, 6))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
