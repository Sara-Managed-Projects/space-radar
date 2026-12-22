"""Etihad-SAT (MBRSC with Satrec Initiative, 2025), the UAE's first radar satellite: forge #174 (families).

PUBLISHED (Wikipedia's Etihad-SAT, read 2026-12-22): a synthetic-aperture radar satellite built by MBRSC with Satrec Initiative; three
imaging modes; launched 15 March 2025 on Falcon 9. GCAT (J. McDowell, CC BY 4.0): 220 kg, 1.0 m by 1.0 m, 5.0 m span.
LOOKED AT ONLY (MBRSC's photographs on its Etihad-SAT pages: the satellite in a thermal-vacuum chamber, and the mission-control screen's
drawing of it deployed; in no file): a long flat radar antenna, white on its face, a row of units and brackets along its back; the bus
behind its middle, wrapped in copper-coloured blanket; one panel of cells on a post above the bus.
OURS: every size (the antenna 5.0 m long to make GCAT's span, 0.7 m wide; the bus at GCAT's 1.0 m); the antenna's face is the Earth
face (+Z), though the real one looks to the side.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "etihadsat"
AL, AW, AT = 5.0, 0.7, 0.08      # the antenna: along X, across Y, thick
BX, BY, BZ = 0.9, 0.62, 0.62      # the bus behind it
COPPER = ("#C27A34", "#D08A42", "#B46C2A")


def build():
    m = Model("etihadsat")
    # the antenna: five leaves with seams, a white face (+Z), a dark back
    leaves = 5
    lw = (AL - 0.02 * (leaves - 1)) / leaves
    for k in range(leaves):
        x = -AL / 2 + lw / 2 + k * (lw + 0.02)
        m.add("antenna-leaf", "body", "#B9BEC6", box((x, 0, 0), (lw, AW, AT), faces="xXyYz"))
        el, st = flush_field((x, 0, AT / 2), (1, 0, 0), (0, 1, 0), lw, AW, 6, 3, margin=0.03, gap=0.01)
        m.add("tiles", "body", "#D9D9D3", el)
        m.add("antenna-face", "body", "#EDEDE9", st)
        # units and brackets along the back
        m.add("back-units", "body", "#5A5F68", merge([box((x + dx, sy * 0.22, -AT / 2 - 0.035), (0.12, 0.1, 0.07), faces="xXyYz") for dx in (-0.25, 0.25) for sy in (-1, 1)]))
        m.add("brackets", "body", "#8E959F", merge([box((x + dx, 0, -AT / 2 - 0.012), (0.04, AW - 0.06, 0.024), faces="xXyYz") for dx in (-lw / 2 + 0.06, lw / 2 - 0.06)]))
    m.add("hinges", "body", "#3A3F48", merge([box((-AL / 2 + lw + 0.01 + k * (lw + 0.02), sy * 0.25, 0), (0.03, 0.08, AT + 0.01), faces="yYzZ") for k in range(leaves - 1) for sy in (-1, 1)]))
    # the bus behind the middle, in copper blanket, on a frame
    zb = -AT / 2 - 0.12 - BZ / 2
    m.add("frame", "body", "#B9BEC6", merge([box((sx * (BX / 2 - 0.03), sy * (BY / 2 - 0.03), -AT / 2 - 0.06), (0.05, 0.05, 0.12), faces="xXyY") for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("bus-core", "body", "#3A3F48", box((0, 0, zb), (BX - 0.01, BY - 0.01, BZ - 0.01), faces=""))
    flib.blanket_box(m, "bus-blanket", (0, 0, zb), (BX, BY, BZ), COPPER, faces="xXyYzZ", seed=151, cut=0.12, crinkle=0.024, panels=(2, 2))
    zt = zb - BZ / 2
    # the wing: one panel on a post above the bus, tilted a little
    m.add("post", "body", "#8E959F", rod((0, 0, zt), (0, 0, zt - 0.45), 0.025, 8))
    pc = V(0.25, 0, zt - 0.47)
    m.add("panel-back", "body", "#2A2D33", box(pc + V(0, 0, 0.012), (1.6, 1.0, 0.02), faces="xXyYZ"))
    el, st = flush_field(pc, (0, 1, 0), (1, 0, 0), 1.0, 1.6, 6, 10, margin=0.03, gap=0.008)
    m.add("cells", "solar-panel", "#2C3A8C", el)
    m.add("cell-frame", "body", "#8E959F", st)
    # the sky deck's units
    m.add("s-band", "body", "#EDEDE9", frustum((-0.32, 0.2, zt), (-0.32, 0.2, zt - 0.1), 0.03, 0.03, 8))
    m.add("gps", "body", "#EDEDE9", box((0.32, -0.2, zt - 0.01), (0.1, 0.1, 0.02), faces="xXyYz"))
    flib.tracker_clear(m, (-0.3, -0.2, zt - 0.03), (-0.3, -0.3, -1), up=(1, 0, 0), r=0.03)
    flib.harness(m, [(BX / 2 + 0.03, 0.15, zb + 0.2), (BX / 2 + 0.03, 0.15, zb - 0.2), (BX / 2 + 0.03, -0.1, zb - 0.25)], r=0.012, clips="#5A5F68")
    return palette(m, {(None, "#1E2025"): "#2A2D33", (None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#B9BEC6", (None, "#1A2230"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
