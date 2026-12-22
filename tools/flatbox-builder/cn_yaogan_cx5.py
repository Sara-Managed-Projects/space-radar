"""A CX-5 satellite (the Yaogan 30 triplets, 30-02 to 30-11 here): an ILLUSTRATIVE form of the Chinese Academy of Sciences'
small satellites flown three to a plane at 35 degrees, after the broadcast animation of the type. It is NOT a picture of any of them.

Metres, the app's axes: the receiving antennas on the Earth face (+Z), the wings along X, the cells to +Y.

PUBLISHED: the Yaogan 30 triplets, "also known as CX 5 by the manufacturer", built by the Chinese Academy of Sciences' small
satellite centre, spaced 120 degrees in each plane; purpose not confirmed, news reports hint at signals intelligence (detecting ships
by their radio emissions); two deployable solar arrays (Gunter's Space Page, yaogan-30-01.htm). GCAT (McDowell, CC BY 4.0): maker
SECM (the Shanghai Engineering Center for Microsatellites, the same centre), bus not given.
LOOKED AT ONLY: the CCTV animation still Gunter shows (img_sat/yaogan-30-01__1.jpg, copyright CCTV): a white box body with thin rods
standing out from its corners. Not detailed enough to measure.
OURS (not published): the body's 0.9 x 0.8 x 1.0 m, the white paint and black blanket split, the four corner whips, the patch
array, the wings' two 0.7 x 0.6 m panels each, the trackers, thrusters and adapter.
"""
import flib
from flib import *  # noqa: F401,F403
import cn_clear  # noqa: E402

FILE_ID = "yaogan-cx5-form"
BX, BY, BZ = 0.9, 0.8, 1.0
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
CELL = "#22305F"


def build():
    m = Model(FILE_ID)
    bc = V(0, 0, BZ / 2)
    # the white painted panels on +-X and +-Y, framed, black blanket on the far face
    m.add("structure", "body", WHITE, box(bc, (BX, BY, BZ)))
    blanket(m, "blanket", V(0, 0, -0.012), (0, 1, 0), (1, 0, 0), BY, BX, FOIL_BLACK, seed=3, cut=0.2, crinkle=0.01, panels=(1, 1))
    e = 0.03
    rails = [cn_clear.rail((sx * BX / 2, sy * BY / 2, BZ / 2), (e, e, BZ + e)) for sx in (-1, 1) for sy in (-1, 1)]
    rails += [cn_clear.rail((0, sy * BY / 2, z), (BX + e, e, e)) for sy in (-1, 1) for z in (0, BZ)]
    rails += [cn_clear.rail((sx * BX / 2, 0, z), (e, BY + e, e)) for sx in (-1, 1) for z in (0, BZ)]
    m.add("frame", "body", GREY, merge(rails))
    m.add("panel-seams", "body", GREY, merge([box((0, s * (BY / 2 + 0.004), BZ * k / 3), (BX, 0.008, 0.012)) for s in (-1, 1) for k in (1, 2)]))
    blanket(m, "side-blanket", V(0, -BY / 2 - 0.012, BZ * 0.5), (1, 0, 0), (0, 0, 1), BX * 0.55, BZ * 0.3, FOIL_BLACK, seed=7, cut=0.15, crinkle=0.008, panels=(1, 1))
    # THE EARTH FACE: a black deck, a 3 x 3 field of square patch receivers, a helix, four whips out from the corners
    top = BZ
    m.add("deck", "body", DARK, box((0, 0, top + 0.01), (BX, BY, 0.02)))
    m.add("patches", "body", "#C9CDD2", merge([box((-0.2 + 0.15 * i, -0.15 + 0.15 * j, top + 0.03), (0.11, 0.11, 0.02)) for i in range(3) for j in range(3)]))
    helix(m, (0.3, 0.25, top + 0.02), (0, 0, 1), 0.25, 0.03, label="helix", bands=2, seg=8)
    whips, bases = [], []
    for sx in (-1, 1):
        for sy in (-1, 1):
            b = V(sx * BX / 2, sy * BY / 2, top - 0.05)
            d = unit(V(sx * 0.6, sy * 0.6, 0.55))
            whips.append(rod(b, b + d * 0.6, 0.007, 4))
            bases.append(box(b, (0.05, 0.05, 0.05)))
    m.add("whips", "body", "#D7DBDF", merge(whips))
    m.add("whip-bases", "body", DARK, merge(bases))
    # the far face: adapter ring and thrusters; two trackers; a downlink horn
    m.add("adapter", "body", GREY, frustum((0, 0, -0.02), (0, 0, -0.12), 0.3, 0.29, 20, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.12), (0, 0, -1), 0.32, 20, r_in=0.25))
    for sx in (-1, 1):
        p = V(sx * (BX / 2 - 0.1), 0.25, -0.02)
        m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.06), 0.012, 0.025, 6, caps=False))
    tracker(m, (BX / 2, -0.2, BZ - 0.15), (1, -0.4, 0.6), up=(0, 0, 1), r=0.03)
    m.add("downlink-horn", "body", WHITE, frustum((-0.3, -0.25, top + 0.02), (-0.3, -0.25, top + 0.14), 0.03, 0.06, 10, caps=False))
    # THE WINGS: two panels each side on short yokes
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 2, 0.7, 0.6, (3, 3), yoke=0.2, cell_col=CELL, frame_col="#2A2D33", back_col=DARK,
                   line_col="#9AA3B2", z=BZ * 0.55, gap=0.03)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#9AA3B2"): GREY, (None, "#D9DBD6"): WHITE, (None, "#8E8A80"): GREY, (None, "#B9BEC6"): GREY, (None, "#1A2230"): CELL,
                       (None, "#D7DBDF"): "#C9CDD2"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
