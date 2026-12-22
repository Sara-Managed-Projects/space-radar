"""An illustrative form: Taijing-2 04 (2024), an optical satellite of MinoSpace (Beijing) on its MN50 bus. NOT a picture of it: no picture of it from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker MinoSpace (WEINA), MN50 bus, 100 kg, 1.0 / 1.0 m, 6.0 m over the panels, 'Box+3 pan'.
DRAWN: a 0.9 x 0.9 x 1.0 m bus in gold film with a white radiator side, a camera looking down, an X-band horn, and one wing of three
panels for GCAT's three panels and 6 m.
OURS: every part, its size and its place; the wing on one side."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "taijing-2-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.9, 0.9, 1.0, seed=361, wings=(0, 0, 0), trackers=2)
    wing(m, 1, 0.45, 3, 1.55, 0.8, (6, 4), yoke=0.25, sada_r=0.06)
    cm.camera(m, V(-0.1, 0.05, 0.512), 0.17, 0.32)
    k_ = V(0.28, -0.28, 0.512)
    m.add("x-horn", "body", WHITE, frustum(k_ + V(0, 0, 0.04), k_ + V(0, 0, 0.14), 0.025, 0.06, 10, caps=False))
    m.add("x-post", "body", GREY, frustum(k_, k_ + V(0, 0, 0.04), 0.02, 0.02, 6))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
