"""Mission Extension Vehicle (MEV-1 and MEV-2): Northrop Grumman's two satellite-servicing vehicles on the GEOStar-3 bus, routed by catalogue number from
site/js/data/familyroutes.js, drawn in models/highorbit (2026-12-22) TO THE MAKER'S PUBLISHED RENDERS AND PHOTOGRAPHS.

Metres, the app's axes: +Z the docking end (the end that meets the client), +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 5.0 m, 'Diameter' 2.5 m, 'Span' 25 m, 2 326 kg, bus 'Geostar-3'.
NASA ('NASA Partnership Gives Satellites a New Lease on Life', 2019): Northrop Grumman's MEV extends the life of satellites in geostationary orbit. Northrop Grumman
(news, 2020): MEV docks by putting a probe into its client's apogee engine and holding the client's launch-adapter ring.
THE PICTURES (nothing of them is in the file): Northrop Grumman's render of MEV as NASA publishes it (Wikimedia Commons 'Mev render.jpg', public domain,
NASA), OPEN; and its SpaceLogistics renders (all rights reserved, looked at only) of MEV docked to a client (northropgrumman.com, spacelogistics-mev-hero). They show: a box in CRINKLED SILVER BLANKET; at the aft end
a LARGE DARK RING with a gold rim and TWO LONG GIMBALLED THRUSTER BOOMS splaying out from it; small dishes on stalks at the corners; two LONG wings of FIVE panels
on A-frame yokes; no communications reflectors. The docking end carries the capture probe and the stanchions that hold the client's ring.
REDRAWN 22 Dec 2026 (the licence rule): the render on a source this repository no longer uses is no longer drawn from; the shape is checked against NASA's
public-domain render and is unchanged.
WHAT IS OURS (ESTIMATED): the box's 2.0 x 2.2 x 3.0 m inside GCAT's envelope, the ring's 1.5 m, the booms' 2.6 m, the probe's 1.3 m, the stanchions, the 2.0 m
panel width.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "mev"
SX, SY, SZ = 2.0, 2.2, 3.0
SILV = "#B5BAC2"
P = {
    "id": FILE_ID, "box": (SX, SY, SZ), "wall": SILV, "tape": "#7E858F", "deck": "#9EA4AD", "aft": "#9EA4AD",
    "rad_tiles": (3, 6), "rad": "#D4D8DE", "rad_seam": "#8E959F", "crinkle": 0.06,
}


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf, za = SZ / 2, -SZ / 2
    # the docking end: a cone round the capture probe and three stanchions with pads
    m.add("probe-cone", "body", BLACK, lib.frustum((0, 0, zf + 0.002), (0, 0, zf + 0.35), 0.4, 0.18, 18, caps=False))
    m.add("probe", "body", SILVER_D, lib.rod((0, 0, zf + 0.3), (0, 0, zf + 1.35), 0.045, 10))
    m.add("probe-tip", "body", GOLD_D, lib.frustum((0, 0, zf + 1.35), (0, 0, zf + 1.55), 0.09, 0.025, 12, caps=False))
    for k in range(3):
        a = 2 * math.pi * k / 3 + math.pi / 6
        b = (0.55 * math.cos(a), 0.55 * math.sin(a), zf + 0.002)
        t = (0.7 * math.cos(a), 0.7 * math.sin(a), zf + 0.75)
        m.add("stanchion", "body", GREY, lib.rod(b, t, 0.04, 6))
        m.add("stanchion-pad", "body", BLACK, lib.frustum(t, (t[0], t[1], t[2] + 0.06), 0.09, 0.09, 10))
    # the aft end: the large dark ring with its gold rim, the launch adapter
    m.add("aft-cone", "body", "#4A4F57", lib.frustum((0, 0, za - 0.002), (0, 0, za - 0.35), 0.95, 0.78, 32, caps=False))
    m.add("aft-ring", "body", GOLD_D, lib.torus((0, 0, za - 0.36), (0, 0, 1), 0.78, 0.05, 40, 6))
    m.add("aft-ring-in", "body", BLACK, lib.disc((0, 0, za - 0.1), (0, 0, -1), 0.7, 32))
    # two gimballed thruster booms splaying out of the aft end, each with a pod of two thrusters
    for s in (-1, 1):
        a = (0.0, s * (SY / 2 - 0.15), za + 0.25)
        b = (0.0, s * (SY / 2 + 1.75), za - 1.75)
        m.add("thruster-boom", "body", SILVER_D, lib.rod(a, b, 0.045, 8))
        m.add("boom-hinge", "body", GREY, lib.frustum(a, (0.0, s * (SY / 2 + 0.05), za + 0.05), 0.08, 0.07, 10))
        n = unit((0, s * 0.3, -1.0))
        R = up_frame(n, (1, 0, 0))
        m.add("thruster-plate", "body", SILVER, lib.box(V(b) + n * 0.06, (0.55, 0.3, 0.12), R))
        for dx in (-0.14, 0.14):
            c = V(b) + n * 0.12 + V(dx, 0, 0)
            m.add("hall-thruster", "body", GREY, lib.frustum(c, c + n * 0.1, 0.1, 0.1, 14, caps=False))
            m.add("hall-thruster-face", "body", "#3D6E8E", lib.disc(c + n * 0.1, n, 0.1, 14))
    # small dishes on stalks at two corners of the docking end
    for sx_, sy_ in ((-1, 1), (1, -1)):
        p = (sx_ * (SX / 2 - 0.2), sy_ * (SY / 2 - 0.2), zf + 0.002)
        q = (sx_ * (SX / 2 + 0.1), sy_ * (SY / 2 + 0.1), zf + 0.55)
        m.add("dish-stalk", "body", GREY, lib.rod(p, q, 0.025, 6))
        odish(m, "small-dish", (q[0], q[1], q[2] + 0.15), unit((sx_ * 0.3, sy_ * 0.3, 0.9)), 0.2, 0.2, arm_from=q, front=WHITE, depth=0.05)
    for sgn in (-1, 1):
        c, n = V(0.5 * sgn, sgn * (SY / 2 + 0.04), 0.6), unit(V(0.0, sgn * 1.0, 0.4))
        m.add("star-tracker", "body", BLACK, lib.box(c + n * 0.06, (0.12, 0.12, 0.1), up_frame(n, (0, 0, 1))))
        m.add("star-tracker-baffle", "body", GREY, lib.frustum(c + n * 0.11, c + n * 0.3, 0.055, 0.085, 12, caps=False))
    if wings:
        wing_set(m, SX, 25.0, 5, 2.0, kind="a", yoke=1.4, cells=(4, 4), cell_col="#3B4C86", frame="#7F8896", z=-0.3)
    return palette(m, {**COMMON_FOLDS})
