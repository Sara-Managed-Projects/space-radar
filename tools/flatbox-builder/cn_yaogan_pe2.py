"""A Phoenix-Eye-2 optical satellite (Yaogan 12 and 21, the JB-10 series; Yaogan 14 and 28, the JB-11 series; Yaogan 26): an
ILLUSTRATIVE form of CAST's three-tonne optical reconnaissance craft in low (about 470 to 490 km) orbits. It is NOT a picture of
any of them.

Metres, the app's axes: the telescope's mouth toward the Earth (+Z), the wings along X, the cells to +Y.

PUBLISHED: Yaogan 5, 12, 21 are the JB-10 series, optical, built by CAST on the "Phoenix-Eye-2 bus", 2,700 to 3,000 kg, two
deployable solar arrays (Gunter's Space Page, yaogan-5.htm); Yaogan 14 and 28 are the JB-11 series, optical, CAST, "Phoenix-Eye-2
bus", about 3,000 kg (yaogan-14.htm); Yaogan 26, "likely an optical reconnaissance satellite" in the same orbit as the Yaogan 5
series, about 3,000 kg, two arrays (yaogan-26.htm, no bus named). GCAT (McDowell, CC BY 4.0): maker CAST, buses JB-10, JB-11 and
"JB-13?" (Yaogan 26), 2,700 to 3,000 kg, 2.0 x 2.0 m, span 8 m. Yaogan 26 takes this form as a three-tonne CAST optical craft of the
same orbit class; no source names its bus.
LOOKED AT ONLY: the CCTV animation stills Gunter shows for Yaogan 5, 14 and 26 (img_sat/yaogan-5__1.jpg, yaogan-14__1.jpg,
yaogan-26__2.jpg, copyright CCTV): a large box in gold blanket, two wings of three panels, a dish on a bracket at one side (14),
white cylinders at the base (5), a long pale telescope barrel out of the body (26). Animations, not measured.
OURS (not published): the body's 2.0 x 1.8 x 2.4 m, the telescope barrel's 1.1 m width and 1.0 m stand-out, the panels' 1.4 x 1.7
m, the dish, the tanks, trackers and thrusters.
"""
import flib
from flib import *  # noqa: F401,F403
from clib import dish
import cn_clear  # noqa: E402

FILE_ID = "yaogan-phoenix-eye-2-form"
BX, BY, BZ = 2.0, 1.8, 2.4
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
BLACKLENS = "#0B0D10"
CELL = "#22356E"


def build():
    m = Model(FILE_ID)
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_GOLD, faces="xXyYz", seed=12, cut=0.24, crinkle=0.012)
    e = 0.07
    rails = [cn_clear.rail((sx * BX / 2, sy * BY / 2, BZ / 2), (e, e, BZ + e)) for sx in (-1, 1) for sy in (-1, 1)]
    rails += [cn_clear.rail((0, sy * BY / 2, z), (BX + e, e, e)) for sy in (-1, 1) for z in (0, BZ, BZ * 0.42)]
    rails += [cn_clear.rail((sx * BX / 2, 0, z), (e, BY + e, e)) for sx in (-1, 1) for z in (0, BZ, BZ * 0.42)]
    m.add("frame", "body", GREY, merge(rails))
    # white radiators on +-Y of the upper (payload) module
    for s in (-1, 1):
        y = s * (BY / 2 + 0.03)
        m.add("radiator", "body", WHITE, box((0, y, BZ * 0.72), (BX * 0.7, 0.015, BZ * 0.4)))
        m.add("radiator-lines", "body", GREY, merge([box((-BX * 0.35 + BX * 0.7 * k / 5, y + s * 0.01, BZ * 0.72), (0.014, 0.01, BZ * 0.4 - 0.02)) for k in range(1, 5)]))
    # THE TELESCOPE: a silver-wrapped barrel standing out of the Earth face, a black sunshade with a slanted cut, a collar
    top = BZ
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_SILVER, seed=6, cut=0.25, crinkle=0.01, panels=(2, 2))
    tb = V(-0.2, 0.0, top)
    m.add("tel-collar", "body", GREY, frustum(tb, tb + V(0, 0, 0.15), 0.66, 0.6, 28))
    m.add("tel-barrel", "foil", FOIL_SILVER[0], frustum(tb + V(0, 0, 0.15), tb + V(0, 0, 0.85), 0.55, 0.55, 28, caps=False))
    m.add("tel-bands", "body", GREY, merge([torus(tb + V(0, 0, z), (0, 0, 1), 0.555, 0.015, 28, 4) for z in (0.4, 0.65)]))
    m.add("tel-shade", "body", BLACKLENS, frustum(tb + V(0, 0, 0.85), tb + V(0, 0.08, 1.05), 0.55, 0.56, 28, caps=False))
    m.add("tel-mirror", "mirror", "#1A2230", disc(tb + V(0, 0, 0.6), (0, 0, 1), 0.5, 28))
    # beside it a white box (the second camera) and two trackers
    blanket_box(m, "cam2", V(0.7, -0.45, top + 0.25), (0.45, 0.5, 0.5), FOIL_GOLD, faces="xXyYZ", seed=15, cut=0.14, crinkle=0.016, panels=(1, 1))
    m.add("cam2-core", "body", DARK, box(V(0.7, -0.45, top + 0.25), (0.43, 0.48, 0.48)))
    m.add("cam2-port", "body", BLACKLENS, box(V(0.7, -0.45, top + 0.515), (0.2, 0.2, 0.01)))
    tracker(m, (0.75, 0.55, top), (0.3, 0.5, 1), up=(1, 0, 0), r=0.05)
    tracker(m, (0.45, 0.7, top), (-0.2, 0.6, 1), up=(1, 0, 0), r=0.05)
    # THE DISH on a bracket out of the -X, -Y edge (the still of Yaogan 14)
    db = V(-BX / 2, -BY / 2 + 0.3, BZ * 0.85)
    m.add("dish-bracket", "body", GREY, merge([rod(db, db + V(-0.45, -0.1, 0.2), 0.03, 6), rod(db + V(0, 0, -0.3), db + V(-0.45, -0.1, 0.2), 0.02, 5)]))
    gimbal_dish(m, "dish", db + V(-0.45, -0.1, 0.2), (-0.3, -0.2, 1), 0.3, 0.09, arm=0.15, seg=18)
    # THE FAR END (-Z): the propulsion bay's two white tanks under the adapter (the still of Yaogan 5), thrusters, adapter ring
    m.add("adapter", "body", GREY, frustum((0, 0, -0.005), (0, 0, -0.2), 0.65, 0.62, 32, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.2), (0, 0, -1), 0.68, 32, r_in=0.56))
    for x in (-0.25, 0.25):
        m.add("tank", "body", WHITE, frustum((x, 0, -0.005), (x, 0, -0.45), 0.2, 0.2, 14))
        m.add("tank-dome", "body", WHITE, frustum((x, 0, -0.45), (x, 0, -0.55), 0.2, 0.08, 14))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.15), sy * (BY / 2 - 0.15), -0.01)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.12), 0.025, 0.055, 8, caps=False))
    m.add("omni", "body", WHITE, merge([rod((sx * (BX / 2 - 0.15), -sx * 0.5, -0.01), (sx * (BX / 2 - 0.15), -sx * 0.5, -0.5), 0.012, 4) for sx in (-1, 1)]))
    harness(m, [(BX / 2 + 0.02, 0.6, BZ * 0.3), (BX / 2 + 0.02, 0.6, BZ - 0.1), (BX / 2 - 0.2, 0.6, BZ + 0.02)], 0.016, "#C9C6BC", clips=GREY)
    # THE WINGS: three panels each on A-frame yokes from the lower module's mid-height
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 3, 1.4, 1.7, (6, 5), yoke=0.6, cell_col=CELL, frame_col="#2A2D33", back_col=DARK,
                   line_col="#9AA3B2", z=BZ * 0.4, gap=0.04)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#C9C6BC"): WHITE,
                       (None, "#9AA3B2"): GREY, (None, "#B9BEC6"): GREY, (None, "#3A3F48"): DARK, (None, "#C9CED6"): WHITE,
                       (None, "#E9EBEE"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
