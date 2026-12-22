"""An illustrative form: a Guangchuan (01 and 02, 2024) laser-relay satellite of Beijing Lanta Guangchuan. NOT a picture of either: no
picture of them from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT: launched together on a Zhuque-2E (Nov 2024); the operator's name is a laser-relay venture.
GCAT (McDowell, CC BY 4.0): maker LTZH, about 250 kg, 0.5 m long, 1.8 m across, about 6 m over the panels, 'Box + 2 pan' (marked uncertain).
DRAWN: a flat 1.8 x 1.0 x 0.5 m bus in gold film, two laser terminals on its top face, an X-band horn and a GNSS patch, two wings
of two panels for GCAT's 6 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "guangchuan-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 1.8, 0.5, seed=341, wings=(2, 0.95, 0.8), cells=(5, 5), yoke=0.25, trackers=2)
    for y in (-0.5, 0.5):
        cm.laser_terminal(m, V(0.0, y, 0.265), r=0.08)
    k_ = V(0.3, 0.0, 0.265)
    m.add("x-horn", "body", WHITE, frustum(k_ + V(0, 0, 0.04), k_ + V(0, 0, 0.14), 0.025, 0.06, 10, caps=False))
    m.add("x-post", "body", GREY, frustum(k_, k_ + V(0, 0, 0.04), 0.02, 0.02, 6))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
