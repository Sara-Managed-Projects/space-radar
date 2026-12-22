"""ZY-3 (Ziyuan-3), China's stereo mapping satellites: 01 (2012), 02 (2016), 03 (2020) and 04 (2025).

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y, the flight direction along Y.

PUBLISHED: eoPortal zy-3a: built by CAST on a modified ZY-2 platform, 2,636 kg (01); a service module below and a payload module above;
the three-line array camera (nadir, forward, backward, each tilted 22 degrees fore and aft) on top of the payload module pointing to
Earth, a multispectral camera, star sensors; two steerable X-band spot-beam antennas. Xinhua (16 Dec 2025): 04 carries the three-line
camera, a multispectral camera and a laser altimeter. GCAT (McDowell, CC BY 4.0): CAST, ZY bus, 2,400-2,650 kg, 2.0 / 2.0 / 10.0 m,
'Box + 2 Pan'.
READ OFF PICTURES, LOOKED AT ONLY: the drawings on eoPortal zy-3a (the three-line camera on its integrated support frame, three tubes
in one plane along the flight direction, the nadir one upright and the other two leaning fore and aft; the camera's support frame and
the star sensor bracket); the integration photo there: a tall box in gold film with white radiator patches.
OURS (not published): the body's 2.0 x 2.0 x 2.2 m split into the two modules, the tubes' sizes, the multispectral camera's box, the
antennas' and star trackers' places, the panels' 1.15 x 1.4 m (three a side, a 10 m span as GCAT gives). The altimeter of 04 is not
drawn. One file for all four.
"""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_eoparts as e
import cn_geokit as k
import cn_clear  # noqa: E402

FILE_ID = "zy-3"
BX, BY, BZ = 2.0, 2.0, 2.2


def build():
    m = Model(FILE_ID)
    e.body(m, BX, BY, BZ, faces="xXYz", seed=241, top=FOIL_SILVER)
    radiator(m, V(0, -BY / 2 - 0.012, 0.45), (0, -1, 0), (1, 0, 0), BX - 0.3, 0.8, nl=5)
    radiator(m, V(0, -BY / 2 - 0.012, -0.6), (0, -1, 0), (1, 0, 0), BX - 0.3, 0.6, nl=4)
    m.add("module-seam", "body", GREY, box(V(0, 0, -0.1), (BX + 0.07, BY + 0.07, 0.03)))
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
