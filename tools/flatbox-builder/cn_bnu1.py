"""An illustrative form: BNU-1 (Jingshi 1, 2019), a 16 kg Beijing Normal University polar-observation smallsat. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): Beijing Normal University, 16 kg, 0.3 / 0.3 / 1.0 m, 'Box + pan'.
DRAWN: a 0.22 x 0.34 x 0.3 m bus in black anodised film, two single-panel wings for GCAT's 1 m, a small camera and whips.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "bnu-1-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.22, 0.34, 0.3, foil=FOIL_BLACK, seed=811, wings=(1, 0.3, 0.3), cells=(2, 3), yoke=0.03, radiator_face=False)
    cm.camera(m, V(0.0, 0.06, 0.162), 0.04, 0.08)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
