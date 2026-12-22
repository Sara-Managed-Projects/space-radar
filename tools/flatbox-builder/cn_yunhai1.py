"""Yunhai-1 01 to 04 (SAST, launched 2016, 2019, 2022 and 2023): Chinese satellites 'for observation of atmospheric, marine and space
environment, disaster prevention and mitigation, and scientific experiments' (Gunter's Space Page). NO PICTURE OF THE CRAFT WAS
FOUND (Gunter's page carries none; no operator or maker picture was found), so this is an ILLUSTRATIVE FORM: a SAST satellite of the
published 800 kg and 2.0 x 1.5 m with two wings and the kind of sensors its published role implies. It does NOT claim to be the
craft's own shape.

Metres, the app's axes: +Z the Earth face, the wings along X, the cells to +Y.

PUBLISHED: GCAT (J. McDowell, CC BY 4.0) S41857, S44547, S53877, S58073: maker SAST, bus 'Yunhai-1', 800 kg, 2.0 m long, 1.5 m
across, 4.0 m span, 'Box + 2 Pan'; Gunter's Space Page 'Yunhai-1 01, 02, 03, 04' (SAST, 'CAST2000 bus ?', two deployable solar
arrays, 800 kg with a query, 760 x 787 km at 98.5 degrees; the role quoted above).
OURS (not published, a form): the box's 1.5 x 1.5 x 2.0 m in dark and gold blanket, the two single panels of 1.0 x 1.8 m (to the
cited 4.0 m span), a wide-field imager block and a microwave sounder drum on the Earth face (atmosphere and ocean), GNSS
occultation patch arrays looking fore and aft and a small particle-detector block (space environment), every size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_civil_kit import *  # noqa: F401,F403
import cn_clear  # noqa: E402

FILE_ID = "yunhai-1-form"


def sast_form(m, BX, BY, BZ, side_tones, top_tones, panels, plen, pw, yoke, cell_col, dish=False):
    zt = BZ / 2
    m.add("structure", "body", DARK, box(V(0, 0, 0), (BX - 0.03, BY - 0.03, BZ - 0.03)))
    blanket_box(m, "foil", V(0, 0, 0), (BX, BY, BZ), side_tones, faces="xXyYz", seed=3, cut=0.22, crinkle=0.02)
    blanket(m, "foil-earth", V(0, 0, zt + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, top_tones, seed=4, cut=0.2, crinkle=0.016)
    plate_panel(m, "radiator", V(BX * 0.1, -BY / 2 - 0.03, 0.0), (BX * 0.6, 0.03, BZ * 0.6), WHITE, GREY, ribs=5, axis=0)
    plate_panel(m, "radiator", V(-BX * 0.1, BY / 2 + 0.03, 0.0), (BX * 0.6, 0.03, BZ * 0.5), WHITE, GREY, ribs=5, axis=0)
    # the Earth face: a wide-field imager block with a dark window, a microwave sounder drum, a particle-detector block
    foil_block(m, "imager", V(-BX * 0.2, -BY * 0.15, zt + 0.2), (BX * 0.4, BY * 0.35, 0.4), FOIL_GOLD, faces="xXyY", seed=11, panels=(1, 1))
    m.add("imager-window", "body", APER, box(V(-BX * 0.2, -BY * 0.15, zt + 0.395), (BX * 0.25, BY * 0.12, 0.01)))
    m.add("sounder-drum", "body", WHITE, frustum(V(BX * 0.22, BY * 0.15, zt), V(BX * 0.22, BY * 0.15, zt + 0.3), 0.22, 0.22, 18))
    m.add("sounder-mouth", "body", APER, disc(V(BX * 0.22, BY * 0.15, zt + 0.307), (0, 0, 1), 0.17, 18))
    m.add("particle", "body", LIGHT, box(V(BX * 0.3, -BY * 0.35, zt + 0.08), (0.2, 0.2, 0.16)))
    m.add("particle-eye", "body", APER, frustum(V(BX * 0.3, -BY * 0.35, zt + 0.16), V(BX * 0.3, -BY * 0.35, zt + 0.21), 0.04, 0.05, 10, caps=False))
    if dish:
        p = V(-BX * 0.25, BY * 0.3, zt)
        m.add("dish-post", "body", GREY, frustum(p, p + V(0, 0, 0.25), 0.04, 0.04, 8))
        offset_reflector(m, "dish", p + V(0, 0, 0.25), unit(V(0.2, 0.3, 1)), 0.3, 0.08, WHITE, GREY, seg=18)
    # GNSS occultation patches fore and aft, a GNSS patch on the sky face
    patch_grid(m, "gnos-fore", V(0, BY / 2 + 0.05, zt - 0.25), (0, 1, 0), (1, 0, 0), 2, 3, 0.14, 0.1)
    patch_grid(m, "gnos-aft", V(0, -BY / 2 - 0.05, zt - 0.25), (0, -1, 0), (1, 0, 0), 2, 3, 0.14, 0.1)
    mli_dome(m, "gnss-dome", V(BX * 0.25, 0, -BZ / 2 - 0.02), (0, 0, -1), 0.07)
    tracker(m, V(-BX * 0.3, -BY * 0.3, -BZ / 2 - 0.02), (-0.3, 0, -1), up=(0, 1, 0))
    adapter_ring(m, V(0, 0, -BZ / 2 - 0.01), (0, 0, -1), r=0.45, depth=0.08)
    thruster_cones(m, [V(sx * (BX / 2 - 0.1), sy * (BY / 2 - 0.1), -BZ / 2) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.035, length=0.09)
    for s in (-1, 1):
        array_wing(m, s, s * BX / 2, panels, plen, pw, (6, 7), yoke=yoke, cell_col=cell_col, frame_col="#3A3F48", back_col=DARK, line_col="#9AA3B2", z=0.0)


FOLDS = {(None, FOIL_GOLD[2]): FOIL_GOLD[0], (None, FOIL_SILVER[2]): FOIL_SILVER[0], (None, FOIL_BLACK[2]): FOIL_BLACK[0], (None, FOIL_DARKBLUE[2]): FOIL_DARKBLUE[0],
         (None, TAPE): GREY, (None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK,
         ("mirror", "#1A2230"): APER, (None, NOZ): GREY, (None, "#9AA3B2"): GREY, (None, "#D9DBD6"): WHITE}


def build():
    m = Model(FILE_ID)
    sast_form(m, 1.5, 1.5, 2.0, FOIL_DARKBLUE, FOIL_GOLD, 1, 1.0, 1.8, 0.1, CELL)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, FOLDS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
