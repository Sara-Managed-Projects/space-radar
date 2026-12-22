"""An illustrative form: Hongkou Fuxing (2023), a 100 kg GalaxySpace smallsat. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): GalaxySpace (YINHE), AS bus, 100 kg, 0.4 / 0.4 / 1.5 m, 'Box + 2 Pan'.
DRAWN: a 0.4 x 0.4 x 0.5 m bus in gold film, two single-panel wings for GCAT's 1.5 m, a patch and a horn on the Earth face.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "hongkou-fuxing-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.4, 0.4, 0.5, seed=871, wings=(1, 0.45, 0.4), cells=(3, 3), yoke=0.06)
    cm.patch_panel(m, V(-0.08, 0.08, 0.266), 0.14, 0.14, 1, 1)
    k_ = V(0.11, -0.11, 0.262)
    m.add("x-horn", "body", WHITE, frustum(k_ + V(0, 0, 0.04), k_ + V(0, 0, 0.14), 0.025, 0.06, 10, caps=False))
    m.add("x-post", "body", GREY, frustum(k_, k_ + V(0, 0, 0.04), 0.02, 0.02, 6))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
