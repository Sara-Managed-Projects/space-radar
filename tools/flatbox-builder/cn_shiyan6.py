"""Shiyan-6 (SY-6 01, 2018; 02, 2020; 03, 2021), CAS Microsat's space-environment test satellites, drawn from a render of SY-6 03.

Metres, the app's axes: the Earth face on +Z, the body's long axis along Y, the two wings along X, the cells to +Y.

PUBLISHED: Gunter's Space Page (sy-6.htm): a series of experimental satellites for the space environment by the Innovation
Academy for Microsatellites of CAS; about 1000 kg (01, 02) and 1500 kg (03). GCAT (McDowell, CC BY 4.0): 2018-094B, 2020-043A,
2021-028A: DFHS (CAS Microsat), bus "SW6", 1000 / 1000 / 1500 kg, 2.0 m long, 1.0 m across, 4.0 m span (01, 02) and 6.0 m (03,
"Hex cyl + 2 pan").
READ OFF PICTURES, LOOKED AT ONLY: the render of SY-6 03 shown on Gunter's Space Page (sy-6-03__1.jpg, credited the Nanoscience
Center / state media): a dark charcoal box with lighter seams, a folded gold structure stowed on its top (an arm or an antenna
in its launch position), small rods at the corners, and a long wing of two light grey panels in thin white frames to each side.
OURS (not published): the body 1.2 x 2.0 x 1.2 m (one shape for all three; the 03's hexagonal body is not shown in any picture
seen), the panels 0.95 x 0.95 m (span 6.0 m, the 03's), the folded structure's parts, every small part. The 01 and 02 are drawn with this file on GCAT's
common bus entry.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, wing, whip, thrusters, sensor, ring, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "shiyan-6"
BX, BY, BZ = 1.2, 2.0, 1.2
CHAR = "#3A3D44"
GOLDP = "#C9A24A"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", CHAR, box((0, 0, 0), (BX, BY, BZ)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_BLACK, faces="xXyYz", seed=61, cut=0.22, crinkle=0.014, panels=(2, 2))
    seams = [box(V(sx * (BX / 2 + 0.02), y, 0), (0.012, 0.02, BZ)) for sx in (-1, 1) for y in (-0.5, 0.5)]
    seams += [box(V(sx * (BX / 2 + 0.02), 0, z), (0.012, BY, 0.02)) for sx in (-1, 1) for z in (-0.3, 0.3)]
    m.add("seam", "body", GREY, merge(seams))
    top = BZ / 2
    m.add("deck", "body", "#5C626C", box((0, 0, top + 0.01), (BX, BY, 0.02)))
    # the folded gold structure on the top: a hinge base, two folded leaves and a strut frame
    fb = V(0.0, 0.3, top + 0.02)
    m.add("fold-base", "body", GOLDP, box(fb + V(0, 0, 0.08), (0.5, 0.5, 0.16)))
    m.add("fold-leaf", "foil", FOIL_GOLD[0], merge([box(fb + V(0, 0, 0.3), (0.7, 0.6, 0.04), R=rot((1, 0, 0), 25)),
                                                    box(fb + V(0.1, -0.15, 0.45), (0.6, 0.5, 0.04), R=rot((0, 1, 0), -30))]))
    m.add("fold-strut", "body", FOIL_GOLD[2], merge([rod(fb + V(sx * 0.3, sy * 0.25, 0.05), fb + V(sx * 0.2, sy * 0.15, 0.55), 0.015, 4) for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("eq-box", "body", "#8F97A3", box(V(-0.3, -0.6, top + 0.1), (0.35, 0.4, 0.18)))
    for x, y in ((0.55, 0.95), (-0.55, -0.95), (0.55, -0.95)):
        whip(m, V(x, y, top), (0.2 * np.sign(x), 0.2 * np.sign(y), 1), 0.45)
    sensor(m, V(0.35, -0.6, top), (0, 0, 1), r=0.045)
    tracker(m, V(-0.4, 0.8, top), (-0.3, 0.3, 1), r=0.04)
    ring(m, -BZ / 2, 0.45, 0.1)
    thrusters(m, [V(sx * 0.5, sy * 0.9, -BZ / 2) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.016)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 2, 0.95, 0.95, (7, 6), z=0.1, yoke=0.3, cell_col="#6B7896", frame_col="#D7DBDF", back_col=DARK, sada_r=0.07)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#3A3F48"): CHAR, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#33373F"): FOIL_BLACK[0], (None, "#D7DBDF"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
