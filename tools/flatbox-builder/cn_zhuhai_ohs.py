"""An illustrative form: a Zhuhai-1 OHS hyperspectral satellite of Orbita (Zhuhai): OHS-02 (2018), OHS-3B and OHS-3D (2019).
NOT a picture of any of them: no picture of them from a source this project may use shows the craft deployed.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): OHS-1 bus by HARB, 69 kg, 0.5 x 0.4 x 1.0 m, 'Box'. China Daily (Zhuhai, 28 Apr 2018): the group on its dispenser
(looked at only, nothing deployed).
DRAWN: a 0.5 x 0.4 x 1.0 m bus in black film standing on its long axis, the hyperspectral camera's box with its slit window on the
Earth face, an X-band antenna, and two wings of two panels.
OURS: every part, its size and its place; the wings (the array is not published)."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "zhuhai-1-ohs-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.5, 0.4, 1.0, foil=FOIL_BLACK, top=FOIL_SILVER, seed=313, wings=(2, 0.45, 0.42), cells=(4, 4), wing_z=0.15)
    c = V(-0.04, 0.02, 0.512 + 0.09)
    m.add("hsi-box", "body", "#B9BEC6", box(c, (0.26, 0.24, 0.18)))
    m.add("hsi-slit", "mirror", cm.PORT, box(c + V(0, 0, 0.093), (0.18, 0.05, 0.006)))
    k_ = V(0.18, -0.14, 0.512)
    m.add("x-horn", "body", WHITE, frustum(k_ + V(0, 0, 0.04), k_ + V(0, 0, 0.12), 0.02, 0.045, 10, caps=False))
    m.add("x-post", "body", GREY, frustum(k_, k_ + V(0, 0, 0.04), 0.015, 0.015, 6))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
