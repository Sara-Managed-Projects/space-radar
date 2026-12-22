"""A JB-8 ocean-surveillance satellite (the Yaogan 9, 16, 17, 20, 25 and 31 triplets): an ILLUSTRATIVE form of the three-satellite
electronic-intelligence groups, after the broadcast animation of the type. It is NOT a picture of any of them.

Metres, the app's axes: the receiving antennas on the Earth face (+Z), the wings along X, the cells to +Y.

PUBLISHED: Yaogan 9 and its successors are triplets of satellites flown together at 63.4 degrees, "likely military ocean
surveillance satellites" like the US NOSS; built by CAST; about 500 kg each; two deployable solar arrays; "the satellites beginning
with Yaogan 31 are probably a next generation" (Gunter's Space Page, yaogan-9.htm). GCAT (McDowell, CC BY 4.0): JB-8 (maker CAST)
for Yaogan 9 to 25, JB-8B (maker DFH Satellite Co.) for Yaogan 31, 500 kg for both; no source shows how the JB-8B differs, so both
take this one form and the lead may split Yaogan 31 off if a picture turns up.
LOOKED AT ONLY: the animation still Gunter shows for Yaogan 9 (img_sat/yaogan-9__1.jpg; broadcast, copyright its maker): three
gold-orange cube bodies, each with two long narrow solar wings, linked by beams drawn to ships below. Not detailed enough to measure.
OURS (not published): the body's 1.0 x 0.9 x 1.1 m, the wings' one 2.0 x 0.6 m panel each, the receiving antennas (spiral discs,
helices, a dipole row: the general fit of a radio-intercept craft), the crosslink patch, trackers and thrusters.
"""
import flib
from flib import *  # noqa: F401,F403
import cn_clear  # noqa: E402

FILE_ID = "yaogan-jb8-form"
BX, BY, BZ = 1.0, 0.9, 1.1
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
CELL = "#22305F"


def build():
    m = Model(FILE_ID)
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_AMBER, faces="xXyYz", seed=4, cut=0.22, crinkle=0.016, panels=(1, 1))
    e = 0.03
    rails = [cn_clear.rail((sx * BX / 2, sy * BY / 2, BZ / 2), (e, e, BZ + e)) for sx in (-1, 1) for sy in (-1, 1)]
    rails += [cn_clear.rail((0, sy * BY / 2, z), (BX + e, e, e)) for sy in (-1, 1) for z in (0, BZ)]
    m.add("frame", "body", GREY, merge(rails))
    m.add("radiator", "body", WHITE, merge([box((0, s * (BY / 2 + 0.02), BZ * 0.6), (BX * 0.6, 0.012, BZ * 0.45)) for s in (-1, 1)]))
    # THE EARTH FACE: a silver deck; two flat spiral discs (wide-band receivers), a row of four short dipoles, two helices
    top = BZ
    m.add("deck", "body", "#B9BEC6", box((0, 0, top + 0.01), (BX, BY, 0.02)))
    for (x, y, r) in ((-0.25, -0.2, 0.17), (0.25, -0.2, 0.17)):
        m.add("spiral-cup", "body", GREY, frustum((x, y, top + 0.02), (x, y, top + 0.1), r, r, 16, caps=False))
        m.add("spiral-face", "body", DARK, disc((x, y, top + 0.1), (0, 0, 1), r, 16))
        m.add("spiral-arms", "body", "#C9A24A", merge([torus((x, y, top + 0.105), (0, 0, 1), r * f, 0.006, 14, 3) for f in (0.35, 0.65, 0.9)]))
    dip = []
    for k in range(4):
        x = -0.36 + 0.24 * k
        dip.append(rod((x, 0.25, top + 0.02), (x, 0.25, top + 0.3), 0.012, 4))
        dip.append(rod((x - 0.1, 0.25, top + 0.3), (x + 0.1, 0.25, top + 0.3), 0.008, 4))
    m.add("dipoles", "body", WHITE, merge(dip))
    for x in (-0.4, 0.4):
        helix(m, (x, 0.05, top + 0.02), (0, 0, 1), 0.28, 0.035, label="helix", bands=2, seg=8)
    # the far face: adapter ring, four thrusters, a crosslink patch on +Y (the triplet's satellites talk to each other)
    m.add("adapter", "body", GREY, frustum((0, 0, -0.005), (0, 0, -0.12), 0.33, 0.32, 20, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.12), (0, 0, -1), 0.35, 20, r_in=0.28))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.1), sy * (BY / 2 - 0.1), -0.01)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.07), 0.015, 0.03, 6, caps=False))
    m.add("crosslink", "body", WHITE, box((0, BY / 2 + 0.03, 0.3), (0.3, 0.03, 0.3)))
    m.add("crosslink-rim", "body", GREY, box((0, BY / 2 + 0.015, 0.3), (0.34, 0.012, 0.34)))
    tracker(m, (BX / 2 - 0.1, -BY / 2, BZ - 0.1), (0.4, -1, 0.6), up=(0, 0, 1), r=0.035)
    m.add("omni", "body", WHITE, rod((-BX / 2 + 0.1, -BY / 2 + 0.1, -0.01), (-BX / 2 + 0.1, -BY / 2 + 0.1, -0.35), 0.008, 4))
    harness(m, [(BX / 2 + 0.01, 0.3, 0.2), (BX / 2 + 0.01, 0.3, BZ - 0.15), (BX / 2 + 0.01, 0.0, BZ - 0.15)], 0.01, "#C9C6BC", clips=GREY)
    # THE WINGS: one long narrow panel each side on a short boom from mid-height
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 1, 2.0, 0.6, (2, 8), yoke=0.25, cell_col=CELL, frame_col="#2A2D33", back_col=DARK,
                   line_col="#9AA3B2", z=BZ / 2)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#C9C6BC"): WHITE,
                       (None, "#9AA3B2"): GREY, (None, "#D9DBD6"): WHITE, (None, "#8E8A80"): GREY, (None, "#1A2230"): CELL})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
