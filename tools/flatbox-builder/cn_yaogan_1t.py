"""A Yaogan satellite of 1,000 to 1,500 kg in a low orbit (Yaogan 37, Yaogan 42-01 and 42-02): an ILLUSTRATIVE form, not a picture of any of them.

Metres, the app's axes: the Earth face and its instrument on +Z, the two wings along X, the cells to +Y.

PUBLISHED: J. McDowell's GCAT (CC BY 4.0): Yaogan 37 maker DFHZ, about 1,000 kg; Yaogan 42-01 and 42-02 maker SAST, about 1,500 kg;
all 2.5 m long, 2.5 m across, 5 m span, "Box + 2 Pan". Gunter's Space Page: Yaogan 37 a military satellite of unknown purpose
(CZ-2D from Jiuquan, 13 Jan 2023, 43 degrees) (space.skyrocket.de/doc_sdat/yaogan-37.htm); Yaogan 42 "likely a military earth
observation" satellite, deployable solar arrays, two launched in April 2024 on CZ-2D from Xichang into 35 degree orbits near
500 km (space.skyrocket.de/doc_sdat/yaogan-42.htm). Wikipedia's Yaogan list gives SAST as maker for both, roles unknown
(en.wikipedia.org/wiki/Yaogan).
NOTHING PUBLIC SHOWS THESE CRAFT: no photograph, render or patch was found (Gunter's pages show stand-ins of other craft).
OURS (not published, a form of the published mass and size only): a 1.6 x 1.6 x 2.0 m box in gold blanket with a black payload
bay and white radiators; on the Earth face an instrument block with a round aperture in a black shade (an Earth-observation
payload, as Gunter guesses for Yaogan 42; Yaogan 37's purpose is not known), two small gimballed downlink dishes; one 1.4 x 1.5 m
panel a side (about 5 m span, the GCAT span); star trackers, thrusters, separation ring. None of it is a claim about the real craft.
"""
import flib
from flib import *  # noqa: F401,F403
import cn_clear  # noqa: E402

FILE_ID = "yaogan-1t-form"
BX, BY, BZ = 1.6, 1.6, 2.0
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
PLATE = "#2E3238"
BAFFLE = "#101216"


def build():
    m = Model(FILE_ID)
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_GOLD, faces="xXz", seed=31, cut=0.34, crinkle=0.018, panels=(2, 2))
    # +Y: black blanket over the upper payload bay, white radiator below; -Y: white radiator over most of the face
    yf = BY / 2 + 0.012
    blanket(m, "bay", V(0, yf, BZ * 0.75), (0, 0, 1), (1, 0, 0), BZ * 0.5, BX, FOIL_BLACK, seed=4, cut=0.34, panels=(1, 2))
    m.add("radiator", "body", WHITE, box((0, yf, BZ * 0.27), (BX - 0.1, 0.02, BZ * 0.46)))
    m.add("radiator", "body", WHITE, box((0, -yf, BZ * 0.5), (BX - 0.1, 0.02, BZ * 0.9)))
    m.add("radiator-frame", "body", GREY, merge([box((-BX / 2 + 0.05 + (BX - 0.1) * k / 4, -yf - 0.006, BZ * 0.5), (0.03, 0.02, BZ * 0.91)) for k in range(5)] +
                                                [box((-BX / 2 + 0.05 + (BX - 0.1) * k / 4, yf + 0.006, BZ * 0.27), (0.03, 0.02, BZ * 0.47)) for k in range(5)]))
    # THE EARTH FACE: deck in silver quilt, the instrument block with its round aperture and black shade, two gimballed dishes
    top = BZ
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_SILVER, seed=8, cut=0.34, crinkle=0.01, panels=(2, 2))
    ic = V(-0.1, 0.1, top + 0.3)
    m.add("instrument", "body", DARK, box(ic, (0.98, 0.98, 0.58)))
    blanket_box(m, "instrument-blanket", ic, (1.0, 1.0, 0.6), FOIL_BLACK, faces="xXyY", seed=12, cut=0.34, crinkle=0.014, panels=(1, 1))
    m.add("shade", "body", BAFFLE, frustum(ic + V(0, 0, 0.3), ic + V(0, 0, 0.75), 0.4, 0.42, 24, caps=False))
    m.add("shade-rim", "body", GREY, torus(ic + V(0, 0, 0.75), (0, 0, 1), 0.42, 0.014, 24, 4))
    m.add("shade-collar", "body", GREY, frustum(ic + V(0, 0, 0.29), ic + V(0, 0, 0.36), 0.43, 0.43, 24, caps=False))
    m.add("aperture", "mirror", "#2A3240", disc(ic + V(0, 0, 0.31), (0, 0, 1), 0.36, 20))
    for (x, y) in ((0.6, -0.55), (0.6, 0.6)):
        gimbal_dish(m, "downlink", V(x, y, top + 0.02), (0.2, 0.0, 1), 0.17, 0.05, arm=0.16, dish_col=WHITE, back_col=WHITE, arm_col=DARK, seg=14)
    tracker(m, (-0.65, -0.62, top + 0.02), (-0.3, -0.3, 1), up=(1, 0, 0), r=0.04)
    tracker(m, (-0.35, -0.65, top + 0.02), (0.2, -0.4, 1), up=(1, 0, 0), r=0.04)
    harness(m, [(0.45, 0.2, top + 0.02), (0.45, 0.2, top + 0.4), (0.39, 0.2, top + 0.5)], 0.015, "#C9C6BC", clips=GREY)
    # underneath: separation ring, tank, thrusters, whips
    m.add("adapter", "body", "#9AA1AB", frustum((0, 0, -0.01), (0, 0, -0.14), 0.5, 0.5, 28, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.14), (0, 0, -1), 0.53, 28, r_in=0.43))
    m.add("tank", "body", "#B9BEC6", frustum((0, 0, -0.01), (0, 0, -0.11), 0.34, 0.2, 16))
    for sx in (-1, 1):
        for sy in (-1, 1):
            q = V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), -0.01)
            m.add("thruster", "body", GREY, frustum(q, q + V(0, 0, -0.08), 0.018, 0.04, 8, caps=False))
    m.add("whip", "body", WHITE, merge([rod((sx * 0.65, -0.65, 0), (sx * 0.67, -0.68, -0.42), 0.01, 4) for sx in (-1, 1)]))
    # THE WINGS: one big panel a side
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 1, 1.4, 1.5, (6, 6), yoke=0.15, cell_col="#22335F", frame_col="#3A3F48", back_col=DARK,
                   line_col="#8F97A3", z=BZ * 0.45)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#3A3F48"): PLATE, (None, "#B9BEC6"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#1A2230"): "#2A3240", (None, "#E9EBEE"): WHITE, (None, "#C9CED6"): WHITE, (None, "#2E3238"): PLATE,
                       (None, "#33373F"): FOIL_BLACK[0], (None, "#24272D"): FOIL_BLACK[0], (None, "#101216"): BAFFLE, (None, "#B1B8C1"): FOIL_SILVER[0]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
