"""Yaogan 40 (the triplets in 86 degree orbits near 800 km, from 2023): an ILLUSTRATIVE form, not a picture of any of them.

Metres, the app's axes: the Earth face and its antennas on +Z, the two wings along X, the cells to +Y.

PUBLISHED: J. McDowell's GCAT (CC BY 4.0) gives every Yaogan 40 it lists the maker DFHZ (DFH Satellite Co., a CAST company), a bus of
its own (YG40), about 500 kg, 2.0 m long, 1.5 m across, 4.0 m span, "Box + 2 Pan". Gunter's Space Page: military satellites of
unknown purpose, possibly signals intelligence, launched three at a time on CZ-6A rockets from Taiyuan (10 Sep 2023, 11 May 2025,
6 Sep 2025, 24 Sep 2026) (space.skyrocket.de/doc_sdat/yaogan-40.htm); Wikipedia's Yaogan list gives ELINT as their role
(en.wikipedia.org/wiki/Yaogan).
NOTHING PUBLIC SHOWS THESE CRAFT: no photograph, render or patch of the satellites was found (Gunter's page shows a stand-in).
OURS (not published, a form of the published size only): the 1.5 x 1.5 x 2.0 m box (the GCAT length and width), in gold blanket
with a black band and a white radiator side; one 0.9 x 1.3 m panel a side on a short yoke (the 4.0 m GCAT span); on the Earth face
the kind of receive antennas a signals craft implies -- a ring of six short helixes round a dark conical log-spiral, two
cavity-backed spirals and a downlink horn; star trackers, thrusters, separation ring. None of it is a claim about the real craft.
"""
import math

import flib
from flib import *  # noqa: F401,F403
import cn_clear  # noqa: E402

FILE_ID = "yaogan-40-form"
BX, BY, BZ = 1.5, 1.5, 2.0
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
PLATE = "#2E3238"


def build():
    m = Model(FILE_ID)
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_GOLD, faces="xXYz", seed=17, cut=0.34, crinkle=0.016, panels=(2, 2))
    # a black blanket band round the top of the body (+X, -X, +Y faces), as many small craft wear over the payload bay
    for (c, u, v, su) in (((BX / 2 + 0.024, 0, BZ - 0.18), (0, 1, 0), (0, 0, 1), BY), ((-BX / 2 - 0.024, 0, BZ - 0.18), (0, 0, 1), (0, 1, 0), BY),
                          ((0, BY / 2 + 0.024, BZ - 0.18), (0, 0, 1), (1, 0, 0), BX)):
        if u == (0, 1, 0) or u == (1, 0, 0):
            blanket(m, "band", V(c), u, v, su, 0.3, FOIL_BLACK, seed=2, cut=0.34, panels=(1, 1))
        else:
            blanket(m, "band", V(c), u, v, 0.3, su, FOIL_BLACK, seed=2, cut=0.34, panels=(1, 1))
    # -Y: white radiator, three bays
    yf = -BY / 2 - 0.012
    m.add("radiator", "body", WHITE, box((0, yf, BZ * 0.45), (BX - 0.14, 0.02, BZ * 0.75)))
    m.add("radiator-frame", "body", GREY, merge([box((-BX / 2 + 0.07 + (BX - 0.14) * k / 3, yf - 0.006, BZ * 0.45), (0.03, 0.02, BZ * 0.76)) for k in range(4)]))
    # THE EARTH FACE: dark deck, a ring of six helixes round a conical log-spiral, two cavity spirals, a downlink horn
    top = BZ
    m.add("deck", "body", PLATE, box((0, 0, top + 0.02), (BX - 0.04, BY - 0.04, 0.04)))
    cc = V(-0.15, 0.1, top + 0.04)
    m.add("spiral-cone", "body", DARK, frustum(cc, cc + V(0, 0, 0.42), 0.16, 0.03, 16))
    m.add("spiral-cone-band", "body", GREY, merge([frustum(cc + V(0, 0, z), cc + V(0, 0, z + 0.03), 0.165 - 0.31 * z, 0.165 - 0.31 * (z + 0.03), 16, caps=False) for z in (0.06, 0.16, 0.26)]))
    for k in range(6):
        a = 2 * math.pi * k / 6
        helix(m, cc + V(0.38 * math.cos(a), 0.38 * math.sin(a), 0), (0, 0, 1), 0.28, 0.03, label="helix", bands=2, seg=8)
    for (x, y) in ((0.5, -0.45), (0.5, 0.0)):
        c = V(x, y, top + 0.04)
        m.add("spiral-cup", "body", GREY, frustum(c, c + V(0, 0, 0.07), 0.15, 0.16, 14))
        m.add("spiral-radome", "body", WHITE, disc(c + V(0, 0, 0.077), (0, 0, 1), 0.145, 14))
        m.add("spiral-arm", "body", DARK, merge([box(c + V(0, 0, 0.083), (0.24, 0.012, 0.004), R=rot((0, 0, 1), a)) for a in (30, 120)]))
    m.add("downlink-horn", "body", GREY, frustum((0.5, 0.5, top + 0.04), (0.5, 0.5, top + 0.2), 0.04, 0.09, 12, caps=False))
    m.add("horn-throat", "body", DARK, disc((0.5, 0.5, top + 0.06), (0, 0, 1), 0.04, 12))
    # sides: trackers, sun sensors, harness, a GNSS patch underneath
    tracker(m, (BX / 2 + 0.03, -0.45, BZ - 0.45), (1, -0.4, 0.6), up=(0, 0, 1), r=0.038)
    tracker(m, (-BX / 2 - 0.03, -0.45, BZ - 0.45), (-1, -0.4, 0.6), up=(0, 0, 1), r=0.038)
    m.add("sun-sensor", "body", PLATE, merge([box((sx * 0.5, -BY / 2 - 0.03, BZ - 0.1), (0.08, 0.04, 0.06)) for sx in (-1, 1)]))
    harness(m, [(-BX / 2 + 0.12, BY / 2 + 0.03, 0.15), (-BX / 2 + 0.12, BY / 2 + 0.03, BZ - 0.4), (-0.2, BY / 2 + 0.03, BZ + 0.03)], 0.013, "#C9C6BC", clips=GREY)
    # underneath: separation ring, tank, thrusters, a TT&C whip pair
    m.add("adapter", "body", "#9AA1AB", frustum((0, 0, -0.01), (0, 0, -0.12), 0.4, 0.4, 24, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.12), (0, 0, -1), 0.43, 24, r_in=0.35))
    m.add("tank", "body", "#B9BEC6", frustum((0, 0, -0.01), (0, 0, -0.09), 0.28, 0.16, 14))
    for sx in (-1, 1):
        for sy in (-1, 1):
            q = V(sx * (BX / 2 - 0.1), sy * (BY / 2 - 0.1), -0.01)
            m.add("thruster", "body", GREY, frustum(q, q + V(0, 0, -0.07), 0.016, 0.034, 8, caps=False))
    m.add("whip", "body", WHITE, merge([rod((sx * 0.6, 0.6, 0), (sx * 0.62, 0.62, -0.4), 0.009, 4) for sx in (-1, 1)]))
    # THE WINGS: one panel a side on a short yoke
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 1, 0.9, 1.3, (5, 4), yoke=0.12, cell_col="#22335F", frame_col="#3A3F48", back_col=DARK,
                   line_col="#8F97A3", z=BZ * 0.5)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#3A3F48"): PLATE, (None, "#B9BEC6"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#D9DBD6"): WHITE, (None, "#8E8A80"): GREY, (None, "#1A2230"): DARK, (None, "#E8E6DE"): WHITE,
                       (None, "#33373F"): FOIL_BLACK[0], (None, "#24272D"): FOIL_BLACK[0]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
