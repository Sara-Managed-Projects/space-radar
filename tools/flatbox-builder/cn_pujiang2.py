"""An illustrative form: Pujiang-2 (2022), a remote-sensing satellite of SAST (Shanghai). NOT a picture of it: no picture of it from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker SAST, PJ bus, 2000 kg, 4.0 / 3.0 m, 7.5 m over the panels, 'Box + 2 pan?' (the shape
marked uncertain).
DRAWN: a 2.2 x 2.2 x 4.0 m bus standing on its long axis in gold film, a white radiator side, two camera barrels and a data dish on the
Earth face, two wings of two panels for GCAT's 7.5 m.
OURS: every part, its size and its place; the payload (not published)."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "pujiang-2-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 2.2, 2.2, 4.0, seed=401, wings=(2, 1.35, 1.2), cells=(6, 6), yoke=0.3, trackers=2, wing_z=0.4)
    for x in (-0.45, 0.45):
        cm.camera(m, V(x, 0.2, 2.012), 0.32, 0.6)
    import cn_geokit as k
    k.small_dish(m, "data-dish", V(0.6, -0.75, 2.02), (0, -0.3, 1), 0.22, post=0.25)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
