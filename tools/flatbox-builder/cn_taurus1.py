"""An illustrative form: Taurus-1 (Jinniuzuo 1, 2019), a 3U cubesat that carried a drag sail. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): ASES, 3U cubesat, 4 kg, 0.3 / 0.1 / 1.0 m, 'Box + sail'.
DRAWN: a 0.1 x 0.1 x 0.34 m 3U cube with cells on its walls, and a 1.0 m square sail on four booms behind it, its membrane flat.
The sail is drawn deployed.
OURS: every part, its size and its place; the sail's shape."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "taurus-1-form"


def build():
    m = Model(FILE_ID)
    m.add("shell", "body", "#2A2D33", box((0, 0, 0), (0.098, 0.098, 0.34)))
    r = [box(V(a * 0.05, b * 0.05, 0), (0.008, 0.008, 0.35)) for a in (-1, 1) for b in (-1, 1)]
    m.add("rail", "body", "#8E959F", merge(r))
    for s in (-1, 1):
        cm.body_cells(m, V(s * 0.053, 0.0, 0.0), (s, 0, 0), (0, 1, 0), 0.08, 0.3, (1, 4), label="cells-x")
        cm.body_cells(m, V(0.0, s * 0.053, 0.0), (0, s, 0), (0, 0, 1), 0.3, 0.08, (4, 1), label="cells-y")
    z0 = -0.17
    tip = 0.5
    m.add("boom", "body", GREY, merge([rod(V(0, 0, z0 - 0.01), V(a * tip, b * tip, z0 - 0.09), 0.004, 5) for a in (-1, 1) for b in (-1, 1)]))
    m.add("sail", "foil", "#C9CDD3", box(V(0, 0, z0 - 0.1), (2 * tip, 2 * tip, 0.002)))
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
