"""ZY-1 02C (Ziyuan-1 02C), CAST's land resources satellite launched in 2011.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: CAST (cast.cn english channel 1992): about 2,100 kg, 1,250 W, a panchromatic / multispectral camera and two high-resolution
cameras, launched 22 Dec 2011 into a 780 km Sun-synchronous orbit. GCAT (McDowell, CC BY 4.0): CAST, ZY bus, 1.8 / 2.0 / 9.0 m.
READ OFF PICTURES, LOOKED AT ONLY: CAST's render (cast.cn userfiles 202209): a near-cubic box in gold film; a dark ring on the face away
from the two small dishes, which sit under the Earth face's edge; a white radiator plate low on one side; two long wings of three
panels each.
OURS (not published): the box's 1.8 x 2.0 x 1.9 m, the ring's size, the cameras' ports on the Earth face (the render does not show that
face), the panels' 1.0 x 1.2 m (a 9 m span as GCAT gives).
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_eoparts as e
import cn_geokit as k
import cn_clear  # noqa: E402

FILE_ID = "zy-1-02c"
BX, BY, BZ = 1.8, 2.0, 1.9


def build():
    m = Model(FILE_ID)
    e.body(m, BX, BY, BZ, faces="xXYz", seed=251, top=FOIL_GOLD)
    radiator(m, V(0, -BY / 2 - 0.012, 0.35), (0, -1, 0), (1, 0, 0), 1.0, 0.7, nl=4)
    blanket(m, "y-film", V(0, -BY / 2 - 0.012, -0.45), (1, 0, 0), (0, 0, -1), BX, BZ - 1.0, FOIL_GOLD, seed=253, cut=0.2, crinkle=0.01, panels=(2, 1))
    bot = -BZ / 2
    m.add("ring", "body", "#2A2D33", torus(V(0, 0.1, bot - 0.03), (0, 0, -1), 0.42, 0.03, 32, 6))
    top = BZ / 2
    for x, lab in ((-0.45, "hr-a"), (0.0, "pms"), (0.45, "hr-b")):
        cb = V(x, 0.25, top + 0.14)
        m.add(lab + "-box", "body", "#B9BEC6", box(cb, (0.34, 0.5, 0.26)))
        m.add(lab + "-port", "mirror", e.PORT, box(cb + V(0, 0, 0.135), (0.2, 0.3, 0.01)))
    for x in (-0.6, 0.6):
        k.small_dish(m, "x-dish", V(x, -0.75, top + 0.02), (0, -0.2, 1), 0.16, post=0.28)
    tracker(m, V(0.7, 0.8, top), (0.3, 0.3, 1), r=0.045)
    whip(m, V(-0.8, 0.9, bot), (-0.3, 0.3, -1), 0.5)
    sensor(m, V(BX / 2 + 0.01, 0.6, 0.5), (1, 0, 0.2), r=0.04)
    thrusters(m, [V(sx * 0.78, sy * 0.88, bot - 0.02) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.018)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 3, 1.0, 1.2, (5, 7), z=0.0, yoke=0.4, sada_r=0.08)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#C5CCD6"): "#E2E5E8", (None, "#D2D5D8"): "#E2E5E8"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
