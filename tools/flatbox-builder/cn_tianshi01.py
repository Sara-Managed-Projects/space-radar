"""An illustrative form: Tianshi-01 (2026), a 100 kg satellite whose maker is not published. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker unknown, Tianshi bus, 100 kg, 0.5 / 1.0 / 1.0 m, 'Box?'.
DRAWN: a 0.5 x 1.0 x 1.0 m box in gold film with cells fixed on its two broad walls, a patch and whips.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "tianshi-01-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.0, 0.5, 1.0, seed=891, wings=(0, 0, 0), radiator_face=False)
    for s in (-1, 1):
        cm.body_cells(m, V(0.0, s * 0.31, -0.05), (0, s, 0), (1, 0, 0), 0.75, 0.7, (5, 4), label="cells-y")
    cm.patch_panel(m, V(0.2, 0.0, 0.516), 0.2, 0.2, 2, 2)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
