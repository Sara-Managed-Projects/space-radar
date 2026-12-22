"""Gaofen 6 (the CAST2000-bus imager with a 16 m wide-field camera, GAOFEN-6): forge #174, redrawn 22 Dec 2026.

Metres, the app's axes for a satellite: the camera housings to the Earth (+Z), the wings along X with their cells on +Y.

PUBLISHED: launched 2 June 2018 on a CZ-2D from Jiuquan into a sun-synchronous orbit (2018-048A, NORAD 43484; Wikipedia, 'Gaofen',
CC BY-SA 4.0, read 2026-12-22); 1 064 kg on the CAST-2000 bus, about 1.9 x 1.5 m and 4 m across its wings (GCAT, CC BY 4.0).
DRAWN FROM OPEN PHOTOGRAPHS (Wikimedia Commons, CC BY-SA 4.0, LOOKED AT, NOT REPRODUCED): the CHEOS model of Gaofen 6 at the Hong Kong
InnoTech Expo of December 2022, from the front and from the side: a wide box in gold with small gold fittings and a white patch on its
broad face; on its top two camera housings side by side, a tall one with a slanted lid and a broad one under a cap with cut corners,
a lower box between them, two small star trackers at one corner; two gold dishes on gimbal arms under the foot; two wings of three
square panels on A-frame struts out of the sides.
OURS: every size inside GCAT's envelope (the 1.4 x 1.1 x 0.85 m box, the housings, the 0.85 m panels, the 0.18 m dishes).
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-6"
DARK = "#2A2D33"
CELL = "#26283A"


def build():
    m = Model("gaofen-6")
    BX, BY, BZ = 1.4, 1.1, 0.85
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, seed=96, panels=(2, 1), crinkle=0.014)
    # the broad +Y face: a white patch and gold fittings in two groups
    m.add("patch", "body", "#E4E6E3", box((0.05, BY / 2 + 0.03, 0.05), (0.3, 0.02, 0.3), faces="YxXzZ"))
    fit = []
    for gx in (-0.42, 0.42):
        for dx, dz in ((-0.08, -0.15), (0.08, -0.15), (0.0, 0.05), (-0.06, 0.22), (0.06, 0.22)):
            fit.append(frustum((gx + dx, BY / 2 + 0.01, dz), (gx + dx, BY / 2 + 0.1, dz), 0.022, 0.018, 8))
    m.add("fittings", "foil", FOIL_GOLD[2], merge(fit))
    m.add("fitting-plates", "body", "#B8913E", merge([box((gx, BY / 2 + 0.025, 0.03), (0.3, 0.02, 0.5), faces="YxXzZ") for gx in (-0.42, 0.42)]))
    # the camera housings on the Earth end (+Z)
    zt = BZ / 2
    flib.blanket_box(m, "housing-tall", (-0.38, 0.05, zt + 0.36), (0.48, 0.7, 0.7), FOIL_GOLD, faces="xXyY", seed=97, panels=(1, 1), crinkle=0.01)
    m.add("housing-lid", "foil", FOIL_GOLD[1], plate([(-0.62, -0.3, zt + 0.72), (-0.14, -0.3, zt + 0.72), (-0.14, 0.4, zt + 0.82), (-0.62, 0.4, zt + 0.82)], 0.02))
    flib.blanket_box(m, "housing-low", (0.08, 0.0, zt + 0.17), (0.42, 0.8, 0.32), FOIL_GOLD, faces="xXyYZ", seed=98, panels=(1, 1), crinkle=0.01)
    flib.blanket_box(m, "housing-broad", (0.4, 0.05, zt + 0.3), (0.56, 0.75, 0.6), FOIL_GOLD, faces="xXyY", seed=99, panels=(1, 1), crinkle=0.01)
    cap = [(0.12, -0.2), (0.25, -0.33), (0.55, -0.33), (0.68, -0.2), (0.68, 0.3), (0.55, 0.43), (0.25, 0.43), (0.12, 0.3)]
    m.add("housing-cap", "foil", FOIL_GOLD[2], plate([(x, y, zt + 0.63) for x, y in cap], 0.05, n=(0, 0, 1)))
    m.add("apertures", "mirror", "#1A2230", merge([box((-0.38, BY / 2 * 0.0 - 0.33, zt + 0.45), (0.3, 0.02, 0.3), faces="y"), box((0.4, -0.335, zt + 0.32), (0.36, 0.02, 0.28), faces="y")]))
    for p in ((-0.55, 0.32), (-0.44, 0.36)):
        m.add("trackers", "foil", FOIL_GOLD[0], frustum((p[0], p[1], zt + 0.82), (p[0] - 0.03, p[1] + 0.05, zt + 0.98), 0.035, 0.03, 10))
    # the sky end (-Z): two gold dishes on gimbal arms
    for x in (-0.4, 0.4):
        b = V(x, 0.1, -zt)
        m.add("gimbal-arm", "body", "#B8913E", merge([rod(b, b + V(0, 0, -0.18), 0.025, 6), box(b + V(0, 0, -0.2), (0.08, 0.06, 0.05))]))
        m.add("dish", "foil", FOIL_GOLD[2], lathe(b + V(0, 0.02, -0.24), (0, 0.3, -1), [(0.02, 0.0), (0.1, 0.02), (0.18, 0.06)], seg=12))
        m.add("dish-back", "body", "#B07A3A", lathe(b + V(0, 0.02, -0.235), (0, 0.3, -1), [(0.18, 0.06), (0.1, 0.02), (0.02, 0.0)], seg=12))
        m.add("feed", "body", "#B07A3A", rod(b + V(0, 0.02, -0.24), b + V(0, 0.05, -0.36), 0.012, 6))
    tracker(m, (BX / 2, -0.3, -0.2), (1, -0.4, -0.4), up=(0, 0, 1), r=0.035)
    for s in (-1, 1):
        flib.array_wing(m, s, s * BX / 2, 3, 0.85, 0.85, (5, 5), yoke=0.45, gap=0.04, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                        line_col="#4A5070", sada_col=DARK, z=0.15, thick=0.025, sada_r=0.06)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
