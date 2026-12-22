"""An illustrative form: Beijing-3 (2021), a 3000 kg commercial high-resolution imaging satellite on CAST's 3000E bus. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): DFHZ, CAST-3000E bus, 3000 kg, 2.0 / 2.0 / 2.0 m, 'Box + 2 pan?'.
DRAWN: a 2.0 m box in gold film, a large camera barrel on the Earth face, two wings of three panels, trackers and a ring.
OURS: every part, its size and its place; the wings."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "beijing-3-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 2.0, 2.0, 2.0, seed=821, wings=(3, 2.0, 1.4), cells=(7, 5), yoke=0.35, trackers=2)
    e.barrel(m, "camera", V(0.0, 0.1, 1.012), (0, 0, 1), 0.6, 0.9, tube="#C5CCD6", lip=0.54)
    k_ = V(0.75, -0.75, 1.012)
    m.add("x-horn", "body", WHITE, frustum(k_ + V(0, 0, 0.04), k_ + V(0, 0, 0.14), 0.025, 0.06, 10, caps=False))
    m.add("x-post", "body", GREY, frustum(k_, k_ + V(0, 0, 0.04), 0.02, 0.02, 6))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
