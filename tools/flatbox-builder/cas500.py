"""CAS500-1, -2 and -4 (KARI's Compact Advanced Satellite 500; 2021, 2026, 2026): forge #174 (families).

PUBLISHED (Wikipedia's CAS500, read 2026-12-22): KARI's series of about 500 kg Earth-observation satellites; CAS500-1 launched
22 March 2021 from Baikonur, CAS500-2 3 May 2026 on Falcon 9, CAS500-4 (a wide-area camera) 7 July 2026 on Transporter-17;
CAS500-3 carries science payloads instead and is not routed here. No size is published.
LOOKED AT ONLY (KARI's photograph of CAS500-1 before launch on Wikimedia Commons, KOGL Type 1; in no file): a square bus in copper
blanket with panels of cells stowed flat against its sides, held at their edges; above it the camera's tall housing, also in copper
blanket, with a few units on top; a sensor head and the separation ring at the bus's foot.
OURS: every size (scaled by eye from the photograph); four panels; the deployed angle (each panel opened flat from its foot).
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "cas500"
B, HB = 1.3, 1.0         # the bus's side and height; +Z to the Earth (the camera's housing)
HC = 1.2                 # the camera housing's height
COPPER = ("#B5652E", "#C9773A", "#A85A28")


def build():
    m = Model("cas500")
    flib.blanket_box(m, "bus", (0, 0, 0), (B, B, HB), COPPER, faces="xXyYzZ", seed=51, crinkle=0.016, panels=(2, 2))
    # the camera's housing: an eight-sided copper-blanket prism on the Earth deck
    z0, z1 = HB / 2, HB / 2 + HC
    rr = 0.5
    for k in range(8):
        a0, a1 = 2 * math.pi * k / 8 + math.pi / 8, 2 * math.pi * (k + 1) / 8 + math.pi / 8
        p0, p1 = V(rr * math.cos(a0), rr * math.sin(a0), 0), V(rr * math.cos(a1), rr * math.sin(a1), 0)
        mid = (p0 + p1) / 2
        n = unit(V(mid[0], mid[1], 0))
        u = unit(p1 - p0)
        flib.blanket(m, "housing", mid + V(0, 0, (z0 + z1) / 2), u, V(0, 0, 1), float(np.linalg.norm(p1 - p0)), HC, COPPER, seed=60 + k,
                     crinkle=0.014, panels=(1, 2))
    m.add("housing-top", "body", "#C9CED4", disc((0, 0, z1), (0, 0, 1), rr * 0.99, 8))
    m.add("aperture-cover", "mirror", "#1A2230", disc((0, 0, z1 + 0.012), (0, 0, 1), 0.3, 18))
    m.add("top-units", "body", "#E8E6DE", merge([box((0.32 * math.cos(a), 0.32 * math.sin(a), z1 + 0.05), (0.1, 0.1, 0.1), faces="xXyYZ") for a in (0.6, 2.3, 4.0)]))
    m.add("top-rod", "body", "#C9CED4", rod((0.0, -0.38, z1), (0.0, -0.38, z1 + 0.25), 0.02, 6))
    # four panels, each opened flat from the bus's foot (sky end), cells to the sky
    zf = -HB / 2 + 0.02
    PW, PL = 1.15, 1.0
    for n, u in (((1, 0, 0), (0, 1, 0)), ((-1, 0, 0), (0, -1, 0)), ((0, 1, 0), (-1, 0, 0)), ((0, -1, 0), (1, 0, 0))):
        n, u = V(n), V(u)
        c = n * (B / 2 + 0.06 + PL / 2) + V(0, 0, zf)
        m.add("panel-back", "body", "#3A3F48", box(c + V(0, 0, 0.012), (PL if abs(n[0]) else PW, PW if abs(n[0]) else PL, 0.02), faces="xXyYZ"))
        el, st = flush_field(c, n, np.cross(V(0, 0, -1), n), PL, PW, 5, 6, margin=0.02, gap=0.01)
        m.add("cells", "body", "#1C2236", el)
        m.add("cell-frame", "foil", "#C9A24A", st)
        m.add("hinge", "body", "#B9BEC6", rod(n * (B / 2) + V(0, 0, zf + 0.02), n * (B / 2 + 0.07) + V(0, 0, zf + 0.02), 0.02, 5))
    m.add("sensor-head", "body", "#E8E6DE", frustum((B / 2 - 0.2, -B / 2 - 0.005, -0.25), (B / 2 - 0.2, -B / 2 - 0.08, -0.25), 0.07, 0.07, 12))
    m.add("sep-ring", "body", "#B9BEC6", frustum((0, 0, -HB / 2 - 0.01), (0, 0, -HB / 2 - 0.14), 0.5, 0.52, 28, caps=False))
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
