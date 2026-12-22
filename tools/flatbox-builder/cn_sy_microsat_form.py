"""An illustrative form: a Chinese 100 kg-class experimental microsatellite (the unpictured Chuangxin-16A/B, Shiyan-19, Shiyan-21 and
Shiyan-25), NOT a picture of any of them.

Metres, the app's axes: the Earth face on +Z, the two small wings along X, the cells to +Y.

WHY A FORM: no photograph, render or drawing of these craft has been published (Gunter's Space Page's cx-16.htm, sy-19.htm,
sy-21.htm and sy-25.htm carry none, read 2026-12-21).
PUBLISHED: Gunter's Space Page: CX-16A and 16B (2022) CAS / SAST mini satellites about 100 kg, "Solar cells, batteries"; SY-19
(2023, CZ-11) SAST, 100 kg; SY-21 (2022, known as SJ2013 before launch) SAST, 100 kg; SY-25 (2023) built by CAST DFH (Shenzhen),
100 kg, for very-low-orbit Earth-observation tests. GCAT (McDowell, CC BY 4.0): all about 100 kg, 1.0 m long, 0.5 m across, 2.0 m
span, "Box + 2 pan" / "Box+pan".
DRAWN: the general look of a Chinese microsatellite of that class: a 0.55 x 0.5 x 0.8 m box in black and gold film with a dark
radiator side, a small Earth-pointing camera port, an S-band patch, GNSS patch, whips, a star tracker, a separation ring under it,
and a small panel to each side making the published 2 m span.
OURS: every size within the published ones, every part and its place. No payload is claimed.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK

FILE_ID = "cn-microsat-100kg-form"
BX, BY, BZ = 0.55, 0.5, 0.8


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.01, BY - 0.01, BZ - 0.01)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_BLACK, faces="xXY", seed=111, cut=0.14, crinkle=0.008, panels=(1, 2))
    blanket_box(m, "blanket-gold", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="z", seed=113, cut=0.14, crinkle=0.008, panels=(1, 1))
    radiator(m, V(0, -BY / 2 - 0.008, 0), (0, -1, 0), (1, 0, 0), BX - 0.08, BZ - 0.1, nl=3)
    top = BZ / 2
    m.add("deck", "body", "#B9BEC6", box((0, 0, top + 0.006), (BX, BY, 0.012)))
    m.add("port-hood", "body", DARK, frustum(V(-0.08, 0.05, top + 0.01), V(-0.08, 0.05, top + 0.14), 0.1, 0.11, 16, caps=False))
    m.add("port", "mirror", "#1A2230", disc(V(-0.08, 0.05, top + 0.02), (0, 0, 1), 0.095, 16))
    m.add("patch", "body", WHITE, merge([box(V(0.18, y, top + 0.025), (0.12, 0.12, 0.03)) for y in (-0.14, 0.14)]))
    whip(m, V(0.24, -0.22, top), (0.3, -0.3, 1), 0.3, r=0.005)
    whip(m, V(-0.24, 0.22, -top), (-0.3, 0.3, -1), 0.3, r=0.005)
    tracker(m, V(-0.2, -0.18, top), (-0.3, -0.4, 1), r=0.025)
    sensor(m, V(BX / 2 + 0.005, 0.12, 0.25), (1, 0, 0.2), r=0.025, h=0.03)
    ring(m, -BZ / 2, 0.16, 0.05)
    thrusters(m, [V(sx * 0.22, sy * 0.2, -BZ / 2) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.01, length=0.03)
    for s in (-1, 1):
        x0 = s * BX / 2
        m.add("hinge", "body", GREY, box((x0 + s * 0.04, 0, 0.0), (0.08, 0.04, 0.3)))
        panel(m, (x0 + s * (0.08 + 0.33), 0, 0.0), (s, 0, 0), (0, 0, -s), 0.66, 0.7, (5, 6), thick=0.02)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#33373F"): FOIL_BLACK[0], (None, "#C5CCD6"): "#B9BEC6"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
