"""An illustrative form: the YT-PKM kick stage left in orbit by the 2023 APStar-6E launch. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): CAST, YT-PKM, 2210 kg, 2.0 / 2.5 / 2.5 m, 'Cyl'.
DRAWN: a 2.5 m wide, 2.0 m long stage along Z: a cylindrical skirt in white, a ring of four spherical tanks, a truss, avionics boxes and gas bottles under the deck, stringers on the skirt, a main engine
bell and attitude thrusters, the payload adapter ring on top.
OURS: every part, its size and its place."""
import math
import numpy as np
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
import cn_clear  # noqa: E402

FILE_ID = "yt-pkm-form"


def build():
    m = Model(FILE_ID)
    R = 1.25
    m.add("skirt", "body", "#E4E6E9", frustum(V(0, 0, -0.2), V(0, 0, 0.7), R, R, 32, caps=False))
    m.add("deck", "body", GREY, frustum(V(0, 0, 0.7), V(0, 0, 0.76), R, R, 32))
    m.add("adapter", "body", "#B9BEC6", frustum(V(0, 0, 0.76), V(0, 0, 1.0), 0.9, 0.6, 24, caps=False))
    m.add("sep-ring", "body", DARK, frustum(V(0, 0, 1.0), V(0, 0, 1.06), 0.62, 0.62, 24))
    m.add("tank", "body", "#C9CDD3", merge([sphere(V(0.7 * a, 0.7 * b, -0.55), 0.42, 16, 10) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))]))
    m.add("strut", "body", GREY, merge([rod(V(0.7 * a, 0.7 * b, -0.2), V(0.7 * a, 0.7 * b, -0.15 - 0.42 + 0.02), 0.03, 6) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))]))
    m.add("thrust-frame", "body", GREY, merge([rod(V(0.9 * a, 0.9 * b, -0.2), V(0.2 * a, 0.2 * b, -0.9), 0.025, 6) for a, b in ((1, 1), (-1, 1), (1, -1), (-1, -1))]))
    m.add("engine-bell", "body", "#4A4F57", frustum(V(0, 0, -0.95), V(0, 0, -1.6), 0.12, 0.38, 20, caps=False))
    m.add("engine-head", "body", DARK, frustum(V(0, 0, -0.75), V(0, 0, -0.95), 0.18, 0.12, 12))
    m.add("stringer", "body", "#B9BEC6", merge([box(V((R + 0.012) * math.cos(a), (R + 0.012) * math.sin(a), 0.25), (0.03, 0.03, 0.86),
                                               np.column_stack([V(-math.sin(a), math.cos(a), 0), V(math.cos(a), math.sin(a), 0), V(0, 0, 1)]))
                                               for a in [k * math.pi / 8 for k in range(16)]]))
    m.add("avionics", "body", DARK, merge([box(V(0.85 * math.cos(a), 0.85 * math.sin(a), 0.55), (0.3, 0.22, 0.24),
                                               np.column_stack([V(-math.sin(a), math.cos(a), 0), V(math.cos(a), math.sin(a), 0), V(0, 0, 1)]))
                                               for a in [k * math.pi / 4 + math.pi / 8 for k in range(8)]]))
    m.add("gas-bottle", "body", "#8F97A3", merge([sphere(V(0.55 * math.cos(a), 0.55 * math.sin(a), 0.4), 0.13, 12, 8) for a in (0.785, 3.927)]))
    thrusters(m, [V(R * 0.97 * a, R * 0.97 * b, -0.15) for a, b in ((0.707, 0.707), (-0.707, 0.707), (0.707, -0.707), (-0.707, -0.707))], (0, 0, -1), r=0.03)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
