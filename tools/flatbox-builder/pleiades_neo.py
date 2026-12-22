"""Pléiades Neo 3 and 4 (Airbus Defence and Space, 2021): forge #174 (families).

PUBLISHED (Airbus's Pléiades Neo pages and press releases, read 2026-12-22): four identical very-high-resolution (30 cm) optical
satellites, of which two (Neo 3, April 2021; Neo 4, August 2021) reached orbit on Vega; 620 km sun-synchronous; a silicon-carbide
telescope; an optical link to EDRS. No mass or size is given on Airbus's pages.
LOOKED AT ONLY (Airbus's own render and photographs, all rights reserved, in no file): a tall box in gold blanket with silver radiator
patches and vertical fins on its sides, the telescope's short gold barrel with a white rim and a dark mouth under the Earth deck, two
octagonal dark solar wings, ribbed like a fan, held out on short booms, a laser terminal and star trackers on the sky side.
OURS (nothing published): every size, scaled by eye from the photograph of the craft over its adapter with people beside it.
"""
import math
import flib
from flib import *  # noqa: F401,F403
from lib import frame

FILE_ID = "pleiades-neo"
SX, SY, SZ = 1.4, 1.35, 1.6


def wing(m, s):
    """An octagonal fan wing out along +-Y on a boom; front (sun side, -Z leaning) dark cells, back grey, ribs from hub to corners."""
    hub = V(0, s * (SY / 2 + 0.4 + 0.95), -0.2)
    tilt = math.radians(25)
    n = V(0, 0, -1) * math.cos(tilt) + V(-1, 0, 0) * math.sin(tilt)
    m.add("wing-boom", "body", "#C9CED4", rod(V(0, s * (SY / 2 + 0.07), -0.2), hub - V(0, s * 0.05, 0), 0.025, 8))
    m.add("wing-boom-yoke", "body", "#2A2D33", box(V(0, s * (SY / 2 + 0.06), -0.2), (0.12, 0.08, 0.12)))
    m.add("solar-cells", "solar-panel", "#14171F", disc(hub + n * 0.012, n, 0.95, 8))
    m.add("wing-back", "body", "#3A3F48", disc(hub - n * 0.012, -n, 0.95, 8))
    u, v = frame(n)
    ribs = []
    for k in range(8):
        t = 2 * math.pi * k / 8
        tip = hub + (math.cos(t) * u + math.sin(t) * v) * 0.92
        ribs.append(rod(hub + n * 0.02, tip + n * 0.02, 0.008, 4))
    m.add("wing-ribs", "body", "#B9BEC6", merge(ribs))
    m.add("wing-hub", "body", "#2A2D33", frustum(hub - n * 0.03, hub + n * 0.05, 0.08, 0.08, 10))


def build():
    m = Model("pleiades-neo")
    flib.blanket_box(m, "body", (0, 0, 0), (SX, SY, SZ), flib.FOIL_GOLD, faces="xXyYzZ", seed=5, crinkle=0.014, panels=(2, 2))
    # silver radiator patches standing 2 cm off the +-X faces, and the vertical fins on -X
    rads = []
    for s in (-1, 1):
        for zc, w in ((-0.45, 0.42), (0.1, 0.3)):
            rads.append(box(V(s * (SX / 2 + 0.035), 0.3 * s, zc), (0.02, w, 0.32)))
    m.add("radiators", "body", "#D9DCE0", merge(rads))
    m.add("fins", "body", "#C9CED4", merge([box(V(-SX / 2 - 0.06, y, -0.1), (0.06, 0.02, 1.2)) for y in (0.3, 0.38, 0.46)]))
    # the telescope: a short gold barrel under the Earth deck (+Z), a collar where it meets the deck, a white rim, a dark mouth
    z0 = SZ / 2 + 0.01
    m.add("telescope-collar", "foil", flib.FOIL_GOLD[1], frustum(V(0, 0, z0), V(0, 0, z0 + 0.12), 0.68, 0.6, 20, caps=False))
    m.add("telescope-barrel", "foil", flib.FOIL_GOLD[2], frustum(V(0, 0, z0 + 0.12), V(0, 0, z0 + 0.5), 0.55, 0.55, 20, caps=False))
    m.add("telescope-rim", "body", "#E2E4E6", frustum(V(0, 0, z0 + 0.5), V(0, 0, z0 + 0.56), 0.57, 0.57, 20, caps=False))
    m.add("telescope-rim-face", "body", "#E2E4E6", disc(V(0, 0, z0 + 0.56), V(0, 0, 1), 0.57, 20, r_in=0.47))
    m.add("telescope-inner", "body", "#20232A", frustum(V(0, 0, z0 + 0.2), V(0, 0, z0 + 0.56), 0.47, 0.47, 20, caps=False))
    m.add("telescope-mirror", "mirror", "#1A2230", disc(V(0, 0, z0 + 0.2), V(0, 0, 1), 0.47, 20))
    for s in (-1, 1):
        wing(m, s)
    # the sky side (-Z): the optical-link terminal, star trackers, an antenna
    zs = -SZ / 2 - 0.01
    m.add("laser-terminal", "body", "#C9CED4", frustum(V(0.3, 0.2, zs), V(0.3, 0.2, zs - 0.22), 0.16, 0.14, 14))
    m.add("laser-terminal-head", "mirror", "#1A2230", frustum(V(0.3, 0.2, zs - 0.22), V(0.3, 0.2, zs - 0.3), 0.1, 0.06, 12))
    flib.tracker_clear(m, (-0.35, -0.3, zs - 0.02), (-0.4, -0.3, -1), up=(1, 0, 0), r=0.04)
    flib.tracker_clear(m, (-0.35, 0.25, zs - 0.02), (-0.4, 0.3, -1), up=(1, 0, 0), r=0.04)
    m.add("antenna", "body", "#E8E6DE", frustum(V(0.45, -0.35, SZ / 2 + 0.01), V(0.45, -0.35, SZ / 2 + 0.16), 0.05, 0.05, 8))
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
