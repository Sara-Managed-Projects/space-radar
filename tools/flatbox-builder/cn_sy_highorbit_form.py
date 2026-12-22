"""An illustrative form: a large Chinese experimental satellite in a high orbit (geostationary or highly elliptical), for the
unpictured Shiyan-9, Shiyan-10, Shiyan-12 and Shiyan-29; NOT a picture of any of them.

Metres, the app's axes (those of the geostationary-bus builders): the Earth deck on +Z, the wings along X (north-south), the cells
to +Y.

WHY A FORM: no photograph, render or drawing of these craft has been published (Gunter's Space Page's sy-9.htm, sy-10.htm,
sy-12.htm and sy-29.htm carry none, read 2026-12-21).
PUBLISHED: Gunter's Space Page: SY-9 (2021, CZ-7A) about 5000 kg, DFH of CAST "?"; SY-10 01 and 02 (2021, 2022) SAST, about 4600
kg, the first left in a 177 x 40 104 km orbit; SY-12 01 and 02 (2021) about 3000 kg, "High Orbit Test Satellite", GEO; SY-29
(2025) CAS Microsat, "based on the SECM-3000 platform", about 1150 kg. GCAT (McDowell, CC BY 4.0): SY-9 CAST 5000 kg 5.0 / 3.0 /
9.0 m; SY-12 CAST 3000 kg 5.0 / 3.0 / 9.0 m; SY-10 SAST 4600 kg 5.0 / 2.5 / 30.0 m; SY-29 CAS Microsat 1150 kg 2.5 / 1.7 /
10.0 m (length / diameter / span), all "Box + 2 Pan".
DRAWN: the general look of a Chinese geostationary-class bus (the DFH-4 / SAST-5000 class as their makers' published pictures show
them on other craft): a box in gold film with silvery radiator panels on the wing faces, two small dishes and a horn cluster on the
Earth deck, an apogee engine and thrusters at the far end, two wings of three panels on yokes.
OURS: every size (the body 2.2 x 2.0 x 3.2 m, the span 11.5 m: SY-9, SY-12 and SY-29 are given 9-10 m; SY-10's published 30 m is
NOT reached by this form), every part and its place. No payload is claimed.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, radiator, WHITE, GREY, DARK
from clib import dish
import cn_clear  # noqa: E402

FILE_ID = "cn-high-orbit-test-sat-form"
BX, BY, BZ = 2.2, 2.0, 3.2


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="yYz", seed=101, cut=0.28, crinkle=0.022, panels=(2, 3))
    for s in (-1, 1):
        radiator(m, V(s * (BX / 2 + 0.01), 0, 0), (s, 0, 0), (0, 1, 0), BY - 0.2, BZ - 0.3, nl=6)
    top = BZ / 2
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_SILVER, seed=103, cut=0.24, crinkle=0.012, panels=(2, 2))
    # two dishes on short towers and a horn cluster
    for (x, y, r, ax) in ((-0.5, 0.45, 0.45, (0.15, 0.1, 1)), (0.55, -0.4, 0.35, (-0.1, -0.15, 1))):
        p = V(x, y, top + 0.02)
        m.add("dish-tower", "body", "#B9BEC6", box(p + V(0, 0, 0.21), (0.22, 0.22, 0.42), faces="xXyYz"))  # open at the top: the dish sits on it
        w = unit(V(*ax))
        m.add("dish", "body", WHITE, dish(p + V(0, 0, 0.42), w, r, r * 0.3, seg=22))
        m.add("dish-feed", "body", GREY, rod(p + V(0, 0, 0.42), p + V(0, 0, 0.42) + w * r * 0.85, 0.016, 4))
    horns = []
    for i in range(3):
        for j in range(2):
            c = V(0.35 + 0.16 * i, 0.45 + 0.16 * j, top + 0.02)
            horns.append(frustum(c, c + V(0, 0, 0.2), 0.03, 0.07, 10, caps=False))
    m.add("horn", "body", WHITE, merge(horns))
    m.add("horn-plate", "body", GREY, box(V(0.51, 0.53, top + 0.03), (0.5, 0.36, 0.02)))
    whip(m, V(-0.9, -0.8, top), (-0.2, -0.2, 1), 0.6)
    tracker(m, V(-0.4, -0.75, top), (-0.3, -0.4, 1), r=0.05)
    sensor(m, V(0.0, -0.8, top), (0, -0.3, 1), r=0.05)
    # the far end: the apogee engine, thrusters, a ring
    m.add("aft-ring", "body", "#9AA1AB", frustum((0, 0, -BZ / 2 - 0.01), (0, 0, -BZ / 2 - 0.18), 0.6, 0.6, 28, caps=False))
    m.add("engine", "body", "#7B6A55", frustum((0, 0, -BZ / 2 - 0.18), (0, 0, -BZ / 2 - 0.65), 0.09, 0.28, 16, caps=False))
    thrusters(m, [V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), -BZ / 2 - 0.01) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.025)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 3, 1.25, 2.0, (7, 10), z=0.3, yoke=0.65, sada_r=0.11)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#7B6A55"): GREY, (None, "#B9BEC6"): "#C5CCD6", (None, "#C9C6BC"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
