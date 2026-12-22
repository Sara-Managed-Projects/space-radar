"""Shijian-6 small craft (the 350 kg member of the 2004-2010 SJ-6 pairs, DFH Satellite Co. of CAST, on the CAST968 bus), drawn from renders.

Metres, the app's axes: the Earth face on +Z, the two wings along X, the cells to +Y.

PUBLISHED: Gunter's Space Page (sj-6.htm): the pairs were built by SAST and the DFH Satellite Company, "Reportedly the CAST968
platform was used", "2 deployable solar arrays", the small craft about 350 kg. GCAT (McDowell, CC BY 4.0): 2004-035B, 2006-046B,
2008-053B, 2010-051B: DFH / DFHZ, bus CAST-968, 350 kg, 1.0 m long, 1.0 m across, 4.0 m span, "Box + 2 Pan".
READ OFF PICTURES, LOOKED AT ONLY: the SJ-6 pair's published painting (Gunter's Space Page, sj-6ab__1.jpg): the small craft a
light box with a wing of two panels on each side; CAST968 as drawn for HJ-1A (Gunter's hj-1a__1.jpg, CAST's render): a box in
crinkled gold blanket, a pale top with white squares, a white horn antenna on a short post under the Earth face.
OURS (not published): the body 1.0 x 1.0 x 0.9 m, the panels 0.58 x 0.8 m, the horn, whips, sensors, thrusters and adapter. The
2021 pair's small craft (SJ-6 05B) is SAST-built on its own bus (GCAT "SJ6-5A") and is NOT drawn with this file.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, CELL, WHITE, GREY, DARK

FILE_ID = "shijian-6-small"
BX, BY, BZ = 1.0, 1.0, 0.9


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXyYz", seed=11, cut=0.16, crinkle=0.012, panels=(2, 1))
    top = BZ / 2
    m.add("deck", "body", "#D9DCDF", box((0, 0, top + 0.01), (BX, BY, 0.02)))
    m.add("deck-osr", "body", WHITE, merge([box((x, y, top + 0.022), (0.26, 0.26, 0.004), faces="Z") for x in (-0.3, 0.0, 0.3) for y in (-0.3, 0.3)]))
    radiator(m, V(0, -BY / 2 - 0.012, -0.05), (0, -1, 0), (1, 0, 0), 0.7, 0.55, nl=3)
    # the horn on its post under the Earth face (HJ-1A's look for CAST968)
    p = V(0.15, 0.05, top + 0.02)
    m.add("horn-post", "body", GREY, frustum(p, p + V(0, 0, 0.22), 0.03, 0.03, 8))
    m.add("horn", "body", WHITE, frustum(p + V(0, 0, 0.22), p + V(0, 0, 0.34), 0.04, 0.11, 14, caps=False))
    m.add("horn-throat", "body", DARK, disc(p + V(0, 0, 0.24), (0, 0, 1), 0.045, 14))
    m.add("ttc", "body", WHITE, frustum(V(-0.3, -0.3, top + 0.02), V(-0.3, -0.3, top + 0.16), 0.05, 0.04, 10))
    whip(m, V(-0.42, 0.42, top), (-0.2, 0.3, 1), 0.5)
    whip(m, V(0.42, -0.42, -top), (0.2, -0.3, -1), 0.5)
    sensor(m, V(0.35, -0.35, top + 0.02), (0.3, -0.3, 1), r=0.04)
    sensor(m, V(BX / 2 + 0.01, 0.3, 0.25), (1, 0, 0.3), r=0.035)
    ring(m, -BZ / 2 - 0.01, 0.3, 0.08)
    thrusters(m, [V(sx * 0.4, sy * 0.4, -BZ / 2 - 0.01) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.015)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 2, 0.58, 0.8, (4, 6), z=0.0, yoke=0.2, cell_col="#2A3A66", sada_r=0.06)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#C5CCD6"): "#D9DCDF"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
