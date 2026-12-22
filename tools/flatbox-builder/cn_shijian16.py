"""Shijian-16 (SJ-16 01, 2013, and 02, 2016), the large space-environment technology satellites of SISE (Shanghai Institute of
Satellite Engineering), drawn from a published animation still.

Metres, the app's axes: the Earth face (the dish) on +Z, the body's long axis along Y, the two wings along X, the cells to +Y.

PUBLISHED: Gunter's Space Page (sj-16.htm): a technology satellite for the space environment, "2 deployable solar arrays", about
2000 kg (#16-01, 16-02), 600 km at 75 degrees. GCAT (McDowell, CC BY 4.0), 2013-057A and 2016-043A: SISE, bus "SJ-16", 2000 kg,
4.0 m long, 2.0 m across, 10.0 m span, "Box + 2 Pan?".
READ OFF PICTURES, LOOKED AT ONLY: the still on Gunter's Space Page (sj-16__1.jpg, from state television's animation): a long box,
its faces gold film crossed by a white open truss pattern of rails and diagonals, white boxes at its corners, a white dish on its
face toward the Earth, and dark panels standing off both sides, a pair to each side, the two of a pair set at an angle to each
other.
OURS (not published): the body 1.9 x 3.8 x 1.9 m, the panels 3.2 x 1.6 m and the 25 degree angle between a pair, the dish's 0.5 m,
the truss pattern's spacing, every small part.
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
    # the white open truss over the faces: rails at the edges and every 0.95 m, a diagonal in each bay
    t = []
    for sx in (-1, 1):
        x = sx * (BX / 2 + 0.04)
        for k in range(5):
            y = -BY / 2 + BY * k / 4
            t.append(box(V(x, y, 0), (0.04, 0.04, BZ)))
        for z in (-BZ / 2, BZ / 2):
            t.append(box(V(x, 0, z), (0.04, BY, 0.04)))
        for k in range(4):
            y0, y1 = -BY / 2 + BY * k / 4, -BY / 2 + BY * (k + 1) / 4
            za, zb = (-BZ / 2, BZ / 2) if k % 2 else (BZ / 2, -BZ / 2)
            t.append(rod(V(x, y0, za), V(x, y1, zb), 0.018, 4))
    for sz in (-1, 1):
        z = sz * (BZ / 2 + 0.04)
        for k in range(5):
            t.append(box(V(0, -BY / 2 + BY * k / 4, z), (BX, 0.04, 0.04)))
        for sx in (-1, 1):
            t.append(box(V(sx * BX / 2, 0, z), (0.04, BY, 0.04)))
    m.add("truss", "body", WHITE, merge(t))
    m.add("corner-box", "body", "#D7DBDF", merge([box(V(sx * (BX / 2 + 0.12), sy * (BY / 2 - 0.3), -0.55), (0.2, 0.36, 0.4)) for sx in (-1, 1) for sy in (-1, 1)]))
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
    # THE WINGS: a pair of panels to each side, the two of a pair set at an angle (a shallow V), cells to +Y
    a = math.radians(12.5)
    for s in (-1, 1):
        x0 = V(s * (BX / 2 + 0.06), 0, 0.2)
        m.add("sada", "body", DARK, frustum(x0, x0 + V(s * 0.15, 0, 0), 0.1, 0.08, 10))
        m.add("arm", "body", GREY, rod(x0 + V(s * 0.15, 0, 0), x0 + V(s * 0.75, 0, 0), 0.03, 6))
        h = x0 + V(s * 0.75, 0, 0)
        for k in (-1, 1):
            u = V(s * math.cos(a), k * math.sin(a), 0)
            c = h + u * 1.7 + V(0, k * 0.05, 0)
            m.add("yoke", "body", GREY, rod(h, c - u * 1.6, 0.02, 5))
            panel(m, c, u, (0, 0, -s), 3.2, 1.6, (16, 8), cell_col="#24386E")
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
