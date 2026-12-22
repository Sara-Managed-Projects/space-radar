"""An illustrative form: Xihe (CHASE, 2021), the Chinese H-alpha Solar Explorer of SAST. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): SAST, CHASE bus, 500 kg, 2.0 m long, 1.0 m across, 5.0 m over the panels, 'Box+2 pan?'. Its one instrument is
a solar H-alpha imaging spectrograph, which looks at the Sun.
DRAWN: a 1.2 x 1.0 x 2.0 m bus in gold film, the spectrograph's telescope on the sunward +Y side with a dark aperture, two wings of
two panels for GCAT's 5 m.
OURS: every part, its size and its place."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "chase-form"


def build():
    m = Model(FILE_ID)
    cm.smallsat(m, 1.2, 1.0, 2.0, seed=661, wings=(2, 0.95, 0.9), cells=(5, 4), yoke=0.25, trackers=2, radiator_face=False)
    t0 = V(0.0, 0.565, 0.3)
    m.add("tel-tube", "body", "#E2E5E8", frustum(t0, t0 + V(0, 0.55, 0), 0.22, 0.22, 20))
    m.add("tel-ring", "body", GREY, merge([frustum(t0 + V(0, f, 0), t0 + V(0, f + 0.03, 0), 0.235, 0.235, 20) for f in (0.12, 0.4)]))
    m.add("tel-port", "mirror", cm.PORT, disc(t0 + V(0, 0.555, 0), (0, 1, 0), 0.18, 20))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
