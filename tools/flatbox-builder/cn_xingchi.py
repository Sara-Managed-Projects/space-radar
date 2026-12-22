"""An illustrative form: a Xingchi-1 satellite (02A and 02B, 2023) of MinoSpace on its MN35 bus. NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): MinoSpace (WEINA), MN35 bus, 35 kg, 0.3 / 0.3 / 1.0 m, 'Box + 2 pan'.
DRAWN: a 0.3 x 0.3 x 0.5 m bus in black film, a small camera on the Earth face, two single-panel wings for GCAT's 1 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "xingchi-1-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.3, 0.3, 0.5, foil=FOIL_BLACK, seed=571, wings=(1, 0.3, 0.42), cells=(2, 4), yoke=0.03)
    cm.camera(m, V(0.0, 0.03, 0.262), 0.07, 0.14)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
