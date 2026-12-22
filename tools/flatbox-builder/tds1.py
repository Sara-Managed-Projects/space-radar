"""TechDemoSat-1 (SSTL for the UK's Technology Strategy Board, 2014): forge #174 (families).

PUBLISHED (SSTL's TechDemoSat-1 page, read 2026-12-22): 150 kg; launched 8 July 2014 on Soyuz-Fregat into a 635 km sun-synchronous
orbit; eight payloads, among them SSTL's GNSS reflectometry receiver with a high-gain nadir antenna, a de-orbit sail and a sea-state
payload. GCAT (J. McDowell, CC BY 4.0): 157 kg, SSTL-150, 1.0 m by 1.0 m.
LOOKED AT ONLY (SSTL's clean-room photograph on that page; in no file): a box with a bright silver frame and a panel of dark cells on
a side; a gold-wrapped deck; a yellow square antenna face with four spiral elements; a long beam in silver blanket out from one side;
small copper-faced sensors on the corners.
OURS: every size (scaled by eye from the photograph against GCAT's 1.0 m); which way it flies (the spiral antenna on the Earth face,
+Z); the beam's length.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "tds1"
B, H = 0.8, 0.65
SILVER = ("#C9CED4", "#B9BEC6")


def build():
    m = Model("tds1")
    m.add("frame", "body", "#E8E6DE", box((0, 0, 0), (B, B, H), faces="yY"))
    for s in (-1, 1):
        el, st = flush_field((s * (B / 2 + 0.006), 0, 0), (0, s, 0), (0, 0, 1), B - 0.12, H - 0.12, 6, 5, margin=0.02, gap=0.01)
        m.add("cells", "solar-panel", "#1C2236", el)
        m.add("cell-frame", "body", "#5A5F68", st)
        m.add("side-plate", "body", "#8E959F", box((s * (B / 2 - 0.004), 0, 0), (0.008, B, H), faces="xX"[(s + 1) // 2]))
        m.add("handles", "body", "#2A2D33", merge([rod((s * (B / 2 + 0.03), y, -0.15), (s * (B / 2 + 0.03), y, 0.15), 0.012, 5) for y in (-0.34, 0.34)]))
    flib.blanket_box(m, "deck-foil", (0, 0, 0), (B, B, H), ("#C9A24A",), faces="z", seed=141, cut=0.1, crinkle=0.016, panels=(2, 2))
    m.add("earth-deck", "body", "#B9BEC6", box((0, 0, H / 2 + 0.01), (B, B, 0.02), faces="xXyYZ"))
    # the GNSS-R nadir antenna: a yellow square with four spirals on the Earth deck
    m.add("gnssr-face", "body", "#D9C04A", box((-0.12, 0.05, H / 2 + 0.05), (0.36, 0.36, 0.06), faces="xXyYZ"))
    spirals = []
    for cx, cy in ((-0.21, -0.04), (-0.03, -0.04), (-0.21, 0.14), (-0.03, 0.14)):
        pts = [V(cx + 0.006 * t * math.cos(t), cy + 0.006 * t * math.sin(t), H / 2 + 0.085) for t in [i * 0.6 for i in range(2, 19)]]
        spirals += [rod(pts[i], pts[i + 1], 0.004, 3) for i in range(len(pts) - 1)]
    m.add("spirals", "body", "#8A6A2A", merge(spirals))
    # the long beam in silver blanket out along +Y at the Earth side
    flib.blanket_box(m, "beam-blanket", (0.15, B / 2 + 0.38, H / 2 - 0.15), (0.26, 0.72, 0.26), SILVER, faces="xXYzZ", seed=143, cut=0.1, crinkle=0.016, panels=(1, 3))
    m.add("beam-strap", "body", "#D9C04A", box((0.15, B / 2 + 0.06, H / 2 - 0.15), (0.3, 0.04, 0.3), faces="xXzZ"))
    # copper-faced sensors on the corners, a GPS patch, an S-band antenna and the separation ring
    m.add("sensors", "body", "#A8743A", merge([frustum((sx * (B / 2 - 0.08), -B / 2 - 0.002, sz), (sx * (B / 2 - 0.08), -B / 2 - 0.04, sz), 0.05, 0.05, 12) for sx in (-1, 1) for sz in (-0.2, 0.2)]))
    m.add("gps", "body", "#E8E6DE", box((0.25, -0.25, -H / 2 - 0.03), (0.12, 0.12, 0.02), faces="xXyYz"))
    m.add("s-band", "body", "#E8E6DE", frustum((-0.25, -0.25, -H / 2 - 0.01), (-0.25, -0.25, -H / 2 - 0.12), 0.03, 0.03, 8))
    flib.tracker_clear(m, (0.25, 0.25, -H / 2 - 0.03), (0.3, 0.3, -1), up=(1, 0, 0), r=0.03)
    m.add("sep-ring", "body", "#5A5F68", frustum((0, 0, -H / 2 - 0.015), (0, 0, -H / 2 - 0.07), 0.22, 0.22, 18, caps=False))
    return palette(m, {(None, "#1E2025"): "#2A2D33", (None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#B9BEC6", (None, "#1A2230"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
