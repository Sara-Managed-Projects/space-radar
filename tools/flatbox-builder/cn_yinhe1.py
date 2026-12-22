"""An illustrative form: Yinhe-1 (2020), GalaxySpace's first low-orbit broadband test satellite. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): GalaxySpace (YINHE), YH bus, 227 kg, 2.0 m long, 1.0 m across, 5.0 m over the panels, 'Box+pan'.
DRAWN: a 1.0 x 1.0 x 1.2 m bus in gold film, a phased-array face of grey tiles on the Earth face, one wing of three panels for GCAT's
5 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "yinhe-1-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 1.0, 1.2, seed=651, wings=(0, 0, 0), trackers=2)
    wing(m, 1, 0.5, 3, 1.25, 0.85, (5, 4), yoke=0.25, sada_r=0.07)
    cm.phased_array(m, V(0.0, 0.0, 0.66), 0.8, 0.8, 6, 6)
    m.add("array-strut", "body", GREY, merge([rod(V(x, y, 0.612), V(x, y, 0.632), 0.02, 6) for x in (-0.3, 0.3) for y in (-0.3, 0.3)]))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
