"""CO3D 1 to 4 (CNES and Airbus Defence and Space, 2025), the constellation that maps the Earth in 3D: forge #174 (families).

PUBLISHED (Airbus's press release of July 2025 and CNES's CO3D page, read 2026-12-22): four satellites of 285 kg each, built by
Airbus for CNES, launched 25-26 July 2025 on Vega-C VV27 into a 502 km sun-synchronous orbit, flown in pairs; an optical instrument
of about 50 cm resolution; electric thrusters. No size is published.
LOOKED AT ONLY (CNES's illustration of the constellation, (c) CNES/REACTIVE PROD 2025; in no file): a box with silver and white
sides; one end face in copper blanket carrying the instrument's two windows; two wings of cells hinged along the edges of one side
face and raised a little into a shallow V, each held by a strut; a patch of cells and small units on that face.
OURS: every size (scaled by eye from the illustration); the V's angle; which end looks at the Earth (the instrument's face, +Z).
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "co3d"
BX, BY, BZ = 0.9, 0.9, 1.15     # +Z to the Earth: the copper face with the instrument's windows
COPPER = ("#B5652E", "#C9773A", "#A85A28")
WY, WZ = 1.1, 1.05               # one wing: out along Y, along Z
TILT = math.radians(14)


def build():
    m = Model("co3d")
    m.add("body", "body", "#C9CED4", box((0, 0, 0), (BX, BY, BZ), faces="xXyYz"))
    # white panels standing off the +-Y sides
    m.add("side-panels", "body", "#E8E6DE", merge([box((0.1, s * (BY / 2 + 0.008), -0.15), (0.5, 0.016, 0.6), faces="yY") for s in (-1, 1)]))
    # the copper instrument face (+Z) with two windows
    flib.blanket(m, "instrument", (0, 0, BZ / 2 + 0.004), (1, 0, 0), (0, 1, 0), BX, BY, COPPER, seed=71, crinkle=0.012, panels=(2, 2))
    for y in (-0.18, 0.18):
        m.add("window-frame", "body", "#5A5F68", box((0.12, y, BZ / 2 + 0.03), (0.34, 0.3, 0.05), faces="xXyYZ"))
        m.add("window", "mirror", "#1A2230", box((0.12, y, BZ / 2 + 0.062), (0.26, 0.22, 0.01), faces="Z"))
    m.add("lower-block", "body", "#5A5F68", box((-0.3, 0, BZ / 2 + 0.05), (0.2, 0.36, 0.09), faces="xXyYZ"))
    # the -X face: a patch of cells and small units; the wings hinged along its +-Y edges, raised into a shallow V
    el, st = flush_field((-BX / 2 - 0.006, 0, 0), (0, 0, 1), (0, 1, 0), BZ - 0.3, 0.4, 3, 2, margin=0.02, gap=0.012)
    m.add("cells", "body", "#1C2236", el)
    m.add("cell-frame", "body", "#8E959E", st)
    m.add("deck-units", "body", "#E8E6DE", merge([box((-BX / 2 - 0.04, y, -BZ / 2 + 0.1), (0.08, 0.08, 0.08), faces="xyYzZ") for y in (-0.3, 0.3)]))
    for s in (-1, 1):
        hinge = V(-BX / 2 - 0.02, s * BY / 2, 0)
        out = V(-math.sin(TILT), s * math.cos(TILT), 0)
        n = unit(np.cross(out, V(0, 0, s)))           # the wing's sky-side normal
        if n[0] > 0: n = -n
        c = hinge + out * (WY / 2 + 0.04)
        back = c - n * 0.02
        m.add("wing-back", "body", "#3A3F48", quad(back - out * WY / 2 - V(0, 0, WZ / 2), back + out * WY / 2 - V(0, 0, WZ / 2),
                                                  back + out * WY / 2 + V(0, 0, WZ / 2), back - out * WY / 2 + V(0, 0, WZ / 2), 1, 1))
        el, st = flush_field(c, out, V(0, 0, 1) if np.cross(out, V(0, 0, 1)).dot(n) > 0 else V(0, 0, -1), WY, WZ, 6, 6, margin=0.02, gap=0.01)
        m.add("wing-cells", "body", "#22305A", el)
        m.add("wing-frame", "body", "#C9CED4", st)
        m.add("wing-yoke", "body", "#8E959E", rod(hinge, hinge + out * 0.06, 0.018, 5))
        m.add("wing-strut", "body", "#B9BEC6", rod(V(-0.1, s * (BY / 2 + 0.004), -BZ / 2 + 0.15), c + out * (WY / 2 - 0.1) - V(0, 0, WZ / 2 - 0.1) - n * 0.03, 0.008, 4))
    m.add("adapter-ring", "body", "#5A5F68", frustum((0, 0, -BZ / 2 - 0.005), (0, 0, -BZ / 2 - 0.08), 0.3, 0.3, 20, caps=False))
    m.add("thruster", "body", "#2A2D33", frustum((0.25, 0.25, -BZ / 2 - 0.005), (0.25, 0.25, -BZ / 2 - 0.08), 0.04, 0.06, 10, caps=False))
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
