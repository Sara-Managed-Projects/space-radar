"""DMSP Block 5D-3 (F16, S28054, 2003-048A; F17, S29522, 2006-050A; F18, S35951, 2009-057A), the Defense Meteorological Satellite Program's last weather
satellites, built by Lockheed Martin; built in models/usmil-1 (2026-12-22).

Metres, the app's axes: +Z the Earth deck, +Y the flight direction (the sensor end), +X the side the array swings to.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 1 145-1 217 kg, 'Length' 4.4 m (6.1 m for F16 with its
longer sensor set), 'Diameter' 1.2 m, 'Span' 6.6 m, bus 'Block 5D', shape 'Box + Pan'.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): the US Air Force's Block 5D-2 and Block 5D artworks on Wikimedia Commons (public
domain): a long box in gold blanket quilted into square cushions (black cushions on top in the 5D-3 artwork), silver boxes and harness strapped along it, a silver equipment end with cylinders and boxes, the sensor platform at the front with the
OLS telescope and a conical microwave scanner on top, and one large array of cells on a mast off the aft end, tilted to the Sun.
WHAT IS OURS (ESTIMATED): the box's 1.2 x 3.0 x 1.2 m, the platform, the scanner's 0.8 m, the array's 2 x 5 panels of 1.1 x 1.0 m, the mast.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402

FILE_ID = "dmsp-5d3"
QUILT = "#C8963E"


def build(wings=True):
    m = Model(FILE_ID)
    SX, SY, SZ = 1.2, 3.0, 1.2
    m.add("structure", "body", BLACK, lib.box((0, 0, 0), (SX - 0.1, SY - 0.1, SZ - 0.1)))
    # quilted blanket (the artworks): gold cushions on the sides and the Earth face, black cushions on top
    quilt(m, (SX, SY, SZ), "xXz", QUILT, "#6E4A1E", cushion=0.4, crinkle=0.025, seed=2)
    quilt(m, (SX, SY, SZ), "Z", "#26282D", "#55595F", cushion=0.4, crinkle=0.025, seed=3, label="black-quilt")
    # equipment the artworks show strapped along the body: silver boxes, harness runs, a sun-sensor pair
    for (y, z, w, h) in ((-0.9, 0.25, 0.35, 0.3), (-0.3, -0.2, 0.3, 0.4), (0.5, 0.2, 0.4, 0.25)):
        m.add("side-box", "body", "#C3C9D0", lib.box((SX / 2 + 0.07, y, z), (0.1, w, h)))
    m.add("harness", "body", "#8C7A55", lib.box((SX / 2 + 0.03, 0.0, -0.45), (0.04, 2.6, 0.04)))
    m.add("harness", "body", "#8C7A55", lib.box((-SX / 2 - 0.03, 0.0, 0.45), (0.04, 2.6, 0.04)))
    for y in (-1.0, 0.0, 1.0):
        m.add("strap", "body", "#9AA1AC", lib.box((0, y, SZ / 2 + 0.03), (SX - 0.1, 0.04, 0.02)))
    for x in (-0.3, 0.3):
        m.add("sun-sensor", "body", "#2A2C31", lib.box((x, -1.3, SZ / 2 + 0.05), (0.08, 0.08, 0.06)))
    m.add("aft-end", "foil", SILVER_FOIL, lib.box((0, -SY / 2, 0), (SX, 0.001, SZ), faces="y"))
    # the silver equipment end and the sensor platform (front, +Y)
    m.add("equipment-bay", "body", "#C3C9D0", lib.box((0, SY / 2 + 0.35, 0), (1.0, 0.7, 1.0)))
    for x in (-0.3, 0.3):
        m.add("tank", "body", "#D9DCE0", lib.frustum((x, SY / 2 + 0.15, 0.55), (x, SY / 2 + 0.6, 0.55), 0.14, 0.14, 12))
    m.add("platform", "body", "#9AA1AC", lib.box((0, SY / 2 + 0.95, 0.1), (1.3, 0.5, 1.0)))
    m.add("ols-barrel", "body", "#2A2C31", lib.frustum((0.3, SY / 2 + 0.95, 0.6), (0.3, SY / 2 + 0.95, 0.95), 0.2, 0.2, 16))
    m.add("ols-shade", "body", WHITE, lib.box((-0.3, SY / 2 + 1.25, 0.2), (0.5, 0.1, 0.6)))
    m.add("scanner-drum", "body", "#B9BEC6", lib.frustum((0, SY / 2 + 0.9, -0.4), (0, SY / 2 + 0.9, -0.6), 0.3, 0.3, 16))
    odish(m, "scanner", (0, SY / 2 + 0.9, -0.95), (0, 0.6, 1), 0.4, 0.4, ribs=6, depth=0.12, front="#D9DCE0", back="#9AA1AC")
    m.add("scanner-arm", "body", GREY, lib.rod((0, SY / 2 + 0.9, -0.6), (0, SY / 2 + 0.9, -0.83), 0.04, 8))
    whip(m, (-0.4, -0.2, -SZ / 2), (-0.4, -0.2, -1.4), r=0.012)
    omni(m, (0.4, 0.4, SZ / 2), (0, 0, 1), 0.25)
    if wings:
        # one array on a mast off the aft end, running on aft along the body's axis, its cells turned 30 degrees off +X toward the anti-Earth side
        import math
        t = math.radians(30)
        n = V((math.cos(t), 0, -math.sin(t)))
        v = V((0, 1, 0))
        u = unit(np.cross(v, n))
        R = np.column_stack([-u, n, v])  # right-handed, so the back faces keep their winding
        boom(m, [(0, -SY / 2, 0.2), (0, -SY / 2 - 0.6, 0.2), (0.3, -SY / 2 - 0.9, 0.2)], r=0.05, col=SILVER_D, label="array-mast")
        pw, pl = 1.0, 1.1
        c0 = V((0.45, -SY / 2 - 0.9, 0.2))
        for i in range(5):
            for j in range(2):
                c = c0 + v * -(pl / 2 + 0.1 + i * (pl + 0.04)) + u * ((j - 0.5) * (pw + 0.04))
                m.add("panel-back", "body", BLACK, lib.box(tuple(c), (pw, 0.03, pl), R=R, faces="xXyzZ"))
                el, st = flush_field(tuple(c + n * 0.015), tuple(u), tuple(v), pw, pl, 4, 4, margin=0.03, gap=0.02)
                m.add("cells", "solar-panel", "#1F2A55", el)
                m.add("cell-frame", "body", SILVER_D, st)
                panel_back(m, c, n, u, v, pw, pl, 0.03, 2, 2)
        m.add("array-spar", "body", GREY, lib.rod(tuple(c0 - n * 0.06), tuple(c0 - n * 0.06 - v * 5.8), 0.03, 6))
    return palette(m, {**COMMON_FOLDS})
