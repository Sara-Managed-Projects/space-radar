"""Fengyun-3G (FY-3RM-1, SAST for CMA and NSMC, launched 2023-04-16): China's precipitation-measurement satellite, a different craft from
the rest of the FY-3 series: a taller box in a 50 degree orbit, TWO wings, and the dual-frequency precipitation radar PMR (Ku and Ka
phased arrays) on its Earth face, with the rain-mission microwave imager MWRI-RM, MERSI-RM, GNOS-RM, HAOC and PMAI.

Metres, the app's axes: +Z the Earth face (the radar's two flat arrays), the body's 5.2 m along Y, the wings along X, the cells to +Y.

PUBLISHED: GCAT (J. McDowell, CC BY 4.0) S56232: SISE/SAST, 3850 kg, 5.2 m long, 2.9 m across, 13.7 m span, 'Box + 2 Pan'; Gunter's
Space Page 'Feng Yun 3G, 3I': two deployable solar arrays, 3850 kg, the instrument list (PMR, GNOS-2, MERSI-RM, MWRI-RM, HARC,
SIPMAI); NSMC's FY-3G page: the instrument list.
READ OFF PICTURES, LOOKED AT ONLY (copyright NSMC/CMA): NSMC's photograph of FY-3G in the anechoic test hall (a tall box in white
blanket with blue patches, white radiator plates, a square white reflector-like plate on one long face, sensors and red covers down
one edge), NSMC's render (a white and black box, a gold reflector on a tripod above the top end, two wings of four panels, a dark end
face with a round adapter and a cross inside it), NSMC's photographs of the PMR's two arrays (a large white square slotted panel and a
smaller white box-shaped one) and of MWRI-RM (a large offset reflector on a tripod of dark struts over a silver drum).
OURS (not published): the body's 2.4 x 2.4 m section (GCAT's 2.9 m read as the across-corner size), the arrays' 2.0 m and 1.0 m, every
instrument's size and place, the reflector's 1.2 m and tilt, the panels' 1.25 x 2.3 m (four a wing, to make the 13.7 m span),
thrusters, trackers, the patches.
"""
import math

import flib
from flib import *  # noqa: F401,F403
from cn_civil_kit import *  # noqa: F401,F403

FILE_ID = "fengyun-3g"
BX, BY, BZ = 2.4, 5.2, 2.4
BLUE = "#2D4C9A"
BLACKK = "#24272D"


def build():
    m = Model(FILE_ID)
    zt = BZ / 2
    m.add("structure", "body", DARK, box(V(0, 0, 0), (BX - 0.07, BY - 0.07, BZ - 0.07)))  # 35 mm inside the blanket
    # white blanket on the Earth face, the -X side and the top; black film on +X and the sky face (the render's dark sides)
    blanket_box(m, "foil-white", V(0, 0, 0), (BX, BY, BZ), FOIL_SILVER, faces="xZY", seed=3, cut=0.26, crinkle=0.018)
    blanket_box(m, "foil-black", V(0, 0, 0), (BX, BY, BZ), FOIL_BLACK, faces="Xz", seed=5, cut=0.26, crinkle=0.018)
    # the blue patches and white radiator plates on the -X face (the photograph)
    xf_ = -BX / 2 - 0.045   # on the blanket's folds, not in them
    m.add("blue-patch", "body", BLUE, merge([box(V(xf_, y, z), (0.02, h, w)) for (y, z, h, w) in
                                             ((-0.9, 0.0, 1.0, 1.9), (-1.6, 0.5, 0.35, 0.5), (1.9, 0.6, 0.4, 0.55), (0.6, -0.8, 0.3, 0.45))]))
    plate_panel(m, "radiator", V(xf_ - 0.01, 1.5, -0.2), (0.03, 0.55, 1.3), WHITE, GREY)
    plate_panel(m, "radiator", V(xf_ - 0.01, -2.1, 0.0), (0.03, 0.5, 1.9), WHITE, GREY)
    # the square white plate with its cross of ribs (the photograph's middle of that face) and two small round sensors
    sq = V(xf_ - 0.06, 0.55, 0.0)
    m.add("square-plate", "body", WHITE, box(sq, (0.06, 0.95, 0.95)))
    m.add("square-rib", "body", LIGHT, merge([box(sq + V(-0.04, 0, 0), (0.02, 0.9, 0.03)), box(sq + V(-0.04, 0, 0), (0.02, 0.03, 0.9))]))
    m.add("round-sensor", "body", WHITE, merge([frustum(V(xf_, y, z), V(xf_ - 0.08, y, z), 0.16, 0.16, 14) for (y, z) in ((-0.35, -0.7), (-1.7, -0.7))]))
    m.add("red-cover", "body", "#B4372E", merge([frustum(V(xf_, y, BZ / 2 - 0.1), V(xf_ - 0.1, y, BZ / 2 - 0.1), 0.06, 0.06, 10) for y in (-1.0, -0.4, 0.2, 1.0)]))
    # THE EARTH FACE: PMR's Ku array (a white slotted square) and the Ka array (a smaller white box), the imager MERSI-RM, PMAI, GNOS-RM
    slotted_panel(m, "pmr-ku", V(-0.05, -0.75, zt + 0.08), (1, 0, 0), (0, 1, 0), 2.0, 2.0, 14, thick=0.12)
    foil_block(m, "pmr-ka-box", V(0.2, 1.05, zt + 0.25), (1.1, 1.0, 0.5), FOIL_SILVER, faces="xXyY", seed=11)
    slotted_panel(m, "pmr-ka", V(0.2, 1.05, zt + 0.51), (1, 0, 0), (0, 1, 0), 1.0, 0.95, 10, thick=0.03)
    foil_block(m, "mersi-rm", V(-0.75, 1.0, zt + 0.22), (0.55, 0.6, 0.44), FOIL_GOLD, faces="xXyYZ", seed=13, panels=(1, 1))
    m.add("mersi-rm-eye", "body", APER, box(V(-0.75, 1.0, zt + 0.48), (0.25, 0.2, 0.01)))  # above the block's folds
    foil_block(m, "pmai", V(-0.8, 1.8, zt + 0.15), (0.4, 0.35, 0.3), FOIL_GOLD, faces="xXyYZ", seed=15, panels=(1, 1))
    m.add("pmai-lens", "body", APER, merge([disc(V(-0.8 + dx, 1.8, zt + 0.336), (0, 0, 1), 0.05, 10) for dx in (-0.1, 0.1)]))
    patch_grid(m, "gnos", V(0.75, 2.2, zt + 0.04), (0, 0, 1), (1, 0, 0), 2, 3, 0.14, 0.1)
    # THE TOP END (+Y): MWRI-RM, a silver drum, a tripod of dark struts and the gold offset reflector looking to the Earth at a slant
    dc = V(0, BY / 2 + 0.3, 0.3)
    foil_block(m, "mwri-drum", dc, (1.1, 0.6, 0.9), FOIL_SILVER, faces="xXYzZ", seed=23, panels=(1, 1))
    m.add("mwri-ring", "body", GREY, torus(dc + V(0, 0.3, 0), (0, 1, 0), 0.42, 0.02, 20, 4))
    top = dc + V(0, 1.1, 0.4)
    tripod(m, "mwri-strut", [dc + V(-0.5, 0.3, -0.4), dc + V(0.5, 0.3, -0.4), dc + V(0, 0.3, 0.42)], top, r=0.022)
    offset_reflector(m, "mwri-reflector", top + V(0, 0.05, -0.05), unit(V(0, -0.45, 1)), 0.62, 0.15, FOIL_GOLD[0], FOIL_GOLD[1], seg=24)
    m.add("mwri-feed", "body", DARK, frustum(dc + V(0, 0.3, 0.47), dc + V(0, 0.5, 0.62), 0.07, 0.1, 10))
    # THE LOWER END (-Y): the dark end face, the adapter ring with a cross inside it (the render), thrusters at the corners
    m.add("end-plate", "body", BLACKK, box(V(0, -BY / 2 - 0.02, 0), (BX - 0.04, 0.03, BZ - 0.04)))
    adapter_ring(m, V(0, -BY / 2 - 0.03, 0), (0, -1, 0), r=0.6, depth=0.1, colour=LIGHT)
    m.add("adapter-cross", "body", DARK, merge([box(V(0, -BY / 2 - 0.06, 0), (1.05, 0.04, 0.16)), box(V(0, -BY / 2 - 0.06, 0), (0.16, 0.04, 1.05))]))
    thruster_cones(m, [V(sx * (BX / 2 - 0.15), -BY / 2, sz * (BZ / 2 - 0.15)) for sx in (-1, 1) for sz in (-1, 1)], (0, -1, 0), r=0.06, length=0.15)
    # the sky face: trackers, a whip, a dome
    tracker(m, V(0.6, -1.2, -BZ / 2 - 0.03), (0.3, 0, -1), up=(0, 1, 0))
    tracker(m, V(0.6, -0.8, -BZ / 2 - 0.03), (0, 0.3, -1), up=(1, 0, 0))
    mli_dome(m, "ttc-dome", V(-0.6, -2.2, -BZ / 2 - 0.03), (0, 0, -1), 0.08)
    m.add("whip", "body", LIGHT, rod(V(-0.8, 2.3, -BZ / 2), V(-0.8, 2.3, -BZ / 2 - 0.7), 0.012, 5))
    # THE TWO WINGS: four panels of 1.25 x 2.3 m each, on short yokes from the middle of each side, cells to +Y
    for s in (-1, 1):
        array_wing(m, s, s * BX / 2, 4, 1.25, 2.3, (10, 6), yoke=0.35, cell_col=CELL, frame_col="#3A3F48", back_col=DARK, line_col="#9AA3B2", z=0.0)
    return palette(m, {(None, FOIL_GOLD[2]): FOIL_GOLD[0], (None, FOIL_SILVER[2]): FOIL_SILVER[0], (None, FOIL_BLACK[2]): FOIL_BLACK[0], (None, TAPE): GREY,
                       (None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#3A3F48"): DARK,
                       (None, "#B9BEC6"): LIGHT, (None, "#9AA3B2"): GREY, (None, "#1A2230"): APER, (None, "#D9DBD6"): WHITE, (None, NOZ): GREY,
                       (None, "#EDEEEA"): WHITE, ("body", BLACKK): DARK, ("body", APER): DARK, ("body", FOIL_GOLD[1]): FOIL_GOLD[0], (None, FOIL_BLACK[1]): FOIL_BLACK[0]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
