"""Shijian-7 (SJ-7, 2005), a SAST experimental satellite of about 1,000 kg: drawn as A SAST experimental satellite of about 1 t, the kind
of thing and not this exact one, for no picture of the craft was found that this project may follow.

Metres, the app's axes: +Z the Earth face, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0, S28737): maker SAST, bus 'FY-1?', 1,000 kg, 1.4 m long, 1.4 m across, 8.6 m over the wings,
'Box + 2 Pan'; GCAT's other name Tansuo-2. Wikipedia (CC BY-SA, Shijian): its function is not published.
OURS (not published; no picture followed): the body's 1.4 m cube in gold blanket with a white Earth deck and white side radiators;
on the deck an Earth sensor, a small dish and whips; on each side a wing of three 1.0 x 1.2 m panels on a V yoke to GCAT's 8.6 m;
the adapter ring and thrusters below; every size and place. No payload is drawn, for none is published.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
from clib import dish
import cn_clear  # noqa: E402

FILE_ID = "shijian-7"
B = 1.4


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (B - 0.02, B - 0.02, B - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (B, B, B), FOIL_GOLD, faces="xX", seed=31, cut=0.24, crinkle=0.016, panels=(2, 2))
    for sy in (-1, 1):
        radiator(m, V(0, sy * (B / 2 + 0.002), 0), (0, sy, 0), (1, 0, 0), B - 0.06, B - 0.06, col="#DADDE0", nl=4)
    top = B / 2
    m.add("deck", "body", "#E2E4E2", box((0, 0, top + 0.004), (B, B, 0.014)))
    m.add("earth-sensor", "body", GREY, frustum((0.0, 0.0, top + 0.004), (0.0, 0.0, top + 0.12), 0.12, 0.1, 16))
    m.add("earth-sensor-face", "mirror", "#0B0D10", disc((0.0, 0.0, top + 0.13), (0, 0, 1), 0.08, 16))
    m.add("dish", "body", WHITE, dish(V(0.4, 0.4, top + 0.2), (0.2, 0.2, 1), 0.22, 0.07, seg=16))
    m.add("dish-post", "body", GREY, rod((0.4, 0.4, top), (0.4, 0.4, top + 0.2), 0.03, 6))
    for x, y in ((-0.55, 0.55), (0.55, -0.55)):
        whip(m, V(x, y, top), (0.2 * (1 if x > 0 else -1), 0.2 * (1 if y > 0 else -1), 1), 0.55)
    tracker(m, V(-0.45, -0.45, top), (-0.3, -0.4, 1), r=0.045)
    ring(m, -B / 2 - 0.01, 0.45, 0.1)
    thrusters(m, [V(sx * 0.6, sy * 0.6, -B / 2 - 0.01) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.022)
    for s in (-1, 1):
        wing(m, s, s * B / 2, 3, 1.0, 1.2, (5, 6), yoke=0.45, gap=0.05)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
