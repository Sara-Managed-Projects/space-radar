"""An illustrative form: a Jiaotong VDES satellite (A and B, 2025), a maritime VHF data-exchange craft by IMICAS. NOT a picture of any of them: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): IMICAS, 220 kg, 0.5 m long, 0.2 m across (marked), 2.0 m over the panels, 'Box + 2 Pan'. VDES is the
maritime VHF data exchange system.
DRAWN: a 0.6 x 0.5 x 0.5 m bus in gold film, a crossed pair of long VHF antennas and a patch on the Earth face, two single-panel
wings for GCAT's 2 m.
OURS: every part, its size and its place; the bus's depth (GCAT's 0.2 m is marked)."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "jiaotong-vdes-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 0.6, 0.5, 0.5, seed=581, wings=(1, 0.6, 0.45), cells=(4, 3), yoke=0.06, whips=0)
    for a in (-1, 1):
        whip(m, V(a * 0.2, 0.15, 0.255), (a, 0.0, 0.25), 0.9, r=0.006)
        whip(m, V(0.0, a * 0.18 + 0.02, 0.255), (0.0, a, 0.25), 0.9, r=0.006)
    cm.patch_panel(m, V(-0.12, -0.1, 0.262), 0.14, 0.14, 1, 1)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
