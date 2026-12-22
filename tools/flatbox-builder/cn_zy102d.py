"""ZY-1 02D (Ziyuan-1 02D, the 5 m optical / hyperspectral satellite), CAST, launched in 2019.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: CAST (cast.cn english channel): about 1,900 kg, 1,600 W, a visible / near-infrared camera and a hyperspectral camera.
GCAT (McDowell, CC BY 4.0): CAST, ZY bus, 1,840 kg, 1.8 / 2.0 / 9.0 m.
READ OFF PICTURES, LOOKED AT ONLY: CAST's render (cast.cn userfiles 202209, Etyq4kJr): a box in gold film with white radiator strips
across one side; on its Earth face two large grey boxy camera housings side by side, each with a dark port at its front; a star tracker
cluster at a corner; two wings of two large near-square panels on V struts.
OURS (not published): the box's 1.8 x 1.8 x 1.6 m, the housings' 0.7 x 1.0 x 0.75 m, the strips' count, the panels' 1.45 x 1.6 m (a
9 m span as GCAT gives).
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_eoparts as e
import cn_geokit as k
import cn_clear  # noqa: E402

FILE_ID = "zy-1-02d"
BX, BY, BZ = 1.8, 1.8, 1.6


def build():
    m = Model(FILE_ID)
    e.body(m, BX, BY, BZ, faces="xXYz", seed=261, top=FOIL_GOLD)
    for i, z in enumerate((0.45, 0.0, -0.45)):
        radiator(m, V(0, -BY / 2 - 0.012, z), (0, -1, 0), (1, 0, 0), BX - 0.2, 0.3, nl=4, label="strip")
    for i, (z, h) in enumerate(((0.7, 0.2), (0.225, 0.15), (-0.225, 0.15), (-0.7, 0.2))):
        blanket(m, "y-film", V(0, -BY / 2 - 0.012, z), (1, 0, 0), (0, 0, -1), BX, h, FOIL_GOLD, seed=263 + i, cut=0.2, crinkle=0.0, panels=(2, 1))
    top = BZ / 2
    for x, lab in ((-0.38, "vnir"), (0.38, "hsi")):
        hb = V(x, 0.15, top + 0.39)
        m.add(lab + "-housing", "body", "#B9BEC6", box(hb, (0.7, 1.0, 0.75)))
        m.add(lab + "-hood", "body", DARK, box(hb + V(0, 0.52, -0.05), (0.5, 0.06, 0.45)))
        m.add(lab + "-port", "mirror", e.PORT, box(hb + V(0, 0.556, -0.05), (0.4, 0.01, 0.35)))
        m.add(lab + "-rib", "body", GREY, merge([box(hb + V(0, y, 0.38), (0.72, 0.04, 0.03)) for y in (-0.3, 0.0, 0.3)]))
    for p, n in ((V(-0.7, -0.7, top), (-0.4, -0.3, 1)), (V(-0.82, -0.55, top), (-0.5, 0.1, 1)), (V(-0.55, -0.82, top), (0.1, -0.5, 1))):
        tracker(m, p, n, r=0.045)
    k.small_dish(m, "x-dish", V(0.7, -0.7, top + 0.02), (0.2, -0.2, 1), 0.14, post=0.25)
    whip(m, V(0.8, 0.8, -BZ / 2), (0.3, 0.3, -1), 0.5)
    sensor(m, V(BX / 2 + 0.01, 0.5, -0.4), (1, 0, 0.2), r=0.04)
    ring(m, -BZ / 2 - 0.02, 0.55, 0.1)
    thrusters(m, [V(sx * 0.78, sy * 0.78, -BZ / 2 - 0.02) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.018)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 2, 1.45, 1.6, (7, 7), z=0.0, yoke=0.55, sada_r=0.08)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#C5CCD6"): "#E2E5E8", (None, "#D2D5D8"): "#E2E5E8"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
