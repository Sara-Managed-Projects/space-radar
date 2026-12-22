"""An illustrative form: Tianping-2A (2022), a 40 kg calibration smallsat on the TP-2 bus. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): CHFEN/CASIC, TP-2 bus, 40 kg, 0.4 / 0.4 / 1.2 m, 'Box+2 pan'.
DRAWN: a 0.4 m cube in silver film, two single-panel wings for GCAT's 1.2 m, laser retroreflectors and a patch on the Earth face.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "tianping-2a-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.4, 0.4, 0.4, foil=FOIL_SILVER, seed=831, wings=(1, 0.3, 0.35), cells=(2, 3), yoke=0.05)
    for k, (x, y) in enumerate(((-0.1, 0.1), (-0.1, -0.02), (0.02, 0.1))):
        c = V(x, y, 0.212)
        m.add("lrr-cup", "body", GREY, frustum(c, c + V(0, 0, 0.02), 0.022, 0.022, 10))
        m.add("lrr-prism", "mirror", cm.PORT, disc(c + V(0, 0, 0.024), (0, 0, 1), 0.018, 10))
    cm.patch_panel(m, V(0.09, -0.09, 0.216), 0.1, 0.1, 1, 1)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
