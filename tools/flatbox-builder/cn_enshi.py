"""An illustrative form: Enshi Xidou Shanquan (2025), a 10 kg cubesat. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): 10 kg, 0.3 / 0.2 / 0.3 m, 'Box+ 2 pan'.
DRAWN: a 6U-size 0.2 x 0.1 x 0.3 m box in black anodised film, two single-panel wings, a small camera and whips.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "enshi-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.2, 0.12, 0.3, foil=FOIL_BLACK, seed=851, wings=(1, 0.3, 0.2), cells=(2, 2), yoke=0.02, radiator_face=False)
    cm.camera(m, V(0.0, 0.0, 0.162), 0.035, 0.06)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
