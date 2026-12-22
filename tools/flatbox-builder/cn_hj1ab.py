"""An illustrative form: an HJ-1A / HJ-1B (Huanjing-1) environment and disaster monitoring satellite, launched as a pair in 2008. NOT a
picture of either: no picture of them from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: CAST (cast.cn english channel 2021): HJ-1A/B are the two optical satellites of the environment and disaster monitoring
constellation, launched in September 2008. GCAT (McDowell, CC BY 4.0): DFHZ, CAST-968 bus, 510 kg, 1.4 m long, 1.0 m across, 4.0 m
over the panels, 'Box + 2 Pan'.
DRAWN: the general look of a CAST small LEO bus as CAST's own pictures show it on other craft (a box in gold film, the payload on
the Earth face, two wings): a 1.0 x 1.0 x 1.4 m box inside GCAT's envelope, two camera boxes splayed across track and a third
instrument's box on the Earth face, a small dish, two wings of two panels for GCAT's 4.0 m.
OURS: every part, its size and its place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_eoparts as e
import cn_geokit as k
import cn_clear  # noqa: E402

FILE_ID = "hj-1-form"
BX, BY, BZ = 1.0, 1.0, 1.4


def build():
    m = Model(FILE_ID)
    e.body(m, BX, BY, BZ, faces="xXyY", seed=211)
    blanket(m, "aft-film", V(0, 0, -BZ / 2 - 0.012), (1, 0, 0), (0, -1, 0), BX, BY, FOIL_SILVER, seed=213, cut=0.2, crinkle=0.01, panels=(2, 2))
    top = BZ / 2
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_GOLD, seed=215, cut=0.2, crinkle=0.01, panels=(2, 2))
    # the two wide-view CCD cameras, side by side, splayed across track; the third instrument's box behind them
    for s in (-1, 1):
        cb = V(s * 0.22, 0.12, top + 0.15)
        m.add("ccd-box", "body", "#B9BEC6", box(cb, (0.28, 0.28, 0.26)))
        e.barrel(m, "ccd", cb + V(0, 0, 0.13), (s * 0.26, 0, 1), 0.08, 0.06, lip=0.06)
    m.add("imager-box", "body", "#B9BEC6", box(V(0.0, -0.28, top + 0.14), (0.56, 0.34, 0.24)))
    m.add("imager-port", "mirror", e.PORT, disc(V(0.0, -0.28, top + 0.265), (0, 0, 1), 0.08, 16))
    k.small_dish(m, "x-dish", V(-0.38, 0.38, top + 0.02), (0, 0, 1), 0.11, post=0.32)
    whip(m, V(0.42, -0.42, top), (0.3, -0.3, 1), 0.4)
    whip(m, V(-0.42, 0.42, -BZ / 2), (-0.3, 0.3, -1), 0.4)
    tracker(m, V(0.36, 0.36, top), (0.3, 0.3, 1), r=0.035)
    sensor(m, V(BX / 2 + 0.01, -0.3, 0.3), (1, 0, 0.2), r=0.035)
    ring(m, -BZ / 2 - 0.02, 0.4, 0.08)
    thrusters(m, [V(sx * 0.42, sy * 0.42, -BZ / 2 - 0.02) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.014)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 2, 0.56, 0.8, (4, 5), z=0.05, yoke=0.25, sada_r=0.06)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#C5CCD6"): "#B9BEC6", (None, "#D2D5D8"): "#E2E5E8"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
