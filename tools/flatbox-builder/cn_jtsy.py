"""An illustrative form: the 2021-091D JTSY test satellite, a 100 kg box. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker LIZH, JTSY bus, 103 kg, 1.0 / 0.5 / 1.0 m, 'Box' (no wings).
DRAWN: a 1.0 x 0.5 x 1.0 m box in gold film with solar cells fixed on its two broad walls, a patch plate and a horn on the Earth face.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "jtsy-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 0.5, 1.0, seed=771, wings=(0, 0, 0), radiator_face=False)
    for s in (-1, 1):
        cm.body_cells(m, V(0.0, s * 0.31, -0.05), (0, s, 0), (1, 0, 0), 0.75, 0.7, (5, 4), label="cells-y")
    cm.patch_panel(m, V(-0.2, 0.0, 0.516), 0.3, 0.3, 3, 3)
    k_ = V(0.3, 0.0, 0.512)
    m.add("x-horn", "body", WHITE, frustum(k_ + V(0, 0, 0.04), k_ + V(0, 0, 0.14), 0.025, 0.06, 10, caps=False))
    m.add("x-post", "body", GREY, frustum(k_, k_ + V(0, 0, 0.04), 0.02, 0.02, 6))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
