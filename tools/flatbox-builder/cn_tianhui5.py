"""An illustrative form: a Tianhui-5 mapping satellite (5A to 5D, 2023 and 2024). NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker DFH (Beijing), CAST-2000 bus (marked uncertain), 1000 kg, 2.0 m long, 2.0 m across, 14 m
over the panels, 'Box + 2 Pan'.
DRAWN: a 2.0 m bus in gold film with white radiators, three camera barrels on the Earth face (mapping craft look forward, down and
back), an X-band horn, two wings of three panels for GCAT's 14 m.
OURS: every part, its size and its place; the cameras (the payload is not published)."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "tianhui-5-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 2.0, 2.0, 2.0, seed=481, wings=(3, 1.9, 1.3), cells=(7, 5), yoke=0.35, trackers=2)
    for x, tilt in ((-0.55, -0.35), (0.0, 0.0), (0.55, 0.35)):
        e.barrel(m, "camera", V(x, 0.2, 1.012), (tilt, 0, 1), 0.2, 0.5, tube="#C5CCD6", lip=0.18)
    k_ = V(0.6, -0.6, 1.012)
    m.add("x-horn", "body", WHITE, frustum(k_ + V(0, 0, 0.05), k_ + V(0, 0, 0.2), 0.035, 0.08, 10, caps=False))
    m.add("x-post", "body", GREY, frustum(k_, k_ + V(0, 0, 0.05), 0.03, 0.03, 6))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
