"""An illustrative form: Naxing-3A (2024), a Tsinghua University nanosatellite. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): Tsinghua University (TSHUA), Naxing bus, 20 kg, a 0.4 m 'Box'.
DRAWN: a 0.4 m cube in silver film with solar cells fixed on two walls, a small camera, a patch and whips.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "naxing-3-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.4, 0.4, 0.4, foil=FOIL_SILVER, seed=761, wings=(0, 0, 0), radiator_face=False)
    for s in (-1, 1):
        cm.body_cells(m, V(s * 0.262, 0.0, 0.0), (s, 0, 0), (0, 1, 0), 0.28, 0.28, (3, 3), label="cells-x")
    cm.camera(m, V(-0.07, 0.07, 0.212), 0.05, 0.1)
    cm.patch_panel(m, V(0.09, -0.09, 0.216), 0.1, 0.1, 1, 1)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
