"""An illustrative form: a Chinese military satellite, drawn for catalogue objects whose public names (YAOGAN OBJECT A to G,
YAOGAN-51 OBJECT A to C, YAOGAN-49 01 OBJECT A to C, YAOGAN-56 22 to 27) say only that they belong to a Yaogan launch. NOT a picture
of any of them, and no claim on their maker, size or role: GCAT has no entry for these numbers.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: only the catalogue names. Yaogan is the name China gives its military remote-sensing satellites (Wikipedia, Yaogan).
DRAWN: an assumed mid-size satellite: a 1.2 x 1.2 x 1.4 m box in gold film, a round instrument aperture and an X-band horn on the
Earth face, two wings of three panels, trackers and a separation ring.
OURS: every part, its size and its place; the size is an assumption, not a fact about these objects."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "yaogan-military-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.2, 1.2, 1.4, seed=921, wings=(3, 1.1, 0.8), cells=(5, 4), yoke=0.25, trackers=2)
    e.barrel(m, "aperture", V(-0.1, 0.1, 0.712), (0, 0, 1), 0.34, 0.4, tube="#C5CCD6", lip=0.3)
    k_ = V(0.4, -0.4, 0.712)
    m.add("x-horn", "body", WHITE, frustum(k_ + V(0, 0, 0.04), k_ + V(0, 0, 0.14), 0.025, 0.06, 10, caps=False))
    m.add("x-post", "body", GREY, frustum(k_, k_ + V(0, 0, 0.04), 0.02, 0.02, 6))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
