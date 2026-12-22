"""An illustrative form: Goumang (TECMS, 2022), CAST's terrestrial ecosystem carbon-monitoring satellite. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): CAST, CAST-968 bus (marked uncertain), 1500 kg, 1.0 m long, 1.0 m across, 4.0 m over the panels, 'Box + 2 Pan'.
It carries a vegetation lidar and multi-angle imagers.
DRAWN: a 1.4 x 1.2 x 1.4 m bus in gold film, the lidar's telescope and two imager barrels on the Earth face, two single-panel wings
for GCAT's 4 m.
OURS: every part, its size and its place; the bus a little larger than GCAT's marked 1.0 m, for its 1500 kg."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "goumang-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.4, 1.2, 1.4, seed=681, wings=(1, 1.1, 1.0), cells=(5, 4), yoke=0.2, trackers=2)
    cm.telescope(m, V(-0.25, 0.1, 0.712), 0.32, 0.5)
    for x, tilt in ((0.4, 0.4), (0.4, -0.4)):
        e.barrel(m, "camera", V(x, tilt * 0.6, 0.712), (0, tilt, 1), 0.1, 0.25, tube="#C5CCD6", lip=0.09)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
