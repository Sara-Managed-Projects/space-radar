"""An illustrative form: XW-1 (Hope-OSCAR-68, 2009), CAMSAT's first amateur radio satellite. NOT a picture of it: no picture of it from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker CAMSAT, XW1 bus, 50 kg, 0.7 / 0.5 / 0.7 m, 'Box' (no wings); an amateur radio
satellite, so its whips are VHF/UHF ones.
DRAWN: a 0.7 x 0.5 x 0.7 m box with solar cells fixed on four walls, the VHF and UHF whips, a small patch on the Earth face.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "xw-1-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.7, 0.5, 0.7, foil=FOIL_SILVER, top=FOIL_SILVER, seed=421, wings=(0, 0, 0), radiator_face=False, whips=0)
    for s in (-1, 1):
        cm.body_cells(m, V(s * 0.412, 0.0, 0.0), (s, 0, 0), (0, 1, 0), 0.4, 0.55, (4, 5))
    for a in (-1, 1):
        whip(m, V(a * 0.3, 0.2, -0.355), (0.3 * a, 0.2, -1), 0.55, r=0.004)
        whip(m, V(a * 0.3, -0.2, 0.355), (0.3 * a, -0.2, 1), 0.2, r=0.004)
    cm.patch_panel(m, V(0.0, 0.0, 0.367), 0.12, 0.12, 1, 1)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
