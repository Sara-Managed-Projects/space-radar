"""An illustrative form: Xinzhengcheng 01 (2026), a 100 kg ZHWK test satellite. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): ZHWK, XZC1 bus, 100 kg, 0.5 / 1.0 / 1.0 m, 'Cyl'.
DRAWN: a 1.0 m wide, 0.5 m tall cylinder with a band of body-mounted cells, a patch and a small camera on the Earth face, whips.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "xzc-01-form"


def build():
    m = Model(FILE_ID)
    m.add("hull", "foil", "#C3C9D0", frustum(V(0, 0, -0.25), V(0, 0, 0.25), 0.5, 0.5, 24))
    m.add("cells", "body", "#24386E", frustum(V(0, 0, -0.2), V(0, 0, 0.2), 0.505, 0.505, 24, caps=False))
    cm.patch_panel(m, V(0.15, -0.1, 0.254), 0.16, 0.16, 1, 1)
    cm.camera(m, V(-0.15, 0.1, 0.25), 0.06, 0.12)
    ring(m, -0.27, 0.25, 0.08)
    for a in (-1, 1):
        whip(m, V(a * 0.3, 0, -0.25), (a * 0.3, 0, -1), 0.4)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
