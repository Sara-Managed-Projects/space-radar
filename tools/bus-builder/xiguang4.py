"""Xiguang-4 01 (NORAD 101142, 2026), the first pathfinder of the Wuyang low-inclination imaging constellation, built by Xi'an Zhongke Xiguang for
Guangzhou University and Tianyuan, drawn in models/named-1 (2026-12-23) at GCAT's size with the layout of its kind (made 'dimensions', generic):
no picture of this craft was found; the send-off banner of 2026-09-14 shows only a stock satellite graphic.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S101142: 200 kg, Length 3.0 m, Diameter 1.0 m, Span 7.0 m, bus 'MN100?', shape 'Box + 2 pan'.
Science and Technology Daily, 2026-09-15: a 300 kg-class platform, a 0.5 m-resolution camera, a 2 m multispectral camera, a 30 m wide-swath infrared
payload, electric propulsion and a fast data link; a 500 to 550 km, 39 degree orbit.
THE KIND'S LAYOUT, NOT THIS CRAFT'S: a 1.0 m square bus 1.1 m tall in gold blanket with white radiator walls; the main camera's long barrel (0.62 m
across, 1.5 m) on the Earth deck beside the multispectral camera's short barrel and the infrared camera's box with its scan window; a data
dish; a Hall thruster at the far end; two wings of two panels.
WHAT IS OURS (ESTIMATED): every size inside GCAT's envelope, every part's place and finish.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402

FILE_ID = "xiguang-4"


def build(wings=True):
    m = Model(FILE_ID)
    S = (1.0, 1.0, 1.1)
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (0.96, 0.96, 1.06)))
    quilt(m, S, "xX", GOLD, "#7A5E22", cushion=0.35, crinkle=0.012, seed=41, label="mli")
    panelled(m, S, "yY", "#E9EBEE", tile=0.35, label="panels")
    for s in (-1, 1):
        radiator(m, (0, s * 0.506, -0.1), (0, s, 0), (s, 0, 0), (0, 0, 1), 0.7, 0.6, nu=3, pipes=3)
    zt, zf = 0.556, -0.556
    m.add("earth-deck", "body", "#8F97A3", lib.box((0, 0, zt - 0.003), (1.0, 1.0, 0.006)))
    # the main camera: a white barrel with bands, its black sun shade cut at a slant, on a mounting ring
    cx, cy = -0.12, 0.08
    m.add("cam-ring", "body", "#5A606A", lib.frustum((cx, cy, zt), (cx, cy, zt + 0.06), 0.36, 0.34, 24))
    m.add("cam-barrel", "foil", "#E3E5E8", lib.frustum((cx, cy, zt + 0.06), (cx, cy, zt + 1.36), 0.31, 0.31, 24, caps=False))
    for z in (0.4, 0.8, 1.2):
        m.add("cam-band", "body", "#9AA1AC", lib.torus((cx, cy, zt + z), (0, 0, 1), 0.316, 0.01, 24, 4))
    m.add("cam-shade", "body", BLACK, lib.frustum((cx, cy, zt + 1.36), (cx, cy, zt + 1.5), 0.31, 0.33, 24, caps=False))
    m.add("cam-mouth", "body", "#2A2C31", lib.disc((cx, cy, zt + 1.3), (0, 0, 1), 0.3, 24))
    # the multispectral camera, the infrared box with its window, a data dish, two star trackers
    m.add("ms-barrel", "body", "#C3C9D0", lib.frustum((0.36, -0.3, zt), (0.36, -0.3, zt + 0.42), 0.09, 0.09, 14))
    m.add("ms-shade", "body", BLACK, lib.frustum((0.36, -0.3, zt + 0.42), (0.36, -0.3, zt + 0.5), 0.09, 0.1, 14, caps=False))
    m.add("ir-box", "foil", GOLD, lib.box((0.33, 0.3, zt + 0.15), (0.26, 0.3, 0.3), crinkle=0.006, seed=9))
    m.add("ir-window", "body", "#3A4E6A", lib.box((0.33, 0.3, zt + 0.306), (0.08, 0.24, 0.012)))
    m.add("dish-boom", "body", "#9AA1AC", lib.rod((-0.38, -0.38, zt), (-0.38, -0.38, zt + 0.16), 0.015, 6))
    m.add("data-dish", "body", WHITE, lib.frustum((-0.38, -0.38, zt + 0.16), (-0.38, -0.38, zt + 0.22), 0.03, 0.11, 14, caps=False))
    for x in (-0.3, 0.1):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, -0.42, zf - 0.04), (0.08, 0.08, 0.08)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, -0.42, zf - 0.08), (x, -0.42, zf - 0.16), 0.03, 0.05, 10, caps=False))
    # the far deck: silver blanket, the Hall thruster, a GPS patch, a whip
    pad(m, (0, 0, zf), (0, 0, -1), (1, 0, 0), 0.9, 0.9, 0.006, SILVER_FOIL, "far-blanket", role="foil")
    m.add("hall", "body", "#5A606A", lib.frustum((0.2, 0.2, zf - 0.006), (0.2, 0.2, zf - 0.1), 0.06, 0.08, 14, caps=False))
    m.add("hall-face", "body", "#B8963E", lib.disc((0.2, 0.2, zf - 0.1), (0, 0, -1), 0.08, 14, r_in=0.035))
    m.add("gps-patch", "body", "#E6E2D8", lib.box((-0.25, 0.25, zf - 0.012), (0.1, 0.1, 0.012)))
    whip(m, (0.4, -0.1, zf), (0.4, -0.1, zf - 0.4), r=0.004)
    for (x, y) in ((0.52, 0.52), (-0.52, 0.52), (0.52, -0.52), (-0.52, -0.52)):
        m.add("corner-rail", "body", "#B9BEC6", lib.box((x, y, 0), (0.024, 0.024, 1.1)))
    if wings:
        side_panels(m, S, 1.45, 0.95, n=2, z=-0.05, cells=(5, 4))
    return palette(m, {**COMMON_FOLDS})
