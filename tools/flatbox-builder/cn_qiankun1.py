"""An illustrative form: Qiankun-1 (2023), a small satellite of SBSZ on its QK-1 bus. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): SBSZ, QK-1 bus, 200 kg, 1.5 / 0.5 / 1.5 m, 'Box' (no wings).
DRAWN: a flat 1.4 x 0.5 x 1.4 m box in gold film with solar cells fixed on its broad -Y wall and +Y wall, a camera and patch on the
Earth face.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "qiankun-1-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.4, 0.5, 1.4, seed=731, wings=(0, 0, 0), radiator_face=False, trackers=1)
    for s in (-1, 1):
        cm.body_cells(m, V(0.0, s * 0.31, -0.05), (0, s, 0), (1, 0, 0), 1.1, 1.0, (7, 6), label="cells-y")
    cm.camera(m, V(-0.3, 0.0, 0.712), 0.12, 0.24)
    cm.patch_panel(m, V(0.35, 0.0, 0.716), 0.2, 0.2, 2, 2)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
