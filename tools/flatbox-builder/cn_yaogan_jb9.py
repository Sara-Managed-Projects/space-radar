"""A JB-9 optical satellite (Yaogan 8, 15, 19, 22 and 27): an ILLUSTRATIVE form of SAST's 1,040 kg optical reconnaissance craft
in 1,200 km orbits, after the broadcast animation still of the type. It is NOT a picture of any of them.

Metres, the app's axes: the camera's port on the Earth face (+Z), the wings along X, the cells to +Y.

This module also holds `sast_body()`, the silver-wrapped SAST box and its wings shared with `cn_yaogan29.py`.

PUBLISHED: Yaogan 8 was "the first of a new generation of optical reconnaissance satellites", built by SAST, its optical payload by
the Changchun optics institute; 1,040 kg; two deployable solar arrays; Yaogan 15, 19, 22, 27 of the same class (Gunter's Space Page,
yaogan-8.htm); GCAT (McDowell, CC BY 4.0): maker SAST, bus JB-9, 1.5 x 1.5 m, span 5 m.
LOOKED AT ONLY: the CCTV animation still Gunter shows for Yaogan 8 (img_sat/yaogan-8__1.jpg, copyright CCTV): a box wrapped in
crinkled silver, two long wings of three panels each on short yokes, a white flat panel standing below the box. Its proportions are
an animation's and are not measured from it.
OURS (not published): the box's 1.3 x 1.3 x 1.7 m, the panels' 1.1 x 1.0 m, the white plate (drawn as the camera's sunshade and
radiator), the camera port, every antenna, tracker and thruster.
"""
import flib
from flib import *  # noqa: F401,F403
import cn_clear  # noqa: E402

FILE_ID = "yaogan-jb9-form"
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
BLACKLENS = "#0B0D10"
CELL = "#22305F"


def sast_body(m, BX, BY, BZ, panels=3, plen=1.1, pw=1.0, seed=1, wing_z=None, cells=(4, 5)):
    """The silver-wrapped SAST box, Z 0 (far face) to BZ (Earth face): edge rails, a white radiator on -Y, adapter ring and four
    thrusters below, two wings of `panels` panels on short yokes. Returns nothing."""
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_SILVER, faces="xXYz", seed=seed, cut=0.18, crinkle=0.02)
    m.add("radiator", "body", WHITE, box(V(0, -BY / 2 - 0.01, BZ / 2), (BX - 0.1, 0.02, BZ - 0.1)))
    m.add("radiator-lines", "body", GREY, merge([box(V(-BX / 2 + BX * k / 5, -BY / 2 - 0.022, BZ / 2), (0.012, 0.01, BZ - 0.12)) for k in range(1, 5)]))
    e = 0.035
    rails = [cn_clear.rail((sx * BX / 2, sy * BY / 2, BZ / 2), (e, e, BZ + e)) for sx in (-1, 1) for sy in (-1, 1)]
    rails += [cn_clear.rail((0, sy * BY / 2, z), (BX + e, e, e)) for sy in (-1, 1) for z in (0, BZ)]
    rails += [cn_clear.rail((sx * BX / 2, 0, z), (e, BY + e, e)) for sx in (-1, 1) for z in (0, BZ)]
    m.add("frame", "body", GREY, merge(rails))
    m.add("adapter", "body", GREY, frustum((0, 0, -0.005), (0, 0, -0.16), 0.5, 0.48, 28, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.16), (0, 0, -1), 0.52, 28, r_in=0.43))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), -0.01)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.09), 0.02, 0.04, 8, caps=False))
    m.add("omni", "body", WHITE, merge([rod((sx * (BX / 2 - 0.1), 0.3 * sx, -0.01), (sx * (BX / 2 - 0.1), 0.3 * sx, -0.4), 0.01, 4) for sx in (-1, 1)]))
    zw = BZ * 0.55 if wing_z is None else wing_z
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, panels, plen, pw, cells, yoke=0.35, cell_col=CELL, frame_col="#2A2D33", back_col=DARK,
                   line_col="#9AA3B2", z=zw, gap=0.04)


def build():
    m = Model(FILE_ID)
    BX, BY, BZ = 1.3, 1.3, 1.7
    sast_body(m, BX, BY, BZ, seed=9)
    blanket(m, "deck", V(0, 0, BZ + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_SILVER, seed=2, cut=0.2, crinkle=0.01, panels=(2, 2))
    # the camera's port on the Earth face: a short black collar and the lens deep in it, a white sunshade plate standing on the
    # -Y edge of the face (the still's white panel), braced
    pc = V(0, 0.1, BZ)
    m.add("port-collar", "body", GREY, frustum(pc, pc + V(0, 0, 0.12), 0.42, 0.4, 24, caps=False))
    m.add("port-baffle", "body", BLACKLENS, frustum(pc + V(0, 0, 0.12), pc + V(0, 0, 0.3), 0.38, 0.4, 24, caps=False))
    m.add("port-lens", "mirror", "#1A2230", disc(pc + V(0, 0, 0.06), (0, 0, 1), 0.36, 24))
    m.add("sunshade", "body", WHITE, box(V(0, -BY / 2 + 0.02, BZ + 0.45), (1.1, 0.03, 0.9)))
    m.add("sunshade-rim", "body", GREY, merge([box(V(sx * 0.55, -BY / 2 + 0.02, BZ + 0.45), (0.03, 0.04, 0.94)) for sx in (-1, 1)] +
                                                [box(V(0, -BY / 2 + 0.02, BZ + 0.9), (1.12, 0.04, 0.03))]))
    m.add("sunshade-brace", "body", GREY, merge([rod(V(sx * 0.5, -BY / 2 + 0.04, BZ + 0.8), V(sx * 0.5, -0.1, BZ), 0.012, 4) for sx in (-1, 1)]))
    # two star trackers on the +Y top corner, a small X-band horn on a gimbal, a GPS patch
    tracker(m, (0.45, BY / 2 - 0.1, BZ), (0.3, 0.6, 1), up=(1, 0, 0), r=0.045)
    tracker(m, (-0.45, BY / 2 - 0.1, BZ), (-0.3, 0.6, 1), up=(1, 0, 0), r=0.045)
    m.add("xband-gimbal", "body", DARK, box(V(0.5, -0.25, BZ + 0.06), (0.1, 0.1, 0.12)))
    m.add("xband-horn", "body", WHITE, frustum(V(0.5, -0.25, BZ + 0.12), V(0.5, -0.25, BZ + 0.26), 0.03, 0.07, 12, caps=False))
    m.add("gps-patch", "body", WHITE, frustum((-0.5, -0.3, BZ), (-0.5, -0.3, BZ + 0.04), 0.07, 0.06, 10))
    harness(m, [(0.45, BY / 2 - 0.15, BZ + 0.02), (0.45, 0.4, BZ + 0.02), (0.3, 0.4, BZ + 0.02)], 0.012, "#C9C6BC", clips=GREY)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#C9C6BC"): WHITE,
                       (None, "#3A3F48"): DARK, (None, "#9AA3B2"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
