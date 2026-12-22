"""An illustrative form: a Beijing-3C imaging satellite of 2024 (01 to 04), built by DFH (Beijing) on its BJ3C bus. NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker DFHZ, BJ3C bus, 1000 kg, 1.0 m long, 1.0 m across, 5.0 m over the panels, 'Hex cyl
+ 3 pan'.
DRAWN: a hexagonal bus 1.0 m across and long in gold film, a camera barrel on the Earth face, one wing of three panels for GCAT's
three panels and 5 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "beijing-3c-form"


def build():
    m = Model(FILE_ID)
    cm.hexbody(m, 0.52, 1.0, seed=471)
    e.barrel(m, "camera", V(0, 0.03, 0.512), (0, 0, 1), 0.26, 0.45, tube="#C5CCD6", lip=0.24)
    wing(m, 1, 0.45, 3, 1.4, 0.9, (6, 4), yoke=0.25, sada_r=0.07)
    tracker(m, V(-0.3, -0.3, 0.512), (-0.3, -0.3, 1), r=0.04)
    sensor(m, V(0.3, 0.3, 0.512), (0.3, 0.3, 1), r=0.03)
    ring(m, -0.5 - 0.03, 0.32, 0.1)
    thrusters(m, [V(0.3 * math.cos(t), 0.3 * math.sin(t), -0.5 - 0.03) for t in (0.5, 2.1, 3.7, 5.3)], (0, 0, -1), r=0.018)
    whip(m, V(0, -0.3, 0.512), (0, -0.3, 1), 0.5)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
