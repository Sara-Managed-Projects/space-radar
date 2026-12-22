"""FORMOSAT-5 (NSPO, Taiwan, 2017): forge #174 (families).

PUBLISHED (Wikipedia's Formosat-5, read 2026-12-22): about 450 to 475 kg; an octagonal prism 2.8 m tall and 1.6 m wide; foldable
solar panels; the Optical Remote Sensing Instrument, a telescope of 2 m panchromatic and 4 m colour resolution; launched 24 August
2017 on Falcon 9. GCAT (J. McDowell, CC BY 4.0): 525 kg, 4.5 m span.
LOOKED AT ONLY (an artist's concept on Wikimedia Commons, CC BY-SA 4.0, by Y.-C. Tsai; in no file): the gold-blanket octagonal
prism; two near-square panels of cells, one each side, on yokes at mid-height in one plane; a dark rim and aperture at the Earth
end; small units and antennas at the other end.
OURS: the panels' size (to make GCAT's 4.5 m span); every small part; the telescope's end is the Earth face (+Z).
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "formosat5"
R, H = 0.8, 2.8            # the octagon's circumradius-ish half-width and height, +Z to the Earth
PS = 1.3                   # one panel, square


def build():
    m = Model("formosat5")
    a = R / math.cos(math.pi / 8)            # circumradius so the flats sit at R (1.6 m across flats)
    pts = [V(a * math.cos(2 * math.pi * k / 8 + math.pi / 8), a * math.sin(2 * math.pi * k / 8 + math.pi / 8), 0) for k in range(8)]
    for k in range(8):
        p0, p1 = pts[k], pts[(k + 1) % 8]
        mid = (p0 + p1) / 2
        u = unit(p1 - p0)
        flib.blanket(m, "body-blanket", mid, u, V(0, 0, 1), float(np.linalg.norm(p1 - p0)), H, flib.FOIL_GOLD, seed=110 + k,
                     cut=0.24, crinkle=0.024, panels=(1, 3))
    m.add("core", "body", "#2A2D33", merge([disc((0, 0, -H / 2), (0, 0, -1), a * 0.985, 8), disc((0, 0, H / 2), (0, 0, 1), a * 0.985, 8)]))
    # the Earth end: a dark rim and the telescope's aperture
    m.add("rim", "body", "#14171C", frustum((0, 0, H / 2 + 0.005), (0, 0, H / 2 + 0.16), R * 0.92, R * 0.95, 24, caps=False))
    m.add("rim-lip", "body", "#14171C", disc((0, 0, H / 2 + 0.16), (0, 0, 1), R * 0.95, 24, r_in=R * 0.82))
    m.add("aperture", "mirror", "#1C2236", disc((0, 0, H / 2 + 0.02), (0, 0, 1), R * 0.82, 24))
    # the sky end: units, two antennas, a star tracker
    m.add("top-units", "body", "#E8E6DE", merge([box((0.25, 0.2, -H / 2 - 0.08), (0.2, 0.16, 0.16), faces="xXyYz"),
                                                box((-0.3, -0.1, -H / 2 - 0.06), (0.16, 0.24, 0.12), faces="xXyYz")]))
    m.add("antennas", "body", "#B9BEC6", merge([frustum((x, -0.35, -H / 2 - 0.01), (x, -0.35, -H / 2 - 0.35), 0.03, 0.05, 8) for x in (-0.05, 0.12)]))
    flib.tracker_clear(m, (0.2, -0.3, -H / 2 - 0.03), (0.3, -0.3, -1), up=(1, 0, 0), r=0.035)
    # two panels on yokes at mid-height, out along +-X, in the X-Z plane, cells on +Y
    for s in (-1, 1):
        x0 = s * (R + 0.15)
        m.add("yoke", "body", "#B9BEC6", merge([rod((s * (R - 0.01), 0, z), (x0, 0, z), 0.025, 6) for z in (-0.3, 0.3)]))
        c = V(x0 + s * PS / 2, 0, 0)
        m.add("panel-back", "body", "#3A3F48", box(c - V(0, 0.012, 0), (PS, 0.02, PS), faces="xXyzZ"))
        el, st = flush_field(c + V(0, -0.002, 0), (0, 0, 1), (1, 0, 0), PS, PS, 8, 8, margin=0.02, gap=0.008)
        m.add("cells", "solar-panel", "#2C3A8C", el)
        m.add("cell-frame", "body", "#C9CED4", st)
    m.add("sep-ring", "body", "#5A5F68", frustum((0, 0, -H / 2 - 0.005), (0, 0, -H / 2 - 0.05), 0.5, 0.5, 24, caps=False))
    return palette(m, {(None, "#1E2025"): "#2A2D33", (None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#B9BEC6", (None, "#1A2230"): "#1C2236"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
