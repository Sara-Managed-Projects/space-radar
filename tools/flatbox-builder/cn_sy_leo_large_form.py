"""An illustrative form: a large (500-2000 kg, 2.5 m class) Chinese experimental satellite in low orbit, for the unpictured
Shiyan-20 and Shiyan-28B craft; NOT a picture of any of them.

Metres, the app's axes: the Earth face on +Z, the two short wings along X, the cells to +Y.

WHY A FORM: no photograph, render or drawing of these craft has been published (Gunter's Space Page's sy-20.htm and sy-28.htm carry
no picture of them, read 2026-12-21).
PUBLISHED: Gunter's Space Page: Shiyan-20 "a series of Chinese experimental satellites built by CAS Microsat", SY-20A and 20B about
500 kg, SY-20C 1300 kg; Shiyan-28B 01 and 02 (2025) about 2000 kg, "reportedly for monitoring the space environment". GCAT
(McDowell, CC BY 4.0): SY-20C (2022-142A) CAS Microsat 1300 kg, SY-20A (2022-169A) CAST 500 kg, SY-20B (2022-169B) SAST 500 kg,
SY-28B 01 and 02 (2025-145A, 2025-177A) CAS Microsat 2000 kg: all 2.5 m long, 2.5 m across, 5.0 m span, "Box + 2 Pan".
DRAWN: a 2.3 x 2.2 x 2.4 m box (the published 2.5 m class) in silver and black film with radiator panels, an Earth deck with a
steerable dish, patch antennas and sensors, an adapter ring and thrusters, and the published 5 m span made by one short panel to
each side (a body this wide leaves 1.3 m a side).
OURS: every size within the published 2.5 m and 5 m, every part and its place. No payload is claimed.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "cn-leo-large-test-sat-form"
BX, BY, BZ = 2.3, 2.2, 2.4


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_SILVER, faces="Yz", seed=91, cut=0.28, crinkle=0.02, panels=(2, 2))
    blanket_box(m, "blanket-black", (0, 0, 0), (BX, BY, BZ), FOIL_BLACK, faces="xX", seed=93, cut=0.28, crinkle=0.018, panels=(2, 2))
    radiator(m, V(0, -BY / 2 - 0.012, 0), (0, -1, 0), (1, 0, 0), BX - 0.2, BZ - 0.2, nl=6)
    top = BZ / 2
    m.add("deck", "body", "#B9BEC6", box((0, 0, top + 0.01), (BX, BY, 0.02)))
    # a gimballed dish, two patch antennas, a box with a port
    gimbal_dish(m, "dish", V(0.55, 0.45, top + 0.02), (0, 0, 1), 0.38, 0.13)
    m.add("patch", "body", WHITE, merge([box(V(x, y, top + 0.04), (0.3, 0.3, 0.05)) for x, y in ((-0.7, 0.6), (-0.7, -0.6))]))
    m.add("patch-face", "body", GREY, merge([box(V(x, y, top + 0.066), (0.22, 0.22, 0.004), faces="Z") for x, y in ((-0.7, 0.6), (-0.7, -0.6))]))
    sb = V(0.35, -0.5, top + 0.2)
    m.add("sensor-box", "body", "#8F97A3", box(sb, (0.7, 0.6, 0.38)))
    m.add("port-hood", "body", DARK, frustum(sb + V(0, 0, 0.19), sb + V(0, 0, 0.36), 0.22, 0.25, 18, caps=False))
    m.add("port", "mirror", "#1A2230", disc(sb + V(0, 0, 0.2), (0, 0, 1), 0.21, 18))
    for x, y in ((-1.05, -1.0), (1.05, 1.0)):
        whip(m, V(x, y, top), (0.25 * np.sign(x), 0.25 * np.sign(y), 1), 0.7)
    tracker(m, V(-0.2, 0.9, top), (-0.2, 0.4, 1), r=0.05)
    tracker(m, V(0.1, 0.9, top), (0.2, 0.4, 1), r=0.05)
    sensor(m, V(-0.2, -0.95, top), (0, -0.3, 1), r=0.05)
    ring(m, -BZ / 2 - 0.01, 0.6, 0.12)
    m.add("engine", "body", "#7B6A55", frustum((0, 0, -BZ / 2 - 0.13), (0, 0, -BZ / 2 - 0.4), 0.06, 0.16, 14, caps=False))
    thrusters(m, [V(sx * 1.0, sy * 0.95, -BZ / 2 - 0.01) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.02)
    # one short panel each side: 1.1 x 2.0 m, on a drive and stub arm
    for s in (-1, 1):
        x0 = s * BX / 2
        m.add("sada", "body", DARK, frustum((x0, 0, 0.1), (x0 + s * 0.1, 0, 0.1), 0.09, 0.07, 10))
        m.add("arm", "body", GREY, rod((x0 + s * 0.1, 0, 0.1), (x0 + s * 0.18, 0, 0.1), 0.03, 6))
        panel(m, (x0 + s * (0.18 + 0.55), 0, 0.1), (s, 0, 0), (0, 0, -s), 1.1, 2.0, (6, 11))
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#33373F"): FOIL_BLACK[0], (None, "#7B6A55"): GREY, (None, "#C5CCD6"): FOIL_SILVER[1], (None, "#B9BEC6"): FOIL_SILVER[1],
                       (None, "#C9CED6"): WHITE, (None, "#E9EBEE"): WHITE, (None, "#3A3F48"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
