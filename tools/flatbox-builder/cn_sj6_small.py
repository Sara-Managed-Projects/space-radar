"""Shijian-6 small craft (the 350 kg member of the 2004-2008 SJ-6 pairs, DFH Satellite Co., on the CAST968 bus): drawn as A CAST968
space-environment microsatellite, the kind of thing and not this exact one, for no picture of the craft was found that this project
may follow.

Metres, the app's axes: +Z the Earth face, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0; S28414, S29506, S33409): maker DFH, bus 'CAST-968', 350 kg, 1.0 m long, 1.0 m across, 4.0 m over the
wings, 'Box + 2 Pan'. Wikipedia (CC BY-SA, Shijian): the SJ-6 pairs, space-environment monitoring (or signals intelligence).
OURS (not published; no picture followed): the body's 1.0 x 1.0 x 0.9 m in silver blanket with a white deck; two wings of two 0.7 x 0.8 m
panels straight out to GCAT's 4.0 m; a small detector box and a short boom on the deck, a horn under it, whips; every size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "shijian-6-small"
B, BZ = 1.0, 0.9


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (B - 0.02, B - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (B, B, BZ), FOIL_SILVER, faces="xXyYz", seed=45, cut=0.22, crinkle=0.014, panels=(2, 2))
    top = BZ / 2
    m.add("deck", "body", "#E2E4E2", box((0, 0, top + 0.008), (B - 0.03, B - 0.03, 0.014)))
    m.add("detector", "body", "#C9A24A", box((-0.2, 0.2, top + 0.09), (0.28, 0.24, 0.16)))
    m.add("detector-aperture", "mirror", "#0B0D10", disc((-0.2, 0.2, top + 0.18), (0, 0, 1), 0.06, 12))
    m.add("boom", "body", WHITE, rod((0.3, -0.3, top), (0.55, -0.55, top + 0.6), 0.015, 5))
    m.add("horn", "body", WHITE, frustum((0.2, 0.0, -BZ / 2), (0.2, 0.0, -BZ / 2 - 0.2), 0.04, 0.09, 12, caps=False))
    whip(m, V(-0.4, -0.4, top), (-0.2, -0.2, 1), 0.45)
    sensor(m, V(0.3, 0.3, top), (0, 0, 1), r=0.04)
    ring(m, -BZ / 2 - 0.01, 0.3, 0.08)
    for s in (-1, 1):
        wing(m, s, s * B / 2, 2, 0.7, 0.8, (4, 4), yoke=0.12, gap=0.04)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#B1B8C1"): "#C3C9D0", (None, "#D1D6DC"): "#C3C9D0"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
