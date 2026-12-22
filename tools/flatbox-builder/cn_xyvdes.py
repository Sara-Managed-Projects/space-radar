"""An illustrative form: Jiaotong VDES (2022), a 500 kg maritime data satellite on the Xingyun bus. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): SANJ9, Xingyun bus, 500 kg, 1.5 / 1.0 / 4.0 m, 'Box+2 pan'.
DRAWN: a 1.0 x 1.0 x 1.5 m bus in gold film, two wings of one panel for GCAT's 4 m, crossed VHF dipoles and a patch on the Earth face.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "xingyun-vdes-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 1.0, 1.5, seed=841, wings=(1, 1.2, 0.9), cells=(5, 4), yoke=0.12, trackers=1)
    c = V(0.0, 0.0, 0.762)
    m.add("vhf-mast", "body", GREY, frustum(c, c + V(0, 0, 0.2), 0.03, 0.03, 8))
    m.add("vhf-dipole", "body", WHITE, merge([rod(c + V(0, 0, 0.18 + 0.02 * k), c + V(math.cos(t) * 0.9, math.sin(t) * 0.9, 0.18 + 0.02 * k), 0.008, 6)
                                               for k, t in enumerate((0.785, 2.356, 3.927, 5.498))]))
    cm.patch_panel(m, V(-0.3, 0.3, 0.766), 0.2, 0.2, 2, 2)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
