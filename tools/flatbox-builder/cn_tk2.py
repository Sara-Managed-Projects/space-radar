"""An illustrative form: Tiankun-2 (TK-2, 2022), CASIC's small technology satellite on the TK-1 bus. NOT a picture of it: no picture of it from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker CHFEN (CASIC's Space Engineering Development), TK-1 bus, 90 kg, 1.0 / 0.7 m, 2.7 m
over the panels, 'Box + 4 pan'.
DRAWN: a 0.7 x 0.7 x 1.0 m bus in gold film, a camera and a patch plate on the Earth face, two wings of two panels for GCAT's four
panels and 2.7 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "tiankun-2-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.7, 0.7, 1.0, seed=391, wings=(2, 0.42, 0.55), cells=(4, 4), yoke=0.12)
    cm.camera(m, V(-0.12, 0.1, 0.512), 0.1, 0.2)
    cm.patch_panel(m, V(0.16, -0.12, 0.515), 0.2, 0.2, 2, 2)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
