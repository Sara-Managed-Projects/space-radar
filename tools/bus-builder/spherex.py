"""SPHEREx (S63182, 2025-055A), NASA/JPL's all-sky spectral survey telescope, built by BAE Systems (Ball); built in models/usmil-1 (2026-12-22).

Metres, the app's axes: +Z the Earth side; the telescope looks away from the Earth (-Z) from inside its photon shields; +Y the side the panel's cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), S63182: 502 kg, 'Length' 2.6 m, 'Diameter' 3.2 m, 'Span' 3.2 m,
shape 'Cyl-Cone+2 pan'; NASA/JPL: three nested conical photon shields around the 20 cm telescope, one fixed solar array.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): NASA's photograph of SPHEREx on its work stand at Astrotech (KSC-20250116-PH-BMF01,
public domain): the white outer photon shield widening to 3.2 m with small dark fittings, a gold-framed white radiator on a white bus below it, a red-capped
sensor and grey fittings, the flat solar panel on one side, the separation ring and adapter under the bus.
WHAT IS OURS (ESTIMATED): the cone's 1.5 m waist, the bus's 1.5 x 1.5 x 0.8 m, the panel's 2.0 x 1.4 m, the inner shields' sizes.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402

FILE_ID = "spherex"


def build(wings=True):
    m = Model(FILE_ID)
    BZ = 0.8
    m.add("bus-core", "body", BLACK, lib.box((0, 0, 0), (1.4, 1.4, BZ - 0.1)))
    m.add("bus", "body", "#E6E9EE", lib.box((0, 0, 0), (1.5, 1.5, BZ), faces="xXyzZ"))
    m.add("bus-face", "body", "#E6E9EE", lib.box((0, 0.75, 0), (1.5, 0.001, BZ), faces="Y"))
    pad(m, (0, 0.751, 0.0), (0, 1, 0), (1, 0, 0), 0.6, 0.5, 0.02, GOLD, "radiator-frame", role="body")
    pad(m, (0, 0.771, 0.0), (0, 1, 0), (1, 0, 0), 0.5, 0.4, 0.02, "#F2F3F5", "radiator", role="body")
    m.add("sensor-cap", "body", "#B0303A", lib.frustum((-0.6, 0.6, -BZ / 2), (-0.6, 0.6, -BZ / 2 - 0.12), 0.06, 0.04, 10))
    # the photon shields: three nested cones opening to -Z (away from the Earth)
    for k, (r0, r1, z1, col) in enumerate(((0.75, 1.6, 2.0, "#F2F3F5"), (0.6, 1.3, 1.7, "#C9CDD3"), (0.45, 1.0, 1.4, "#B9BEC6"))):
        m.add("shield-%d" % k, "body", col, lib.frustum((0, 0, -BZ / 2 - 0.02 - 0.05 * k), (0, 0, -BZ / 2 - z1), r0, r1, 32, caps=False))
        m.add("shield-rim-%d" % k, "body", "#9AA1AC", lib.torus((0, 0, -BZ / 2 - z1), (0, 0, 1), r1, 0.015, 32, 4))
    for k in range(8):
        a = 2 * math.pi * k / 8
        m.add("shield-fitting", "body", "#2A2C31", lib.box((1.22 * math.cos(a), 1.22 * math.sin(a), -BZ / 2 - 1.1), (0.06, 0.06, 0.06)))
    m.add("telescope", "body", "#2A2C31", lib.frustum((0, 0, -BZ / 2 - 0.1), (0, 0, -BZ / 2 - 0.6), 0.16, 0.16, 16))
    # the adapter and separation ring on the Earth side
    m.add("adapter", "body", "#9AA1AC", lib.frustum((0, 0, BZ / 2), (0, 0, BZ / 2 + 0.25), 0.6, 0.45, 32, caps=False))
    m.add("sep-ring", "body", "#C3C9D0", lib.torus((0, 0, BZ / 2 + 0.25), (0, 0, 1), 0.45, 0.04, 32, 6))
    if wings:
        m.add("panel-arm", "body", GREY, lib.rod((0.75, 0, 0), (1.0, 0, 0), 0.04, 8))
        m.add("panel-back", "body", "#1B1E26", lib.box((2.0, 0, 0), (2.0, 0.03, 1.4), faces="xXyzZ"))
        el, st = flush_field((2.0, 0.015, 0), (0, 0, 1), (1, 0, 0), 1.4, 2.0, 5, 7, margin=0.03, gap=0.02)
        m.add("cells", "solar-panel", CELL, el)
        m.add("cell-frame", "body", SILVER_D, st)
    return palette(m, {**COMMON_FOLDS})
