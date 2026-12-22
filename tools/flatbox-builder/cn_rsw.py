"""An illustrative form: a 300 kg flat test satellite of China's internet-constellation trials (RSW-01 and -02, 2021; the 2022-056B craft; JSW-03 and Xingwang 05-01, 2024). NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): CAST, DFH or Yinhe made (each marked), about 300 kg, 2.5 m long, 0.8 m across, 2.5 m over the panels, 'Box + 2
Pan', the same figures for all five. Their names are communication-technology test craft.
DRAWN: a flat 1.6 x 0.8 x 0.3 m bus in gold film with a phased-array face of grey tiles toward the Earth, two single-panel wings for
GCAT's 2.5 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "cn-flat-test-sat-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.6, 0.8, 0.3, seed=511, wings=(1, 0.42, 0.7), cells=(3, 4), yoke=0.04, trackers=1, ring_r=0.18)
    cm.phased_array(m, V(0.0, 0.0, 0.26), 1.3, 0.62, 4, 8)
    m.add("array-strut", "body", GREY, merge([rod(V(x, y, 0.14), V(x, y, 0.21), 0.015, 6) for x in (-0.5, 0.5) for y in (-0.2, 0.2)]))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
