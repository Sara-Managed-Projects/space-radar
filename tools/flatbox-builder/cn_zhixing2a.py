"""An illustrative form: Zhixing-2A (Jinan Kechuang, 2024), a small satellite of Zhixing (Smart Satellite). NOT a picture of it: no picture of it from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker ZHIXJ, ZX-2A bus, 50 kg, a 0.4 m 'Box' (no panels).
DRAWN: a 0.4 m cube in black film with solar cells fixed on two walls, a small camera and a patch on the Earth face, whips.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "zhixing-2a-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.4, 0.4, 0.4, foil=FOIL_BLACK, seed=411, wings=(0, 0, 0), radiator_face=False)
    for s in (-1, 1):
        cm.body_cells(m, V(s * 0.262, 0.0, 0.0), (s, 0, 0), (0, 1, 0), 0.28, 0.28, (4, 4))
    cm.camera(m, V(-0.06, 0.06, 0.212), 0.06, 0.12)
    cm.patch_panel(m, V(0.1, -0.1, 0.216), 0.1, 0.1, 1, 1)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
