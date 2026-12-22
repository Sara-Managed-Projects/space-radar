"""An illustrative form: Haishao-1 (2024), a CAS ocean-observation satellite. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): ZHWK / IMICAS, ZK1 bus, 400 kg, 1.0 m long, 1.0 m across, 6.0 m over the panels, 'Box+3 pan'.
DRAWN: a 1.0 m bus in gold film, a camera and an instrument box on the Earth face, one wing of three panels for GCAT's 6 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "haishao-1-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 1.0, 1.0, seed=671, wings=(0, 0, 0), trackers=2)
    wing(m, 1, 0.5, 3, 1.55, 0.85, (6, 4), yoke=0.25, sada_r=0.07)
    cm.camera(m, V(-0.18, 0.12, 0.512), 0.16, 0.3)
    c = V(0.25, -0.2, 0.512 + 0.2 / 2)
    m.add("inst-core", "body", DARK, box(c, (0.3 - 0.02, 0.35 - 0.02, 0.2 - 0.02)))
    blanket_box(m, "inst-film", c, (0.3, 0.35, 0.2), FOIL_SILVER, faces="xXyYZ", seed=673, cut=0.2, crinkle=0.01, panels=(1, 1))
    m.add("inst-port", "mirror", cm.PORT, box(c + V(0, 0, 0.2 / 2 + 0.025), (0.3 * 0.4, 0.35 * 0.3, 0.004)))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
