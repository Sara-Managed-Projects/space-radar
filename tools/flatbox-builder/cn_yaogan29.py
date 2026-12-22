"""A Yaogan-29-class radar satellite (Yaogan 29 and Yaogan 33-01R, 33-02, 33-03, 33-04): an ILLUSTRATIVE form of SAST's 1,040 kg
successor to the JB-5 radar craft, after the one published illustration of the type. It is NOT a picture of any of them.

Metres, the app's axes: the radar's face on the Earth side (+Z), the wings along X, the cells to +Y.

PUBLISHED: Yaogan 29 is "likely the first of a successor series to the Yaogan-1 (JB-5) class" radar satellites, in the same orbit
but "according to published illustrations, a different design"; built by SAST; 1,040 kg; two deployable solar arrays; Yaogan 33-01R,
33-02, 33-03, 33-04 of the same type (Gunter's Space Page, yaogan-29.htm). GCAT (McDowell, CC BY 4.0): maker SAST, bus given as JB-9
(1,040 kg, 1.5 x 1.5 m, span 5 m), the same as the optical Yaogan 8 series; this file follows Gunter's split (a radar, drawn
differently) and the lead may route both together if it prefers GCAT's.
LOOKED AT ONLY: the illustration on Gunter's Space Page (img_sat/yaogan-29__1.jpg; source not stated): a box in crinkled silver
standing on a wider gold-wrapped platform, a small dish on a mast at the top, two wings of three dark panels, a folded arm under the
platform with a fitting at its end.
OURS (not published): the box's 1.2 x 1.2 x 1.3 m, the platform's 2.4 x 1.6 x 0.35 m, the radar's tiled face on the platform's Earth
side (the role is published; where the antenna sits is not), the arm, the dishes, the panels' 1.1 x 1.0 m.
"""
import flib
from flib import *  # noqa: F401,F403
from clib import dish
from cn_yaogan_jb9 import sast_body, WHITE, DARK, GREY
import cn_clear  # noqa: E402

FILE_ID = "yaogan-29-form"
TILE = "#3A3F48"
SAR = "#6E737B"


def build():
    m = Model(FILE_ID)
    BX, BY, BZ = 1.2, 1.2, 1.3
    sast_body(m, BX, BY, BZ, seed=17, wing_z=0.75)
    # THE PLATFORM on the Earth side: a wider gold-wrapped slab, its Earth face the radar's tiled field in a grey frame
    PX, PY, PT = 2.4, 1.6, 0.35
    pc = V(0, 0, BZ + PT / 2 + 0.02)
    m.add("platform-core", "body", DARK, box(pc, (PX - 0.02, PY - 0.02, PT - 0.02)))
    blanket_box(m, "platform", pc, (PX, PY, PT), FOIL_GOLD, faces="xXyYz", seed=23, cut=0.2, crinkle=0.016, panels=(2, 1))
    zf = BZ + PT + 0.02
    # the radar's face cut flush: the 12 x 4 tiles and the frame and lines round them are one face (no layer over another)
    m.add("sar-face", "body", SAR, box(V(0, 0, zf + 0.01), (PX, PY, 0.02), faces="xXyYz"))
    tl, ln, bd = flib.flush_cells(V(0, 0, zf + 0.02), (1, 0, 0), (0, 1, 0), PX, PY, (12, 4), 0.025, 0.0725)
    m.add("sar-tiles", "body", TILE, tl)
    m.add("sar-face", "body", SAR, merge([ln, bd]))
    m.add("sar-seams", "body", GREY, merge([box(V(-PX / 2 + PX * k / 3, 0, zf + 0.024), (0.03, PY, 0.006)) for k in (1, 2)]))
    # the folded arm from the platform's -Y edge, two links and an elbow, a small dish at its end (the illustration's arm)
    a0 = V(0.5, -PY / 2, BZ + PT / 2)
    a1 = a0 + V(0.0, -0.55, -0.1)
    a2 = a1 + V(-0.75, 0.0, -0.05)
    m.add("arm", "body", "#B9BEC6", merge([rod(a0, a1, 0.03, 6), rod(a1, a2, 0.03, 6)]))
    m.add("arm-joint", "body", DARK, merge([box(p, (0.09, 0.09, 0.09)) for p in (a0, a1, a2)]))
    m.add("arm-dish", "body", WHITE, dish(a2 + V(0, 0, 0.05), (0, -0.3, 1), 0.17, 0.05, seg=14))
    # the top: a small dish on a mast at the anti-Earth face's corner, two trackers, a GPS patch
    mb = V(-BX / 2 + 0.2, BY / 2 - 0.2, 0)
    m.add("mast", "body", GREY, frustum(mb, mb + V(0, 0, -0.45), 0.03, 0.025, 8))
    m.add("top-dish", "body", WHITE, dish(mb + V(0, 0, -0.47), (0, 0, -1), 0.16, 0.05, seg=14))
    m.add("top-dish-back", "body", GREY, disc(mb + V(0, 0, -0.465), (0, 0, 1), 0.15, 14))
    tracker(m, (BX / 2, -0.3, BZ - 0.15), (1, -0.3, 0.5), up=(0, 0, 1), r=0.04)
    tracker(m, (BX / 2, 0.3, BZ - 0.15), (1, 0.3, 0.5), up=(0, 0, 1), r=0.04)
    m.add("gps-patch", "body", WHITE, frustum((0.3, 0.3, -0.005), (0.3, 0.3, -0.045), 0.07, 0.06, 10))
    harness(m, [(-BX / 2 - 0.02, 0.4, 0.2), (-BX / 2 - 0.02, 0.4, BZ - 0.1), (-BX / 2 - 0.02, 0.1, BZ)], 0.012, "#C9C6BC", clips=GREY)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#C9C6BC"): WHITE,
                       (None, "#9AA3B2"): GREY, (None, "#B9BEC6"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
