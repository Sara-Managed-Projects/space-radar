"""PerúSAT-1 (CONIDA; Airbus Defence and Space's AstroBus-S, 2016), Peru's 70 cm imaging satellite: forge #174 (families).

PUBLISHED (Airbus's PerúSAT page and its 2016 launch release, read 2026-12-22): AstroBus-S; about 430 kg at lift-off; the NAOMI silicon
carbide imager, 70 cm resolution; launched 16 September 2016 on Vega. No size is published.
READ OFF A RENDER, LOOKED AT ONLY (Airbus's artist's render on its PerúSAT page; not free, in no file): a box wrapped in gold blanket
over its sky half and silver over its Earth half, with dark radiator squares on the faces; two flat panels hinged at the sky end of
opposite faces, leaning out towards the sky; white star-tracker heads on a side; the imager's bright barrel at the Earth end.
OURS (nothing published): every size: the 1.1 x 1.1 x 1.4 m box, the 1.3 x 1.0 m panels and their lean, the barrel.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "perusat-1"
SX, SY, SZ = 1.1, 1.1, 1.4
SILVER = ("#C9CED4", "#B9BFC6", "#D6DADF")


def build():
    m = Model("perusat-1")
    # the sky half in gold blanket, the Earth half in silver: two boxes stacked, the gold one 2 cm narrower so no faces meet
    flib.blanket_box(m, "body-gold", (0, 0, -SZ / 4), (SX - 0.02, SY - 0.02, SZ / 2), flib.FOIL_GOLD, faces="xXyYz", seed=17, panels=(2, 1), crinkle=0.016)
    flib.blanket_box(m, "body-silver", (0, 0, SZ / 4), (SX, SY, SZ / 2), SILVER, faces="xXyYZ", seed=23, panels=(2, 1), crinkle=0.016)
    # dark radiator squares on blocks standing off the faces
    rad = []
    for (n, u) in (((1, 0, 0), (0, 1, 0)), ((-1, 0, 0), (0, 1, 0)), ((0, 1, 0), (1, 0, 0)), ((0, -1, 0), (1, 0, 0))):
        n, u = V(n), V(u)
        Rm = np.column_stack([u, V(0, 0, 1), np.cross(u, V(0, 0, 1))])
        for du, z in ((-0.22, -0.32), (0.22, -0.32), (0.0, 0.3)):
            rad.append(box(n * (SX / 2 + 0.045) + u * du + V(0, 0, z), (0.36, 0.34, 0.03), Rm, faces="xXyYzZ"))
    m.add("radiators", "body", "#1E2228", merge(rad))
    # the imager's bright barrel at the Earth end, a dark mouth
    z0 = SZ / 2 + 0.02
    m.add("imager", "body", "#E4E6E8", frustum((0, 0, z0), (0, 0, z0 + 0.3), 0.33, 0.3, 20, caps=False))
    m.add("imager-lip", "body", "#E4E6E8", disc((0, 0, z0 + 0.3), (0, 0, 1), 0.3, 20, r_in=0.24))
    m.add("imager-mouth", "mirror", "#1A2230", disc((0, 0, z0 + 0.22), (0, 0, 1), 0.24, 20))
    m.add("imager-inner", "body", "#14171C", frustum((0, 0, z0 + 0.22), (0, 0, z0 + 0.3), 0.24, 0.24, 20, caps=False))
    # white star-tracker heads on the +Y face
    for x in (-0.25, 0.2):
        m.add("trackers", "body", "#ECEEF0", frustum((x, SY / 2 + 0.02, -0.05), (x, SY / 2 + 0.2, -0.05), 0.06, 0.07, 10))
    # two panels hinged at the sky end of the +X and -X faces, leaning out to the sky, cells to the sky
    L, W, lean = 1.3, 1.0, math.radians(35)
    for s in (-1, 1):
        hinge = V(s * (SX / 2 + 0.04), 0, -SZ / 2 + 0.02)
        along = V(s * math.cos(lean), 0, -math.sin(lean))
        c = hinge + along * (L / 2 + 0.03)
        side = V(0, 1, 0)
        n = unit(np.cross(along, side))
        if n[2] > 0:
            side, n = -side, -n
        cm, lm, bm = flush_cells(c + n * 0.013, along, side, L, W, (7, 5), 0.012, 0.03)
        m.add("cells", "solar-panel", "#3A4E7A", cm)
        m.add("panel-lines", "body", "#5A6680", merge([lm, bm]))
        m.add("panel-back", "body", "#3A3F48", box(c, (L, W, 0.024), np.column_stack([along, side, n]), faces="xXyYz"))
        m.add("hinges", "body", "#ECEEF0", merge([box(hinge + V(0, dy, 0), (0.06, 0.1, 0.05)) for dy in (-0.32, 0.32)]))
    flib.tracker_clear(m, (0.3, -0.3, -SZ / 2 - 0.05), (0.3, -0.3, -1), up=(1, 0, 0), r=0.04)
    return palette(m, {(None, "#1E2025"): "#1E2228"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
