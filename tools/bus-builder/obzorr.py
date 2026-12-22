"""Obzor-R No. 1 (NORAD 67234, 2025), the Russian X-band radar satellite built by RKTs Progress, built in models/big-5 (2026-12-22) to two
photographs of the maker's model of the craft on Wikimedia Commons (File:Obzor-R_satellite.jpg and File:Obzor_R2.jpg, by F.Alexsandr,
CC BY 4.0), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck (the radar antenna), +X the long axis; the arrays stand on a truss beyond the -X end, their cells
facing +Y and -Y.

WHAT IS PUBLISHED, AND USED AS THE SIZE: Roscosmos and Progress: about 4 t, an X-band synthetic-aperture radar. GCAT S67234: 4 000 kg,
Length 6.0 m, Diameter 2.7 m, Span 10.0 m, bus 'Obzor', shape 'Cyl + 2 Pan'.
WHAT THE PICTURES SHOW: a long grey box with panel lines on a dark slab (the radar antenna) a little larger than its floor; a row of small
white spikes along the top edge; two tall ribbed white radiators on one side; a smaller grey box on the front end with a round grey dish,
white fittings and small thrusters; on the other end a white truss carrying two arrays, one of four long strips of dark cells in a frame,
one of a single panel of cells.
WHAT IS OURS (ESTIMATED): the sizes within GCAT's envelope, the truss's layout, the arrays' sizes and spacing, the spikes' count, the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "obzor-r"
GR, GRS = "#7E8187", "#5A5D63"


def build(wings=True):
    m = Model(FILE_ID)
    S = (3.0, 1.6, 1.4)
    sx, sy, sz = S
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (sx - 0.06, sy - 0.06, sz - 0.06)))
    panelled(m, S, "xyYz", GR, seam=GRS, tile=0.5, label="walls")
    # the radar antenna under the floor
    m.add("sar-back", "body", "#3A3F48", lib.box((0, 0, sz / 2 + 0.03), (3.3, 1.8, 0.06), faces="xXyYz"))
    el, st = flush_field((0, 0, sz / 2 + 0.06), (1, 0, 0), (0, 1, 0), 3.3, 1.8, 12, 4, margin=0.02, gap=0.012)
    m.add("sar-tiles", "body", "#2A2C31", el)
    m.add("sar-lines", "body", "#5C626C", st)
    for x in (-1.0, 0.0, 1.0):
        m.add("sar-pad", "body", "#2A2C31", lib.frustum((x, 0.4, sz / 2 + 0.06), (x, 0.4, sz / 2 + 0.11), 0.08, 0.08, 10))
    # spikes along the top edge (the zenith side)
    for k in range(14):
        x = -1.35 + k * 0.2
        m.add("spike", "body", "#E9EBEE", lib.frustum((x, sy / 2 - 0.08, -sz / 2 - 0.02), (x, sy / 2 - 0.08, -sz / 2 - 0.17), 0.022, 0.006, 6))
    m.add("spike-rail", "body", "#E9EBEE", lib.box((0, sy / 2 - 0.08, -sz / 2 - 0.02), (2.9, 0.06, 0.028)))
    # two ribbed radiators on the +Y side
    for x0 in (-0.72, 0.72):
        m.add("radiator-back", "body", "#C3C9D0", lib.box((x0, sy / 2 + 0.03, 0.0), (1.35, 0.06, 1.25), faces="xXzZY"))
        for k in range(18):
            x = x0 - 0.63 + k * 0.074
            m.add("radiator-fin", "body", "#E9EBEE", lib.box((x, sy / 2 + 0.09, 0.0), (0.03, 0.06, 1.2)))
    # the front module: a box with a round dish and fittings
    F = (0.6, 1.2, 1.1)
    cf = (sx / 2 + F[0] / 2, 0.0, 0.05)
    m.add("front-core", "body", BLACK, lib.box(cf, (F[0] - 0.06, F[1] - 0.06, F[2] - 0.06)))
    panelled(m, F, "XyYzZ", GR, seam=GRS, tile=0.4, c=cf, label="front")
    dish(m, (sx / 2 + F[0] + 0.12, 0.0, 0.0), (1, 0, 0), 0.38, 0.1, front="#B9BEC6", back="#8F97A3", seg=20, label="front-dish")
    m.add("dish-mount", "body", "#8F97A3", lib.frustum((sx / 2 + F[0], 0, 0), (sx / 2 + F[0] + 0.1, 0, 0), 0.12, 0.08, 10))
    for (y, z) in ((0.45, 0.4), (-0.45, -0.35)):
        m.add("fitting", "body", "#EEF0F2", lib.box((sx / 2 + F[0] + 0.04, y, z), (0.08, 0.18, 0.18)))
    for (y, z) in ((0.5, -0.5), (-0.5, -0.5), (0.5, 0.55), (-0.5, 0.55)):
        pod(m, (sx / 2 + 0.3, y * 1.28, z), (0, math.copysign(1, y), 0), w=0.07)
    m.add("star-tracker", "body", "#2A2C31", lib.box((1.0, -0.4, -sz / 2 - 0.06), (0.12, 0.12, 0.12)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((1.0, -0.4, -sz / 2 - 0.12), (1.0, -0.4, -sz / 2 - 0.22), 0.04, 0.07, 10, caps=False))
    whip(m, (-1.2, -0.5, -sz / 2), (-1.2, -0.5, -sz / 2 - 0.6), r=0.006)
    if wings:
        # the truss beyond the -X end, and the two arrays on it, cells facing out
        x0 = -sx / 2
        for (y, z) in ((0.6, 0.55), (-0.6, 0.55), (0.6, -0.55), (-0.6, -0.55)):
            m.add("truss", "body", "#E9EBEE", lib.rod((x0, y, z), (x0 - 1.0, y * 1.4, z), 0.025, 6))
        for (y, z, y2, z2) in ((0.6, 0.55, 0.84, -0.55), (-0.6, 0.55, -0.84, -0.55), (0.6, -0.55, -0.84, -0.55), (0.6, 0.55, -0.84, 0.55)):
            m.add("truss-brace", "body", "#E9EBEE", lib.rod((x0, y, z), (x0 - 1.0, y2, z2), 0.018, 6))
        m.add("truss-frame", "body", "#E9EBEE", lib.box((x0 - 1.0, 0, 0), (0.06, 1.74, 1.16)))
        for s in (-1, 1):
            wing(m, (x0 - 1.03, s * 0.9, 0.0), (-1, 0, 0), (0, s, 0), 1, 2.8, 2.0, cells=(14, 10) if s > 0 else (1, 4), cell="#1E2A50", frame="#C3C9D0", yoke=0.0)
    return palette(m, {**COMMON_FOLDS})
