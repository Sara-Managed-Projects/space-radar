"""An illustrative form: Taijing-3 02 (2024), an optical satellite of MinoSpace (Beijing) on its MN200 bus. NOT a picture of it: no picture of it from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker MinoSpace (WEINA), MN200 bus, 240 kg, 1.0 / 1.0 m, 5.0 m over the panels, 'Box-cyl+2 pan'.
DRAWN: a 1.0 x 1.0 x 0.8 m bus in gold film carrying the cylinder of a telescope in black film on its Earth face (GCAT's box and
cylinder), two wings of two panels for GCAT's 5 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "taijing-3-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 1.0, 0.8, seed=371, wings=(2, 0.95, 0.75), cells=(5, 4), yoke=0.25, trackers=2)
    cm.telescope(m, V(0.0, 0.0, 0.412), 0.32, 0.6)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
