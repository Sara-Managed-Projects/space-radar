"""An illustrative form: a Chinese direct-to-cell test satellite of 2026: the Qianfan DTC 01 and China Mobile (Zhongguo Yidong) 02 pair. NOT a picture of either: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): SECM (Qianfan bus) and GalaxySpace (Yidong bus), 300 kg each, 0.3 / 3.0 / 10.0 m, 'Box+pan'.
DRAWN: a flat 3.0 x 1.6 x 0.3 m body in silver film with a large phased-array face to the Earth, and one long wing of three panels for
GCAT's 10 m. One form for the pair, which GCAT gives the same size and shape.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "dtc-test-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.6, 3.0, 0.3, foil=FOIL_SILVER, seed=911, wings=(0, 0, 0), radiator_face=False, trackers=1, ring_r=0.25)
    cm.phased_array(m, V(0.0, 0.0, 0.22), 1.4, 2.7, 8, 14)
    wing(m, 1, 0.8, 3, 2.7, 1.5, (8, 5), yoke=0.3, sada_r=0.07)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
