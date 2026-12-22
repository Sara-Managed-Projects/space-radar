"""Shijian-6 large craft (the 1000 kg member of each SJ-6 pair, SAST, on the FY-1 type bus), drawn from renders.

Metres, the app's axes: the Earth face on +Z, the two wings along X, the cells to +Y.

PUBLISHED: the SJ-6 pairs (2004, 2006, 2008, 2010, 2021) are space-environment and technology satellites, flown as one large and
one small craft (Gunter's Space Page, sj-6.htm: "2 deployable solar arrays"; the large one "FY-1 bus ?", about 1000 kg). GCAT
(McDowell, CC BY 4.0): the large ones (2004-035A, 2006-046A, 2008-053A, 2010-051A, 2021-122A) SAST, bus "FY-1?", 1000 kg, 1.4 m
long, 1.4 m across, 8.6 m span, "Box + 2 Pan". Shijian-12 (2010-027A) carries the same GCAT entry (SAST, FY-1?, 1000 kg, 1.4 /
1.4 / 8.6 m) and is drawn with this file on that entry only.
READ OFF PICTURES, LOOKED AT ONLY: the SJ-6 pair's published painting (Gunter's Space Page, sj-6ab__1.jpg): the large craft a
gold-orange box with a wing of three panels on each side, the small one with two-panel wings; and the FY-1 bus as CMA/SAST drew it
(Gunter's fy-1__1.jpg): a cube in crinkled blanket, a smaller box and a pale dome under it, each wing three square panels, each
panel a 2 x 2 block of cells.
OURS (not published): the body 1.4 x 1.4 x 1.2 m, the panels' 1.0 x 1.25 m, everything on the Earth face (the dome, the antenna
patches, the whips), the sensors, thrusters and the adapter. The craft's payloads are not published, so no instrument is drawn
that would claim one.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, wing, whip, thrusters, sensor, ring, radiator, CELL, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "shijian-6-large"
BX, BY, BZ = 1.4, 1.4, 1.2


def build():
    m = Model(FILE_ID)
    bc = V(0, 0, 0)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_GOLD, faces="xXYz", seed=5, cut=0.2, crinkle=0.016, panels=(2, 2))
    # the -Y face: a radiator in a grey frame (the side away from the sun)
    radiator(m, V(0, -BY / 2 - 0.01, 0), (0, -1, 0), (1, 0, 0), BX - 0.16, BZ - 0.16, nl=5)
    # THE EARTH FACE: a silver deck, a smaller equipment box and the pale dome under it (the FY-1 bus's look)
    top = BZ / 2
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_SILVER, seed=3, cut=0.2, crinkle=0.01, panels=(2, 2))
    eb = V(0, 0.1, top + 0.17)
    blanket_box(m, "eq-box", eb, (0.8, 0.7, 0.32), FOIL_SILVER, faces="xXyY", seed=9, cut=0.16, crinkle=0.012, panels=(1, 1))
    m.add("eq-core", "body", DARK, box(eb, (0.78, 0.68, 0.32)))
    m.add("eq-top", "body", GREY, box(eb + V(0, 0, 0.165), (0.8, 0.7, 0.01)))
    m.add("dome", "body", WHITE, lib.dome(eb + V(0, 0, 0.17), 0.22, axis=(0, 0, 1), nlat=4, nlon=16))
    m.add("dome-collar", "body", GREY, frustum(eb + V(0, 0, 0.165), eb + V(0, 0, 0.2), 0.25, 0.24, 16, caps=False))
    # antenna patches and whips on the deck's corners
    m.add("patch", "body", WHITE, merge([box(V(x, y, top + 0.04), (0.2, 0.2, 0.04)) for x, y in ((-0.5, -0.5), (0.5, -0.5))]))
    m.add("patch-face", "body", GREY, merge([box(V(x, y, top + 0.061), (0.14, 0.14, 0.004), faces="Z") for x, y in ((-0.5, -0.5), (0.5, -0.5))]))
    for x, y in ((-0.62, 0.62), (0.62, 0.62)):
        whip(m, V(x, y, top), (0.25 * np.sign(x), 0.2, 1), 0.7)
    sensor(m, V(0.0, -0.55, top), (0, -0.4, 1), r=0.05)
    sensor(m, V(BX / 2 + 0.01, -0.45, 0.35), (1, 0, 0.2), r=0.04)
    sensor(m, V(-BX / 2 - 0.01, -0.45, 0.35), (-1, 0, 0.2), r=0.04)
    # the far end: adapter ring, a black anti-Earth plate, thrusters on the corners
    m.add("aft-plate", "body", DARK, box(V(0, 0, -BZ / 2 - 0.012), (BX, BY, 0.01)))
    ring(m, -BZ / 2 - 0.02, 0.45, 0.1)
    thrusters(m, [V(sx * 0.58, sy * 0.58, -BZ / 2 - 0.02) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1))
    harness(m, [(BX / 2 - 0.1, 0.62, top + 0.02), (0.2, 0.62, top + 0.02), (0.2, 0.42, top + 0.02)], 0.012, "#C9C6BC")
    # THE WINGS: three panels a side, each 1.0 m along by 1.25 m across, cells to +Y; span 8.6 m
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 3, 1.0, 1.25, (6, 8), z=0.05, yoke=0.28, cell_col=CELL)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#C9C6BC"): WHITE, (None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#C5CCD6"): FOIL_SILVER[1]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
