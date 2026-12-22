"""An illustrative form: ZY-2C (JB-3 3, 2004), the third of CAST's ZY-2 imaging satellites. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): CAST, ZY bus, 1450 kg, 1.8 m long, 2.0 m across, 9.8 m over the panels, 'Box + Pan'.
DRAWN: a 2.0 x 1.8 x 1.8 m bus in gold film, a large camera barrel and a second instrument box on the Earth face, one wing of three
panels for GCAT's 9.8 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "zy-2c-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 2.0, 1.8, 1.8, seed=601, wings=(0, 0, 0), trackers=2)
    wing(m, 1, 1.0, 3, 2.6, 1.5, (8, 5), yoke=0.35, sada_r=0.09)
    e.barrel(m, "camera", V(-0.3, 0.15, 0.912), (0, 0, 1), 0.38, 0.6, tube="#C5CCD6", lip=0.34)
    c = V(0.5, -0.4, 0.912 + 0.3 / 2)
    m.add("inst-core", "body", DARK, box(c, (0.5 - 0.02, 0.5 - 0.02, 0.3 - 0.02)))
    blanket_box(m, "inst-film", c, (0.5, 0.5, 0.3), FOIL_SILVER, faces="xXyYZ", seed=603, cut=0.2, crinkle=0.01, panels=(1, 1))
    m.add("inst-port", "mirror", cm.PORT, box(c + V(0, 0, 0.3 / 2 + 0.025), (0.5 * 0.4, 0.5 * 0.3, 0.004)))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
