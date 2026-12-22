"""EROS C3 (NORAD 54880, 2022), ImageSat International's high-resolution imaging satellite built by IAI on its OPTSAT-3000 bus, built in
models/big-6 (2026-12-22) to IAI's own clean-room photographs of an OPTSAT-3000-family craft on its OPTSAT-3000 page (Optsat-3000_3 and
_4), LOOKED AT ONLY. The photographs are of a sibling on the same bus, not of EROS C3 itself, so the row says `made: 'renders'`, and the
layout is the sibling's scaled to GCAT's size for EROS C3.

Metres, the app's axes: +Z the Earth deck (the telescope's end), +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: ImageSat and IAI: EROS C3 is a 0.3-m-class imager on the OPTSAT-3000 bus. GCAT S54880: 400 kg,
Length 2.3 m, Diameter 1.2 m, Span 3.6 m, bus 'OPTSAT-3000', shape 'Taper Cyl + 2 Pan'.
WHAT THE PHOTOGRAPHS SHOW (of the sibling): a tall body in copper-coloured blanket narrowing in steps towards its top, a domed cap and a
boom with a small antenna; an open frame of copper struts at its foot with equipment inside; a ring adapter below; on each side a wing of
three tall panels of dark cells in a row, standing in the plane of the body's axis.
WHAT IS OURS (ESTIMATED): the scale (the sibling's proportions set to GCAT's 2.3 m length, so the span is 4.7 m against GCAT's 3.6 m), the
sections, the frame's contents, the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "eros-c3"
CU, CUS = "#C8743A", "#7E431C"


def build(wings=True):
    m = Model(FILE_ID)
    # the open frame at the foot: decks, corner posts, equipment inside
    zf0, zf1 = -1.0, -0.35
    for z in (zf0, zf1):
        m.add("frame-deck", "body", "#8F97A3", lib.box((0, 0, z), (1.0, 1.0, 0.03)))
    for (x, y) in ((0.48, 0.48), (-0.48, 0.48), (0.48, -0.48), (-0.48, -0.48)):
        m.add("frame-post", "foil", CU, lib.box((x, y, (zf0 + zf1) / 2), (0.05, 0.05, zf1 - zf0 - 0.03)))
    for (x, y, sz, col) in ((0.2, 0.15, (0.35, 0.3, 0.4), "#E9EBEE"), (-0.22, 0.2, (0.25, 0.35, 0.3), "#D8B23A"), (0.0, -0.25, (0.5, 0.25, 0.45), "#B9BEC6")):
        m.add("equipment", "body", col, lib.box((x, y, zf0 + 0.015 + sz[2] / 2 + 0.004), sz))
    m.add("tank", "body", "#C3C9D0", lib.sphere((-0.25, -0.2, zf0 + 0.2), 0.16, 8, 14))
    for (x, y, z, n) in ((0.495, 0.0, -0.68, (1, 0, 0)), (-0.495, 0.0, -0.68, (-1, 0, 0))):
        m.add("frame-brace", "foil", CU, lib.rod((x, y - 0.45, zf0 + 0.03), (x, y + 0.45, zf1 - 0.03), 0.015, 5))
    # the stepped body in copper blanket, its dome and boom
    hexbody(m, 0.56, zf1 + 0.015, 0.4, col=CU, seam=CUS, cushion=0.32, seed=3, ends=(None, None))
    m.add("step", "body", "#8F97A3", lib.disc((0, 0, 0.406), (0, 0, 1), 0.66, 6, r_in=0.5))
    k0 = len(m.parts)
    hexbody(m, 0.48, 0.4, 1.0, col=CU, seam=CUS, cushion=0.3, seed=9, ends=(None, None))
    turn(m, k0, R=lib.rot("z", 30))
    m.add("lid", "foil", CU, lib.frustum((0, 0, 0.99), (0, 0, 1.14), 0.56, 0.3, 12))
    m.add("lid-port", "body", "#3A3F48", lib.disc((0, 0, 1.146), (0, 0, 1), 0.2, 12))
    m.add("lid-ring", "foil", CUS, lib.torus((0, 0, 0.995), (0, 0, 1), 0.56, 0.02, 12, 4))
    m.add("boom", "foil", CU, lib.rod((0.35, 0.25, 0.6), (0.5, 0.4, 1.3), 0.03, 6))
    m.add("boom-antenna", "body", "#3A3F48", lib.box((0.5, 0.4, 1.33), (0.16, 0.02, 0.12)))
    m.add("star-tracker", "body", "#2A2C31", lib.box((-0.45, 0.25, 0.75), (0.1, 0.1, 0.1)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((-0.5, 0.29, 0.79), (-0.58, 0.34, 0.86), 0.035, 0.055, 10, caps=False))
    # the adapter
    m.add("adapter", "body", "#C3C9D0", lib.frustum((0, 0, zf0 - 0.015), (0, 0, zf0 - 0.2), 0.32, 0.34, 24, caps=False))
    m.add("adapter-floor", "body", "#3A3F48", lib.disc((0, 0, zf0 - 0.1), (0, 0, -1), 0.31, 24))
    for (x, y) in ((0.3, -0.42), (-0.3, -0.42)):
        pod(m, (x, y, zf0 - 0.06), (0, 0, -1), w=0.07)
    whip(m, (0.0, 0.45, zf0 - 0.015), (0.0, 0.45, zf0 - 0.45), r=0.004)
    if wings:
        side_panels(m, (1.12, 1.0, 0.0), 0.56, 1.28, n=3, z=-0.25, cells=(4, 9), cell="#1E2530", frame="#8F6A3A")
        for s in (-1, 1):
            m.add("drive", "body", "#8F97A3", lib.box((s * 0.55, 0, -0.25), (0.08, 0.12, 0.12)))
    return palette(m, {**COMMON_FOLDS})
