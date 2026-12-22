"""Tianping-2B and Tianping-2C (30 Mar 2022, Long March 11), the Zhejiang University pair of China's ground-equipment calibration
smallsats: drawn as A 30 kg calibration microsatellite, the kind of thing and not either craft, for no picture of them was found that
this project may follow.

Metres, the app's axes: +Z the Earth face, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0; S52155, S52156): maker ZJUNI (Zhejiang University), bus 'TP-2', 30 kg, 0.3 m long, 0.3 m across,
0.6 m span, 'Box+2 pan'; Tianping-2A has another maker and size (held, not drawn by this file).
OURS (not published; no picture followed): a 0.3 x 0.3 x 0.36 m box with body-mounted cells on the +-Y faces, a white Earth deck with
a laser-ranging retroreflector cluster and a GNSS patch (as calibration craft carry), two small deployed panels to GCAT's 0.6 m,
a whip; every size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, sensor, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "tianping-2-zju"
B, BZ = 0.3, 0.36


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", "#BFC4CB", box((0, 0, 0), (B, B, BZ)))
    blanket_box(m, "blanket", (0, 0, 0), (B + 0.01, B + 0.01, BZ + 0.005), FOIL_GOLD, faces="xXz", seed=111, cut=0.08, crinkle=0.006, panels=(1, 1))
    for sy in (-1, 1):
        panel(m, V(0, sy * (B / 2 + 0.012), 0), (sy, 0, 0), (0, 0, 1), B - 0.03, BZ - 0.04, (3, 4), thick=0.012, frame_col="#D7DADD", back_col="#BFC4CB")
    top = BZ / 2
    m.add("deck", "body", "#E2E4E2", box((0, 0, top + 0.002), (B - 0.01, B - 0.01, 0.012)))
    m.add("retro-plate", "body", GREY, box((-0.06, 0.05, top + 0.016), (0.12, 0.12, 0.012)))
    m.add("retro", "mirror", "#9FB6C8", merge([disc(V(-0.09 + 0.03 * i, 0.02 + 0.03 * j, top + 0.028), (0, 0, 1), 0.011, 8) for i in range(3) for j in range(3)]))
    m.add("gnss", "body", WHITE, frustum((0.08, -0.08, top), (0.08, -0.08, top + 0.02), 0.035, 0.03, 10))
    whip(m, V(0.12, 0.12, -BZ / 2), (0.2, 0.2, -1), 0.25, r=0.004)
    sensor(m, V(B / 2 + 0.005, 0.05, 0.08), (1, 0, 0), r=0.02, h=0.02)
    for s in (-1, 1):
        panel(m, V(s * (B / 2 + 0.02 + 0.075), 0, 0.06), (s, 0, 0), (0, 0, -s), 0.15, 0.24, (2, 3), thick=0.012)
        m.add("hinge", "body", GREY, box(V(s * (B / 2 + 0.012), 0, 0.06), (0.02, 0.02, 0.06)))
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
