"""MDA's CHORUS-C (NORAD 101577, 2026), the C-band radar satellite of the CHORUS constellation, built on RADARSAT heritage, drawn in models/named-1
(2026-12-23) to MDA's two renderings of it on its CHORUS page (all rights reserved, LOOKED AT ONLY), made 'renders'.

Metres, the app's axes: +Z the Earth deck, +X the wing and antenna axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S101577: 2 200 kg, Length 5.0 m, Diameter 1.4 m, Span 13.5 m, bus 'Radarsat', shape 'Box + 3 Pan'.
WHAT THE RENDERINGS SHOW: a tall square bus in gold-yellow blanket standing on a long, flat radar antenna, with a white radiator in the shape of a key on
one wall; two wings of three panels each, raised in a shallow V from the bus's upper half; a triangular truss along the antenna's back and two
pairs of struts from the bus to the antenna's ends.
WHAT IS OURS (ESTIMATED): the antenna's length (7.0 m) and width (1.4 m), the bus height (3.4 m), the wings' 20 degree rise and panel sizes inside
GCAT's span, the tiles, the deck parts and every small part's size.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402

FILE_ID = "chorus-c"
YEL = "#D7B23C"
YEL_SEAM = "#8E7426"


def build(wings=True):
    m = Model(FILE_ID)
    S = (1.4, 1.2, 3.4)
    zc = -0.1                                     # the bus's centre: its Earth end at +1.6, its far end at -1.8
    m.add("core", "body", BLACK, lib.box((0, 0, zc), (1.34, 1.14, 3.34)))
    quilt(m, S, "xXyY", YEL, YEL_SEAM, cushion=0.45, crinkle=0.014, seed=21, c=(0, 0, zc), label="mli")
    # the key-shaped white radiator on the -Y wall (a round head and a long stem), flush tiles 6 mm proud
    yr = -0.6 - 0.006
    el, st = flush_field((0, yr, zc - 0.9), (1, 0, 0), (0, 0, 1), 0.7, 0.5, 2, 1, margin=0.02, gap=0.012)
    m.add("radiator", "body", WHITE, el)
    m.add("radiator-frame", "body", "#9AA1AC", st)
    el, st = flush_field((0, yr, zc + 0.15), (1, 0, 0), (0, 0, 1), 0.24, 1.5, 1, 4, margin=0.02, gap=0.012)
    m.add("radiator", "body", WHITE, el)
    m.add("radiator-frame", "body", "#9AA1AC", st)
    for (x, z) in ((0.42, 0.9), (-0.45, 0.6)):
        m.add("wall-box", "body", "#9AA1AC", lib.box((x, -0.64, z), (0.2, 0.07, 0.22)))
    # the far deck: a white plate, a TT&C antenna, two star trackers, a GPS patch
    zf = zc - 1.7
    m.add("far-deck", "body", WHITE, lib.box((0, 0, zf - 0.006), (1.4, 1.2, 0.012)))
    m.add("ttc-mast", "body", "#9AA1AC", lib.rod((0.4, 0.35, zf - 0.012), (0.4, 0.35, zf - 0.3), 0.02, 6))
    m.add("ttc-cone", "body", WHITE, lib.frustum((0.4, 0.35, zf - 0.3), (0.4, 0.35, zf - 0.42), 0.06, 0.02, 10))
    for x in (-0.35, -0.1):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, -0.35, zf - 0.06), (0.1, 0.1, 0.1)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, -0.35, zf - 0.11), (x, -0.35, zf - 0.22), 0.035, 0.06, 10, caps=False))
    m.add("gps-patch", "body", "#E6E2D8", lib.box((-0.4, 0.3, zf - 0.018), (0.14, 0.14, 0.012)))
    for (x, y) in ((0.6, -0.5), (-0.6, -0.5), (0.6, 0.5), (-0.6, 0.5)):
        pod(m, (x, y, zf - 0.045), (0, 0, -1), w=0.08)
    # the radar antenna: 7.0 m x 1.4 m, its Earth face in 10 x 2 tiles, closed at the back with its truss
    ze = zc + 1.7
    za = ze + 0.2
    L, W, T = 7.0, 1.4, 0.12
    m.add("sar-back", "body", "#3A3F48", lib.box((0, 0, za), (L, W, T), faces="xXyYz"))
    el, st = flush_field((0, 0, za + T / 2), (1, 0, 0), (0, 1, 0), L, W, 10, 2, margin=0.03, gap=0.02)
    m.add("sar-tiles", "body", "#2E3138", el)
    m.add("sar-tile-lines", "body", "#C3C9D0", st)
    for k in range(1, 10):
        m.add("sar-hinge", "body", "#9AA1AC", lib.box((-L / 2 + k * L / 10, 0, za - T / 2 - 0.02), (0.04, W * 0.9, 0.04)))
    for s in (-1, 1):
        m.add("sar-rail", "body", "#C3C9D0", lib.rod((-L / 2 + 0.05, s * 0.55, za - T / 2 - 0.03), (L / 2 - 0.05, s * 0.55, za - T / 2 - 0.03), 0.02, 6))
    for k in range(8):                           # the truss's zig-zag along the back's centre line
        x0, x1 = -L / 2 + 0.1 + k * (L - 0.2) / 8, -L / 2 + 0.1 + (k + 1) * (L - 0.2) / 8
        m.add("sar-truss", "body", "#C3C9D0", lib.rod((x0, s * 0.0, za - T / 2 - 0.03), ((x0 + x1) / 2, 0.0, za - T / 2 - 0.32), 0.012, 5))
        m.add("sar-truss", "body", "#C3C9D0", lib.rod(((x0 + x1) / 2, 0.0, za - T / 2 - 0.32), (x1, 0.0, za - T / 2 - 0.03), 0.012, 5))
    m.add("sar-truss-top", "body", "#C3C9D0", lib.rod((-L / 2 + 0.1 + (L - 0.2) / 16, 0, za - T / 2 - 0.32), (L / 2 - 0.1 - (L - 0.2) / 16, 0, za - T / 2 - 0.32), 0.014, 5))
    m.add("bus-mount", "body", "#8F97A3", lib.box((0, 0, ze + 0.03), (1.2, 1.0, 0.06)))
    for s in (-1, 1):                            # struts from the bus walls to the antenna's ends
        for y in (-0.45, 0.45):
            m.add("sar-strut", "body", "#C3C9D0", lib.rod((s * 0.72, y, zc + 0.4), (s * (L / 2 - 0.2), y * 0.8, za - T / 2 - 0.02), 0.022, 6))
    if wings:
        w = Model("w")
        wing_set(w, 1.4, 13.5, 3, 1.3, z=zc - 0.9, yoke=0.55, kind="a", cells=(6, 9), sada=0.25)
        for label, role, col, mesh in w.parts:   # each wing rises 20 degrees towards the far end about its drive
            Vv, F = mesh
            s = 1 if Vv[:, 0].mean() > 0 else -1
            m.add(label, role, col, lib.xf(mesh, R=lib.rot("y", s * 20.0), about=(s * 0.76, 0, zc - 0.9)))
    return palette(m, {**COMMON_FOLDS})
