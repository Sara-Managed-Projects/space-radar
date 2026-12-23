"""Shiyan-6 (SY-6 01, 2018; 02, 2020; 03, 2021), experimental satellites built by DFH Satellite Co.: drawn as A Shiyan-6 experimental
satellite, the kind of thing and not any one craft, for no picture of them was found that this project may
follow.

Metres, the app's axes: +Z the Earth face, the long axis along Y, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0; S43711, S45859, S48157): maker DFHS, bus 'SW6', 1,000 kg (01, 02; 1,500 kg for 03), 2.0 m long,
1.0 m across, 4.0 m over the wings (6.0 m for 03), 'Box+2 pan' (03: 'Hex cyl+2 pan'). Wikipedia (CC BY-SA, Shiyan (satellite)): launched
19 Nov 2018, 4 Jul 2020 and 8 Apr 2021.
OURS (not published; no picture followed): the 01/02 form -- a 1.1 x 2.0 x 1.1 m box in dark blanket with light seams, a white Earth deck
with instrument boxes and whips, a short instrument boom off the -Y end; two wings of two 0.9 x 1.0 m panels to GCAT's 4.0 m; every size
and place. The 03 craft's hexagonal body is not drawn: all three wear this one form.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "shiyan-6"
BX, BY, BZ = 1.1, 2.0, 1.1


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_BLACK, faces="xXyYz", seed=61, cut=0.3, crinkle=0.012, panels=(2, 3))
    top = BZ / 2
    m.add("deck", "body", "#E2E4E2", box((0, 0, top + 0.008), (BX - 0.03, BY - 0.03, 0.014)))
    det = [V(-0.25, 0.55, top + 0.1), V(0.25, -0.2, top + 0.1), V(-0.2, -0.65, top + 0.08)]
    m.add("detector", "body", WHITE, merge([box(c, (0.26, 0.3, 0.18)) for c in det]))
    m.add("detector-aperture", "mirror", "#0B0D10", merge([disc(c + V(0, 0, 0.1), (0, 0, 1), 0.06, 12) for c in det]))
    m.add("boom", "body", "#D7DADD", rod((0, -BY / 2, 0.2), (0, -BY / 2 - 1.2, 0.3), 0.02, 6))
    m.add("boom-head", "body", WHITE, box((0, -BY / 2 - 1.25, 0.3), (0.1, 0.1, 0.1)))
    for x, y in ((0.4, 0.85), (-0.4, -0.85)):
        whip(m, V(x, y, top), (0.2 * (1 if x > 0 else -1), 0.2 * (1 if y > 0 else -1), 1), 0.5)
    tracker(m, V(0.35, 0.3, top), (0.3, 0.2, 1), r=0.045)
    ring(m, -BZ / 2 - 0.01, 0.4, 0.1)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 2, 0.9, 1.0, (5, 5), yoke=0.15, gap=0.04)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#33373F"): FOIL_BLACK[0], (None, "#24272D"): FOIL_BLACK[0]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
