"""MBZ-SAT (MBRSC, 2025), the UAE's high-resolution imaging satellite built in the UAE: forge #174 (families).

PUBLISHED: GCAT (J. McDowell, CC BY 4.0): 750 kg, 5.0 m long, 3.0 m across, 5.0 m span; built by MBRSC; launched January 2025.
LOOKED AT ONLY (MBRSC's picture of MBZ-SAT on its satellites page; in no file): a tall body in crinkled gold blanket, a hexagonal
deck with a gold rim at the end away from the telescope, units, thrusters and antennas on that deck; four wings of two panels each in an
X from the deck's corners; struts down the body to a ring at the far end.
OURS: every size within GCAT's (scaled by eye from the picture: the body 1.4 m across, 2.4 m tall; wings to make the 5.0 m span; GCAT's
5.0 m length is the stowed height and is not used); the end with the telescope is the Earth face (+Z).
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "mbzsat"
R, H = 0.7, 2.4
GOLDS = ("#C9A24A", "#E3C062", "#AE8833", "#D6B255")
PL, PW = 0.78, 0.55     # one panel: out along the wing, across


def build():
    m = Model("mbzsat")
    # the body: an octagonal prism of gold blanket
    n = 8
    pts = [(R * math.cos(2 * math.pi * k / n + math.pi / n), R * math.sin(2 * math.pi * k / n + math.pi / n)) for k in range(n)]
    for k in range(n):
        a, b = pts[k], pts[(k + 1) % n]
        mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        u = V((b[0] - a[0]) / L, (b[1] - a[1]) / L, 0)
        flib.blanket(m, "body-blanket", (mx, my, 0), u, (0, 0, 1), L, H, GOLDS, seed=221 + k, cut=0.2, crinkle=0.03, panels=(1, 3))
    m.add("core-ends", "body", "#3A3F48", merge([disc((0, 0, H / 2), (0, 0, 1), R * 0.95, n), disc((0, 0, -H / 2), (0, 0, -1), R * 0.95, n)]))
    # the Earth end (+Z): a silver ring, the telescope's dark opening
    m.add("ring", "body", "#B9BEC6", frustum((0, 0, H / 2), (0, 0, H / 2 + 0.08), R * 0.9, R * 0.9, 16, caps=False))
    m.add("aperture", "mirror", "#1A2230", disc((0, 0, H / 2 + 0.01), (0, 0, 1), R * 0.8, 16))
    m.add("struts", "body", "#B9BEC6", merge([rod((R * 0.98 * math.cos(a), R * 0.98 * math.sin(a), -H / 2), (R * 0.95 * math.cos(a + 0.5), R * 0.95 * math.sin(a + 0.5), H / 2), 0.012, 5) for a in [k * math.pi / 2 + 0.3 for k in range(4)]]))
    # the sky end (-Z): a hexagonal deck with a gold rim, units, thrusters, antennas
    zt = -H / 2
    hexr = 0.95
    m.add("deck-rim", "body", "#D6B255", frustum((0, 0, zt), (0, 0, zt - 0.16), hexr, hexr, 6, caps=False))
    m.add("deck", "body", "#8E959F", disc((0, 0, zt - 0.16), (0, 0, -1), hexr, 6))
    m.add("deck-under", "body", "#3A3F48", disc((0, 0, zt), (0, 0, 1), hexr, 6, r_in=R * 0.95))
    zd = zt - 0.16
    m.add("units", "body", "#E3C062", merge([box((0.3 * math.cos(a), 0.3 * math.sin(a), zd - 0.05), (0.14, 0.14, 0.1), faces="xXyYz") for a in (0.4, 2.5, 4.4)]))
    m.add("thrusters", "body", "#B9BEC6", merge([frustum((0.62 * math.cos(a), 0.62 * math.sin(a), zd), (0.62 * math.cos(a), 0.62 * math.sin(a), zd - 0.1), 0.025, 0.045, 10) for a in (1.0, 3.1, 5.2)]))
    m.add("antennas", "body", "#EDEDE9", merge([frustum((-0.1, -0.35, zd), (-0.1, -0.35, zd - 0.14), 0.03, 0.03, 8), frustum((0.15, 0.4, zd), (0.15, 0.4, zd - 0.12), 0.04, 0.06, 10)]))
    flib.tracker_clear(m, (-0.45, 0.2, zd - 0.03), (-0.3, 0.3, -1), up=(1, 0, 0), r=0.035)
    # four wings of two panels in an X from the deck's corners, cells towards -Z
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2
        out, side = V(math.cos(a), math.sin(a), 0), V(-math.sin(a), math.cos(a), 0)
        base = out * (hexr - 0.02) + V(0, 0, zd + 0.06)
        m.add("yoke", "body", "#8E959F", merge([rod(base + side * s, base + out * 0.18, 0.014, 5) for s in (-0.12, 0.12)]))
        for j in range(2):
            c = base + out * (0.18 + PL / 2 + j * (PL + 0.03))
            el, st = flush_field(c, side, out, PW, PL, 3, 5, margin=0.02, gap=0.008)
            m.add("cells", "solar-panel", "#1C2236", el)
            m.add("cell-frame", "body", "#B9BEC6", st)
            back_el, back_st = flush_field(c + V(0, 0, 0.02), out, side, PL, PW, 1, 1, margin=0.0, gap=0.0)
            m.add("panel-back", "body", "#3A3F48", merge([back_el, back_st]))
    return palette(m, {(None, "#1E2025"): "#3A3F48", (None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#B9BEC6", (None, "#1A2230"): "#1A2230"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
