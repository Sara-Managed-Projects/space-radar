"""Fengyun-3F and Fengyun-3H (SAST for CMA and NSMC, launched 2023 and 2025): the later morning and afternoon craft of the FY-3 polar
weather series, the same SAST bus as FY-3A to 3D but dressed in gold and carrying the newer instruments (MERSI-3, HIRAS-II, MWTS-3,
MWHS-II, MWRI-2 and, on 3F, the ozone suite OMS; on 3H the GAS-2 and WAI-2).

Metres, the app's axes: +Z the Earth face (the instrument deck), the body's 4.4 m along Y, the one wing along +X, the cells to +Y.

PUBLISHED: eoPortal 'FY-3' (body 4.4 x 2.0 x 2.0 m, flight size 4.46 x 10 x 3.79 m, ONE solar array of 22.464 m2, the MWRI's offset
reflector 0.977 x 0.897 m on a drum); GCAT (J. McDowell, CC BY 4.0) S57490 and S65815: SAST, bus FY-3, 2450 kg, 4.4 m long, 2.0 m
across, 10 m span; NSMC's satellite pages for FY-3F and FY-3H: the instrument lists.
READ OFF PICTURES, LOOKED AT ONLY (copyright NSMC/CMA): NSMC's photograph of FY-3F standing in the clean room (gold-wrapped upper
payload module with boxes and white radiator plates stepped out of it, a white and silver lower module, the MWRI reflector on its
tripod of dark struts set beside it), NSMC's render of FY-3F and of FY-3H (the long box upright, gold boxes stepping out of one long
face and out to the side opposite the wing, the white MWRI reflector above the top end, the lower module white with round grey covers
and cone thrusters at its corners, one wing of four panels on a triangular truss) and NSMC's render of FY-3D (the same layout).
OURS (not published): every instrument's size and place, the lower module's 1.4 m, the drum's and tripod's sizes and the reflector's
tilt, the truss, the blanket tones, thrusters, trackers, patch antennas.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_civil_kit import *  # noqa: F401,F403

FILE_ID = "fengyun-3fh"
BX, BY, BZ = 2.0, 4.4, 2.0
YS = -BY / 2 + 1.4        # the top of the lower (service) module


def build():
    m = Model(FILE_ID)
    zt = BZ / 2
    # THE BODY: the payload module (YS..+BY/2) in gold, the service module (-BY/2..YS) in white and silver
    ly = BY / 2 - YS
    pc = V(0, (YS + BY / 2) / 2, 0)
    m.add("structure", "body", DARK, box(V(0, 0, 0), (BX - 0.07, BY - 0.07, BZ - 0.07)))  # 35 mm inside the blanket
    blanket_box(m, "payload-foil", pc, (BX, ly, BZ), FOIL_GOLD, faces="xXYzZ", seed=5, cut=0.24, crinkle=0.024)
    sy = 1.4
    sc = V(0, -BY / 2 + sy / 2, 0)
    blanket_box(m, "service-foil", sc, (BX, sy, BZ), FOIL_SILVER, faces="xXz", seed=9, cut=0.24, crinkle=0.02)
    m.add("service-plate", "body", WHITE, box(sc + V(0, 0, zt + 0.015), (BX - 0.06, sy - 0.06, 0.03)))
    m.add("service-end", "body", WHITE, box(V(0, -BY / 2 - 0.015, 0), (BX - 0.06, 0.03, BZ - 0.06)))
    m.add("service-cover", "body", LIGHT, merge([disc(sc + V(x, y, zt + 0.037), (0, 0, 1), 0.17, 16) for (x, y) in ((-0.55, 0.3), (0.5, 0.3), (-0.55, -0.35))]))
    m.add("service-cover-hub", "body", GREY, merge([frustum(sc + V(x, y, zt + 0.037), sc + V(x, y, zt + 0.08), 0.05, 0.04, 10) for (x, y) in ((-0.55, 0.3), (0.5, 0.3), (-0.55, -0.35))]))
    m.add("service-hatch", "body", LIGHT, box(sc + V(0.05, -0.2, zt + 0.035), (0.6, 0.35, 0.02)))
    m.add("belt", "body", GREY, box(V(0, YS, 0), (BX + 0.1, 0.05, BZ + 0.1)))  # proud of the folds
    # cone thrusters at the corners of the lower end, two along -Y and two out to the sides
    thruster_cones(m, [V(sx * 0.82, -BY / 2, sz * 0.82) for sx in (-1, 1) for sz in (-1, 1)], (0, -1, 0), r=0.06, length=0.16)
    thruster_cones(m, [V(sx * BX / 2, -BY / 2 + 0.15, zt - 0.1) for sx in (-1, 1)], (0, 0, 1), r=0.05, length=0.12)
    adapter_ring(m, V(0, -BY / 2 - 0.03, 0), (0, -1, 0), r=0.55, depth=0.1)

    # THE EARTH FACE of the payload module (read off the renders and the photograph; sizes OURS)
    # MERSI-3: a gold box with its dark aperture and a gold shade plate stepping out past -X
    foil_block(m, "mersi", V(-0.35, YS + 0.55, zt + 0.32), (1.1, 0.8, 0.64), FOIL_GOLD, faces="xXyYZ", seed=21)
    foil_block(m, "mersi-shade", V(-BX / 2 - 0.25, YS + 0.55, zt + 0.1), (0.6, 0.85, 0.2), FOIL_GOLD, faces="xyYZz", seed=23, panels=(1, 1))
    m.add("mersi-aperture", "body", APER, box(V(-0.35, YS + 0.55, zt + 0.68), (0.42, 0.3, 0.01)))  # above the block's folds
    m.add("mersi-hood", "body", DARK, merge([box(V(-0.35 + s * 0.22, YS + 0.55, zt + 0.7), (0.02, 0.34, 0.12)) for s in (-1, 1)]))
    # HIRAS-II: the larger gold box higher up, its cooler shield plate stepping out past -X, a white radiator on it
    foil_block(m, "hiras", V(-0.3, YS + 1.55, zt + 0.3), (1.2, 0.95, 0.6), FOIL_GOLD, faces="xXyYZ", seed=31)
    foil_block(m, "hiras-shield", V(-BX / 2 - 0.3, YS + 1.55, zt + 0.25), (0.7, 1.0, 0.25), FOIL_GOLD, faces="xyYZz", seed=33, panels=(1, 1))
    plate_panel(m, "radiator", V(-0.3, YS + 1.55, zt + 0.62), (0.7, 0.55, 0.03), WHITE, GREY, ribs=5, axis=0)
    m.add("hiras-port", "body", APER, frustum(V(0.15, YS + 1.15, zt + 0.3), V(0.15, YS + 1.06, zt + 0.3), 0.1, 0.12, 14, caps=True))
    # MWTS-3 and MWHS-II: boxes with round scanning drums (dark mouths) on the +X half
    foil_block(m, "mwts", V(0.55, YS + 0.5, zt + 0.25), (0.7, 0.7, 0.5), FOIL_GOLD, faces="xXyYZ", seed=41)
    m.add("mwts-drum", "body", WHITE, frustum(V(0.92, YS + 0.5, zt + 0.25), V(1.12, YS + 0.5, zt + 0.25), 0.2, 0.2, 18))
    m.add("mwts-mouth", "body", APER, disc(V(1.126, YS + 0.5, zt + 0.25), (1, 0, 0), 0.15, 18))
    foil_block(m, "mwhs", V(0.55, YS + 1.35, zt + 0.22), (0.7, 0.6, 0.44), FOIL_GOLD, faces="xXyYZ", seed=43)
    m.add("mwhs-drum", "body", WHITE, merge([frustum(V(0.55 + dx, YS + 1.35, zt + 0.44), V(0.55 + dx, YS + 1.35, zt + 0.6), 0.13, 0.13, 16) for dx in (-0.17, 0.17)]))
    m.add("mwhs-mouth", "body", APER, merge([disc(V(0.55 + dx, YS + 1.35, zt + 0.606), (0, 0, 1), 0.1, 16) for dx in (-0.17, 0.17)]))
    # the ozone or gas sounder box and the small sensors between: OMS-N / GAS-2, an ionospheric photometer, a radiation sensor
    foil_block(m, "oms", V(0.45, YS + 2.3, zt + 0.18), (0.6, 0.45, 0.36), FOIL_GOLD, faces="xXyYZ", seed=51, panels=(1, 1))
    m.add("oms-slit", "body", APER, box(V(0.45, YS + 2.3, zt + 0.395), (0.3, 0.06, 0.01)))  # above the block's folds
    foil_block(m, "erm", V(-0.55, YS + 2.4, zt + 0.15), (0.45, 0.4, 0.3), FOIL_GOLD, faces="xXyYZ", seed=53, panels=(1, 1))
    m.add("erm-eye", "body", APER, frustum(V(-0.55, YS + 2.4, zt + 0.3), V(-0.55, YS + 2.4, zt + 0.38), 0.08, 0.1, 12, caps=False))
    m.add("ipm", "body", LIGHT, merge([box(V(x, YS + 0.05, zt + 0.08), (0.22, 0.18, 0.16)) for x in (0.2, 0.55)]))
    # a white radiator panel standing on the -X face of the payload module, with two round ports (the photograph)
    plate_panel(m, "side-radiator", V(-BX / 2 - 0.04, YS + 1.0, -0.3), (0.03, 1.1, 0.9), WHITE, GREY)
    m.add("side-port", "body", GREY, merge([disc(V(-BX / 2 - 0.06, YS + 1.0 + dy, -0.3), (-1, 0, 0), 0.09, 12) for dy in (-0.25, 0.25)]))
    # THE TOP END (+Y): the MWRI-2 drum, its tripod of dark struts and the white offset reflector looking down to the Earth at a slant
    dc = V(0, BY / 2 + 0.3, 0.25)
    foil_block(m, "mwri-drum", dc, (1.0, 0.6, 0.8), FOIL_SILVER, faces="xXYzZ", seed=61, panels=(1, 1))
    m.add("mwri-ring", "body", GREY, torus(dc + V(0, 0.3, 0), (0, 1, 0), 0.38, 0.02, 20, 4))
    top = dc + V(0, 0.95, 0.35)
    tripod(m, "mwri-strut", [dc + V(-0.45, 0.3, -0.35), dc + V(0.45, 0.3, -0.35), dc + V(0, 0.3, 0.38)], top, r=0.02)
    ax = unit(V(0, -0.45, 1))
    offset_reflector(m, "mwri-reflector", top + V(0, 0.05, -0.05), ax, 0.49, 0.12, WHITE, LIGHT, seg=24)
    m.add("mwri-feed", "body", DARK, frustum(dc + V(0, 0.3, 0.42), dc + V(0, 0.45, 0.55), 0.06, 0.09, 10))
    # THE SKY FACE (-Z): the GNSS occultation sounder's patches, the S-band whip, star trackers
    patch_grid(m, "gnos", V(0.4, 0.9, -BZ / 2 - 0.04), (0, 0, -1), (1, 0, 0), 2, 3, 0.14, 0.1)
    patch_grid(m, "gnos-aft", V(0, BY / 2 + 0.02, -0.65), (0, 1, 0), (1, 0, 0), 2, 3, 0.13, 0.09)
    m.add("whip", "body", LIGHT, rod(V(-0.6, -1.5, -BZ / 2), V(-0.6, -1.5, -BZ / 2 - 0.8), 0.012, 5))
    mli_dome(m, "ttc-dome", V(0.6, -1.6, -BZ / 2 - 0.04), (0, 0, -1), 0.07)
    tracker(m, V(BX / 2 - 0.3, YS + 0.2, -BZ / 2 - 0.04), (0.4, 0, -1), up=(0, 1, 0))
    tracker(m, V(BX / 2 - 0.3, YS + 0.6, -BZ / 2 - 0.04), (0.2, 0.4, -1), up=(1, 0, 0))
    harness(m, [(BX / 2 + 0.02, -0.8, 0.6), (BX / 2 + 0.02, 0.6, 0.6), (BX / 2 + 0.02, 0.6, -0.4)], 0.015, "#C9C6BC")
    # THE ONE WING: from +X on a triangular truss, four panels of 1.7 x 3.31 m (the cited 22.464 m2), cells to +Y
    x0 = BX / 2
    m.add("wing-boom", "body", DARK, rod(V(x0, 0.2, 0), V(x0 + 0.8, 0, 0), 0.04, 8))
    m.add("wing-strut", "body", DARK, merge([rod(V(x0, 0.2 + dy, 0), V(x0 + 0.8, 0, s * 1.5), 0.025, 6) for (dy, s) in ((-0.6, -1), (0.6, 1))]))
    array_wing(m, 1, x0 + 0.6, 4, 1.7, 3.31, (14, 7), yoke=0.0, cell_col=CELL, frame_col="#3A3F48", back_col=DARK, line_col="#9AA3B2", z=0.0)
    return palette(m, {(None, FOIL_GOLD[2]): FOIL_GOLD[0], (None, FOIL_SILVER[2]): FOIL_SILVER[0], (None, TAPE): GREY, (None, "#9AA1AB"): GREY,
                       (None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#3A3F48"): DARK, (None, "#C9C6BC"): WHITE,
                       (None, "#B9BEC6"): LIGHT, (None, "#9AA3B2"): GREY, (None, "#1A2230"): APER, (None, "#D9DBD6"): WHITE, (None, NOZ): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
