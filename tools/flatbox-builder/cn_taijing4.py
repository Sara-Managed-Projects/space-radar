"""An illustrative form: Taijing-4 03 (2024), a Ku-band radar satellite of MinoSpace (Beijing). NOT a picture of it: no picture of it from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker MinoSpace (WEINA), MN200S bus (marked uncertain), 350 kg, 1.0 / 1.0 m, 6.0 m over the
panels, 'Box+3 pan'. The Taijing-4 series are radar craft.
DRAWN: a 1.0 x 1.0 x 1.0 m bus in gold film, a flat phased-array radar antenna of grey tiles across the Earth face and past it, and one
wing of three panels for GCAT's three panels and 6 m.
OURS: every part, its size and its place; the antenna's size; the wing on one side."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "taijing-4-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 1.0, 1.0, seed=381, wings=(0, 0, 0), trackers=2)
    wing(m, 1, 0.5, 3, 1.5, 0.85, (6, 4), yoke=0.25, sada_r=0.06)
    cm.phased_array(m, V(-0.25, 0.0, 0.6), 2.4, 0.9, 4, 12)
    m.add("array-strut", "body", GREY, merge([rod(V(x, y, 0.512), V(x, y, 0.545), 0.02, 6) for x in (-0.35, 0.35) for y in (-0.3, 0.3)]))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
