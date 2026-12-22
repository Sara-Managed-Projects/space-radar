"""An illustrative form: one of the 2016 SECM small satellites: Spark 1 and 2 (hyperspectral) and Yijian (a multispectral imager). NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): SECM (Shanghai Engineering Center for Microsatellites), 43 to 60 kg, 0.6 m long, 0.4 m across, 1.0 m over the
panels, 'Box + 2 pan', the same size for all three.
DRAWN: a 0.4 x 0.4 x 0.6 m bus in gold film, a camera on the Earth face, two short wings of one panel for GCAT's 1 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "spark-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.4, 0.4, 0.6, seed=531, wings=(1, 0.25, 0.5), cells=(2, 4), yoke=0.04)
    cm.camera(m, V(0.0, 0.04, 0.312), 0.09, 0.18)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
