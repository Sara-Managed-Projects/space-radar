"""HJ-1A and HJ-1B (Huanjing-1, environment and disaster monitoring), CAST968 small satellites launched together in 2008.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: eoPortal hj-1: bus CAST-968B, 470 kg, body 1.2 x 1.1 x 1.03 m, three-axis stabilised; each carries two wide-view CCD
cameras (30 m, a 700 km swath together); HJ-1A adds a hyperspectral imager, HJ-1B an infrared multispectral scanner. GCAT (McDowell,
CC BY 4.0): DFHZ, CAST-968, 510 kg, 1.4 / 1.0 / 4.0 m, 'Box + 2 Pan'.
READ OFF PICTURES, LOOKED AT ONLY: CAST's render on eoPortal hj-1 (HJ1.jpeg, credited CAST): a box in gold film with a silver
anti-Earth face, two long wings of three panels on yoke struts, a small dish on a post under the Earth face, the two camera beams
leaving the Earth face side by side.
OURS (not published): the cameras' and the third instrument's boxes and places, the dish's size, the panels' 0.6 x 0.8 m (a span of
5.8 m against the 1.2 m body as the render shows it; GCAT's 4.0 m is a rounded figure). One file for both: they differ in one
instrument, not drawn apart.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_eoparts as e
import cn_geokit as k
import cn_clear  # noqa: E402

FILE_ID = "hj-1ab"
BX, BY, BZ = 1.2, 1.1, 1.03


def build():
    m = Model(FILE_ID)
    e.body(m, BX, BY, BZ, faces="xXyY", seed=211)
    blanket(m, "aft-film", V(0, 0, -BZ / 2 - 0.012), (1, 0, 0), (0, -1, 0), BX, BY, FOIL_SILVER, seed=213, cut=0.2, crinkle=0.01, panels=(2, 2))
    top = BZ / 2
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_GOLD, seed=215, cut=0.2, crinkle=0.01, panels=(2, 2))
    # the two wide-view CCD cameras, side by side, splayed across track; the third instrument's box behind them
    for s in (-1, 1):
        cb = V(s * 0.24, 0.12, top + 0.15)
        m.add("ccd-box", "body", "#B9BEC6", box(cb, (0.3, 0.3, 0.26)))
        e.barrel(m, "ccd", cb + V(0, 0, 0.13), (s * 0.26, 0, 1), 0.08, 0.06, lip=0.06)
    m.add("imager-box", "body", "#B9BEC6", box(V(0.0, -0.3, top + 0.14), (0.62, 0.36, 0.24)))
    m.add("imager-port", "mirror", e.PORT, disc(V(0.0, -0.3, top + 0.265), (0, 0, 1), 0.08, 16))
    k.small_dish(m, "x-dish", V(-0.42, -0.4, top + 0.02), (0, 0, 1), 0.13, post=0.32)
    whip(m, V(0.5, -0.45, top), (0.3, -0.3, 1), 0.4)
    whip(m, V(-0.5, 0.45, -BZ / 2), (-0.3, 0.3, -1), 0.4)
    tracker(m, V(0.45, 0.4, top), (0.3, 0.3, 1), r=0.035)
    sensor(m, V(BX / 2 + 0.01, -0.3, 0.3), (1, 0, 0.2), r=0.035)
    ring(m, -BZ / 2 - 0.02, 0.4, 0.08)
    thrusters(m, [V(sx * 0.5, sy * 0.45, -BZ / 2 - 0.02) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.014)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 3, 0.6, 0.8, (4, 5), z=0.05, yoke=0.25, sada_r=0.06)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#C5CCD6"): "#B9BEC6", (None, "#D2D5D8"): "#E2E5E8"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
