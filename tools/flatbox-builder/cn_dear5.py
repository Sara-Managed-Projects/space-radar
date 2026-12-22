"""An illustrative form: DEAR-5 (2025), a 300 kg satellite on ZYK's DEAR A10 bus. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): ZYK, DEAR A10 bus, 300 kg, a 1.0 m box, 'Box+2 pan'.
DRAWN: a 1.0 m bus in gold film, a camera and an instrument box on the Earth face, two wings of two panels.
OURS: every part, its size and its place; the wings' length."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "dear-5-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 1.0, 1.0, seed=741, wings=(2, 0.7, 0.75), cells=(4, 4), yoke=0.2, trackers=2)
    cm.camera(m, V(-0.18, 0.12, 0.512), 0.15, 0.3)
    cm.patch_panel(m, V(0.25, -0.2, 0.515), 0.25, 0.25, 3, 3)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
