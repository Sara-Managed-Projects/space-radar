"""An illustrative form: Yinhe-8 (2023), a GalaxySpace flat-panel broadband test satellite. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): GalaxySpace (YINHE), 300 kg, 0.6 / 3.4 / 10.0 m, 'Box + Pan'.
DRAWN: a flat 3.4 x 1.8 x 0.3 m body in silver film with a phased-array face to the Earth, and one long wing of three panels for
GCAT's 10 m.
OURS: every part, its size and its place; the flat body's breadth."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "yinhe-8-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.8, 3.4, 0.3, foil=FOIL_SILVER, seed=861, wings=(0, 0, 0), radiator_face=False, trackers=1, ring_r=0.25)
    cm.phased_array(m, V(0.0, 0.0, 0.22), 1.5, 3.0, 6, 10)
    wing(m, 1, 0.9, 3, 2.6, 1.6, (8, 5), yoke=0.3, sada_r=0.07)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
