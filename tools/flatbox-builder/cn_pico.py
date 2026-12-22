"""An illustrative form: a Chinese picosatellite or small cube of 2 to 11 kg: Zheda Pixing 1B and 1C (2010), LilacSat-2 (2015), Weina 1A and 1B (2018) and Weina 2 (2020). NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): Zhejiang University, HIT, SECM and CAST; 2.5 to 11 kg; boxes of 0.2 x 0.1 x 0.2 m to 0.3 x 0.1 x 0.3 m and 0.2 m
cubes, no wings ('Box').
DRAWN: a 0.2 m cube with solar cells fixed on four walls, a black anodised frame, a UHF whip pair and a small camera.
OURS: every part, its size and its place; the one size for all six (GCAT's range is 0.1 to 0.3 m)."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "cn-pico-box-form"


def build():
    m = Model(FILE_ID)
    m.add("shell", "body", "#2A2D33", box((0, 0, 0), (0.19, 0.19, 0.19)))
    r = [box(V(a * 0.096, b * 0.096, 0), (0.012, 0.012, 0.2)) for a in (-1, 1) for b in (-1, 1)]
    r += [box(V(a * 0.096, 0, b * 0.096), (0.012, 0.2, 0.012)) for a in (-1, 1) for b in (-1, 1)]
    m.add("rail", "body", "#8E959F", merge(r))
    for s in (-1, 1):
        cm.body_cells(m, V(s * 0.0985, 0.0, 0.0), (s, 0, 0), (0, 1, 0), 0.16, 0.16, (2, 3), label="cells-x")
        cm.body_cells(m, V(0.0, s * 0.0985, 0.0), (0, s, 0), (0, 0, 1), 0.16, 0.16, (2, 3), label="cells-y")
    m.add("cam-ring", "body", GREY, frustum(V(0.04, 0.04, 0.095), V(0.04, 0.04, 0.115), 0.02, 0.02, 12))
    m.add("cam-lens", "mirror", cm.PORT, disc(V(0.04, 0.04, 0.119), (0, 0, 1), 0.016, 12))
    for a in (-1, 1):
        whip(m, V(a * 0.09, -a * 0.09, -0.095), (a, -a, -0.3), 0.3, r=0.002)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
