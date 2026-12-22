"""An illustrative form: Longjiang-3 (2023), a HIT small satellite on its SatWare-CS200 bus. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): HITSAT, SatWare-CS200 bus, 120 kg, 1.5 / 1.0 / 1.5 m, 'Box' (no wings).
DRAWN: a 1.0 x 1.0 x 1.4 m box in gold film with solar cells fixed on its two broad walls, a camera and a patch on the Earth face.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "longjiang-3-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 1.0, 1.4, seed=721, wings=(0, 0, 0), radiator_face=False, trackers=1)
    for s in (-1, 1):
        cm.body_cells(m, V(s * 0.562, 0.0, 0.0), (s, 0, 0), (0, 1, 0), 0.75, 1.1, (5, 7), label="cells-x")
    cm.camera(m, V(-0.15, 0.15, 0.712), 0.14, 0.26)
    cm.patch_panel(m, V(0.25, -0.2, 0.716), 0.2, 0.2, 2, 2)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
