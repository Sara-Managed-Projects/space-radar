"""An illustrative form: Shikongxing 01 (2025), a 40 kg cube on Geespace's GPS50 bus. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): GEESP, GPS50 bus, 40 kg, a 0.5 m 'Box' (no wings).
DRAWN: a 0.5 m cube in black film with solar cells fixed on two walls, a GNSS patch and a small camera on the Earth face, whips.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "shikongxing-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.5, 0.5, 0.5, foil=FOIL_BLACK, seed=751, wings=(0, 0, 0), radiator_face=False)
    for s in (-1, 1):
        cm.body_cells(m, V(s * 0.31, 0.0, 0.0), (s, 0, 0), (0, 1, 0), 0.36, 0.36, (4, 4), label="cells-x")
    cm.patch_panel(m, V(0.1, -0.1, 0.266), 0.14, 0.14, 1, 1)
    cm.camera(m, V(-0.1, 0.1, 0.262), 0.06, 0.12)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
