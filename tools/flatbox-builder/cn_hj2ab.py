"""HJ-2A and HJ-2B (Huanjing-2, the optical environment pair), CAST2000 satellites launched together in 2020.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: CAST (cast.cn english channel 2021): HJ-2A/B follow HJ-1A/B, the two with the same technical status; a 16 m
multispectral camera, a hyperspectral camera, an infrared camera and an atmospheric correction instrument. GCAT (McDowell, CC BY
4.0): DFHZ, CAST-2000, 'Box + 2 Pan' (its 510 kg and 1.4 / 1.0 / 4.0 m are HJ-1's figures carried over).
READ OFF PICTURES, LOOKED AT ONLY: CAST's render (cast.cn english channel 2021, 'The diagram of the HJ-2A/B in orbit'): a gold-film body, stepped
payload blocks on its Earth side with a white radiator window on one and a dark port low on the front; two wings of three square
dark panels on angled yoke struts; small dishes at the lower corners.
OURS (not published): every size: the body 1.6 x 1.3 x 1.1 m, the payload blocks, the panels' 0.95 m squares (an 8.5 m span against
the body as the render shows it). One file for both satellites.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_eoparts as e
import cn_geokit as k
import cn_clear  # noqa: E402

FILE_ID = "hj-2ab"
BX, BY, BZ = 1.6, 1.3, 1.1


def build():
    m = Model(FILE_ID)
    e.body(m, BX, BY, BZ, faces="xXyYz", seed=221, top=FOIL_GOLD)
    top = BZ / 2
    # the stepped payload: a tall block with the white radiator window, a lower block beside it, the camera's dark port in front
    pb = V(-0.1, 0.05, top + 0.36)
    m.add("payload-core", "body", DARK, box(pb, (0.86, 0.9, 0.68)))
    blanket_box(m, "payload-film", pb, (0.88, 0.92, 0.7), FOIL_GOLD, faces="xXyYZ", seed=223, cut=0.2, crinkle=0.012, panels=(2, 2))
    radiator(m, pb + V(0, -0.495, 0.08), (0, -1, 0), (1, 0, 0), 0.6, 0.32, nl=3)
    lb = V(0.55, -0.2, top + 0.2)
    m.add("block-core", "body", DARK, box(lb, (0.4, 0.6, 0.38)))
    blanket_box(m, "block-film", lb, (0.42, 0.62, 0.4), FOIL_GOLD, faces="XyYZ", seed=225, cut=0.2, crinkle=0.012, panels=(1, 2))
    m.add("hsi-face", "body", "#E9EBEE", box(lb + V(0, -0.325, 0.02), (0.3, 0.02, 0.24)))
    m.add("camera-port", "mirror", e.PORT, box(pb + V(0, 0.475, -0.12), (0.5, 0.02, 0.2)))
    e.barrel(m, "ir", V(-0.55, 0.4, top + 0.02), (0, 0, 1), 0.09, 0.2, lip=0.08)
    for x, y in ((-0.68, -0.52), (0.68, 0.52)):
        k.small_dish(m, "x-dish", V(x, y, top + 0.02), (0, 0, 1), 0.12, post=0.22)
    whip(m, V(0.7, -0.6, -BZ / 2), (0.3, -0.3, -1), 0.45)
    tracker(m, V(-0.55, -0.5, top), (-0.3, -0.3, 1), r=0.04)
    sensor(m, V(BX / 2 + 0.01, 0.4, -0.3), (1, 0, 0.2), r=0.035)
    ring(m, -BZ / 2 - 0.02, 0.5, 0.1)
    thrusters(m, [V(sx * 0.68, sy * 0.55, -BZ / 2 - 0.02) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.016)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 3, 0.95, 0.95, (6, 6), z=0.0, yoke=0.35, sada_r=0.07)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#C5CCD6"): "#B9BEC6", (None, "#D2D5D8"): "#E2E5E8", (None, "#E9EBEE"): "#E2E5E8"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
