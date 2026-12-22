"""An illustrative form: Beijing-1 (2005), the Disaster Monitoring Constellation microsatellite SSTL built for China. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): SSTL, SSTL-150 bus (marked), 150 kg, 0.9 / 0.8 / 0.9 m, 'Box' (cells on the body, no wings).
DRAWN: a 0.9 x 0.8 x 0.9 m box with solar cells fixed on four walls, a wide-swath camera and a small high-resolution camera on the
Earth face, an S-band patch, whips.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "beijing-1-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.8, 0.8, 0.9, foil=FOIL_SILVER, top=FOIL_SILVER, seed=711, wings=(0, 0, 0), radiator_face=False, trackers=1)
    for s in (-1, 1):
        cm.body_cells(m, V(s * 0.478, 0.0, 0.0), (s, 0, 0), (0, 1, 0), 0.6, 0.7, (4, 5), label="cells-x")
    cm.camera(m, V(-0.15, 0.1, 0.462), 0.12, 0.2)
    cm.camera(m, V(0.18, 0.12, 0.462), 0.08, 0.16)
    cm.patch_panel(m, V(0.1, -0.22, 0.466), 0.14, 0.14, 1, 1)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
