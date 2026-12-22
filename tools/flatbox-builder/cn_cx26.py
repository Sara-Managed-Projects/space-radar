"""An illustrative form: Chuangxin 26 (2026), a 10 tonne satellite of SECM whose role is unstated. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): SECM, 10000 kg, 7.0 / 5.0 / 20.0 m, 'Box + 2 pan'.
DRAWN: a 5.0 x 4.0 x 7.0 m box in gold film (its long axis toward the Earth), two wings of three large panels for GCAT's 20 m,
trackers, a ring and a small dish. Nothing about its payload is published, so none is drawn.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
from cn_geokit import small_dish
import cn_clear  # noqa: E402

FILE_ID = "cx-26-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 5.0, 4.0, 7.0, seed=881, wings=(3, 2.3, 2.6), cells=(8, 7), yoke=0.6, trackers=2, radiator_face=False)
    radiator(m, V(0, -2.0 - 0.09, -0.35), (0, -1, 0), (1, 0, 0), 3.5, 3.85, nl=6)
    small_dish(m, "dish", V(1.6, 1.2, 3.512), (0, 0, 1), 0.5)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
