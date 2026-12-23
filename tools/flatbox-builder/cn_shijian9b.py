"""Shijian-9B (SJ-9B, 2012), DFH's small technology satellite on the CAST-100 bus with a long-wave infrared camera: drawn as A CAST-100
technology microsatellite, the kind of thing and not this exact one, for no picture of the craft was found that this project may follow.

Metres, the app's axes: +Z the Earth face, the one wing along +X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0, S38861): maker DFHZ, bus 'CAST-100', 260 kg, 1.5 m long, 1.9 m across, 4.0 m span, 'Box + 1 Pan?'.
Wikipedia (CC BY-SA, Shijian): optical imaging, environmental monitoring and long-wave infrared imaging; flew with Shijian-9A.
OURS (not published; no picture followed): the body's 1.0 x 1.0 x 0.9 m box in grey-silver blanket; GCAT's one panel drawn as one wing
of three 0.9 x 0.8 m panels on a short yoke from +X; on the Earth face the infrared camera's barrel and a box radiator for its cooler;
a horn, a tracker, the adapter ring; every size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "shijian-9b"
B, BZ = 1.0, 0.9


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (B - 0.02, B - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (B, B, BZ), FOIL_SILVER, faces="xXyY", seed=91, cut=0.22, crinkle=0.014, panels=(2, 2))
    top = BZ / 2
    m.add("deck", "body", "#D7DADD", box((0, 0, top + 0.004), (B, B, 0.014)))
    # the long-wave infrared camera: a black barrel on a low block, and the cooler's radiator plate standing beside it facing -Y
    m.add("ir-block", "body", GREY, box((-0.15, 0.1, top + 0.104), (0.45, 0.45, 0.2)))
    m.add("ir-barrel", "body", "#2A2D33", frustum((-0.15, 0.1, top + 0.2), (-0.15, 0.1, top + 0.5), 0.15, 0.15, 18))
    m.add("ir-lens", "mirror", "#0B0D10", disc((-0.15, 0.1, top + 0.51), (0, 0, 1), 0.12, 18))
    radiator(m, V(0.25, -B / 2 - 0.004, 0.05), (0, -1, 0), (1, 0, 0), 0.4, 0.5, nl=3, label="cooler-radiator")
    m.add("horn", "body", WHITE, frustum((0.3, 0.32, top), (0.3, 0.32, top + 0.16), 0.03, 0.07, 12, caps=False))
    tracker(m, V(0.32, -0.3, top), (0.3, -0.4, 1), r=0.04)
    sensor(m, V(-B / 2, -0.25, 0.1), (-1, 0, 0), r=0.04)
    whip(m, V(-0.4, -0.4, top), (-0.2, -0.2, 1), 0.4)
    ring(m, -BZ / 2 - 0.01, 0.3, 0.08)
    thrusters(m, [V(sx * 0.4, sy * 0.4, -BZ / 2 - 0.01) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.018)
    # ONE wing of three panels from +X, on a short yoke, cells to +Y
    wing(m, 1, B / 2, 3, 0.9, 0.8, (4, 4), yoke=0.25, gap=0.04)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#B1B8C1"): "#C3C9D0", (None, "#D1D6DC"): "#C3C9D0", (None, "#C5CCD6"): "#D7DADD"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
