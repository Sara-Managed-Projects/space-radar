"""Shiyan-5 (SY-5, Tansuo-5, 2013), an experimental remote-sensing satellite (DFH / Harbin), drawn from the one render found.

Metres, the app's axes: +Z the Earth face, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0, S39455): maker DFHZ/HARB, bus 'CAST-3000?', 700 kg, 1.0 m long, 1.0 m across, 4.0 m span (GCAT's
size fields here are its small-craft defaults), 'Box + 1 Pan'. Orbiter.ch (Nov 2013, on the launch, crediting CASC): on the CAST-100
platform, possibly tied to a medium-size rapid-survey Earth-observation platform.
READ OFF PICTURES, LOOKED AT ONLY (all rights reserved; nothing of it is in any file): CASC's small render of Shiyan-5 over the Earth, as
Orbiter.ch reproduced it at the launch: a near-cubic body in bright gold film, a large round ring on the face toward the viewer, and on
each side one straight wing of three dark panels in light frames on a very short arm. The render is small (309 x 181 px): it gives the
layout, not the details. GCAT's '1 Pan' is not followed, for the maker's render shows two wings.
OURS (not published): the body's 1.2 m cube (for 700 kg), the ring's 0.8 m and the camera port inside it, three 0.9 x 1.0 m panels a wing
(8.1 m span), every small part's size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "shiyan-5"
B = 1.2


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (B - 0.02, B - 0.02, B - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (B, B, B), FOIL_GOLD, faces="xXyYzZ", seed=55, cut=0.24, crinkle=0.022, panels=(2, 2))
    # the large round ring on the +Y face, and the dark port inside it
    m.add("ring", "body", "#D7DADD", torus((0, B / 2 + 0.03, 0), (0, 1, 0), 0.4, 0.03, 28, 6))
    m.add("port", "body", GREY, frustum((0, B / 2 + 0.012, 0), (0, B / 2 + 0.06, 0), 0.24, 0.22, 20, caps=False))
    m.add("port-mouth", "mirror", "#0B0D10", disc((0, B / 2 + 0.045, 0), (0, 1, 0), 0.22, 20))
    top = B / 2
    m.add("earth-camera", "body", GREY, frustum((0.2, 0.0, top + 0.01), (0.2, 0.0, top + 0.22), 0.16, 0.16, 18))
    m.add("earth-camera-lens", "mirror", "#0B0D10", disc((0.2, 0.0, top + 0.23), (0, 0, 1), 0.13, 18))
    tracker(m, V(-0.35, -0.35, top), (-0.3, -0.4, 1), r=0.045)
    whip(m, V(-0.45, 0.45, top), (-0.2, 0.2, 1), 0.5)
    ring(m, -B / 2 - 0.01, 0.38, 0.1)
    thrusters(m, [V(sx * 0.5, sy * 0.5, -B / 2 - 0.01) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.02)
    for s in (-1, 1):
        wing(m, s, s * B / 2, 3, 0.9, 1.0, (5, 5), yoke=0.15, gap=0.04, frame_col="#C9CED6")
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
