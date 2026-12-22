"""VRSS-1 'Francisco de Miranda' (Venezuela's ABAE, built by CAST/DFH, 2012): forge #174 (families).

PUBLISHED: GCAT (J. McDowell, CC BY 4.0): 880 kg on CAST's CAST-2000 bus, 1.9 m long, 1.5 m across, 4.0 m span.
LOOKED AT ONLY (a photograph of a display model of VRSS-1 on Wikimedia Commons, CC BY 2.0, by Cristóbal Alvarado Minic; in no
file): a gold box; three gold rod antennas and a small dish on the top face; small panels of cells on the box's sides; a wing of three
panels out each side on a triangular yoke; a ring at the foot with the cameras' round windows inside it.
OURS: every size within GCAT's (scaled by eye from the picture; the picture's wings look longer than GCAT's span, and GCAT's span is
used); the foot with the cameras is the Earth face (+Z).
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "vrss1"
SX, SY, SZ = 1.5, 1.4, 1.9
GOLDS = ("#C9A24A", "#E3C062", "#AE8833", "#D6B255")
PW, PH, N = 0.34, 1.0, 3        # a wing panel: along X, along Z; panels per wing


def build():
    m = Model("vrss1")
    m.add("core", "body", "#3A3F48", box((0, 0, 0), (SX, SY, SZ), faces=""))
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (SX, SY, SZ), GOLDS, faces="xXyYzZ", seed=211, cut=0.17, crinkle=0.024, panels=(2, 3))
    # small panels of cells on the +-Y sides
    for s in (-1, 1):
        el, st = flush_field((0.25, s * (SY / 2 + 0.006), -0.35), (-s, 0, 0) if s > 0 else (1, 0, 0), (0, 0, 1), 0.5, 0.55, 3, 4, margin=0.02, gap=0.006)
        m.add("cells", "solar-panel", "#2C3A8C", el)
        m.add("cell-frame", "body", "#8E959F", st)
    # the Earth face (+Z): a ring with the cameras' windows inside
    z = SZ / 2
    m.add("ring", "body", "#D6B255", frustum((0, 0, z), (0, 0, z + 0.18), 0.5, 0.55, 16, caps=False))
    m.add("ring-lip", "body", "#E3C062", disc((0, 0, z + 0.18), (0, 0, 1), 0.57, 16, r_in=0.5))
    m.add("ring-floor", "body", "#AE8833", disc((0, 0, z + 0.03), (0, 0, 1), 0.5, 16))
    m.add("windows", "mirror", "#1A2230", merge([disc((dx, dy, z + 0.04), (0, 0, 1), 0.11, 14) for dx, dy in ((0.2, 0.1), (-0.2, 0.1), (0, -0.2))]))
    m.add("struts", "body", "#C9A24A", merge([rod((0.5 * dx, 0.5 * dy, z + 0.18), (0.62 * dx, 0.62 * dy, z), 0.012, 5) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))]))
    # the sky face (-Z): three gold rod antennas and a small dish
    zt = -SZ / 2
    m.add("rods", "body", "#E3C062", merge([rod((x, y, zt), (x, y, zt - 0.38), 0.022, 8) for x, y in ((0.35, 0.3), (0.05, 0.42), (-0.25, 0.3))]))
    m.add("rod-tips", "body", "#C9A24A", merge([frustum((x, y, zt - 0.38), (x, y, zt - 0.44), 0.035, 0.02, 8) for x, y in ((0.35, 0.3), (0.05, 0.42), (-0.25, 0.3))]))
    m.add("dish", "body", "#D6B255", frustum((-0.35, -0.3, zt - 0.1), (-0.35, -0.3, zt - 0.2), 0.05, 0.16, 14, caps=False))
    m.add("dish-stalk", "body", "#B9BEC6", rod((-0.35, -0.3, zt), (-0.35, -0.3, zt - 0.1), 0.02, 6))
    flib.tracker_clear(m, (0.4, -0.4, zt - 0.03), (0.3, -0.3, -1), up=(1, 0, 0), r=0.03)
    # a wing of three panels out each side on a triangular yoke, cells on -Y
    for s in (-1, 1):
        x0 = s * (SX / 2 + 0.2)
        m.add("yoke", "body", "#2C3A8C", merge([rod((s * SX / 2, 0, zz), (x0, 0, 0), 0.016, 6) for zz in (-0.35, 0.35)]))
        for k in range(N):
            cx = x0 + s * (PW / 2 + k * (PW + 0.02))
            m.add("panel-back", "body", "#3A3F48", box((cx, 0.012, 0), (PW, 0.02, PH), faces="xXYzZ"))
            el, st = flush_field((cx, 0, 0), (1, 0, 0), (0, 0, 1), PW, PH, 3, 6, margin=0.02, gap=0.006)
            m.add("cells", "solar-panel", "#2C3A8C", el)
            m.add("cell-frame", "body", "#8E959F", st)
    return palette(m, {(None, "#1E2025"): "#3A3F48", (None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#B9BEC6", (None, "#1A2230"): "#1A2230"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
