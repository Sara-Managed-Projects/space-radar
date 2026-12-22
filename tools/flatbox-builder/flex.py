"""An illustrative form of FLEX, ESA's FLuorescence EXplorer (Thales Alenia Space on the Myriade bus, launched 2026): forge #174 (families).

PUBLISHED (Wikipedia's FLEX (satellite), read 2026-12-22): ESA's eighth Earth Explorer; 425 kg; Thales Alenia Space on the Myriade
bus; 700 W; Leonardo's FLORIS imaging spectrometer; launched 15 September 2026 on Vega C with Sentinel-3C, to fly in tandem with it.
LOOKED AT ONLY (ESA's rendering 'ESA's photosynthesis mission' on Wikimedia Commons, CC BY-SA 3.0 IGO; in no file): a box in black
blanket with white radiator panels on a side; the instrument's dark housing with two small ports on the Earth side; a wing of two
square panels out each side on short hinges, their backs dark with orange harness runs.
OURS: every size, so the card says it is a form (no dimensions are published: the body 1.1 x 1.0 x 1.2 m and the panels 0.85 m square are estimated from the
rendering against the Myriade platform); the instrument's side is the Earth face (+Z).
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "flex"
SX, SY, SZ = 1.1, 1.0, 1.2
BLACKS = ("#1E2025", "#2A2D33", "#24272D")
P = 0.85


def build():
    m = Model("flex")
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (SX, SY, SZ), BLACKS, faces="xXyz", seed=301, cut=0.12, crinkle=0.02, panels=(2, 3))
    m.add("core", "body", "#3A3F48", box((0, 0, 0), (SX - 0.01, SY - 0.01, SZ - 0.01), faces="YZ"))
    # white radiators on +Y, in a grid
    el, st = flush_field((0, SY / 2, 0.05), (-1, 0, 0), (0, 0, 1), SX - 0.2, SZ - 0.25, 2, 3, margin=0.0, gap=0.03)
    m.add("radiators", "body", "#EDEDE9", el)
    m.add("radiator-frame", "body", "#8E959F", st)
    # the instrument on the Earth face: a dark housing with two ports and a silver baffle
    z = SZ / 2
    m.add("deck", "body", "#5A5F68", box((0, 0, z + 0.01), (SX, SY, 0.02), faces="xXyYZ"))
    z += 0.02
    m.add("floris", "body", "#2A2D33", box((0.1, 0, z + 0.2), (0.6, 0.55, 0.4), faces="xXyYZ"))
    m.add("ports", "body", "#B9BEC6", merge([frustum((x, -0.1, z + 0.4), (x, -0.1, z + 0.48), 0.06, 0.07, 12, caps=False) for x in (-0.05, 0.25)]))
    m.add("port-glass", "mirror", "#1A2230", merge([disc((x, -0.1, z + 0.46), (0, 0, 1), 0.055, 12) for x in (-0.05, 0.25)]))
    m.add("x-band", "body", "#EDEDE9", frustum((-0.4, 0.3, z), (-0.4, 0.3, z + 0.12), 0.04, 0.06, 10))
    # the sky face: units, trackers, the separation ring
    zt = -SZ / 2
    m.add("sep-ring", "body", "#B9BEC6", frustum((0, 0, zt), (0, 0, zt - 0.06), 0.3, 0.3, 18, caps=False))
    m.add("s-band", "body", "#EDEDE9", frustum((0.4, 0.35, zt), (0.4, 0.35, zt - 0.1), 0.03, 0.03, 8))
    flib.tracker_clear(m, (-0.4, -0.35, zt - 0.03), (-0.3, -0.3, -1), up=(1, 0, 0), r=0.035)
    flib.tracker_clear(m, (0.4, -0.35, zt - 0.03), (0.3, -0.3, -1), up=(1, 0, 0), r=0.035)
    # a wing of two square panels out along each of +-X; cells on -Y, the dark backs with orange harness runs on +Y
    for s in (-1, 1):
        x0 = s * (SX / 2 + 0.1)
        m.add("hinges", "body", "#B9BEC6", merge([box((s * (SX / 2 + 0.05), 0, zz), (0.1, 0.05, 0.06), faces="xXyYzZ") for zz in (-0.3, 0.3)]))
        for k in range(2):
            cx = x0 + s * (P / 2 + k * (P + 0.05))
            m.add("panel-back", "body", "#2A2D33", box((cx, 0.014, 0), (P, 0.024, P), faces="xXYzZ"))
            m.add("harness-runs", "body", "#C8642A", merge([box((cx, 0.0275, zz), (P - 0.1, 0.004, 0.012), faces="Y") for zz in (-0.2, 0.15)] + [box((cx + dx, 0.0275, 0), (0.012, 0.004, P - 0.2), faces="Y") for dx in (-0.2, 0.25)]))
            el, st = flush_field((cx, 0, 0), (1, 0, 0), (0, 0, 1), P, P, 5, 5, margin=0.03, gap=0.01)
            m.add("cells", "solar-panel", "#1C2236", el)
            m.add("cell-frame", "body", "#8E959F", st)
        m.add("panel-hinge", "body", "#B9BEC6", box((x0 + s * (P + 0.025), 0.014, 0), (0.05, 0.03, 0.1), faces="xXyYzZ"))
    return palette(m, {(None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#B9BEC6", (None, "#1A2230"): "#1A2230"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
