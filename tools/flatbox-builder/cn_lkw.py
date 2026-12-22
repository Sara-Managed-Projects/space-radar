"""An illustrative form: an LKW (Ludi Kancha Weixing, land survey) satellite of 2017 and 2018, LKW-1 to LKW-4. NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker CAST (marked uncertain), LKW bus, 2000 kg, 2.0 m long, 1.5 m across, 10 m over the
panels, 'Hex cyl + 3 Pan'.
DRAWN: a hexagonal bus 1.5 m across and 2.0 m long in gold film standing on the Earth face, a large camera's sunshade and dark port
on that face, one wing of three panels for GCAT's three panels and 10 m.
OURS: every part, its size and its place; the camera (the payload is not published)."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "lkw-form"


def build():
    m = Model(FILE_ID)
    cm.hexbody(m, 0.78, 2.0, seed=461)
    c = V(0, 0.05, 1.012)
    m.add("cam-base", "body", GREY, frustum(c, c + V(0, 0, 0.05), 0.48, 0.48, 24))
    e.barrel(m, "camera", c + V(0, 0, 0.05), (0, 0, 1), 0.4, 0.55, tube="#2A2D33", lip=0.36)
    wing(m, 1, 0.68, 3, 2.75, 1.5, (8, 5), yoke=0.35, sada_r=0.09)
    tracker(m, V(-0.45, -0.45, 1.012), (-0.3, -0.3, 1), r=0.04)
    sensor(m, V(0.45, 0.45, 1.012), (0.3, 0.3, 1), r=0.03)
    ring(m, -1.0 - 0.03, 0.5, 0.1)
    thrusters(m, [V(0.45 * math.cos(t), 0.45 * math.sin(t), -1.0 - 0.03) for t in (0.5, 2.1, 3.7, 5.3)], (0, 0, -1), r=0.018)
    whip(m, V(0, -0.45, 1.012), (0, -0.3, 1), 0.5)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
