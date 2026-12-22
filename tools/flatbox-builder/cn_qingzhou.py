"""An illustrative form: the 2026-066 Qingzhou-bus craft of IMICAS, a 4.2 tonne cargo-spacecraft prototype. NOT a picture of it: no picture from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): IMICAS, Qingzhou bus, 4200 kg, 5.0 / 3.5 / 5.0 m, 'Cyl'.
DRAWN: a 3.5 m wide, 5.0 m long cylinder in white blanket along Y, ten cell panels on standoffs round its middle, ribs, six radiators aft, RCS quads fore and aft, a docking cone and ring with three guide petals at +Y,
an engine bay and thrusters at -Y, whips and a small S-band dish.
OURS: every part, its size and its place."""
import math
import numpy as np
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, panel, WHITE, GREY, DARK
import cn_eoparts as e
import cn_cmparts as cm
from cn_geokit import small_dish
import cn_clear  # noqa: E402

FILE_ID = "qingzhou-proto-form"


def build():
    m = Model(FILE_ID)
    R, Lh = 1.75, 2.5
    m.add("hull", "foil", "#E4E6E9", frustum(V(0, -Lh, 0), V(0, Lh, 0), R, R, 32))
    for k in range(10):
        th = 2 * math.pi * (k + 0.5) / 10
        n = V(math.cos(th), 0, math.sin(th))
        cm.body_cells(m, n * (R + 0.08), (n[0], 0, n[2]), (0, 1, 0), 2.3, 0.9, (8, 3), label="cells")
        m.add("cell-post", "body", GREY, merge([rod(n * (R - 0.01) + V(0, y, 0), n * (R + 0.07) + V(0, y, 0), 0.02, 6) for y in (-0.9, 0.9)]))
    m.add("rib", "body", "#B9BEC6", merge([frustum(V(0, y - 0.03, 0), V(0, y + 0.03, 0), R + 0.015, R + 0.015, 32, caps=False) for y in (-2.2, 1.6, 2.2)]))
    for k in range(6):
        th = 2 * math.pi * k / 6
        n = V(math.cos(th), 0, math.sin(th))
        tg = V(-math.sin(th), 0, math.cos(th))
        rot_ = np.column_stack([tg, V(0, 1, 0), n])
        m.add("radiator", "body", "#EEF0F2", box(n * (R + 0.03) + V(0, -1.9, 0), (0.9, 0.5, 0.02), rot_))
    for a_ in (-1, 1):
        for b_ in (-1, 1):
            n = V(a_, 0, b_) / math.sqrt(2)
            for y in (-2.25, 2.25):
                c = n * (R + 0.08) + V(0, y, 0)
                m.add("rcs-quad", "body", DARK, box(c, (0.14, 0.14, 0.14), np.column_stack([V(-n[2], 0, n[0]), V(0, 1, 0), n])))
                m.add("rcs-nozzle", "body", "#4A4F57", merge([frustum(c + n * 0.07, c + n * 0.13, 0.015, 0.03, 8, caps=False),
                                                              frustum(c + V(0, 0.07 * (1 if y > 0 else -1), 0), c + V(0, 0.13 * (1 if y > 0 else -1), 0), 0.015, 0.03, 8, caps=False)]))
    for k in range(3):
        th = 2 * math.pi * k / 3 + 0.3
        m.add("dock-petal", "body", "#D7DBDF", box(V(0.47 * math.cos(th), Lh + 0.73, 0.47 * math.sin(th)), (0.12, 0.14, 0.04),
                                                 np.column_stack([V(-math.sin(th), 0, math.cos(th)), V(0, 1, 0), V(math.cos(th), 0, math.sin(th))])))
    small_dish(m, "s-dish", V(0.0, 0.4, R + 0.02), (0, 0, 1), 0.3, post=0.25)
    m.add("fwd-cone", "body", "#D7DBDF", frustum(V(0, Lh, 0), V(0, Lh + 0.5, 0), R * 0.9, 0.6, 24))
    m.add("dock-ring", "body", GREY, frustum(V(0, Lh + 0.5, 0), V(0, Lh + 0.65, 0), 0.55, 0.55, 20))
    m.add("aft-skirt", "body", DARK, frustum(V(0, -Lh - 0.4, 0), V(0, -Lh, 0), 1.2, R * 0.95, 24))
    m.add("engine", "body", "#4A4F57", frustum(V(0, -Lh - 0.9, 0), V(0, -Lh - 0.4, 0), 0.35, 0.15, 16, caps=False))
    thrusters(m, [V(a * 1.2, -Lh - 0.2, b * 1.2) for a in (-1, 1) for b in (-1, 1)], (0, -1, 0), r=0.04)
    whip(m, V(0, 0.8, R + 0.01), (0, 0.2, 1), 0.8)
    whip(m, V(0, -0.8, -R - 0.01), (0, -0.2, -1), 0.8)
    cn_clear.hidden(m)
    return palette(m, cm.PALETTE)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
