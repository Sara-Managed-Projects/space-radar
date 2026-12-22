"""An illustrative form: SDGSAT-1 (2021), the CAS sustainable-development science satellite. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): IMICAS, SDGSAT bus, 500 kg, 2.0 m long, 1.0 m across, 3.0 m over the panels, 'Box+pan'. It carries a thermal
infrared imager, a glimmer (night-light) imager and a multispectral imager.
DRAWN: a 1.0 x 1.0 x 2.0 m bus in gold film, three instrument barrels on the Earth face, one wing of two panels for GCAT's 3 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "sdgsat-1-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 1.0, 2.0, seed=621, wings=(0, 0, 0), trackers=2)
    wing(m, 1, 0.5, 2, 1.0, 0.9, (5, 4), yoke=0.25, sada_r=0.07)
    for x, y, r in ((-0.22, 0.2, 0.17), (0.22, 0.2, 0.13), (0.0, -0.25, 0.12)):
        e.barrel(m, "camera", V(x, y, 1.012), (0, 0, 1), r, 0.35, tube="#C5CCD6", lip=r * 0.9)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
