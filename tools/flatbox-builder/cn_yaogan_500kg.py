"""A Yaogan satellite of about 500 kg (Yaogan 32 pairs and Yaogan 34): an ILLUSTRATIVE form, not a picture of any of them.

Metres, the app's axes: the Earth face and its aperture on +Z, the two wings along X, the cells to +Y.

PUBLISHED: J. McDowell's GCAT (CC BY 4.0) gives every object drawn here about 500 kg and the shape "Box + 2 Pan" (maker SECM?
for the Yaogan 32 pairs, DFHZ or SAST for the Yaogan 34s). Yaogan 32 flies in pairs in a 700 km sun-synchronous orbit (CZ-2C,
2018 and 2021); Wikipedia's Yaogan list calls the first pair Earth observation and the second signals intelligence
(en.wikipedia.org/wiki/Yaogan). Gunter's Space Page describes Yaogan 34 as an optical remote sensing satellite of about 500 kg,
SAST its contractor, in a 1,100 km, 63.4 degree orbit (space.skyrocket.de/doc_sdat/yaogan-34.htm).
LOOKED AT ONLY: the small drawing on Gunter's Yaogan 34 page (a mission-patch style picture, not a photograph or engineering
render): a pale grey box with a round aperture on its Earth face, two wings of three dark panels at mid-height, a dark truss
under the box.
OURS (not published): the 1.2 x 1.2 x 1.3 m box in silver blanket, the aperture's 0.42 m and its shade, the 0.75 x 0.9 m panels
(about 6 m span), the truss's height, every antenna, tracker and thruster. One form for both series because the published
facts (mass, shape) are the same; it does not claim the two look alike, and it is no picture of either.
"""
import flib
from flib import *  # noqa: F401,F403
import cn_clear  # noqa: E402

FILE_ID = "yaogan-500kg-form"
BX, BY, BZ = 1.2, 1.2, 1.3
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
PLATE = "#2E3238"
BAFFLE = "#101216"


def build():
    m = Model(FILE_ID)
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_SILVER, faces="xXyY", seed=13, cut=0.3, crinkle=0.016, panels=(1, 2))
    # THE EARTH FACE: a pale deck, the round aperture in a raised black shade with a grey rim, a small downlink dish, a star tracker pair
    top = BZ
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_SILVER, seed=4, cut=0.3, crinkle=0.01, panels=(2, 2))
    ac = V(0.08, 0.05, top)
    m.add("aperture-collar", "body", GREY, frustum(ac, ac + V(0, 0, 0.08), 0.46, 0.46, 28, caps=False))
    m.add("aperture-shade", "body", BAFFLE, frustum(ac + V(0, 0, 0.08), ac + V(0, 0, 0.3), 0.44, 0.46, 28, caps=False))
    m.add("aperture-rim", "body", GREY, torus(ac + V(0, 0, 0.3), (0, 0, 1), 0.46, 0.014, 28, 4))
    m.add("aperture-mirror", "mirror", "#2A3240", disc(ac + V(0, 0, 0.06), (0, 0, 1), 0.4, 24))
    m.add("secondary-spider", "body", DARK, merge([box(ac + V(0, 0, 0.12), (0.8, 0.02, 0.02), R=rot((0, 0, 1), a)) for a in (0, 90)]))
    m.add("secondary", "body", DARK, frustum(ac + V(0, 0, 0.06), ac + V(0, 0, 0.14), 0.09, 0.09, 12))
    p = V(-0.45, -0.45, top)
    m.add("dish-post", "body", GREY, frustum(p, p + V(0, 0, 0.12), 0.03, 0.03, 8))
    m.add("dish", "body", WHITE, dish(p + V(0, 0, 0.12), (0.2, -0.2, 1), 0.11, 0.04, seg=16))
    tracker(m, (-0.48, 0.42, top + 0.01), (-0.3, 0.3, 1), up=(1, 0, 0), r=0.035)
    tracker(m, (0.48, -0.46, top + 0.01), (0.3, -0.3, 1), up=(1, 0, 0), r=0.035)
    # -Y side: a white radiator over the silver; +Y side: harness
    m.add("radiator", "body", WHITE, box((0, -BY / 2 - 0.03, BZ * 0.55), (BX - 0.25, 0.02, BZ * 0.6)))
    harness(m, [(BX / 2 - 0.1, BY / 2 + 0.03, 0.1), (BX / 2 - 0.1, BY / 2 + 0.03, BZ - 0.1), (0.3, BY / 2 + 0.03, BZ + 0.03)], 0.012, "#C9C6BC", clips=GREY)
    m.add("omni", "body", WHITE, merge([rod((sx * 0.5, 0.5, 0), (sx * 0.5, 0.5, -0.3), 0.01, 4) for sx in (-1, 1)]))
    # UNDER THE BOX: the dark truss of the drawing (four legs, cross braces), the separation ring and thrusters
    zt = -0.45
    legs = [rod((sx * 0.5, sy * 0.5, 0), (sx * 0.3, sy * 0.3, zt), 0.025, 6) for sx in (-1, 1) for sy in (-1, 1)]
    braces = [rod((sx * 0.5, -0.5, 0), (sx * 0.3, 0.3, zt), 0.015, 5) for sx in (-1, 1)] + [rod((-0.5, sy * 0.5, 0), (0.3, sy * 0.3, zt), 0.015, 5) for sy in (-1, 1)]
    m.add("truss", "body", PLATE, merge(legs + braces))
    m.add("tank", "body", "#B9BEC6", sphere((0, 0, -0.22), 0.2, 8, 12))
    m.add("adapter", "body", "#9AA1AB", frustum((0, 0, zt), (0, 0, zt - 0.08), 0.36, 0.36, 24, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, zt - 0.08), (0, 0, -1), 0.39, 24, r_in=0.31))
    m.add("adapter-plate", "body", DARK, box((0, 0, zt), (0.7, 0.7, 0.03)))
    for sx in (-1, 1):
        for sy in (-1, 1):
            q = V(sx * (BX / 2 - 0.1), sy * (BY / 2 - 0.1), -0.01)
            m.add("thruster", "body", GREY, frustum(q, q + V(0, 0, -0.07), 0.016, 0.032, 8, caps=False))
    # THE WINGS: three panels a side, at mid-height
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 3, 0.75, 0.9, (4, 3), yoke=0.2, cell_col="#24305E", frame_col="#3A3F48", back_col=DARK,
                   line_col="#8F97A3", z=BZ * 0.5)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#3A3F48"): PLATE, (None, "#B9BEC6"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#1A2230"): "#2A3240", (None, "#E8E6DE"): WHITE, (None, "#2E3238"): PLATE, (None, "#101216"): BAFFLE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
