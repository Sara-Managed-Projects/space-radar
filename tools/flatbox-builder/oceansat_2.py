"""Oceansat-2 (ISRO, 2009): forge #174 (families).

PUBLISHED (ISRO's Oceansat-2 page, read 2026-12-22): 960 kg at launch; 1,360 W from 15 sq m of solar panels; the Ocean Colour
Monitor, a Ku-band pencil-beam scatterometer and ASI's ROSA; 720 km sun-synchronous; launched 23 September 2009 on PSLV-C14.
No size of the body is published.
LOOKED AT ONLY (ISRO's PSLV-C14 gallery photograph of Oceansat-2 being lowered onto the launcher; in no file): a tall box in gold
blanket with white radiator windows, its panels stowed flat on two opposite sides; on the end away from the adapter the
scatterometer's round reflector on its drive and the camera blocks.
OURS: every size (scaled by eye from the photograph); the wings' split (three panels each, together the published 15 sq m).
"""
import flib
from flib import *  # noqa: F401,F403
from lib import frame

FILE_ID = "oceansat-2"
BX, BY, BZ = 1.7, 1.6, 2.0      # the body; +Z to the Earth


def build():
    m = Model("oceansat-2")
    flib.blanket_box(m, "body", (0, 0, 0), (BX, BY, BZ), flib.FOIL_GOLD, faces="xXyYzZ", seed=37, crinkle=0.016, panels=(2, 2))
    m.add("radiators", "body", "#E2E4E6", merge([box((0.3, s * (BY / 2 + 0.035), -0.3), (0.3, 0.02, 0.6)) for s in (-1, 1)]))
    m.add("radiator-discs", "body", "#ECEDEF", merge([disc((-0.35, s * (BY / 2 + 0.05), 0.1), (0, s, 0), 0.16, 14) for s in (-1, 1)]))
    m.add("radiator-disc-backs", "body", "#ECEDEF", merge([disc((-0.35, s * (BY / 2 + 0.045), 0.1), (0, -s, 0), 0.16, 14) for s in (-1, 1)]))
    # on the Earth deck (+Z): the scatterometer's drive and tilted reflector, the OCM's camera blocks
    z0 = BZ / 2 + 0.012
    m.add("scat-drive", "body", "#C9CED4", frustum((0.3, 0, z0), (0.3, 0, z0 + 0.25), 0.16, 0.13, 16, caps=False))
    m.add("scat-drive-top", "body", "#5A5F68", disc((0.3, 0, z0 + 0.25), (0, 0, 1), 0.13, 16))
    w = unit(V(0.3, 0.7, 1.0))
    c = V(0.3, -0.1, z0 + 0.5)
    prof = [(0.12 * (k / 5) ** 2, 0.5 * k / 5) for k in range(6)]
    m.add("scat-dish", "body", "#D9DCE0", lathe(c, w, prof, 22))
    back = lathe(c - w * 0.01, w, prof, 22)
    m.add("scat-dish-back", "body", "#3A3F48", (back[0], back[1][:, ::-1]))
    m.add("scat-mount", "body", "#5A5F68", rod(V(0.3, 0, z0 + 0.25), c - w * 0.012, 0.04, 6))
    u, v = frame(w)
    feed = c + w * 0.52
    m.add("scat-feed-struts", "body", "#B9BEC6", merge([rod(c + (u * k1 + v * k2) * 0.46 + w * 0.1, feed, 0.008, 4) for k1, k2 in ((1, 0), (-0.5, 0.87), (-0.5, -0.87))]))
    m.add("scat-feed", "body", "#3A3F48", frustum(feed + w * 0.03, feed - w * 0.05, 0.03, 0.06, 10))
    for k, (x, y) in enumerate(((-0.5, -0.35), (-0.5, 0.35))):
        flib.blanket_box(m, "ocm", (x, y, z0 + 0.18), (0.4, 0.4, 0.36), flib.FOIL_GOLD, faces="xXyYZ", seed=50 + 5 * k, crinkle=0.012, panels=(1, 1))
        m.add("ocm-lens", "mirror", "#1A2230", disc((x, y, z0 + 0.39), (0, 0, 1), 0.1, 12))
    flib.tracker_clear(m, (0.5, 0.45, -BZ / 2 - 0.02), (0.3, 0.3, -1), up=(1, 0, 0), r=0.045)
    m.add("rosa-antenna", "body", "#E8E6DE", frustum((-0.5, 0.0, -BZ / 2 - 0.01), (-0.5, 0.0, -BZ / 2 - 0.08), 0.12, 0.12, 12))
    m.add("adapter-ring", "body", "#2A2D33", frustum((0, 0, -BZ / 2 - 0.01), (0, 0, -BZ / 2 - 0.14), 0.5, 0.45, 22, caps=False))
    # two wings of three panels along +-X (15 sq m together)
    for s in (-1, 1):
        flib.array_wing(m, s, s * (BX / 2 + 0.02), 3, 1.4, 1.8, (6, 8), yoke=0.35, gap=0.05, cell_col="#1C2236", frame_col="#2A2D33",
                        back_col="#3A3F48", line_col="#4A5270", z=-0.3, flush=True)
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
