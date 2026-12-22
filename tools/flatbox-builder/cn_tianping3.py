"""An illustrative form: a Tianping-3 calibration satellite (3A and 3B, 2024 and 2025) of CASIC and Zhejiang University. NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): TP-3 bus, 0.3 / 0.3 / 0.6 m, 'Box', the same for all four. The Tianping series are calibration craft for ground
radars and cameras.
DRAWN: a 0.3 x 0.3 x 0.6 m box in silver film with solar cells on two walls, a cluster of corner reflectors and a calibration lamp
on the Earth face, whips.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "tianping-3-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.3, 0.3, 0.6, foil=FOIL_SILVER, seed=521, wings=(0, 0, 0), radiator_face=False)
    for s in (-1, 1):
        cm.body_cells(m, V(s * 0.212, 0.0, 0.0), (s, 0, 0), (0, 1, 0), 0.2, 0.46, (3, 6))
    cr = []
    for x, y in ((-0.06, -0.06), (0.06, -0.06), (-0.06, 0.06)):
        c = V(x, y, 0.32)
        cr += [box(c + V(0, 0, 0.0), (0.09, 0.09, 0.004)), box(c + V(0.0, -0.045, 0.045), (0.09, 0.004, 0.09)), box(c + V(-0.045, 0.0, 0.045), (0.004, 0.09, 0.09))]
    m.add("corner-reflector", "body", "#E2E5E8", merge(cr))
    m.add("lamp", "body", "#F2F0E6", frustum(V(0.07, 0.07, 0.312), V(0.07, 0.07, 0.35), 0.025, 0.02, 10))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
