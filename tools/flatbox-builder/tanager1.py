"""Tanager-1 (Planet with Carbon Mapper and NASA JPL, 2024), Planet's first hyperspectral satellite: forge #174 (families).

PUBLISHED (Planet's announcements, read 2026-12-22): an imaging spectrometer designed at NASA JPL (400 to 2500 nm, over 400 bands,
30 m) on Planet's smallsat bus; launched 16 August 2024 on Transporter-11. GCAT (J. McDowell, CC BY 4.0): 150 kg, 2.3 m long,
0.6 m across, 3.0 m span.
LOOKED AT ONLY (Planet's photographs of the satellite in the clean room, stowed and with its wings out, and its rendering, on
Planet's "Tanager-1 is ready for launch" page; in no file): a tall box with a silver blanket over its middle; five dark panels of
cells in one plane: two each side and one above the body; the spectrometer's dark aperture at the foot.
OURS: every size within GCAT's length and span (scaled by eye from the photographs); the foot with the aperture is the Earth face (+Z).
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "tanager1"
BX, BY, BZ = 0.6, 0.42, 1.2
PW, PH = 0.56, 0.9         # a side panel: along X, along Z
SILVER = ("#C9CED4", "#B9BEC6", "#D6DADF")


def panel(m, c, w, h, nu, nv):
    m.add("panel-back", "body", "#2A2D33", box(c - V(0, 0.012, 0), (w, 0.02, h), faces="xXyzZ"))
    el, st = flush_field(c - V(0, 0.002, 0), (0, 0, 1), (1, 0, 0), h, w, nv, nu, margin=0.02, gap=0.008)
    m.add("cells", "solar-panel", "#1C2236", el)
    m.add("cell-frame", "body", "#8E959F", st)


def build():
    m = Model("tanager1")
    m.add("core", "body", "#3A3F48", box((0, 0, 0), (BX, BY, BZ), faces="xXzZ"))
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (BX, BY, BZ), SILVER, faces="yY", seed=131, cut=0.1, crinkle=0.02, panels=(2, 3))
    m.add("rails", "body", "#5A5F68", merge([box((sx * (BX / 2 + 0.01), sy * (BY / 2 - 0.02), 0), (0.02, 0.04, BZ), faces="xXyY") for sx in (-1, 1) for sy in (-1, 1)]))
    # the spectrometer at the foot (+Z): a dark box with its aperture, a white unit and an antenna beside it
    m.add("instrument", "body", "#2A2D33", box((0.05, 0, BZ / 2 + 0.09), (0.36, 0.3, 0.18), faces="xXyYZ"))
    m.add("aperture", "mirror", "#1A2230", box((0.05, 0, BZ / 2 + 0.185), (0.2, 0.14, 0.01), faces="Z"))
    m.add("unit", "body", "#E8E6DE", box((-0.21, 0.08, BZ / 2 + 0.05), (0.1, 0.12, 0.1), faces="xXyYZ"))
    m.add("antenna", "body", "#E8E6DE", frustum((-0.2, -0.12, BZ / 2), (-0.2, -0.12, BZ / 2 + 0.12), 0.03, 0.05, 10))
    # five panels in the plane just off the +Y face: two out each side along X, one above the body (-Z)
    y = BY / 2 + 0.05
    for s in (-1, 1):
        for k in range(2):
            x = s * (BX / 2 + 0.04 + PW / 2 + k * (PW + 0.02))
            panel(m, V(x, y, 0.05), PW, PH, 4, 7)
        m.add("hinges", "body", "#B9BEC6", merge([box((s * (BX / 2 + 0.02), y - 0.01, z), (0.04, 0.03, 0.05), faces="xXyYzZ") for z in (-0.3, 0.35)]))
    panel(m, V(0, y, -BZ / 2 - 0.04 - 0.4), 0.55, 0.8, 4, 6)
    m.add("standoffs", "body", "#5A5F68", merge([box((x, BY / 2 + 0.018, z), (0.04, 0.036, 0.04), faces="xXzZ") for x in (-0.2, 0.2) for z in (-0.4, 0.4)]))
    flib.tracker_clear(m, (0.2, -0.12, -BZ / 2 - 0.03), (0.3, -0.3, -1), up=(1, 0, 0), r=0.03)
    flib.harness(m, [(0.25, -BY / 2 - 0.03, -0.4), (0.25, -BY / 2 - 0.03, 0.4), (0.0, -BY / 2 - 0.03, 0.5)], r=0.012, clips="#5A5F68")
    return palette(m, {(None, "#1E2025"): "#2A2D33", (None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#B9BEC6", (None, "#1A2230"): "#1C2236"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
