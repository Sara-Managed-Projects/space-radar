"""Shijian-6 large craft (the 1,000 kg member of each SJ-6 pair, 2004-2008, SAST): drawn as A SAST space-environment satellite of about
1 t, the kind of thing and not this exact one, for no picture of the craft was found that this project may follow.

Metres, the app's axes: +Z the Earth face, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0; S28413, S29505, S33408): maker SAST, bus 'FY-1?', 1,000 kg, 1.4 m long, 1.4 m across, 8.6 m over
the wings, 'Box + 2 Pan'. Wikipedia (CC BY-SA, Shijian): the SJ-6 pairs, space-environment monitoring (or signals intelligence).
OURS (not published; no picture followed): the body's 1.4 m cube in amber blanket; on the -Y side a hinged magnetometer boom, on the
+Y side and the deck small particle-detector boxes with dark apertures; two wings of two 1.5 x 1.3 m panels on long arms to GCAT's
8.6 m; whips, sensors, the adapter ring; every size and place. Nothing is drawn for the reported signals role.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "shijian-6-large"
B = 1.4


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (B - 0.02, B - 0.02, B - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (B, B, B), FOIL_AMBER, faces="xXyYZz", seed=41, cut=0.26, crinkle=0.02, panels=(2, 2))
    top = B / 2
    # particle-detector boxes: white with dark apertures, on +Y and the deck
    det = [(V(-0.35, B / 2 + 0.1, 0.25), (0, 1, 0)), (V(0.35, B / 2 + 0.1, -0.2), (0, 1, 0)), (V(0.3, 0.3, top + 0.1), (0, 0, 1))]
    m.add("detector", "body", WHITE, merge([box(c, (0.26, 0.2, 0.2) if n[1] else (0.26, 0.26, 0.2)) for c, n in det]))
    m.add("detector-aperture", "mirror", "#0B0D10", merge([disc(c + V(*n) * 0.11, n, 0.06, 12) for c, n in det]))
    # the magnetometer boom, deployed out of the -Y side, with its sensor head
    b0 = V(-0.3, -B / 2, 0.3)
    m.add("boom-hinge", "body", GREY, box(b0 + V(0, -0.05, 0), (0.12, 0.1, 0.12)))
    m.add("boom", "body", "#D7DADD", rod(b0 + V(0, -0.1, 0), b0 + V(0, -1.9, 0.35), 0.022, 6))
    m.add("boom-head", "body", WHITE, frustum(b0 + V(0, -1.9, 0.35), b0 + V(0, -2.1, 0.39), 0.06, 0.06, 10))
    sensor(m, V(-0.4, -0.3, top), (0, 0, 1), r=0.05)
    for x, y in ((0.55, -0.55), (-0.55, 0.55)):
        whip(m, V(x, y, top), (0.25 * (1 if x > 0 else -1), 0.25 * (1 if y > 0 else -1), 1), 0.6)
    ring(m, -B / 2 - 0.01, 0.45, 0.1)
    thrusters(m, [V(sx * 0.6, sy * 0.6, -B / 2 - 0.01) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.022)
    for s in (-1, 1):
        m.add("arm", "body", GREY, rod((s * B / 2, 0, 0), (s * (B / 2 + 0.5), 0, 0), 0.04, 8))
        wing(m, s, s * (B / 2 + 0.5), 2, 1.5, 1.3, (7, 6), yoke=0.12, gap=0.05)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
