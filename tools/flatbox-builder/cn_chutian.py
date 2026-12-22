"""An illustrative form: a Chutian-2 satellite (A and B, 2025) of CASIC. NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): CASIC, Chutian bus, 150 kg, 1.0 m long, 0.5 m across, 3.5 m over the panels, 'Box + 2 pan?'.
DRAWN: a 0.5 x 0.5 x 1.0 m bus in gold film, a camera and a patch plate on the Earth face, two wings of two panels for GCAT's 3.5 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "chutian-2-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.5, 0.5, 1.0, seed=561, wings=(2, 0.65, 0.55), cells=(4, 4), yoke=0.12)
    cm.camera(m, V(-0.08, 0.05, 0.512), 0.1, 0.2)
    cm.patch_panel(m, V(0.14, -0.13, 0.515), 0.14, 0.14, 2, 2)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
