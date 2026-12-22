"""An illustrative form: a Daqi atmospheric-monitoring satellite (Daqi-1, 2022; Daqi-2, 2026) of CAST. NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): CAST, ZY bus, 2600 kg, 1.8 m long, 2.0 m across, 9.0 m over the panels, 'Box + Pan'. Daqi-1 carries an
atmospheric lidar among its instruments.
DRAWN: a 2.0 x 2.0 x 1.8 m bus in gold film, the lidar's large telescope barrel and three instrument boxes on the Earth face, one wing
of three panels for GCAT's 9 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "daqi-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 2.0, 2.0, 1.8, seed=551, wings=(0, 0, 0), trackers=2)
    wing(m, 1, 1.0, 3, 2.5, 1.6, (8, 5), yoke=0.35, sada_r=0.09)
    cm.telescope(m, V(-0.35, 0.2, 0.912), 0.5, 0.7)
    for x, y, sx, sy in ((0.55, 0.55, 0.5, 0.45), (0.55, -0.15, 0.4, 0.5), (-0.4, -0.65, 0.6, 0.35)):
        c = V(x, y, 0.912 + 0.15)
        m.add("inst-core", "body", DARK, box(c, (sx - 0.02, sy - 0.02, 0.28)))
        blanket_box(m, "inst-film", c, (sx, sy, 0.3), FOIL_SILVER, faces="xXyYZ", seed=553 + int(10 * x), cut=0.2, crinkle=0.01, panels=(1, 1))
        m.add("inst-port", "mirror", cm.PORT, box(c + V(0, 0, 0.21), (sx * 0.4, sy * 0.3, 0.004)))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
