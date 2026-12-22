"""DAMPE ('Wukong'), China's Dark Matter Particle Explorer (NORAD 41173).

Metres, the app's axes for a satellite: the launch ring on +Z (toward the Earth, as the picture has it), the wings along X, cells +Y.

PUBLISHED: McDowell's GCAT (CC BY 4.0): DAMPE, 1 860 kg, 'CAST-2000?' bus, length 2.0 m, diameter 1.5 m, shape 'Box + 2 pan'
(GCAT's 4.0 m span is not followed: the picture shows two panels a wing); Wikipedia: a 1 400 kg payload, 400 W.
READ OFF A PICTURE, LOOKED AT ONLY (the Chinese Academy of Sciences' illustration of DAMPE in orbit as Space.com and Physics World
print it; all rights reserved, nothing of it is in the file; redrawn 23 Dec 2026 to follow it instead of pictures on a site whose
terms forbid reuse): a box in crinkled gold foil under a wide flat gold lid that overhangs it; one face white with an orange disc;
a broad white launch ring under the box; small green fittings at its edges; on each side a white triangular yoke from the box to a
wing of blue panels in a white-edged grid.
OURS (not published): the box's 1.5 x 1.5 x 1.4 m inside GCAT's numbers, the lid's 1.75 m and 0.06 m, the ring's 0.7 m radius and
0.28 m, the panels' 1.25 x 1.1 m and two a wing, the yokes' 0.6 m, every fitting.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "dampe"
B, H = 1.5, 1.4
WHITE = "#E4E6E3"
ORANGE = "#D8893A"
GREEN = "#4FB74A"
CELL = "#22337A"
FRAME = "#D9DBD6"
BACK = "#3A3F48"


def build():
    m = Model(FILE_ID)
    flib.blanket_box(m, "bus-foil", (0, 0, 0), (B, B, H), FOIL_GOLD, faces="xXyz", seed=11, panels=(2, 2))
    # the white +Y face with its orange disc, cut from one plane, standing clear of the blanket's crinkles
    yc = B / 2 + 0.04
    m.add("face-edge", "body", WHITE, box((0, B / 2 + 0.02, 0), (B, 0.04, H), faces="xXzZ"))
    base, gd = inlay((0, yc, 0), (0, 0, 1), (1, 0, 0), -H / 2, H / 2, -B / 2, B / 2, [[(-0.12, 0.08, 0.15, 0.35)]])
    m.add("face", "body", WHITE, base)
    m.add("disc", "body", ORANGE, gd)
    # the lid on the sky end (-Z): a flat gold plate overhanging the box, its edge dark
    lz = -H / 2 - 0.06
    flib.blanket(m, "lid", (0, 0, lz - 0.03), (0, 1, 0), (1, 0, 0), 1.75, 1.75, FOIL_GOLD, seed=13, panels=(2, 2), crinkle=0.006)
    m.add("lid-edge", "body", "#24306A", box((0, 0, lz), (1.75, 1.75, 0.06), faces="xXyYZ"))
    m.add("lid-posts", "body", WHITE, merge([box((sx * 0.6, sy * 0.6, -H / 2 - 0.02), (0.06, 0.06, 0.06)) for sx in (-1, 1) for sy in (-1, 1)]))
    # the broad white launch ring under the box (+Z)
    rz = H / 2 + 0.012
    m.add("ring", "body", WHITE, frustum((0, 0, rz - 0.02), (0, 0, rz + 0.28), 0.7, 0.66, 40, caps=False))
    m.add("ring-lip", "body", "#BFC4C9", disc((0, 0, rz + 0.28), (0, 0, 1), 0.66, 40, r_in=0.6))
    m.add("ring-inside", "body", "#8E959F", frustum((0, 0, rz + 0.28), (0, 0, rz + 0.1), 0.6, 0.6, 40, caps=False))
    m.add("ring-floor", "body", "#5A5F66", disc((0, 0, rz + 0.1), (0, 0, 1), 0.6, 40))
    # small green fittings at the box's lower edges
    m.add("fittings", "body", GREEN, merge([rod((sx * B / 2 * 0.98, sy * 0.5, H / 2), (sx * B / 2 * 1.06, sy * 0.5, H / 2 + 0.12), 0.015, 4) for sx in (-1, 1) for sy in (-1, 1)]))
    # the wings: a white triangular yoke from the box to two panels a side, cells on +Y
    pl, pw, gap = 1.25, 1.1, 0.04
    for s in (-1, 1):
        x0 = s * (B / 2 + 0.03)
        xr = x0 + s * 0.6
        m.add("sada", "body", WHITE, frustum((x0 - s * 0.03, 0, 0), (x0 + s * 0.06, 0, 0), 0.08, 0.07, 12))
        m.add("yoke", "body", WHITE, merge([rod((x0 + s * 0.06, 0, 0), (xr, 0, k * pw * 0.45), 0.02, 4) for k in (-1, 1)] + [rod((xr, 0, -pw * 0.45), (xr, 0, pw * 0.45), 0.02, 4)]))
        x = xr
        for k in range(2):
            xc = x + s * pl / 2
            m.add("panel-edge", "body", FRAME, box((xc, 0, 0), (pl, 0.03, pw), faces="xXzZ"))
            m.add("panel-back", "body", BACK, grid((xc, -0.015, 0), (1, 0, 0), (0, 0, 1), pl, pw))
            cells = cell_rects(-pw / 2 + 0.04, pw / 2 - 0.04, -pl / 2 + 0.04, pl / 2 - 0.04, 8, 9, 0.01)
            fr, gc = inlay((xc, 0.015, 0), (0, 0, 1), (1, 0, 0), -pw / 2, pw / 2, -pl / 2, pl / 2, [cells])
            m.add("panel-frame", "body", FRAME, fr)
            m.add("solar-panel", "solar-panel", CELL, gc)
            if k == 0:
                m.add("hinge", "body", WHITE, merge([box((x + s * (pl + gap / 2), 0, zz), (gap + 0.02, 0.04, 0.08)) for zz in (-0.35, 0.35)]))
            x += s * (pl + gap)
    return palette(m, {(None, "#1E2025"): BACK, (None, "#2E3238"): BACK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
