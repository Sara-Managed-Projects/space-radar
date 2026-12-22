"""An illustrative form: a 50 kg Chinese imaging or test smallsat of 2023 to 2025: the HIT/DFH WSX pair of 2024-085, Honghu-2, and the two GSP50 Shutianyuxing test craft. NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): about 50 kg each; 0.5 m long, 0.3 to 0.5 m across, about 1.0 m over the panels; 'Box + 2 pan' or 'Box + pan'.
DRAWN: a 0.4 x 0.4 x 0.6 m bus in black film, a camera and an X-band patch on the Earth face, two single-panel wings for GCAT's 1 m.
OURS: every part, its size and its place; one size for the five (GCAT's range)."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "cn-smallsat-50kg-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.4, 0.4, 0.6, foil=FOIL_BLACK, seed=701, wings=(1, 0.28, 0.5), cells=(2, 4), yoke=0.04)
    cm.camera(m, V(-0.05, 0.05, 0.312), 0.09, 0.18)
    cm.patch_panel(m, V(0.12, -0.12, 0.316), 0.1, 0.1, 1, 1)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
