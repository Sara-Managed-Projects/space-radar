"""An illustrative form: a Macao Science-1 (Aomen Kexue 1A and 1B, 2023) geomagnetic satellite. NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): DFH (marked), 200 kg, 1.5 m long, 1.0 m across, 4.0 m over the panels, 'Box + 2 Pan'. The pair measure the
geomagnetic field, which needs magnetometers held away from the bus on a boom.
DRAWN: a 1.0 x 1.0 x 1.5 m bus in gold film, a long folding boom off the -Y side with two magnetometer heads on it, a star-tracker
pair, two wings of two panels for GCAT's 4 m.
OURS: every part, its size and its place; the boom's length."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "aomen-kexue-1-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 1.0, 1.5, seed=591, wings=(2, 0.65, 0.75), cells=(4, 4), yoke=0.12, trackers=2, radiator_face=False)
    b0 = V(0.0, -0.545, 0.4)
    m.add("boom-hinge", "body", GREY, box(b0 + V(0, -0.03, 0), (0.12, 0.06, 0.12)))
    pts = [b0 + V(0, -0.06, 0), b0 + V(0, -1.4, 0.1), b0 + V(0, -2.8, 0.2)]
    m.add("boom", "body", "#2A2D33", merge([rod(pts[0], pts[1], 0.025, 8), rod(pts[1], pts[2], 0.022, 8)]))
    m.add("boom-joint", "body", GREY, box(pts[1], (0.07, 0.07, 0.07)))
    m.add("mag-head", "body", "#E2E5E8", merge([box(pts[1] + V(0, -0.3, 0.02), (0.08, 0.1, 0.08)), box(pts[2], (0.1, 0.12, 0.1))]))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
