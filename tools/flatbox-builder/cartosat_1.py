"""Cartosat-1 (IRS-P5, ISRO, 2005): forge #174 (families).

PUBLISHED (ISRO's Cartosat-1 page and its PSLV-C6 brochure, read 2026-12-22): 1,560 kg at lift-off; 1,100 W from a 15 sq m solar
array; twin PAN cameras (fore and aft) giving stereo pairs at 2.5 m; launched 5 May 2005 on PSLV-C6. No size is published.
LOOKED AT ONLY (the brochure's photographs of IRS-P5 in the clean room and on the launcher, and its render; in no file): a tall box in
gold blanket; on the Earth deck the two cameras' round dark-lidded barrels leaning apart along the track; panels stowed on two sides
and in the render two wings of two panels.
OURS: every size (scaled by eye from the photographs); the cameras' tilt; the wings' split (four panels together the published 15 sq m).
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "cartosat-1"
BX, BY, BZ = 1.9, 1.7, 2.2      # the body; +Z to the Earth; the track along Y


def build():
    m = Model("cartosat-1")
    flib.blanket_box(m, "body", (0, 0, 0), (BX, BY, BZ), flib.FOIL_GOLD, faces="xXyYzZ", seed=43, crinkle=0.016, panels=(2, 2))
    m.add("radiators", "body", "#D9DCE0", merge([box((s * 0.2, BY / 2 + 0.035, -0.3), (0.6, 0.02, 0.9)) for s in (-1, 1)]))
    z0 = BZ / 2 + 0.012
    # the two PAN cameras: blanketed barrels on a shared plinth, leaning fore (+Y) and aft (-Y) along the track
    flib.blanket_box(m, "camera-plinth", (0, 0, z0 + 0.1), (1.0, 1.2, 0.2), flib.FOIL_GOLD, faces="xXyYZ", seed=61, crinkle=0.012, panels=(1, 1))
    for k, (y, tilt) in enumerate(((0.3, 20), (-0.3, -8))):
        t = math.radians(tilt)
        w = V(0, math.sin(t), math.cos(t))
        a = V(0, y, z0 + 0.2) - w * 0.02
        b = a + w * 0.85
        m.add("pan-barrel", "foil", flib.FOIL_GOLD[k], frustum(a, b, 0.3, 0.3, 18, caps=False))
        m.add("pan-hood", "body", "#2A2D33", frustum(b, b + w * 0.12, 0.31, 0.31, 18, caps=False))
        m.add("pan-lid", "mirror", "#1A2230", disc(b + w * 0.01, w, 0.29, 18))
    m.add("x-band", "body", "#E8E6DE", frustum((0.7, -0.6, z0), (0.7, -0.6, z0 + 0.22), 0.05, 0.15, 12))
    flib.tracker_clear(m, (0.5, 0.5, -BZ / 2 - 0.02), (0.3, 0.3, -1), up=(1, 0, 0), r=0.045)
    flib.tracker_clear(m, (-0.5, 0.5, -BZ / 2 - 0.02), (-0.3, 0.3, -1), up=(1, 0, 0), r=0.045)
    m.add("adapter-ring", "body", "#5A5F68", frustum((0, 0, -BZ / 2 - 0.01), (0, 0, -BZ / 2 - 0.12), 0.5, 0.5, 22, caps=False))
    for s in (-1, 1):
        flib.array_wing(m, s, s * (BX / 2 + 0.02), 2, 1.6, 2.3, (6, 9), yoke=0.4, gap=0.05, cell_col="#2A2E6A", frame_col="#2A2D33",
                        back_col="#3A3F48", line_col="#4A5290", z=-0.4, flush=True)
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
