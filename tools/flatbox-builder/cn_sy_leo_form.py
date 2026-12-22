"""An illustrative form: a Chinese 300-1000 kg experimental satellite in low orbit (the unpictured Shiyan, Shijian and Chuangxin test
craft of SAST, CAST's DFH and CAS Microsat), NOT a picture of any one of them.

Metres, the app's axes: the Earth face on +Z, the two wings along X, the cells to +Y.

WHY A FORM: no photograph, render or drawing of these craft has been published (searched: Gunter's Space Page's page for each,
which carries no picture for any of them, 2026-12-21). What is published is their maker, mass, launch and a rough size, and all
of them are listed as a box with two deployed panels:
GCAT (McDowell, CC BY 4.0): SJ-15 (SAST, 500 kg, 1.0 / 1.0 / 3.0 m), SY-7 (DFHZ, 500 kg, 1.0 / 1.0 / 3.0 m, "+ boom"),
SJ-6 05B (SAST, 350 kg, 1.0 / 1.0 / 4.0 m), SY-13 (CAS Microsat, 500 kg, 2.0 / 1.0 / 3.0 m), SY-30 01-04 (SAST, 500 kg,
1.4 / 1.0 / 4.0 m), SY-31 (CAST, 1000 kg, 1.5 / 1.0 / 5.0 m), SJ-30A-C (SAST, 500 kg, 2.0 / 1.0 / 5.0 m), CX-20A-C and CX-19
(SAST / SECM, 300 kg, 2.5 / 0.8 / 2.5 m), SY-23 (CAST, 1000 kg, 1.5 / 1.5 / 5.0 m) (length / diameter / span). Gunter's Space Page:
the same makers and masses; SJ-24 (2026): CAST, about 1000 kg, no size.
DRAWN: the general look of a Chinese small LEO bus of that class (CAST2000 / SAST small buses as their makers' published pictures
show them on other craft): a box in gold film with a dark radiator side, a silver Earth deck with a sensor port, an X-band horn,
TT&C whips, star trackers and sun sensors, an adapter ring and thrusters under it, and two wings of two panels.
OURS: every size (the body 1.3 x 1.2 x 1.4 m and a 5.2 m span, a middle of the published 3-5 m), every part and its place. The
craft's payloads are not published and none is claimed.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "cn-leo-test-sat-form"
BX, BY, BZ = 1.3, 1.2, 1.4


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXYz", seed=81, cut=0.22, crinkle=0.016, panels=(2, 2))
    radiator(m, V(0, -BY / 2 - 0.012, 0), (0, -1, 0), (1, 0, 0), BX - 0.14, BZ - 0.14, nl=5)
    top = BZ / 2
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_SILVER, seed=83, cut=0.2, crinkle=0.01, panels=(2, 2))
    # a sensor box with its dark port, an X-band horn, a GNSS patch
    sb = V(-0.15, 0.1, top + 0.17)
    m.add("sensor-box", "body", "#B9BEC6", box(sb, (0.55, 0.5, 0.32)))
    m.add("port-hood", "body", DARK, frustum(sb + V(0, 0, 0.16), sb + V(0, 0, 0.3), 0.17, 0.2, 18, caps=False))
    m.add("port", "mirror", "#1A2230", disc(sb + V(0, 0, 0.17), (0, 0, 1), 0.16, 18))
    hp = V(0.42, -0.38, top + 0.02)
    m.add("horn-post", "body", GREY, frustum(hp, hp + V(0, 0, 0.15), 0.03, 0.03, 8))
    m.add("horn", "body", WHITE, frustum(hp + V(0, 0, 0.15), hp + V(0, 0, 0.27), 0.035, 0.09, 12, caps=False))
    m.add("gnss", "body", WHITE, box(V(0.42, 0.38, top + 0.04), (0.16, 0.16, 0.04)))
    for x, y in ((-0.58, -0.53), (0.58, 0.53)):
        whip(m, V(x, y, top), (0.25 * np.sign(x), 0.25 * np.sign(y), 1), 0.5)
    tracker(m, V(-0.5, -0.35, top), (-0.3, -0.3, 1), r=0.04)
    sensor(m, V(0.1, -0.45, top), (0, -0.3, 1), r=0.04)
    sensor(m, V(BX / 2 + 0.01, 0.35, 0.4), (1, 0, 0.2), r=0.035)
    ring(m, -BZ / 2 - 0.01, 0.45, 0.1)
    thrusters(m, [V(sx * 0.55, sy * 0.5, -BZ / 2 - 0.01) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.016)
    harness(m, [(BX / 2 - 0.08, 0.5, top + 0.02), (0.15, 0.5, top + 0.02), (0.15, 0.35, top + 0.02)], 0.012, "#C9C6BC")
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 2, 0.78, 1.1, (5, 7), z=0.05, yoke=0.25, sada_r=0.06)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#C5CCD6"): "#B9BEC6"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
