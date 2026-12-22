"""An illustrative form: a Zhuhai-1 OVS video satellite of Orbita (Zhuhai), OVS-2 (2018) and OVS-3 (2019). NOT a picture of either:
no picture of them from a source this project may use shows the craft deployed.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): Zhuhai-1 OVS-2 and the 2019 group's OVS-3, OVS-1 bus by HARB, 95 kg, 0.5 x 0.5 x 1.0 m, 'Box'. China Daily (Zhuhai,
28 Apr 2018): the second group, photographed by Orbita on the rocket's dispenser (looked at only: dark stacked craft, nothing
deployed).
DRAWN: a 0.5 x 0.5 x 1.0 m bus in black film standing on its long axis, a video camera looking down from the Earth face, an X-band
antenna, and two wings of three panels.
OURS: every part, its size and its place; the wings (the array is not published)."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "zhuhai-1-ovs-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.5, 0.5, 1.0, foil=FOIL_BLACK, top=FOIL_SILVER, seed=311, wings=(3, 0.42, 0.45), cells=(4, 4), wing_z=0.15)
    cm.camera(m, V(0.0, 0.05, 0.512), 0.11, 0.22)
    k_ = V(0.17, -0.17, 0.512)
    m.add("x-horn", "body", WHITE, frustum(k_ + V(0, 0, 0.04), k_ + V(0, 0, 0.12), 0.02, 0.045, 10, caps=False))
    m.add("x-post", "body", GREY, frustum(k_, k_ + V(0, 0, 0.04), 0.015, 0.015, 6))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
