"""Guodian Gaoke's Tianqi IoT satellites of about 50 kg (Tianqi 12, 14, 15 and 16 to 40 in today's catalogue): forge #174.

Metres, the app's axes for a satellite: the antenna deck on +Z (the Earth), the four panels spread flat at the sky end with their
cells on -Z (the sky).

PUBLISHED (Gunter's Space Page, read 2026-12-21): Tianqi is a series of small experimental IoT communication satellites; Tianqi 10
to 12 'larger than the earlier CubeSat based Tianqi satellites', about 50 kg; Tianqi 7 to 9, 14 and 15 about 50 kg; Tianqi 16 to 40
about 50 kg, contractor ASES, launched four at a time on Ceres-1S and Kuaizhou-1A from 2023 to 2026; solar arrays and batteries.
READ OFF A PICTURE, LOOKED AT ONLY (the photograph of Tianqi 11 on its stand, as Gunter's Space Page prints it; not free, in no
file): a gold-foil box with dark red brackets on its four upright edges; a bare aluminium frame box with round holes over it, and a
pale green fibreglass cage on top with small gold cone antennas; a gold rod antenna leaning out from a corner; four panels hinged at
the foot of the box and spread flat round it.
HONESTY: Tianqi 11 is the only craft of the 50 kg series whose photograph was found; Tianqi 16 to 40 (same class, same operator)
have no published picture and wear this as the series' look. Tianqi 3 (a 6U CubeSat) and Tianqi 6 (SAST's build) are not routed here.
OURS (not published): every size: the 0.46 x 0.40 x 0.24 m box, the frame and cage, the panels' 0.46 x 0.26 m, the antennas.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "tianqi"
BX, BY, BZ = 0.46, 0.40, 0.24
ALU = "#C3C8CE"
GREEN = "#B9CDB0"
RED = "#7A2A2E"
CELL = "#1F2A4A"
DARK = "#2A2D33"
GOLDROD = "#C9A24A"


def build():
    m = Model("tianqi")
    z0 = -0.1                                   # the gold box's centre; the frame and cage stack towards +Z
    flib.blanket_box(m, "body-foil", (0, 0, z0), (BX, BY, BZ), FOIL_GOLD, faces="xXyY", seed=4, panels=(2, 1))
    m.add("box-ends", "body", ALU, box((0, 0, z0), (BX - 0.01, BY - 0.01, BZ), faces="zZ"))
    # the dark red brackets on the upright edges, each with a window
    for sx in (-1, 1):
        for sy in (-1, 1):
            c = V(sx * (BX / 2 + 0.01), sy * (BY / 2 - 0.05), z0)
            m.add("bracket", "body", RED, merge([box(c + V(0, 0, dz), (0.02, 0.07, h)) for dz, h in ((-0.1, 0.04), (0.1, 0.04))] +
                                                [box(c + V(0, dy, 0), (0.02, 0.016, 0.24)) for dy in (-0.028, 0.028)]))
    # the aluminium frame box with round holes, then the green fibreglass cage
    f0 = z0 + BZ / 2 + 0.08
    m.add("frame-box", "body", ALU, box((0, 0, f0), (BX - 0.04, BY - 0.04, 0.16)))
    m.add("frame-holes", "body", DARK, merge([disc((sx * ((BX - 0.04) / 2 + 0.002), y, f0), (sx, 0, 0), 0.022, 12) for sx in (-1, 1) for y in (-0.1, 0.1)] +
                                             [disc((x, sy * ((BY - 0.04) / 2 + 0.002), f0), (0, sy, 0), 0.022, 12) for sy in (-1, 1) for x in (-0.12, 0.12)]))
    c0 = f0 + 0.08 + 0.07
    cage = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            cage.append(box((sx * 0.17, sy * 0.14, c0), (0.025, 0.025, 0.14)))
        cage.append(box((sx * 0.17, 0, c0 + 0.06), (0.025, 0.3, 0.025)))
        cage.append(box((sx * 0.17, 0, c0 - 0.02), (0.006, 0.26, 0.1)))   # the side plates with lightening holes
    for sy in (-1, 1):
        cage.append(box((0, sy * 0.14, c0 + 0.06), (0.36, 0.025, 0.025)))
    m.add("cage", "body", GREEN, merge(cage))
    m.add("cage-holes", "body", DARK, merge([disc((sx * 0.175, y, c0 - 0.02), (sx, 0, 0), 0.025, 12) for sx in (-1, 1) for y in (-0.06, 0.06)]))
    m.add("cones", "body", GOLDROD, merge([frustum((sx * 0.17, sy * 0.14, c0 + 0.075), (sx * 0.17, sy * 0.14, c0 + 0.13), 0.022, 0.0, 10) for sx, sy in ((-1, -1), (1, -1), (-1, 1))]))
    m.add("rod", "body", GOLDROD, rod((0.2, 0.17, f0 + 0.06), (0.42, 0.34, f0 + 0.36), 0.009, 6))
    m.add("red-tag", "body", "#C2332B", box((0.12, 0.14, c0 + 0.1), (0.07, 0.004, 0.04)))
    # four panels hinged at the foot of the box, spread flat; cells on -Z, a pale back with ribs on +Z
    zb = z0 - BZ / 2 - 0.01
    for (ax, w, l) in (((1, 0, 0), BY, 0.46), ((-1, 0, 0), BY, 0.46), ((0, 1, 0), BX, 0.36), ((0, -1, 0), BX, 0.36)):
        a = V(ax)
        half = (BX if ax[0] else BY) / 2
        c = a * (half + 0.02 + l / 2) + V(0, 0, zb)
        side = V(0, 1, 0) if ax[0] else V(1, 0, 0)
        R = np.column_stack([a, side, np.cross(a, side)])
        m.add("panel-back", "body", "#D3D6D2", box(c, (l, w, 0.014), R))
        t = []
        for i in range(5):
            for j in range(4):
                t.append(grid(c + V(0, 0, -0.008) + a * (-l / 2 + 0.03 + (l - 0.06) * (i + 0.5) / 5) + side * (-w / 2 + 0.03 + (w - 0.06) * (j + 0.5) / 4),
                              *((side, a) if np.cross(side, a)[2] < 0 else (a, side)), *(((w - 0.06) / 4 - 0.008, (l - 0.06) / 5 - 0.008) if np.cross(side, a)[2] < 0 else ((l - 0.06) / 5 - 0.008, (w - 0.06) / 4 - 0.008))))
        mm = merge(t)
        m.add("solar-panel", "solar-panel", CELL, mm)
        m.add("panel-hinge", "body", DARK, merge([box(a * (half + 0.01) + side * k * w * 0.3 + V(0, 0, zb), (0.03, 0.04, 0.03)) for k in (-1, 1)]))
    m.add("whip", "body", "#D9DBD6", rod((-0.2, -0.18, zb), (-0.3, -0.3, zb - 0.4), 0.004, 4))
    return palette(m, {(None, "#1E2025"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
