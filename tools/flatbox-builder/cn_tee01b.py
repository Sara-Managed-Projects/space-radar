"""An illustrative form: TEE-01B (2024), a 112 kg Chang Guang test satellite on the JL1GF4 bus. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): CGSTL, JL1GF4 bus, 112 kg, a 1.0 m 'Box' (no wings).
DRAWN: a 0.9 x 0.9 x 1.0 m box in black film with cells fixed on two walls, a camera barrel and an X-band horn on the Earth face.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "tee-01b-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.9, 0.9, 1.0, foil=FOIL_BLACK, seed=901, wings=(0, 0, 0), radiator_face=False, trackers=2)
    for s in (-1, 1):
        cm.body_cells(m, V(s * 0.512, 0.0, 0.0), (s, 0, 0), (0, 1, 0), 0.7, 0.8, (5, 5), label="cells-x")
    e.barrel(m, "camera", V(-0.1, 0.1, 0.512), (0, 0, 1), 0.2, 0.35, tube="#C5CCD6", lip=0.18)
    k_ = V(0.3, -0.3, 0.512)
    m.add("x-horn", "body", WHITE, frustum(k_ + V(0, 0, 0.04), k_ + V(0, 0, 0.14), 0.025, 0.06, 10, caps=False))
    m.add("x-post", "body", GREY, frustum(k_, k_ + V(0, 0, 0.04), 0.02, 0.02, 6))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
