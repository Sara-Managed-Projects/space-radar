"""SAR-Lupe 2 (NORAD 31797, 2007), the second of the five radar satellites OHB built for the German armed forces, built in models/big-5
(2026-12-22) to the photographs of OHB's model of the craft on Wikimedia Commons (File:SAR-Lupe.jpg and its crop), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck (the dish's hollow), +Y the craft's long axis, -Z the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: OHB and the Bundeswehr: about 770 kg, 4 x 3 x 2 m, a fixed 3.3 x 2.7 m dish and a body-fixed array;
the whole craft turns to point the dish. GCAT S31797: 770 kg, Length 4.0 m, Diameter 3.0 m, Span 4.0 m, shape 'Cyl + Dish'.
WHAT THE PICTURES SHOW: a tall five-sided array of blue cells in a white frame with a pointed end; on its front an oval grey dish with a long
feed bar across it; at its foot a beige box with a cluster of four helix antennas and a mast; below the box a lattice adapter and a
propulsion module in gold blanket.
WHAT IS OURS (ESTIMATED): the array's outline within GCAT's envelope, the dish's depth, the feed's stand, the box's and module's sizes, the
small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "sar-lupe"
BEIGE = "#D8CBA8"


def build(wings=True):
    m = Model(FILE_ID)
    # the array: a five-sided plate (cells face -Z), its white frame and a dark back
    zA = -0.35
    W, y0, y1, tip = 2.2, -1.35, 2.1, 2.7
    out = [(-W / 2, y0), (W / 2, y0), (W / 2, y1), (0.0, tip), (-W / 2, y1)]
    m.add("array-back", "body", "#2B2E35", lib.plate([(x, y, zA + 0.026) for x, y in out], 0.04))
    nrows = 9
    for j in range(nrows):
        ya, yb = y0 + 0.08 + j * (y1 - y0 - 0.16) / nrows, y0 + 0.08 + (j + 1) * (y1 - y0 - 0.16) / nrows
        el, st = flush_field((0.0, (ya + yb) / 2, zA - 0.0), (1, 0, 0), (0, -1, 0), W - 0.16, yb - ya, 6, 1, margin=0.0, gap=0.02)
        m.add("cells", "solar-panel", CELL, el)
        m.add("cell-lines", "body", "#B9BEC6", st)
    tri = [(-W / 2 + 0.1, y1 - 0.06), (W / 2 - 0.1, y1 - 0.06), (0.0, tip - 0.14)]
    m.add("cells-tip", "solar-panel", CELL, lib.plate([(x, y, zA) for x, y in tri], 0.004))
    for a, b in zip(out, out[1:] + out[:1]):
        d = unit(V((b[0] - a[0], b[1] - a[1], 0.0))) * 0.045
        m.add("array-frame", "body", "#EEF0F2", lib.rod(tuple(V((a[0], a[1], zA + 0.02)) - d), tuple(V((b[0], b[1], zA + 0.02)) + d), 0.045, 6))
    # the dish on the array's front, its feed bar on two legs
    dish(m, (0.0, 0.95, 0.95), (0, 0, 1), 1.35, 0.32, oval=1.22, up=(0, 1, 0), front="#C9CDD3", back="#8F97A3")
    for (x, y) in ((0.7, 0.3), (-0.7, 0.3), (0.7, 1.8), (-0.7, 1.8)):
        m.add("dish-strut", "body", "#9AA1AC", lib.rod((x, y, zA + 0.04), (x * 0.9, y, 0.75), 0.03, 6))
    m.add("dish-column", "body", "#8F97A3", lib.frustum((0.0, 0.95, zA + 0.04), (0.0, 0.95, 0.6), 0.22, 0.14, 12))
    m.add("feed-leg", "body", "#9AA1AC", lib.rod((0.0, 0.3, 0.66), (0.0, 0.5, 1.06), 0.025, 6))
    m.add("feed-leg", "body", "#9AA1AC", lib.rod((0.0, 1.6, 0.66), (0.0, 1.4, 1.06), 0.025, 6))
    m.add("feed-bar", "body", "#3A3F48", lib.box((0.0, 0.95, 1.1), (0.12, 2.0, 0.08)))
    m.add("feed-cap", "body", "#C3C9D0", lib.box((0.0, 1.97, 1.1), (0.14, 0.06, 0.1)))
    # the beige box at the foot, under the dish
    B = (1.3, 1.3, 0.8)
    cB = (0.0, -0.68, 0.08)
    m.add("bus-core", "body", BLACK, lib.box(cB, (B[0] - 0.06, B[1] - 0.06, B[2] - 0.06)))
    panelled(m, B, "xXyYZ", BEIGE, seam="#9C8F6E", tile=0.45, c=cB, label="bus")
    radiator(m, (B[0] / 2 + 0.006, -0.68, cB[2] - 0.15), (1, 0, 0), (0, 1, 0), (0, 0, 1), 1.0, 0.35, nu=3, pipes=2)
    for (dz, dx) in ((0.18, 0.16), (0.18, -0.16), (-0.12, 0.16), (-0.12, -0.16)):
        helix(m, (-B[0] / 2 - 0.03, -0.75 + dx, cB[2] + dz), (-1, 0, 0), 0.035, 0.32, turns=3, col="#B88A3A")
    m.add("helix-plate", "body", "#EEF0F2", lib.box((-B[0] / 2 - 0.012, -0.75, cB[2] + 0.03), (0.024, 0.5, 0.55)))
    whip(m, (0.5, -1.2, cB[2] + B[2] / 2), (0.5, -1.2, cB[2] + B[2] / 2 + 1.1), r=0.012, col="#2A2C31")
    pod(m, (-0.45, -1.2, cB[2] + B[2] / 2 + 0.045), (0, 0, 1), w=0.08)
    port(m, (0.25, -0.68 - B[1] / 2 - 0.006, cB[2] + 0.2), (0, -1, 0), 0.06)
    # the lattice and the propulsion module in gold blanket, the separation ring
    yb = -0.68 - B[1] / 2
    k0 = len(m.parts)
    truss(m, 0.0, 0.3, 0.45, 0.4, n=6)
    turn(m, k0, R=basis((1, 0, 0), (0, 0, 1)), t=(0, yb, cB[2]))
    k1 = len(m.parts)
    prism(m, 6, 0.4, 0.4, z0=0.0, col="#E9EBEE", mli="#C9A23A", tile=0.3, label="prop")
    turn(m, k1, R=basis((1, 0, 0), (0, 0, 1)), t=(0, yb - 0.52, cB[2]))
    for k in range(3):
        a = 2 * math.pi * k / 3
        pod(m, (0.3 * math.cos(a), yb - 0.76, cB[2] + 0.3 * math.sin(a)), (0, -1, 0), w=0.07)
    m.add("sep-ring", "body", "#C3C9D0", lib.frustum((0, yb - 0.73, cB[2]), (0, yb - 0.79, cB[2]), 0.2, 0.2, 20, caps=False))
    return palette(m, {**COMMON_FOLDS, (None, "#B88A3A"): "#C9A23A", (None, "#E9EBEE"): "#E6E9EE", (None, "#C3C9D0"): "#C9CDD3", (None, "#2A2C31"): "#2B2E35"})
