"""An illustrative form: TanSat (2016), China's carbon-dioxide monitoring satellite, built by SECM. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): SECM, TanSat bus, 620 kg, 1.8 m long, 1.5 m across, 10 m over the panels, 'Box + 2 Pan'. The mission
carries a CO2 grating spectrometer and a cloud and aerosol imager.
DRAWN: a 1.5 x 1.5 x 1.8 m bus in gold film, the spectrometer's large box and the imager's small barrel on the Earth face, two wings of
two panels for GCAT's 10 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "tansat-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.5, 1.5, 1.8, seed=611, wings=(2, 2.0, 1.2), cells=(7, 5), yoke=0.25, trackers=2)
    c = V(-0.15, 0.1, 0.912 + 0.45 / 2)
    m.add("inst-core", "body", DARK, box(c, (0.8 - 0.02, 0.7 - 0.02, 0.45 - 0.02)))
    blanket_box(m, "inst-film", c, (0.8, 0.7, 0.45), FOIL_SILVER, faces="xXyYZ", seed=613, cut=0.2, crinkle=0.01, panels=(1, 1))
    m.add("inst-port", "mirror", cm.PORT, box(c + V(0, 0, 0.45 / 2 + 0.025), (0.8 * 0.4, 0.7 * 0.3, 0.004)))
    cm.camera(m, V(0.5, -0.45, 0.912), 0.1, 0.22)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
