"""SCATSAT-1 (ISRO, 2016), on ISRO's IMS-2 bus: forge #174 (families).

PUBLISHED (ISRO's SCATSAT-1 page, read 2026-12-22): 371 kg at launch; the standard IMS-2 bus; a Ku-band scatterometer like
Oceansat-2's; 720 km sun-synchronous; launched 26 September 2016 on PSLV-C35. No size is published.
LOOKED AT ONLY (ISRO's PSLV-C35 gallery photographs of SCATSAT-1 under test; in no file): SARAL's box in gold blanket with white
radiator windows and two stowed panels; on the Earth deck the scatterometer's dark round reflector, about as wide as the body, on its
spinning drive, tilted, its feed on a bent arm wrapped in orange blanket.
OURS (no size published): every size, scaled by eye from the photographs (the same bus as saral.glb); the deployed wings are estimated.
"""
import math
import flib
from flib import *  # noqa: F401,F403
from lib import frame

FILE_ID = "scatsat-1"
BX, BY, BZ = 1.0, 1.1, 1.0      # the body; +Z to the Earth


def build():
    m = Model("scatsat-1")
    flib.blanket_box(m, "body", (0, 0, 0), (BX, BY, BZ), flib.FOIL_GOLD, faces="xXyYzZ", seed=17, crinkle=0.014, panels=(2, 2))
    m.add("radiators", "body", "#E2E4E6", merge([box((0.0, s * (BY / 2 + 0.035), -0.15), (0.45, 0.02, 0.4)) for s in (-1, 1)]))
    # the scatterometer: a drive on the Earth deck spinning the tilted dark reflector, the feed on a bent arm
    z0 = BZ / 2 + 0.012
    m.add("scat-drive", "body", "#C9CED4", frustum((0, 0, z0), (0, 0, z0 + 0.22), 0.16, 0.13, 16, caps=False))
    m.add("scat-drive-top", "body", "#5A5F68", disc((0, 0, z0 + 0.22), (0, 0, 1), 0.13, 16))
    w = unit(V(0, 0.75, 1.0))
    c = V(0, -0.12, z0 + 0.45)
    u, v = frame(w)
    prof = [(0.12 * (k / 5) ** 2, 0.5 * k / 5) for k in range(6)]
    m.add("scat-dish", "body", "#1E2025", lathe(c, w, prof, 22))
    back = lathe(c - w * 0.01, w, prof, 22)
    m.add("scat-dish-back", "foil", flib.FOIL_GOLD[0], (back[0], back[1][:, ::-1]))
    m.add("scat-mount", "body", "#5A5F68", rod(V(0, 0, z0 + 0.22), c - w * 0.012, 0.04, 6))
    feed = c + w * 0.55 + V(0, -0.05, 0)
    m.add("scat-feed-arm", "foil", "#D9822B", merge([rod(c + u * 0.48 + w * 0.12, c + u * 0.48 + w * 0.5, 0.025, 6), rod(c + u * 0.48 + w * 0.5, feed, 0.025, 6)]))
    m.add("scat-feed", "body", "#3A3F48", frustum(feed + w * 0.03, feed - w * 0.05, 0.03, 0.06, 10))
    # sensor heads and an antenna at the sky end, a tracker, the adapter ring
    m.add("sensor-heads", "body", "#2A2D33", merge([frustum((s * 0.35, BY / 2 + 0.02, -BZ / 2 + 0.12), (s * 0.35, BY / 2 + 0.12, -BZ / 2 + 0.12), 0.07, 0.06, 12, caps=False) for s in (-1, 1)]))
    m.add("sensor-lenses", "mirror", "#1A2230", merge([disc((s * 0.35, BY / 2 + 0.12, -BZ / 2 + 0.12), (0, 1, 0), 0.05, 12) for s in (-1, 1)]))
    m.add("stub-antenna", "body", "#E6E8EA", rod((-BX / 2 - 0.02, -0.35, 0.3), (-BX / 2 - 0.22, -0.35, 0.3), 0.025, 6))
    flib.tracker_clear(m, (0.25, 0.3, -BZ / 2 - 0.02), (0.3, 0.3, -1), up=(1, 0, 0), r=0.035)
    m.add("adapter-ring", "body", "#5A5F68", frustum((0, 0, -BZ / 2 - 0.01), (0, 0, -BZ / 2 - 0.08), 0.33, 0.33, 20, caps=False))
    for s in (-1, 1):
        flib.array_wing(m, s, s * (BX / 2 + 0.02), 2, 1.0, 1.0, (6, 6), yoke=0.25, gap=0.05, cell_col="#1C2236", frame_col="#2A2D33",
                        back_col="#3A3F48", line_col="#4A5270", z=0.0, flush=True)
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
