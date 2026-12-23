"""Shiyan-3 and Shiyan-4 (2008, 2011), the Harbin Institute of Technology / DFH experimental microsatellites that followed Shiyan-1:
drawn as A Harbin experimental imaging microsatellite, the kind of thing and not either craft, for no picture of them was found that
this project may follow.

Metres, the app's axes: +Z the Earth face, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0): 2008-056A maker DFHZ / HARB, 237 kg; 2011-068B DFHS / HARB, 200 kg; bus "SY", 1.0 m long, 1.0 m
across, 3.0 m span, "Box + 2 Pan". Wikipedia (CC BY-SA, Shiyan (satellite)): launched 5 Nov 2008 and 20 Nov 2011.
OURS (not published; no picture followed): the body's 0.9 x 0.9 x 1.0 m in silver blanket with a gold band and a white Earth deck; on
the deck one camera under a square sun hood, a star tracker and a data horn; one 0.95 x 0.8 m panel a side on a short arm to GCAT's
3.0 m; whips, the adapter ring; every size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, thrusters, sensor, ring, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "shiyan-3"
BX, BY, BZ = 0.9, 0.9, 1.0


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_SILVER, faces="xXyYz", seed=33, cut=0.2, crinkle=0.014, panels=(2, 2))
    m.add("band", "foil", FOIL_GOLD[0], merge([box(V(0, sy * (BY / 2 + 0.016), -0.3), (BX - 0.1, 0.012, 0.18)) for sy in (-1, 1)]))
    top = BZ / 2
    m.add("deck", "body", "#E2E4E2", box((0, 0, top + 0.008), (BX - 0.03, BY - 0.03, 0.014)))
    # the camera under its square sun hood
    m.add("hood", "body", "#2A2D33", merge([box(V(-0.1 + dx, 0.05 + dy, top + 0.2), sz) for dx, dy, sz in
                                             ((0.2, 0, (0.02, 0.42, 0.38)), (-0.2, 0, (0.02, 0.42, 0.38)), (0, 0.2, (0.38, 0.02, 0.38)), (0, -0.2, (0.38, 0.02, 0.38)))]))
    m.add("camera-lens", "mirror", "#0B0D10", disc((-0.1, 0.05, top + 0.03), (0, 0, 1), 0.15, 18))
    tracker(m, V(0.3, -0.3, top), (0.3, -0.3, 1), r=0.04)
    m.add("horn", "body", WHITE, frustum((0.3, 0.3, top), (0.3, 0.3, top + 0.14), 0.03, 0.065, 12, caps=False))
    for x, y in ((-0.38, -0.38), (0.38, 0.38)):
        whip(m, V(x, y, -BZ / 2), (0.2 * (1 if x > 0 else -1), 0.2 * (1 if y > 0 else -1), -1), 0.45)
    ring(m, -BZ / 2 - 0.01, 0.3, 0.08)
    thrusters(m, [V(sx * 0.36, sy * 0.36, -BZ / 2 - 0.01) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.018)
    for s in (-1, 1):
        m.add("arm", "body", GREY, rod((s * BX / 2, 0, 0.15), (s * (BX / 2 + 0.12), 0, 0.15), 0.025, 6))
        panel(m, V(s * (BX / 2 + 0.12 + 0.475), 0, 0.15), (s, 0, 0), (0, 0, -s), 0.95, 0.8, (5, 4))
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#B1B8C1"): "#C3C9D0", (None, "#D1D6DC"): "#C3C9D0"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
