"""An illustrative form: a Xingyun-2 (01 and 02, 2020) IoT test satellite of CASIC's Aerospace Xingyun. NOT a picture of either: no
picture of them from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): Xingyun bus, 93 kg, 0.5 x 0.5 x 0.5 m, 'Box'. the pair are CASIC's IoT test craft (Xingyun
constellation).
DRAWN: a 0.5 m cube in gold film with a patch-antenna plate on the Earth face, a laser terminal on the
side facing along the track, and two wings of two panels.
OURS: every part, its size and its place; the wings (the array is not published)."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "xingyun-2-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.5, 0.5, 0.5, seed=321, wings=(2, 0.42, 0.42), cells=(4, 4))
    cm.patch_panel(m, V(0.03, 0.04, 0.265), 0.3, 0.3, 4, 4)
    cm.laser_terminal(m, V(-0.12, 0.29, 0.0), r=0.05)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
