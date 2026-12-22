"""FORMOSAT-8A (TASA, 2025), the first of Taiwan's FORMOSAT-8 imaging constellation: forge #174 (families).

PUBLISHED (Wikipedia's Formosat-8, read 2026-12-22): the first of eight high-resolution optical satellites from the Taiwan Space
Agency, built from FORMOSAT-5; launched 28 November 2025 on Transporter-15. GCAT (J. McDowell, CC BY 4.0): 380 kg, 1.6 m long,
1.2 m across, 4.4 m span.
LOOKED AT ONLY (the spacecraft model on Wikimedia Commons, CC BY-SA 4.0; in no file): a gold box; on one face a large ring round the
telescope's opening with four dark squares inside it; striped radiators at its corners; two flat wings of cells out from the sides on
short hinges; a small panel on the far end; small units low on the sides.
OURS: every size within GCAT's (scaled by eye from the picture); the face with the ring is the Earth face (+Z).
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "formosat8a"
SX, SY, SZ = 1.2, 1.2, 1.6
GOLDS = ("#C9A24A", "#E3C062", "#AE8833", "#D6B255")
PW, PH = 1.55, 1.05          # one wing: out along X, along Z


def build():
    m = Model("formosat8a")
    m.add("core", "body", "#3A3F48", box((0, 0, 0), (SX, SY, SZ), faces="Z"))
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (SX, SY, SZ), GOLDS, faces="xXyYz", seed=201, cut=0.11, crinkle=0.024, panels=(2, 3))
    # the Earth face: a gold plate, a raised ring round the opening, four dark squares inside, striped radiators at the corners
    z = SZ / 2
    m.add("earth-plate", "body", "#E3C062", box((0, 0, z + 0.01), (SX, SY, 0.02), faces="xXyYZ"))
    z += 0.02
    m.add("ring", "body", "#C9A24A", frustum((0, 0, z), (0, 0, z + 0.05), 0.42, 0.42, 20, caps=False))
    m.add("ring-top", "body", "#E3C062", disc((0, 0, z + 0.05), (0, 0, 1), 0.44, 20, r_in=0.36))
    m.add("ring-inner", "body", "#AE8833", frustum((0, 0, z + 0.05), (0, 0, z + 0.005), 0.36, 0.36, 20, caps=False))
    m.add("ring-floor", "body", "#C9A24A", disc((0, 0, z + 0.005), (0, 0, 1), 0.36, 20))
    m.add("windows", "mirror", "#1A2230", merge([box((dx, dy, z + 0.012), (0.12, 0.12, 0.01), faces="Z") for dx, dy in ((0.16, 0), (-0.16, 0), (0, 0.16), (0, -0.16))]))
    rads = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            for k in range(3):
                rads.append(box((sx * (SX / 2 - 0.12), sy * (SY / 2 - 0.08 - k * 0.05), z + 0.006), (0.18, 0.02, 0.012), faces="xXyYZ"))
    m.add("radiators", "body", "#D3D7DC", merge(rads))
    m.add("latches", "body", "#B9BEC6", merge([box((sx * 0.3, sy * (SY / 2 + 0.03), SZ / 2 - 0.08), (0.12, 0.06, 0.1), faces="xXyYzZ") for sx in (-1, 1) for sy in (-1, 1)]))
    # two wings on short hinges out along +-X, cells on +Y... the picture shows them in the plane of the long side
    for s in (-1, 1):
        x0 = s * (SX / 2 + 0.06)
        m.add("hinge", "body", "#8E959F", merge([box((s * (SX / 2 + 0.03), 0, zz), (0.06, 0.05, 0.08), faces="xXyYzZ") for zz in (-0.35, 0.35)]))
        cx = x0 + s * PW / 2
        m.add("panel-back", "body", "#8E7A5A", box((cx, -0.012, 0.1), (PW, 0.02, PH), faces="xXyzZ"))
        el, st = flush_field((cx, 0, 0.1), (0, 0, 1), (1, 0, 0), PH, PW, 8, 10, margin=0.03, gap=0.006)
        m.add("cells", "solar-panel", "#1C2236", el)
        m.add("cell-frame", "body", "#8E959F", st)
    # the small panel on the sky end, units low on a side, the sep ring
    zt = -SZ / 2
    el, st = flush_field((0, SY / 2 - 0.2, zt - 0.04), (1, 0, 0), (0, -1, 0), 0.5, 0.28, 5, 3, margin=0.02, gap=0.006)
    m.add("cells", "solar-panel", "#1C2236", el)
    m.add("top-panel", "body", "#8E959F", st)
    m.add("top-panel-back", "body", "#3A3F48", box((0, SY / 2 - 0.2, zt - 0.03), (0.5, 0.28, 0.02), faces="xXyYZ"))
    m.add("thruster", "body", "#B9BEC6", frustum((0.2, -SY / 2, -0.45), (0.2, -SY / 2 - 0.08, -0.45), 0.03, 0.04, 10))
    m.add("sep-ring", "body", "#B9BEC6", frustum((0, -0.15, zt), (0, -0.15, zt - 0.05), 0.25, 0.25, 18, caps=False))
    flib.tracker_clear(m, (-0.35, -0.35, zt - 0.03), (-0.3, -0.3, -1), up=(1, 0, 0), r=0.03)
    return palette(m, {(None, "#1E2025"): "#3A3F48", (None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#B9BEC6", (None, "#1A2230"): "#1A2230"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
