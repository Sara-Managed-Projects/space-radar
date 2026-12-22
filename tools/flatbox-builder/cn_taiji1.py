"""An illustrative form: Taiji-1 (KX-09, 2019), the CAS gravitational-wave technology test satellite. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): CNSSC, KX-09 bus, 100 kg, 1.0 m long, 0.5 m across, 2.0 m over the panels, 'Box + 2 pan'. It tests the drag-free
control and laser interferometry a space gravitational-wave observatory needs.
DRAWN: a 0.6 x 0.6 x 1.0 m bus in gold film, a small optical window, thruster clusters on the sides, two wings of two panels for
GCAT's 2 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "taiji-1-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.6, 0.6, 1.0, seed=641, wings=(2, 0.33, 0.5), cells=(3, 4), yoke=0.04)
    for s in (-1, 1):
        thrusters(m, [V(s * 0.345, y, z) for y in (-0.08, 0.08) for z in (-0.25, 0.25)], (s, 0, 0), r=0.012)
    m.add("bench-ring", "body", GREY, frustum(V(0, 0, 0.512), V(0, 0, 0.528), 0.08, 0.08, 16))
    m.add("bench-window", "mirror", cm.PORT, disc(V(0.0, 0.0, 0.532), (0, 0, 1), 0.06, 16))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
