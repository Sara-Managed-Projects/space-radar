"""An illustrative form: Beijing-3B (2022), a large commercial imaging satellite of DFH (Beijing). NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): DFHZ, BJ3B bus, 4000 kg, 3.0 m long, 2.0 m across, 8.0 m over the panels, 'Hex cyl + 3 pan'.
DRAWN: a hexagonal bus 2.0 m across and 3.0 m long in gold film, a large camera's sunshade on the Earth face, one wing of three panels
for GCAT's 8 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "beijing-3b-form"


def build():
    m = Model(FILE_ID)
    cm.hexbody(m, 1.04, 3.0, seed=691)
    c = V(0, 0.05, 1.512)
    m.add("cam-base", "body", GREY, frustum(c, c + V(0, 0, 0.06), 0.62, 0.62, 24))
    e.barrel(m, "camera", c + V(0, 0, 0.06), (0, 0, 1), 0.55, 0.7, tube="#2A2D33", lip=0.5)
    wing(m, 1, 0.9, 3, 2.25, 1.6, (8, 5), yoke=0.35, sada_r=0.09)
    tracker(m, V(-0.6, -0.6, 1.512), (-0.3, -0.3, 1), r=0.05)
    sensor(m, V(0.6, 0.6, 1.512), (0.3, 0.3, 1), r=0.035)
    ring(m, -1.53, 0.6, 0.12)
    whip(m, V(0, -0.6, 1.512), (0, -0.3, 1), 0.6)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
