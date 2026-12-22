"""Pandora (S67395, 2026-004A), NASA's SmallSat exoplanet-atmosphere telescope built with Lawrence Livermore and Blue Canyon Technologies; built in
models/usmil-2 (2026-12-22).

Metres, the app's axes: the telescope's aperture toward -Z (away from the Earth), +Y the side the big panel's cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), S67395: 300 kg, 'Length' 1.3 m, 'Diameter' 1.0 m, 'Span' 4.0 m,
bus 'Saturn', shape 'Box+cyl+pan'.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): NASA's photograph 'Pandora integrated' on Wikimedia Commons (public domain): a lower
bus box of bare aluminium panels with rows of fasteners and gold-taped harness, above it the telescope housing wrapped in white blanket and narrowing to a
round aperture ring with a red rim, a large panel of dark cells with copper strings on one side, a small blue cell panel on another face, red covers and
fittings at the joint.
WHAT IS OURS (ESTIMATED): the bus's 1.0 x 1.0 x 0.45 m, the housing's taper, the panel's 1.0 x 1.25 m and its twin on the far side (GCAT's 4.0 m span), the ring.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402

FILE_ID = "pandora"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("bus-core", "body", BLACK, lib.box((0, 0, 0.3), (0.95, 0.95, 0.4)))
    m.add("bus-panels", "body", "#C3C9D0", lib.box((0, 0, 0.3), (1.0, 1.0, 0.45)))
    for f, c in (("x", (-0.501, 0, 0.3)), ("X", (0.501, 0, 0.3)), ("y", (0, -0.501, 0.3))):
        n = V(AX[f][0])
        for k in range(7):
            t = -0.42 + k * 0.14
            p = V(c) + (V((0, t, 0.17)) if f.lower() == "x" else V((t, 0, 0.17)))
            m.add("fastener", "body", "#8F97A3", lib.box(tuple(p + n * 0.004), (0.02, 0.02, 0.02)))
    pad(m, (0.3, -0.5, 0.25), (0, -1, 0), (1, 0, 0), 0.2, 0.3, 0.008, GOLD, "harness-tape", role="foil")
    # the telescope housing: white blanket narrowing to the aperture ring
    m.add("housing", "foil", "#ECECE8", lib.xf(lib.frustum((0, 0, 0.075), (0, 0, -0.9), 0.68, 0.5, 4, caps=False), R=lib.rot("z", 45)))
    m.add("housing-deck", "foil", "#ECECE8", lib.xf(lib.disc((0, 0, -0.9), (0, 0, -1), 0.5, 4), R=lib.rot("z", 45)))
    m.add("aperture-ring", "body", "#8F97A3", lib.frustum((0, 0, -0.905), (0, 0, -1.02), 0.3, 0.3, 32))
    m.add("aperture-rim", "body", "#B0303A", lib.torus((0, 0, -1.02), (0, 0, 1), 0.3, 0.015, 32, 5))
    m.add("aperture", "body", "#15171C", lib.disc((0, 0, -1.028), (0, 0, -1), 0.27, 32))
    # the bus's Earth deck: two star trackers with baffles, S-band and GPS patches, a thruster-free reaction-wheel bus's sun sensors
    for x in (-0.25, 0.25):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, 0.25, 0.56), (0.12, 0.12, 0.07)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, 0.25, 0.595), (x, 0.25, 0.7), 0.04, 0.07, 12, caps=False))
    for (x, y, col) in ((-0.3, -0.25, WHITE), (0.3, -0.25, "#E6E9EE")):
        m.add("patch", "body", col, lib.box((x, y, 0.535), (0.12, 0.12, 0.02)))
    for (x, y) in ((0.0, -0.4), (0.0, 0.4)):
        m.add("sun-sensor", "body", "#2A2C31", lib.box((x, y, 0.545), (0.06, 0.06, 0.04)))
    m.add("red-cover", "body", "#B0303A", lib.box((-0.25, -0.42, 0.03), (0.12, 0.08, 0.08)))
    # the small blue panel on the -Y face of the housing
    pad(m, (0, -0.417, -0.4), (0, -1, -0.133), (1, 0, 0), 0.45, 0.4, 0.015, "#2B4FA0", "front-panel", role="solar-panel")
    if wings:
        side_panels(m, (1.0, 1.0, 0.45), 1.25, 1.0, n=1, z=-0.2, cells=(7, 6), cell="#141826", frame="#8C5424", back="#2A2C31")
    return palette(m, {**COMMON_FOLDS})
