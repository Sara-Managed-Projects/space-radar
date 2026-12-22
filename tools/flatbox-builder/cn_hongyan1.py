"""An illustrative form: Hongyan-1 'Chongqing' (2018), the test satellite of CASC's Hongyan constellation. NOT a picture
of it: no picture of it from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT: launched 29 Dec 2018 on a Long March 2D. GCAT (McDowell, CC BY 4.0): Hongyan bus,
about 500 kg, 1.5 m long, 1.0 m across, about 5 m over the panels, 'Box + 2 pan?' (each figure marked uncertain).
DRAWN: a 1.0 x 1.0 x 1.5 m bus in gold film with a white radiator side, a patch-antenna plate and two small dishes on the Earth face,
two wings of two panels for GCAT's 5 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "hongyan-1-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 1.0, 1.5, seed=331, wings=(2, 0.85, 0.8), cells=(5, 5), yoke=0.25, trackers=2)
    cm.patch_panel(m, V(-0.2, 0.15, 0.765), 0.45, 0.45, 4, 4)
    import cn_geokit as k
    for x, y in ((0.3, -0.3), (0.3, 0.3)):
        k.small_dish(m, "ka-dish", V(x, y, 0.77), (0, 0.2 * (1 if y > 0 else -1), 1), 0.12, post=0.15)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
