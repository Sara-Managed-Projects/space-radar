"""A CAST (DFH Satellite Co.) member of the Yaogan 35, 36 and 39 triplets: an ILLUSTRATIVE form, not a picture of any of them.

Metres, the app's axes: the Earth face and its antennas on +Z, the two wings along X, the cells to +Y.

PUBLISHED: Yaogan 35, 36 and 39 are launched three at a time on CZ-2D rockets from Xichang into 35 degree orbits near 500 km;
Wikipedia's Yaogan list gives their role as ELINT for most groups and their makers as CAST/SAST (en.wikipedia.org/wiki/Yaogan).
J. McDowell's GCAT (CC BY 4.0) gives per object the maker DFHZ (DFH Satellite Co., a CAST company) for the two of each triplet
drawn here, about 300 kg, and the shape "Box + 2 Pan"; Gunter's Space Page lists the series without a configuration.
NOTHING PUBLIC SHOWS THESE CRAFT: no photograph, render or patch of the satellites themselves was found (Gunter's pages carry no
picture of them).
OURS (not published, a form of the published mass and shape only): a 1.1 x 1.0 x 1.3 m box in gold blanket, the size a 300 kg
small satellite of this maker's family takes; two wings of two 0.85 x 0.9 m panels (about 5 m span, the GCAT span); on the Earth
face the kind of receive antennas a signals craft implies -- four cavity-backed spirals on a dark plate, two short helixes and a
downlink horn -- and a star tracker, thrusters and the separation ring underneath. None of it is a claim about the real craft.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "yaogan-cast-trio-form"
BX, BY, BZ = 1.1, 1.0, 1.3
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
PLATE = "#2E3238"


def build():
    m = Model(FILE_ID)
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_GOLD, faces="xXYz", seed=5, cut=0.32, crinkle=0.014, panels=(1, 2))
    # -Y: a white radiator with a grey frame over most of the face
    yf = -BY / 2 - 0.012
    m.add("radiator", "body", WHITE, box((0, yf, BZ / 2), (BX - 0.12, 0.02, BZ - 0.16)))
    m.add("radiator-frame", "body", GREY, merge([box((k * (BX - 0.12) / 2, yf - 0.006, BZ / 2), (0.03, 0.02, BZ - 0.14)) for k in (-1, 0, 1)] +
                                                [box((0, yf - 0.006, BZ / 2 + k * (BZ - 0.16) / 2), (BX - 0.1, 0.02, 0.03)) for k in (-1, 1)]))
    # THE EARTH FACE: a dark antenna plate, four cavity-backed spirals (white radomes in grey cups), two helixes, a downlink horn
    top = BZ
    m.add("deck", "body", PLATE, box((0, 0, top + 0.02), (BX - 0.04, BY - 0.04, 0.04)))
    for (x, y) in ((-0.28, -0.24), (0.28, -0.24), (-0.28, 0.2), (0.28, 0.2)):
        c = V(x, y, top + 0.04)
        m.add("spiral-cup", "body", GREY, frustum(c, c + V(0, 0, 0.08), 0.13, 0.14, 14))
        m.add("spiral-radome", "body", WHITE, disc(c + V(0, 0, 0.087), (0, 0, 1), 0.125, 14))
        m.add("spiral-arm", "body", DARK, merge([box(c + V(0, 0, 0.093), (0.2, 0.012, 0.004), R=rot((0, 0, 1), a)) for a in (20, 110)]))
    helix(m, (0.0, -0.3, top + 0.04), (0, 0, 1), 0.32, 0.035, label="helix")
    helix(m, (0.0, 0.32, top + 0.04), (0, 0, 1), 0.32, 0.035, label="helix")
    m.add("downlink-horn", "body", GREY, frustum((0.0, 0.0, top + 0.04), (0.0, 0.0, top + 0.18), 0.04, 0.09, 12, caps=False))
    m.add("horn-throat", "body", DARK, disc((0.0, 0.0, top + 0.06), (0, 0, 1), 0.04, 12))
    # side: star tracker on the -X upper corner, a magnetometer stub, harness
    tracker(m, (-BX / 2 - 0.01, -0.3, BZ - 0.25), (-1, -0.3, 0.5), up=(0, 0, 1), r=0.035)
    m.add("sun-sensor", "body", PLATE, merge([box((sx * (BX / 2 + 0.04), 0.35, BZ - 0.1), (0.04, 0.08, 0.06)) for sx in (-1, 1)]))
    harness(m, [(BX / 2 - 0.08, BY / 2 + 0.02, 0.2), (BX / 2 - 0.08, BY / 2 + 0.02, BZ - 0.1), (0.2, BY / 2 + 0.02, BZ - 0.05)], 0.012, "#C9C6BC", clips=GREY)
    # underneath: separation ring, a small tank dome, four thrusters
    m.add("adapter", "body", "#9AA1AB", frustum((0, 0, -0.01), (0, 0, -0.1), 0.3, 0.3, 24, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.1), (0, 0, -1), 0.33, 24, r_in=0.26))
    m.add("tank", "body", "#B9BEC6", frustum((0, 0, -0.01), (0, 0, -0.07), 0.2, 0.12, 12))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.1), sy * (BY / 2 - 0.1), -0.01)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.06), 0.015, 0.03, 8, caps=False))
    # THE WINGS: two panels on each side, at mid-height
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 2, 0.85, 0.9, (4, 4), yoke=0.22, cell_col="#22335F", frame_col="#3A3F48", back_col=DARK,
                   line_col="#8F97A3", z=BZ * 0.55)
    return palette(m, {(None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#3A3F48"): PLATE, (None, "#B9BEC6"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#D9DBD6"): WHITE, (None, "#8E8A80"): GREY, (None, "#1A2230"): DARK, (None, "#E8E6DE"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
