"""Jilin-1 Gaofen-03 (Chang Guang's 40 kg push-broom imagers: JILIN-1 GAOFEN 3A and the operational 03D series): forge #174,
redrawn 22 Dec 2026.

Metres, the app's axes for a satellite: the camera's aperture on the Earth face (+Z), the wing in the X-Z plane with its cells on +Y.

PUBLISHED (Chang Guang's own pages, read 2026-12-22): GF03A launched 5 June 2019 on a CZ-11 from the Yellow Sea, a new generation of
light, low-cost optical satellites (lightweight structure, highly integrated electronics, an ultra-light high-resolution camera);
the GF03B push-broom craft (six of the nine launched 15 September 2020) better than 1 m panchromatic and 4 m multispectral over more
than 17 km from 535 km, 40 kg; the 0.75 m series of GF03D, 40 kg, swath better than 17 km (jl1.cn/EWeb product pages 677 and 744,
jl1.cn product page 4249).
READ OFF A PICTURE, LOOKED AT ONLY (Chang Guang's renditions of GF03A, GF03B, GF03C and the GF03D series on its own pages; not free,
in no file): a tall body in loose gold foil with rounded long edges; a wing of two tall panels: one lies on the body's broad face,
the other hinged out beside it on silver brackets at its top and foot, in the same plane; dark blue cells in a fine grid in a brown
frame; at the top two small round gold-collared fittings and dark boxes; a copper fitting low on the narrow side; a dark opening
under the foot.
OURS (not published): every size: the 0.45 x 0.32 x 0.85 m body, its 0.07 m rounded edges, the two 0.52 x 0.86 m panels.
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-gf03"
BX, BY, BZ = 0.45, 0.32, 0.85
CELL = "#2C3A8C"


def build():
    m = Model("jilin1-gf03")
    jilin.column(m, "body-foil", BX, BY, 0.07, -BZ / 2, BZ / 2, FOIL_GOLD, seed=41, crinkle=0.02, cap_col="#9C7A34")
    # the camera's aperture at the foot (+Z), the horns at the top (-Z), the copper fitting on -X
    m.add("aperture-ring", "body", DARK, frustum((0, -0.02, BZ / 2), (0, -0.02, BZ / 2 + 0.03), 0.13, 0.13, 20, caps=False))
    m.add("aperture", "mirror", "#1A2230", disc((0, -0.02, BZ / 2 + 0.02), (0, 0, 1), 0.12, 20))
    m.add("horns", "foil", "#D9B45A", merge([frustum((x, -0.05, -BZ / 2 - 0.02), (x, -0.05, -BZ / 2 - 0.12), 0.03, 0.045, 10) for x in (-0.08, 0.06)]))
    m.add("horn-collars", "body", "#8E6A30", merge([frustum((x, -0.05, -BZ / 2 - 0.12), (x, -0.05, -BZ / 2 - 0.15), 0.05, 0.05, 10, caps=False) for x in (-0.08, 0.06)]))
    m.add("horn-base", "body", DARK, box((-0.01, -0.05, -BZ / 2 - 0.01), (0.22, 0.1, 0.02)))
    m.add("top-boxes", "body", DARK, merge([box((x, 0.08, -BZ / 2 - 0.035), (0.08, 0.07, 0.07)) for x in (-0.12, 0.12)]))
    m.add("fitting", "body", "#B07A4A", box((-BX / 2 - 0.03, 0, 0.25), (0.05, 0.08, 0.08)))
    tracker(m, (BX / 2 - 0.08, -BY / 2 - 0.01, -BZ / 2 + 0.12), (0.2, -1, -0.4), up=(0, 0, 1), r=0.03)
    # the wing: one panel on the +Y face, the other hinged out along +X beside it
    y = BY / 2 + 0.03
    jilin.panel(m, (0.04, y, 0), (1, 0, 0), (0, 0, -1), 0.52, 0.86, (10, 17), CELL, frame_col="#5A4A32", line_col="#5A68A0")
    jilin.panel(m, (0.04 + 0.55, y, 0), (1, 0, 0), (0, 0, -1), 0.52, 0.86, (10, 17), CELL, frame_col="#5A4A32", line_col="#5A68A0")
    m.add("hinges", "body", "#C9CED4", merge([box((0.04 + 0.275, y, z), (0.06, 0.05, 0.07)) for z in (-0.4, 0.4)]))
    m.add("standoffs", "body", DARK, merge([box((x, BY / 2 + 0.01, z), (0.03, 0.02, 0.03)) for x in (-0.15, 0.15) for z in (-0.3, 0.3)]))
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
