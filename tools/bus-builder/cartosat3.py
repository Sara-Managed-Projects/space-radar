"""ISRO's Cartosat-3 (NORAD 44804, 2019), the third-generation agile mapping satellite on the IRS-2 bus, drawn in models/named-1 (2026-12-23)
to ISRO's own drawing of the craft in its deployed configuration (U R Rao Satellite Centre; Wikimedia Commons, GODL-India), made 'dimensions'.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S44804: 1 625 kg, Length 3.5 m, Diameter 2.0 m, Span 8.0 m, bus 'IRS-2', shape 'Hex Cyl + 2 Pan';
Wikipedia: 1.2 m optics, 2 000 W from two deployable arrays.
WHAT THE DRAWING SHOWS (layout only; it is a CAD drawing in false colours): a six-sided bus; on its Earth deck the telescope's wide open barrel with
a tall payload-electronics tower on one side and a mast with a steerable data dish on another, a forked bracket, a three-headed star-sensor cluster
and a sun-sensor horn; on one wall a radiator plate with a louvred box under it; two wings of two tall panels hinged at two opposite walls.
WHAT IS OURS (ESTIMATED): the finishes (gold blanket and white radiator walls, a black barrel, as ISRO's photographs of Cartosat-2 show its family),
the bus height (2.1 m) and barrel (1.5 m wide, 1.2 m tall) inside GCAT's 3.5 m, the panels' cell layout and every small part's size.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402

FILE_ID = "cartosat-3"


def build(wings=True):
    m = Model(FILE_ID)
    H, R = 2.1, 1.0                          # the bus: six walls, 2.0 m across the flats
    prism(m, 6, R, H, z0=0.0, col=OSR, seam=OSR_D, tile=0.5, mli=GOLD, ends=("#8F97A3", "#8F97A3"), label="bus")
    top, bot = H / 2 + 0.004, -H / 2 - 0.004
    # the telescope: an open barrel, black blanket outside, a silver rim and a dark inside with the secondary's spider
    zt = top + 0.012
    m.add("barrel-base", "body", "#8F97A3", lib.frustum((0, 0, top), (0, 0, zt), 0.74, 0.74, 32))
    m.add("barrel", "foil", BLACK, lib.frustum((0, 0, zt), (0, 0, zt + 1.2), 0.68, 0.68, 32, caps=False))
    m.add("barrel-inner", "body", "#3A3F48", lib.frustum((0, 0, zt + 1.19), (0, 0, zt + 0.3), 0.65, 0.65, 32, caps=False))
    m.add("barrel-floor", "body", "#2A2C31", lib.disc((0, 0, zt + 0.3), (0, 0, 1), 0.65, 32))
    m.add("barrel-rim", "body", SILVER, lib.torus((0, 0, zt + 1.2), (0, 0, 1), 0.665, 0.022, 32, 4))
    for z in (zt + 0.35, zt + 0.8):
        m.add("barrel-band", "body", SILVER_D, lib.torus((0, 0, z), (0, 0, 1), 0.688, 0.01, 32, 4))
    m.add("secondary", "body", "#5A606A", lib.frustum((0, 0, zt + 0.9), (0, 0, zt + 1.05), 0.16, 0.16, 16))
    for k in range(3):
        a = 2 * math.pi * k / 3 + 0.3
        m.add("spider", "body", "#5A606A", lib.rod((0.16 * math.cos(a), 0.16 * math.sin(a), zt + 0.98), (0.65 * math.cos(a), 0.65 * math.sin(a), zt + 0.98), 0.012, 5))
    # the payload-electronics tower beside the barrel (the drawing's tall box), with the multispectral camera's grid on its top
    tx, ty = -0.745, 0.43
    m.add("tower", "foil", GOLD, lib.box((tx, ty, zt + 0.55), (0.32, 0.36, 1.1), crinkle=0.008, seed=7))
    m.add("tower-cap", "body", "#8F97A3", lib.box((tx, ty, zt + 1.106), (0.32, 0.36, 0.012)))
    el, st = flush_field((tx, ty, zt + 1.118), (1, 0, 0), (0, 1, 0), 0.26, 0.3, 2, 3, margin=0.02, gap=0.012)
    m.add("mx-camera", "body", "#2A2C31", el)
    m.add("mx-camera-grid", "body", "#C3C9D0", st)
    m.add("mx-lens", "body", BLACK, lib.frustum((tx, ty, zt + 1.124), (tx, ty, zt + 1.2), 0.07, 0.08, 14, caps=False))
    # the data-antenna mast across the barrel: a box column, a gimbal and a small dish
    dx, dy = 0.67, -0.57
    m.add("dish-column", "body", "#C3C9D0", lib.box((dx, dy, zt + 0.5), (0.24, 0.22, 1.0)))
    m.add("gimbal", "body", "#5A606A", lib.box((dx, dy, zt + 1.08), (0.14, 0.14, 0.16)))
    odish(m, "data-dish", (dx, dy - 0.04, zt + 1.3), (0, -0.6, 0.8), 0.2, 0.2, arm_from=(dx, dy, zt + 1.16), up=(1, 0, 0), ribs=6, front=WHITE, back=DISH_BACK, seg=20)
    # the forked bracket, the star-sensor cluster and the sun-sensor horn on the deck
    for s in (-1, 1):
        m.add("fork", "body", "#9AA1AC", lib.rod((0.82, 0.35 + s * 0.12, top), (0.86, 0.35, top + 0.75), 0.025, 6))
    m.add("fork-head", "body", "#5A606A", lib.box((0.86, 0.35, top + 0.78), (0.08, 0.08, 0.06)))
    m.add("sensor-mount", "body", "#8F97A3", lib.box((-0.15, -0.88, top + 0.1), (0.36, 0.22, 0.2)))
    for k in (-1, 0, 1):
        x = -0.15 + k * 0.12
        d = unit(V((k * 0.4, -0.5, 1.0)))
        a = V((x, -0.88, top + 0.2))
        m.add("star-tracker", "body", "#2A2C31", lib.frustum(tuple(a), tuple(a + d * 0.1), 0.045, 0.045, 10))
        m.add("tracker-baffle", "body", BLACK, lib.frustum(tuple(a + d * 0.1), tuple(a + d * 0.24), 0.05, 0.075, 12, caps=False))
    m.add("horn", "body", "#5A606A", lib.frustum((-0.86, -0.25, top), (-0.92, -0.28, top + 0.22), 0.05, 0.1, 12, caps=False))
    # the radiator wall: a white plate with boxes on it and the louvred box below (the drawing's +Y side wall)
    rad = Model("rad")
    rad.add("rad-plate", "body", WHITE, lib.box((0, R + 0.02, 0.1), (0.95, 0.03, 1.6)))
    for (u, z, w, h) in ((-0.2, 0.55, 0.22, 0.22), (0.2, 0.3, 0.22, 0.26)):
        rad.add("rad-box", "body", "#9AA1AC", lib.box((u, R + 0.065, z), (w, 0.06, h)))
    rad.add("louvre-box", "body", "#3A4E6A", lib.box((0.0, R + 0.1, -0.4), (0.62, 0.13, 0.4)))
    for k in range(6):
        rad.add("louvre", "body", "#C3C9D0", lib.box((-0.25 + k * 0.1, R + 0.172, -0.4), (0.04, 0.012, 0.36)))
    for label, role, col, mesh in rad.parts:   # onto the wall whose normal is 120 degrees from +X
        m.add(label, role, col, lib.xf(mesh, R=lib.rot("z", 30.0)))
    # the aft end: thrusters on the corners, a ring, a TT&C patch and a whip
    m.add("adapter-ring", "body", "#8F97A3", lib.torus((0, 0, bot - 0.03), (0, 0, 1), 0.6, 0.03, 32, 6))
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2
        pod(m, (0.75 * math.cos(a), 0.75 * math.sin(a), bot - 0.045), (0, 0, -1), w=0.09)
    m.add("ttc-patch", "body", WHITE, lib.box((0.25, -0.3, bot - 0.006), (0.12, 0.12, 0.012)))
    whip(m, (-0.3, 0.3, bot), (-0.3, 0.3, bot - 0.45), r=0.005)
    if wings:
        side_panels(m, (2 * R, 2 * R, H), 1.45, 1.9, n=2, z=0.0, cells=(6, 8))
    return palette(m, {**COMMON_FOLDS})
