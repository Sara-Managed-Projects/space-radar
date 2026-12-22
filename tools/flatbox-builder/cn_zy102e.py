"""ZY-1 02E (Ziyuan-1 02E, the 5 m optical / hyperspectral / thermal satellite), CAST, launched in 2021.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: CAST (cast.cn english channel): about 2,550 kg, 2,200 W, a visible / near-infrared camera, a hyperspectral camera and a
thermal infrared camera. GCAT (McDowell, CC BY 4.0): CAST, ZY bus, 1.8 / 2.0 / 9.0 m.
READ OFF PICTURES, LOOKED AT ONLY: CAST's render (cast.cn userfiles 202209, VjXoft02): a taller box in gold film; on the Earth side three
cameras with black hoods: two large, square-mouthed and leaning outward, one small; a raised payload tower behind them; two small
dishes on posts low on the front face; a star tracker pair; two wings of two panels on long V struts.
OURS (not published): the box's 1.8 x 1.8 x 2.0 m and the tower's 0.8 x 0.9 x 0.9 m, the hoods' sizes and lean, the panels' 1.45 x 1.7 m
(a 9 m span as GCAT gives).
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_eoparts as e
import cn_geokit as k
import cn_clear  # noqa: E402

FILE_ID = "zy-1-02e"
BX, BY, BZ = 1.8, 1.8, 2.0


def hood(m, label, base, d, w, h, length):
    """A square-mouthed black hood from `base` along `d`, its dark port set back inside."""
    d = flib.unit(V(d))
    u = flib.unit(np.cross(d, V(1, 0, 0)) if abs(d[0]) < 0.9 else np.cross(d, V(0, 1, 0)))
    v = np.cross(d, u)
    c = V(base) + d * (length / 2)
    pts = []
    for s in (-0.5, 0.5):
        pts.append([c + d * (s * length) + u * (a * w / 2) + v * (b * h / 2) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))])
    m.add(label + "-hood", "body", "#1E2126", e.two_sided(e.grid_sheet(pts), V(0, 0, 0)))
    m.add(label + "-port", "mirror", e.PORT, e.grid_sheet([[c - d * 0.1 + u * (a * w * 0.45) + v * (-h * 0.45) for a in (-1, 1)],
                                                           [c - d * 0.1 + u * (a * w * 0.45) + v * (h * 0.45) for a in (-1, 1)]]))


def build():
    m = Model(FILE_ID)
    e.body(m, BX, BY, BZ, faces="xXyYz", seed=271, top=FOIL_GOLD)
    top = BZ / 2
    tw = V(0.25, -0.35, top + 0.45)
    m.add("tower-core", "body", DARK, box(tw, (0.78, 0.88, 0.88)))
    blanket_box(m, "tower-film", tw, (0.8, 0.9, 0.9), FOIL_GOLD, faces="xXyYZ", seed=273, cut=0.2, crinkle=0.012, panels=(2, 2))
    hood(m, "vnir", tw + V(0, 0.2, 0.46), (0, 0.35, 1), 0.55, 0.5, 0.55)
    hood(m, "hsi", V(-0.45, 0.45, top + 0.03), (-0.15, 0.45, 1), 0.5, 0.45, 0.6)
    hood(m, "tir", V(0.4, 0.6, top + 0.03), (0.1, 0.4, 1), 0.3, 0.28, 0.35)
    for x in (-0.45, 0.45):
        m.add("dish-arm", "body", GREY, rod(V(x, BY / 2 + 0.01, -top + 0.3), V(x, BY / 2 + 0.16, -top + 0.3), 0.025, 6))
        k.small_dish(m, "x-dish", V(x, BY / 2 + 0.2, -top + 0.3), (0, 0.6, 0.8), 0.13, post=0.0)
    tracker(m, V(-0.6, -0.1, top), (-0.4, 0.2, 1), r=0.045)
    tracker(m, V(-0.75, 0.05, top), (-0.5, 0.4, 1), r=0.045)
    whip(m, V(0.8, -0.8, -BZ / 2), (0.3, -0.3, -1), 0.5)
    sensor(m, V(BX / 2 + 0.01, -0.5, -0.5), (1, 0, 0.2), r=0.04)
    ring(m, -BZ / 2 - 0.02, 0.55, 0.1)
    thrusters(m, [V(sx * 0.78, sy * 0.78, -BZ / 2 - 0.02) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.018)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 2, 1.45, 1.7, (7, 7), z=-0.3, yoke=0.55, sada_r=0.08)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#C5CCD6"): "#E2E5E8", (None, "#D2D5D8"): "#E2E5E8"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
