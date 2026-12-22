"""Eu:CROPIS (DLR, 2018), the spinning biology satellite on DLR's Compact Satellite bus: forge #174 (families).

PUBLISHED (Wikipedia's EuCROPIS, read 2026-12-22): 250 kg; a cylindrical body 1.0 m across and 1.13 m long that turns about its long
axis to make a fraction of the Moon's and Mars's gravity; four deployable fixed solar arrays, 2.88 m across with them deployed;
launched 3 December 2018 on Falcon 9; DLR's Compact Satellite bus.
LOOKED AT ONLY (DLR's render of the satellite after launch on Wikimedia Commons, CC BY 3.0; in no file): a short cylinder with a
brushed silver end plate, its rim cut into four flats where the panels' struts meet it; four near-square panels of cells out in the
plane of that end, each on two pairs of struts; darker bands and units round the cylinder's side.
OURS: the panels' size (to make the published 2.88 m) and every small part; the end plate with the panels faces the sky (-Z), the
other end the Earth (+Z), which is only how the app shows it (the craft spins).
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "eucropis"
R, H = 0.5, 1.13
PL, PW = 0.84, 0.78         # one panel: out along its arm, across


def build():
    m = Model("eucropis")
    m.add("cylinder", "body", "#B9BEC6", frustum((0, 0, -H / 2 + 0.06), (0, 0, H / 2), R, R, 24, caps=False))
    m.add("bands", "body", "#3A3F48", merge([frustum((0, 0, z), (0, 0, z + 0.08), R + 0.006, R + 0.006, 24, caps=False) for z in (-0.25, 0.2)]))
    flib.blanket(m, "side-blanket", (0, -R - 0.012, 0.0), (1, 0, 0), (0, 0, 1), 0.36, 0.3, flib.FOIL_GOLD, seed=121, cut=0.08, crinkle=0.012, panels=(1, 1))
    m.add("earth-end", "body", "#8E959F", disc((0, 0, H / 2), (0, 0, 1), R, 24))
    m.add("earth-units", "body", "#E8E6DE", merge([box((0.2, 0.1, H / 2 + 0.05), (0.14, 0.12, 0.1), faces="xXyYZ"), box((-0.15, -0.2, H / 2 + 0.04), (0.1, 0.1, 0.08), faces="xXyYZ")]))
    m.add("antenna", "body", "#E8E6DE", frustum((-0.25, 0.2, H / 2), (-0.25, 0.2, H / 2 + 0.14), 0.04, 0.04, 10))
    # the sky end: a brushed plate cut into four flats, a small boss in the middle
    zt = -H / 2
    m.add("end-plate", "body", "#C9CED4", frustum((0, 0, zt + 0.06), (0, 0, zt), R + 0.04, R + 0.04, 16, caps=False))
    m.add("end-plate-face", "body", "#D3D7DC", disc((0, 0, zt), (0, 0, -1), R + 0.04, 16))
    m.add("boss", "body", "#5A5F68", frustum((0, 0, zt), (0, 0, zt - 0.05), 0.05, 0.04, 12))
    # four panels in the plane of the sky end, each on two strut pairs
    for k in range(4):
        a = math.pi / 2 * k
        out, side = V(math.cos(a), math.sin(a), 0), V(-math.sin(a), math.cos(a), 0)
        c = out * (R + 0.1 + PL / 2) + V(0, 0, zt + 0.03)
        el, st = flush_field(c - V(0, 0, 0.011), side, out, PW, PL, 7, 7, margin=0.02, gap=0.008)
        m.add("cells", "solar-panel", "#2C3A8C", el)
        m.add("cell-frame", "body", "#C9CED4", st)
        m.add("panel-back", "body", "#3A3F48", box(c, (PL if abs(out[0]) > 0.5 else PW, PW if abs(out[0]) > 0.5 else PL, 0.02), faces="xXyYZ"))
        for sd in (-0.22, 0.22):
            p0 = out * (R + 0.02) + side * sd + V(0, 0, zt + 0.03)
            m.add("struts", "body", "#B9BEC6", merge([rod(p0, p0 + out * 0.12, 0.014, 6), rod(p0 + V(0, 0, 0.06), p0 + out * 0.12, 0.01, 5)]))
    flib.tracker_clear(m, (0.3, -0.3, H / 2 + 0.03), (0.3, -0.3, 1), up=(1, 0, 0), r=0.03)
    return palette(m, {(None, "#1E2025"): "#2A2D33", (None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#B9BEC6", (None, "#1A2230"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
