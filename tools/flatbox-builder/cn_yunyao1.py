"""Yunyao-1, Yunyao Aerospace's commercial GNSS radio-occultation weather smallsats (the constellation's first phase, from 2022 on
many small launchers): drawn as A GNSS radio-occultation weather smallsat of about 50 kg, the kind of thing and not any one craft, for
no picture of the craft was found that this project may follow.

Metres, the app's axes: +Z the Earth face, the one panel along +X, the cells to +Y, the flight along +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): maker CGSTL, bus YY-1, 50 kg for most (500 kg for three), "Box + pan". Xinhua via China Daily
(3 Jan 2025): twelve Yunyao-1 craft supplying about 15,000 occultation profiles a day to the China Meteorological Administration. Wikipedia (CC BY-SA, Yunyao-1): the constellation and launches.
OURS (not published; no picture followed): a 0.36 x 0.3 x 0.42 m box in white paint and silver blanket; GCAT's one 'pan' drawn as one
deployed 0.75 x 0.36 m panel hinged off the +X face; occultation patch arrays fore and aft (+-Y), a positioning patch, a UHF whip;
every size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, sensor, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "yunyao-1"
BX, BY, BZ = 0.36, 0.3, 0.42


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", "#E2E4E2", box((0, 0, 0), (BX, BY, BZ)))
    blanket_box(m, "blanket", (0, 0, 0), (BX + 0.012, BY + 0.012, BZ + 0.006), FOIL_SILVER, faces="xZ", seed=17, cut=0.1, crinkle=0.008, panels=(1, 1))
    for sy in (-1, 1):
        m.add("ro-plate", "body", "#B9BEC6", box(V(0, sy * (BY / 2 + 0.008), 0.03), (0.3, 0.016, 0.26)))
        m.add("ro-patch", "body", "#6F7782", merge([box(V(-0.1 + 0.1 * i, sy * (BY / 2 + 0.018), -0.04 + 0.14 * j), (0.07, 0.005, 0.09)) for i in range(3) for j in range(2)]))
    m.add("gnss", "body", WHITE, frustum((0.0, 0.0, -BZ / 2 - 0.004), (0.0, 0.0, -BZ / 2 - 0.03), 0.05, 0.04, 12))
    sensor(m, V(-0.1, 0.0, BZ / 2), (0, 0, 1), r=0.025, h=0.03)
    whip(m, V(-0.14, -0.11, BZ / 2), (-0.2, -0.2, 1), 0.35, r=0.004)
    m.add("hinge", "body", GREY, merge([box(V(BX / 2 + 0.012, 0, dz), (0.024, 0.03, 0.04)) for dz in (-0.12, 0.12)]))
    panel(m, V(BX / 2 + 0.03 + 0.375, 0, 0), (1, 0, 0), (0, 0, -1), 0.75, 0.36, (5, 3), thick=0.015)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#B1B8C1"): "#C3C9D0", (None, "#D1D6DC"): "#C3C9D0"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
