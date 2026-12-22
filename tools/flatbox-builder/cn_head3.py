"""An illustrative form: a HEAD-3 (3A to 3E, also Jiaotong-6 to -10, 2023) AIS satellite of HEAD Aerospace. NOT a picture of any of them:
no picture of them from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): WN100 bus by IMICAS, 40 kg, 0.5 m long, 0.2 m across (marked uncertain), about 2 m over the panels, 'Box + 2 Pan';
the payload an AIS receiver.
DRAWN: a 0.3 x 0.2 x 0.5 m bus in black film, the AIS receiver's long VHF whips, a UHF patch, two wings of two panels for GCAT's 2 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "head-3-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.3, 0.2, 0.5, foil=FOIL_BLACK, seed=351, wings=(2, 0.38, 0.32), cells=(3, 3), yoke=0.1, whips=0, trackers=1)
    for a in (-1, 1):
        whip(m, V(a * 0.1, 0.06 * a, 0.255), (0.6 * a, 0.0, 1), 0.75, r=0.005)
    cm.patch_panel(m, V(0.0, -0.03, 0.262), 0.12, 0.1, 1, 1)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
