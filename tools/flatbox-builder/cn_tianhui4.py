"""An illustrative form: a Tianhui-4 satellite (4A and 4B, 2021). NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker DFH (Beijing), CAST-2000 bus (marked uncertain), 1000 kg, 1.0 m long, 1.0 m across, 3.0 m
over the panels, 'Box + 2 Pan'.
DRAWN: a 1.0 m bus in gold film with a white radiator, a camera and a patch plate on the Earth face, two single-panel wings for GCAT's
3 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "tianhui-4-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 1.0, 1.0, seed=491, wings=(1, 0.75, 0.8), cells=(4, 4), yoke=0.25, trackers=2)
    cm.camera(m, V(-0.15, 0.1, 0.512), 0.17, 0.32)
    cm.patch_panel(m, V(0.25, -0.2, 0.515), 0.3, 0.3, 3, 3)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
