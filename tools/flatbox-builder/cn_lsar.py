"""An illustrative form: a Ludi Tance-1 (L-SAR 01A and 01B, 2022) L-band radar satellite of SAST. NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): SAST, LSAR bus, 3200 kg, 2.0 m long, 2.0 m across, 10 m over the panels, 'Box + 4 Pan'. The pair fly an L-band
SAR in formation.
DRAWN: a 2.0 m bus in gold film, a long flat L-band phased array of grey tiles on struts over the Earth face, four panels in two wings for GCAT's
10 m.
OURS: every part, its size and its place; the array's 8 x 1.6 m size (not published)."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "lt-1-sar-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 2.0, 2.0, 2.0, seed=541, wings=(2, 1.7, 1.4), cells=(7, 6), yoke=0.25, trackers=2)
    cm.phased_array(m, V(0.0, 0.0, 1.3), 8.0, 1.6, 4, 20)
    m.add("array-strut", "body", GREY, merge([rod(V(x, y, 1.012), V(x, y, 1.245), 0.04, 8) for x in (-0.7, 0.7) for y in (-0.5, 0.5)]))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
