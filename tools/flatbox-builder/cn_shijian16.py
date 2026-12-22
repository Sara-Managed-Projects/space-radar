"""Shijian-16 (SJ-16 01, 2013, and 02, 2016), SISE's space-environment technology satellites: drawn as A SISE space-environment
satellite, the kind of thing and not this exact one, for no picture of the craft was found that this project may follow.

Metres, the app's axes: +Z the Earth face, the long axis along Y (the flight), the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0; S39358, S41634): maker SISE, bus 'SJ-16', 2,000 kg, 4.0 m long, 2.0 m across, 10 m over the
wings, 'Box + 2 Pan?'. Wikipedia (CC BY-SA, Shijian): space-environment measurement and technology tests.
OURS (not published; no picture followed): the box's 1.9 x 3.8 x 1.9 m inside GCAT's 4.0 x 2.0 m; gold blanket with white edge rails;
on the Earth face a small dish, two equipment boxes, whips, a sun sensor and a star tracker; the adapter ring and thrusters below;
on each side ONE straight wing of two 1.6 x 1.9 m panels in line to GCAT's 10 m; every size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, thrusters, sensor, ring, WHITE, GREY, DARK
from clib import dish
import cn_clear  # noqa: E402

FILE_ID = "shijian-16"
BX, BY, BZ = 1.9, 3.8, 1.9


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXyYzZ", seed=51, cut=0.26, crinkle=0.02, panels=(2, 2))
    # white edge rails along the box's twelve edges (ours)
    e = 0.05
    t = [box(V(sx * BX / 2, 0, sz * BZ / 2), (e, BY + e, e)) for sx in (-1, 1) for sz in (-1, 1)]
    t += [box(V(sx * BX / 2, sy * BY / 2, 0), (e, e, BZ + e)) for sx in (-1, 1) for sy in (-1, 1)]
    t += [box(V(0, sy * BY / 2, sz * BZ / 2), (BX + e, e, e)) for sy in (-1, 1) for sz in (-1, 1)]
    m.add("rail", "body", WHITE, merge(t))
    m.add("side-box", "body", "#D7DBDF", merge([box(V(0, sy * (BY / 2 + 0.12), -0.4), (0.8, 0.2, 0.6)) for sy in (-1, 1)]))
    top = BZ / 2 + 0.06
    # the white dish on a post on the Earth face
    p = V(0.2, 0.9, top)
    m.add("dish-post", "body", GREY, frustum(p, p + V(0, 0, 0.3), 0.05, 0.05, 8))
    m.add("dish", "body", WHITE, dish(p + V(0, 0, 0.3), (0, 0.2, 1), 0.5, 0.15, seg=20))
    m.add("dish-feed", "body", GREY, rod(p + V(0, 0, 0.3), p + V(0, 0.08, 0.72), 0.015, 4))
    m.add("eq-box", "body", "#D7DBDF", merge([box(V(x, y, top + 0.1), (0.4, 0.4, 0.2)) for x, y in ((-0.45, -0.9), (0.4, -1.2))]))
    for x, y in ((-0.8, 1.7), (0.8, -1.7)):
        whip(m, V(x, y, top), (0.2 * np.sign(x), 0.2 * np.sign(y), 1), 0.7)
    sensor(m, V(-0.5, 0.2, top), (0, 0, 1), r=0.05)
    tracker(m, V(0.6, -0.3, top), (0.3, -0.3, 1), r=0.045)
    ring(m, -BZ / 2 - 0.06, 0.6, 0.12)
    thrusters(m, [V(sx * 0.8, sy * 1.7, -BZ / 2 - 0.06) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.02)
    # THE WINGS: one straight wing of two panels in line to each side, cells to +Y
    for sg in (-1, 1):
        x0 = V(sg * (BX / 2 + 0.03), 0, 0.2)
        m.add("sada", "body", DARK, frustum(x0, x0 + V(sg * 0.15, 0, 0), 0.1, 0.08, 10))
        m.add("yoke", "body", GREY, merge([rod(x0 + V(sg * 0.15, 0, 0), x0 + V(sg * 0.6, 0, kz * 0.7), 0.025, 5) for kz in (-1, 1)]))
        for i in range(2):
            c = x0 + V(sg * (0.62 + 0.8 + i * 1.64), 0, 0)
            panel(m, c, (sg, 0, 0), (0, 0, -sg), 1.6, 1.9, (8, 9), cell_col="#24386E")
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
