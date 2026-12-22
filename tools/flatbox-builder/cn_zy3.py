"""An illustrative form: a ZY-3 (Ziyuan-3) stereo mapping satellite: 02 (2016), 03 (2020) and 04 (2025). NOT a picture of any of
them: no picture of them from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y, the flight direction along Y.

PUBLISHED: Xinhua (16 Dec 2025) and CGTN via CNSA (17 Dec 2025): ZY-3 04, by CAST, carries a three-line array camera (three cameras
with different shooting angles, for stereo), a multispectral camera and a laser altimeter, and joins 02 and 03. GCAT (McDowell, CC BY
4.0): CAST, ZY bus, 2,400-2,650 kg, 2.0 m long, 2.0 m across, 10.0 m over the panels, 'Box + 2 Pan'.
DRAWN: a 2 m box in gold film with white radiators; on the Earth face the three cameras in a line along the flight direction, the
middle one upright and the other two leaning fore and aft, and a multispectral camera beside them; two small dishes; two wings of
three panels for GCAT's 10 m.
OURS: every part, its size, its place and the cameras' lean. The altimeter is not drawn.
"""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_eoparts as e
import cn_geokit as k
import cn_clear  # noqa: E402

FILE_ID = "zy-3-form"
BX, BY, BZ = 2.0, 2.0, 2.2


def build():
    m = Model(FILE_ID)
    e.body(m, BX, BY, BZ, faces="xXyYz", seed=241, top=FOIL_SILVER)
    radiator(m, V(0, -BY / 2 - 0.045, 0.45), (0, -1, 0), (1, 0, 0), BX - 0.3, 0.8, nl=5)
    radiator(m, V(0, -BY / 2 - 0.045, -0.6), (0, -1, 0), (1, 0, 0), BX - 0.3, 0.6, nl=4)
    top = BZ / 2
    # the three-line camera on its frame: nadir upright, forward and backward leaning 22 degrees along Y
    fr = V(-0.2, 0.0, top + 0.06)
    m.add("camera-frame", "body", "#3A3F48", box(fr, (0.9, 1.5, 0.1)))
    t = math.radians(22)
    for ay, y0, label in ((0.0, 0.0, "nadir"), (1, 0.45, "forward"), (-1, -0.45, "backward")):
        d = V(0, ay * math.sin(t), math.cos(t)) if ay else V(0, 0, 1)
        e.barrel(m, label, fr + V(0, y0, 0.05), d, 0.17, 0.75, tube="#D1D6DC", lip=0.18)
    # the multispectral camera beside it
    mb = V(0.6, 0.35, top + 0.22)
    m.add("mux-box", "body", "#D1D6DC", box(mb, (0.45, 0.45, 0.42)))
    m.add("mux-port", "mirror", e.PORT, disc(mb + V(0, 0, 0.216), (0, 0, 1), 0.12, 18))
    for x, y in ((0.7, -0.7), (-0.75, -0.75)):
        k.small_dish(m, "x-dish", V(x, y, top + 0.02), (0, -0.3, 1), 0.2, post=0.3)
    tracker(m, V(0.6, -0.15, top), (0.3, 0.3, 1), r=0.05)
    tracker(m, V(0.75, 0.75, top), (0.3, 0.5, 1), r=0.05)
    whip(m, V(-0.9, 0.9, -BZ / 2), (-0.3, 0.3, -1), 0.5)
    sensor(m, V(BX / 2 + 0.01, -0.6, -0.5), (1, 0, 0.2), r=0.04)
    ring(m, -BZ / 2 - 0.02, 0.6, 0.12)
    thrusters(m, [V(sx * 0.85, sy * 0.85, -BZ / 2 - 0.02) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.02)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 3, 1.15, 1.4, (6, 8), z=-0.5, yoke=0.35, sada_r=0.08)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#C5CCD6"): "#E2E5E8", (None, "#D2D5D8"): "#E2E5E8", (None, "#D1D6DC"): "#C3C9D0"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
