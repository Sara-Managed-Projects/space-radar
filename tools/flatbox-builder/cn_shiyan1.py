"""Shiyan-1 (Tansuo-1, 2004), China's first experimental stereo-mapping microsatellite (Harbin and CAST's DFH), drawn from a render.

Metres, the app's axes: the Earth face (the camera's ring) on +Z, the four fixed panels along X, their cells to +Y-ish.

PUBLISHED: GCAT (McDowell, CC BY 4.0), 2004-012A: DFH / HARB, bus "SY", 204 kg, 1.0 m long, 1.0 m across, 3.0 m span, "Box + 2 Pan";
GCAT's other name Tansuo 1. Wikipedia (CC BY-SA, Shiyan (satellite)): launched 18 Apr 2004.
READ OFF PICTURES, LOOKED AT ONLY (non-free, a television screenshot of a render, as English Wikipedia hosts it under fair use for its
Shiyan article; nothing of it is in any file): a box in gold film, on its top a broad white ring with a cross-shaped mount inside it,
four dark blue panels standing out from the top edges two to each side and tilted down, several thin white whips round the top, a
round dark port and small nozzles on the sides.
OURS (not published): the body 1.0 x 1.0 x 0.8 m, the panels 0.95 x 0.48 m and their 15 degree droop, the ring's size, the whips.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, thrusters, sensor, ring, CELL, WHITE, GREY, DARK

FILE_ID = "shiyan-1"
BX, BY, BZ = 1.0, 1.0, 0.8


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXyYz", seed=21, cut=0.15, crinkle=0.012, panels=(2, 1))
    top = BZ / 2
    m.add("deck", "body", "#C9A24A", box((0, 0, top + 0.01), (BX, BY, 0.02)))
    # the white ring on the top with the cross-shaped mount inside it (the camera's mount, ours in detail)
    c = V(0, 0, top + 0.02)
    m.add("ring", "body", WHITE, frustum(c, c + V(0, 0, 0.08), 0.42, 0.42, 28, caps=False))
    m.add("ring-top", "body", WHITE, disc(c + V(0, 0, 0.08), (0, 0, 1), 0.42, 28, r_in=0.3))
    m.add("ring-in", "body", "#B9BEC6", frustum(c + V(0, 0, 0.08), c, 0.3, 0.3, 28, caps=False))
    m.add("cross", "body", "#B9BEC6", merge([box(c + V(0, 0, 0.05), (0.6, 0.08, 0.08)), box(c + V(0, 0, 0.05), (0.08, 0.6, 0.08))]))
    m.add("lens", "mirror", "#1A2230", merge([disc(c + V(dx, 0, 0.1), (0, 0, 1), 0.06, 14) for dx in (-0.13, 0.13)]))
    m.add("lens-barrel", "body", DARK, merge([frustum(c + V(dx, 0, 0.0), c + V(dx, 0, 0.1), 0.07, 0.07, 14, caps=False) for dx in (-0.13, 0.13)]))
    # the whips round the top and a port on the side
    for x, y, d in ((0.45, 0.45, (0.3, 0.3, 1)), (-0.45, 0.45, (-0.3, 0.3, 1)), (0.45, -0.45, (0.3, -0.3, 1)), (-0.45, -0.45, (-0.3, -0.3, 1))):
        whip(m, V(x, y, top), d, 0.45)
    whip(m, V(0.4, -0.45, -top), (0.2, -0.3, -1), 0.4)
    m.add("port", "body", "#7B6A55", frustum(V(0.2, -BY / 2, -0.1), V(0.2, -BY / 2 - 0.03, -0.1), 0.06, 0.06, 12))
    m.add("port-face", "mirror", "#1A2230", disc(V(0.2, -BY / 2 - 0.037, -0.1), (0, -1, 0), 0.045, 12))
    sensor(m, V(-0.3, -BY / 2 - 0.01, 0.2), (0, -1, 0.2), r=0.035)
    thrusters(m, [V(sx * (BX / 2 + 0.01), sy * 0.35, -0.3) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.014)
    ring(m, -BZ / 2 - 0.01, 0.25, 0.06)
    # THE FOUR FIXED PANELS: two out of each top edge along X, side by side in Y, drooping 15 degrees, cells up and to +Y
    droop = math.radians(15)
    for s in (-1, 1):
        u = V(s * math.cos(droop), 0, -math.sin(droop))
        for y in (-0.25, 0.25):
            hinge = V(s * BX / 2, y, top - 0.02)
            panel(m, hinge + u * 0.5, u, (0, s, 0) if s > 0 else (0, s, 0), 0.95, 0.46, (6, 3), cell_col=CELL)
            m.add("hinge", "body", GREY, box(hinge, (0.05, 0.3, 0.04)))
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#7B6A55"): FOIL_GOLD[1]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
