"""A SAST member of the Yaogan 35, 36 and 39 triplets and of the Yaogan 43 groups: an ILLUSTRATIVE form, not a picture of any of them.

Metres, the app's axes: the Earth face and its antennas on +Z, the two wings along X, the cells to +Y.

PUBLISHED: Yaogan 35, 36 and 39 fly three at a time (CZ-2D from Xichang) and Yaogan 43 in groups of nine, six and three (CZ-4B,
CZ-2C from Xichang), all in 35 degree orbits near 500 km; Wikipedia's Yaogan list gives ELINT as the role of most groups and
CAST/SAST as makers (en.wikipedia.org/wiki/Yaogan); Gunter's Space Page calls Yaogan 43 test satellites for a military
low-orbit constellation, from several makers, about 300 kg each (space.skyrocket.de/doc_sdat/yaogan-43.htm). J. McDowell's
GCAT (CC BY 4.0) gives the maker SAST for every object drawn here, about 300 kg, and the shape "Box + 2 Pan".
NOTHING PUBLIC SHOWS THESE CRAFT: no photograph, render or patch of the satellites was found.
OURS (not published, a form of the published mass and shape only, kept apart from the CAST form because the maker differs):
a taller 0.9 x 0.9 x 1.5 m box in silver blanket with a white radiator side; two wings of three 0.65 x 0.8 m panels (about 5 m
span); on the Earth face a white flat receive panel of patch elements, a conical log-spiral and a downlink horn, the kind of
antennas a signals craft implies; star tracker, thrusters, separation ring. None of it is a claim about the real craft.
"""
import flib
from flib import *  # noqa: F401,F403
import cn_clear  # noqa: E402

FILE_ID = "yaogan-sast-trio-form"
BX, BY, BZ = 0.9, 0.9, 1.5
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
PLATE = "#2E3238"
PATCH = "#C9A24A"


def build():
    m = Model(FILE_ID)
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_SILVER, faces="xXyz", seed=9, cut=0.3, crinkle=0.014, panels=(1, 2))
    # +Y: white radiator panels in two bays with grey frames, and a black blanket band at the top
    yf = BY / 2 + 0.012
    for z in (0.42, 1.0):
        m.add("radiator", "body", WHITE, box((0, yf, z), (BX - 0.12, 0.02, 0.5)))
        m.add("radiator-frame", "body", GREY, merge([box((k * (BX - 0.12) / 2, yf + 0.006, z), (0.03, 0.02, 0.52)) for k in (-1, 1)] +
                                                    [box((0, yf + 0.006, z + k * 0.25), (BX - 0.1, 0.02, 0.03)) for k in (-1, 1)]))
    blanket(m, "blanket-black", V(0, yf, BZ - 0.1), (1, 0, 0), (0, 0, 1), BX, 0.16, FOIL_BLACK, seed=3, cut=0.3, panels=(1, 1))
    # THE EARTH FACE: a white receive panel with a 5 x 5 field of gold patches, a conical log-spiral, a horn
    top = BZ
    m.add("deck", "body", PLATE, box((0, 0, top + 0.015), (BX - 0.02, BY - 0.02, 0.03)))
    m.add("array", "body", WHITE, box((0.0, -0.12, top + 0.05), (0.62, 0.5, 0.04)))
    m.add("array-patch", "body", PATCH, merge([box((-0.24 + 0.12 * i, -0.32 + 0.1 * j, top + 0.072), (0.06, 0.05, 0.004)) for i in range(5) for j in range(5)]))
    m.add("spiral-cone", "body", WHITE, frustum((-0.22, 0.27, top + 0.03), (-0.22, 0.27, top + 0.34), 0.11, 0.025, 14))
    cr = lambda z: 0.11 - 0.085 * (z - 0.03) / 0.31 + 0.004   # the cone's radius at a height, a hair proud
    m.add("spiral-cone-band", "body", PLATE, merge([frustum((-0.22, 0.27, top + z), (-0.22, 0.27, top + z + 0.025), cr(z), cr(z + 0.025), 14, caps=False)
                                                    for z in (0.08, 0.15, 0.22, 0.28)]))
    m.add("downlink-horn", "body", GREY, frustum((0.22, 0.27, top + 0.03), (0.22, 0.27, top + 0.16), 0.035, 0.08, 12, caps=False))
    m.add("horn-throat", "body", DARK, disc((0.22, 0.27, top + 0.05), (0, 0, 1), 0.035, 12))
    m.add("whip", "body", WHITE, rod((0.4, 0.4, top), (0.42, 0.42, top + 0.45), 0.008, 4))
    # sides: star trackers, sun sensors, harness
    tracker(m, (BX / 2 + 0.01, -0.25, BZ - 0.3), (1, -0.4, 0.5), up=(0, 0, 1), r=0.032)
    tracker(m, (-BX / 2 - 0.01, -0.25, BZ - 0.3), (-1, -0.4, 0.5), up=(0, 0, 1), r=0.032)
    m.add("sun-sensor", "body", PLATE, merge([box((sx * 0.3, -BY / 2 - 0.02, BZ - 0.12), (0.08, 0.04, 0.06)) for sx in (-1, 1)]))
    harness(m, [(-BX / 2 - 0.02, 0.3, 0.15), (-BX / 2 - 0.02, 0.3, BZ - 0.15), (-0.2, 0.3, BZ + 0.03)], 0.011, "#C9C6BC", clips=GREY)
    # underneath: separation ring, tank dome, thrusters
    m.add("adapter", "body", "#9AA1AB", frustum((0, 0, -0.01), (0, 0, -0.1), 0.28, 0.28, 24, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.1), (0, 0, -1), 0.31, 24, r_in=0.24))
    m.add("tank", "body", "#B9BEC6", frustum((0, 0, -0.01), (0, 0, -0.07), 0.18, 0.1, 12))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.08), sy * (BY / 2 - 0.08), -0.01)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.06), 0.015, 0.03, 8, caps=False))
    # THE WINGS: three narrower panels on each side, high on the body
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 3, 0.65, 0.8, (4, 3), yoke=0.18, cell_col="#1F2C55", frame_col="#3A3F48", back_col=DARK,
                   line_col="#8F97A3", z=BZ * 0.62)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#3A3F48"): PLATE, (None, "#B9BEC6"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#D9DBD6"): WHITE, (None, "#8E8A80"): GREY, (None, "#1A2230"): DARK, (None, "#E8E6DE"): WHITE,
                       (None, "#33373F"): FOIL_BLACK[0], (None, "#24272D"): FOIL_BLACK[0]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
