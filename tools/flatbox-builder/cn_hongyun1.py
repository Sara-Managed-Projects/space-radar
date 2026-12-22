"""An illustrative form: Hongyun-1 (2018), the first test satellite of CASIC's Hongyun broadband constellation. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): CASIC, Hongyun bus, 250 kg, 1.5 m long, 0.5 m across, 4.0 m over the panels, 'Box+2 pan'.
DRAWN: a 1.5 x 0.6 x 0.6 m bus in gold film, a phased-array face on the Earth face, two wings of two panels for GCAT's 4 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "hongyun-1-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.6, 0.6, 1.5, seed=631, wings=(2, 0.75, 0.55), cells=(4, 4), yoke=0.12, wing_z=0.3)
    cm.phased_array(m, V(0.0, 0.0, 0.8), 0.5, 0.5, 4, 4)
    m.add("array-strut", "body", GREY, merge([rod(V(x, y, 0.762), V(x, y, 0.772), 0.015, 6) for x in (-0.18, 0.18) for y in (-0.18, 0.18)]))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
