"""Yunhai-2 (01-06 from December 2018, 07-12 from March 2024), China's clustered GNSS radio-occultation weather and ionosphere
smallsats, launched six at a time on Long March 2D: drawn as A GNSS radio-occultation smallsat of about 100 kg, the kind of thing and
not any one craft, for no picture of them was found that this project may follow.

Metres, the app's axes: +Z the Earth face, the wings along X, the cells to +Y, the flight along +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0; S43909 and on): maker DFHS, bus 'YH-2', 100 kg, 'Box + 2 pan?' (its 0.5 x 0.2 m and 1.0 m span marked
doubtful). WMO OSCAR (Yunhai-2): GNSS radio-occultation sounding with a contribution to space weather, 12 craft.
OURS (not published; no picture followed): a 0.55 x 0.5 x 0.5 m box in white paint with silver blanket on the far face; the occultation
patch arrays a GNSS-RO craft carries on its fore and aft faces (+-Y) and a positioning patch on the zenith face; two straight wings of
two 0.5 x 0.45 m panels on short arms; every size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, sensor, ring, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "yunhai-2"
BX, BY, BZ = 0.55, 0.5, 0.5


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", "#E2E4E2", box((0, 0, 0), (BX, BY, BZ)))
    blanket(m, "far-face", V(0, 0, -BZ / 2 - 0.01), (1, 0, 0), (0, -1, 0), BX, BY, FOIL_SILVER, seed=7, cut=0.12, crinkle=0.008, panels=(1, 1))
    m.add("edge", "body", GREY, merge([box(V(sx * BX / 2, sy * BY / 2, 0), (0.016, 0.016, BZ - 0.012)) for sx in (-1, 1) for sy in (-1, 1)]))
    # the occultation arrays fore and aft: a grey plate with a 2 x 4 grid of patches each
    for sy in (-1, 1):
        m.add("ro-plate", "body", "#B9BEC6", box(V(0, sy * (BY / 2 + 0.01), 0.02), (0.42, 0.02, 0.3)))
        m.add("ro-patch", "body", "#6F7782", merge([box(V(-0.15 + 0.1 * i, sy * (BY / 2 + 0.022), -0.06 + 0.16 * j), (0.07, 0.006, 0.1)) for i in range(4) for j in range(2)]))
    # the zenith (far) face: the positioning patch; the Earth face: a small horn and a sun sensor
    m.add("gnss", "body", WHITE, frustum((0.17, 0.15, -BZ / 2 - 0.02), (0.17, 0.15, -BZ / 2 - 0.045), 0.05, 0.04, 12))
    m.add("horn", "body", WHITE, frustum((-0.12, 0.0, BZ / 2), (-0.12, 0.0, BZ / 2 + 0.1), 0.025, 0.05, 10, caps=False))
    sensor(m, V(0.15, -0.12, BZ / 2), (0, 0, 1), r=0.03)
    whip(m, V(0.2, 0.18, BZ / 2), (0.2, 0.2, 1), 0.3, r=0.005)
    ring(m, -BZ / 2 - 0.01, 0.13, 0.04)
    for s in (-1, 1):
        m.add("arm", "body", GREY, rod((s * BX / 2, 0, 0), (s * (BX / 2 + 0.074), 0, 0), 0.015, 6))
        for i in range(2):
            panel(m, V(s * (BX / 2 + 0.08 + 0.25 + i * 0.52), 0, 0), (s, 0, 0), (0, 0, -s), 0.5, 0.45, (3, 3), thick=0.015)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#B1B8C1"): "#C3C9D0", (None, "#D1D6DC"): "#C3C9D0"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
