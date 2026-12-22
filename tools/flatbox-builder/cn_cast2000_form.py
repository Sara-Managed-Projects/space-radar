"""A CAST2000 satellite: an ILLUSTRATIVE form of CAST's small-satellite platform, for the CAST2000 craft that no picture shows
(Yaogan 2, 4, 7, 11, 24 and 30-01, the JB-6 optical series; Shijian 11-01 to 11-08; Tianhui 6A, 6B and Tianhui 7). It is NOT a
picture of any of them: it is the platform's known look with a generic Earth-observation deck.

Metres, the app's axes: the Earth deck on +Z, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0) gives the bus as "CAST-2000" (Yaogan 4, 7) or "CAST-2000?" (Yaogan 2, 11, 24, 30-01, every
Shijian 11, Tianhui 6 and 7), the makers DFH Satellite Co. (DFHZ) or CAST, 300 to 1,000 kg; Gunter's Space Page: Yaogan 2, 4, 7, 11,
24, 30 are the JB-6 series, "CAST2000 bus ?", 700 to 800 kg, two deployable solar arrays (yaogan-2.htm); Shijian 11 by DFH Satellite
Co., two deployable solar arrays, purpose undisclosed (sj-11.htm); Tianhui 6 and 7 built by DFH Satellite Co. (tianhui-6.htm,
tianhui-7.htm).
THE PLATFORM'S LOOK (from craft that are shown, looked at only): CAST's photograph of the Tianhui-1 display model (Gunter, th-1a__1.jpg)
and the operator's pictures of Gaofen-1 (eoPortal; this project's gaofen-1 build): a near-cubic gold-wrapped body with grey edge
rails, a dark adapter cylinder on the far face, two wings of three panels on A-frame yokes from mid-height. The CCTV stills Gunter
shows for Yaogan 11 and Shijian 11 (gold bodies, wings of several panels) are not detailed enough to draw from and are not drawn.
OURS (not published): everything on the deck (one camera barrel, a small payload box, an X-band dish on a mast, star trackers) is a
generic Earth-observation fit, the platform's size is Tianhui-1's (1.5 x 1.4 x 1.3 m).
"""
import flib
from flib import *  # noqa: F401,F403
from clib import dish
from cn_tianhui1 import cast2000_bus, WHITE, DARK, GREY, BLACKLENS
import cn_clear  # noqa: E402

FILE_ID = "cast2000-form"


def build():
    m = Model(FILE_ID)
    BX, BY, BZ = 1.5, 1.4, 1.3
    top = cast2000_bus(m, BX, BY, BZ, foil=FOIL_GOLD, seed=21, cells=(4, 4))
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_SILVER, seed=8, cut=0.25, crinkle=0.008, panels=(2, 1))
    # the camera: a silver-wrapped barrel standing on the deck, a black sunshade cut at a slant, a collar where it meets the deck
    cb = V(-0.25, -0.1, top)
    m.add("camera-collar", "body", GREY, frustum(cb, cb + V(0, 0, 0.12), 0.36, 0.34, 20))
    m.add("camera-barrel", "foil", FOIL_SILVER[0], frustum(cb + V(0, 0, 0.12), cb + V(0, 0, 0.75), 0.3, 0.3, 20, caps=False))
    m.add("camera-bands", "body", GREY, merge([torus(cb + V(0, 0, z), (0, 0, 1), 0.305, 0.012, 20, 4) for z in (0.3, 0.55)]))
    m.add("camera-shade", "body", BLACKLENS, frustum(cb + V(0, 0, 0.75), cb + V(0, 0.04, 0.95), 0.3, 0.31, 20, caps=False))
    m.add("camera-lens", "mirror", "#1A2230", disc(cb + V(0, 0, 0.6), (0, 0, 1), 0.27, 20))
    # a small payload box (the data-handling and the second sensor), gold, with a dark port
    pb = V(0.4, 0.35, top + 0.16)
    blanket_box(m, "payload", pb, (0.45, 0.4, 0.32), FOIL_GOLD, faces="xXyYZ", seed=31, cut=0.14, crinkle=0.012, panels=(1, 1))
    m.add("payload-core", "body", DARK, box(pb, (0.43, 0.38, 0.3)))
    m.add("payload-port", "body", BLACKLENS, box(pb + V(0, 0, 0.175), (0.18, 0.14, 0.01)))
    # the X-band dish on a short mast at the +X, -Y corner (Gaofen-1's layout)
    mb = V(BX / 2 - 0.2, -BY / 2 + 0.2, top)
    m.add("dish-mast", "body", GREY, frustum(mb, mb + V(0, 0, 0.35), 0.04, 0.035, 8))
    m.add("dish-gimbal", "body", DARK, box(mb + V(0, 0, 0.38), (0.09, 0.09, 0.08)))
    ax = unit(V(0.3, -0.3, 1))
    m.add("dish", "body", WHITE, dish(mb + V(0, 0, 0.42), ax, 0.2, 0.06, seg=16))
    m.add("dish-feed", "body", GREY, rod(mb + V(0, 0, 0.42), mb + V(0, 0, 0.42) + ax * 0.16, 0.01, 4))
    tracker(m, (0.35, -0.3, top), (0.3, -0.5, 1), up=(1, 0, 0), r=0.04)
    tracker(m, (-0.6, 0.55, top), (-0.4, 0.4, 1), up=(1, 0, 0), r=0.04)
    m.add("gps-patch", "body", WHITE, frustum((0.65, 0.6, top), (0.65, 0.6, top + 0.04), 0.07, 0.06, 10))
    harness(m, [(-0.1, 0.35, top + 0.02), (0.15, 0.35, top + 0.02), (0.15, 0.1, top + 0.02)], 0.012, "#C9C6BC", clips=GREY)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#B9BEC6"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#3A3F48"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
