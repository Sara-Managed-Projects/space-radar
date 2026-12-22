"""THEOS-2 (GISTDA; Airbus Defence and Space's AstroBus-S, 2023), Thailand's 50 cm imaging satellite: forge #174 (families).

PUBLISHED (Wikipedia, THEOS-2, CC BY-SA 4.0, read 2026-12-22): AstroBus-S, about 455 kg with fuel, 1.2 m x 1.2 m x 1.8 m; 50 cm
panchromatic and 2 m multispectral; launched 9 October 2023 on Vega.
READ OFF PHOTOGRAPHS, LOOKED AT ONLY (Airbus's press photographs of 9 October 2023, "THEOS-2 front" and "THEOS-2 satellite in anechoic
chamber"; not free, in no file): a box wrapped in copper blanket; the telescope's large round black aperture filling the Earth face;
two flat panels, one each side, their backs dark with red harness, set level with the box's far end; a silver cylinder standing off
one corner; silvered radiator windows on the side faces.
OURS: the aperture's 0.48 m radius, the 1.1 x 1.1 m panels and their yokes, every part's size beyond the body's published three.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "theos-2"
COPPER = ("#C26A30", "#B05C26", "#D07A3A")
SX, SY, SZ = 1.2, 1.2, 1.8
PL, PW = 1.1, 1.1


def build():
    m = Model("theos-2")
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (SX, SY, SZ), COPPER, seed=58, panels=(2, 3), crinkle=0.024)
    # the telescope's aperture: a dark round field on the Earth face in a raised ring
    zf = SZ / 2 + 0.07
    m.add("aperture-ring", "body", "#2A2D33", frustum((0, 0, zf - 0.06), (0, 0, zf + 0.04), 0.5, 0.5, 28, caps=False))
    m.add("aperture-ring", "body", "#2A2D33", disc((0, 0, zf + 0.04), (0, 0, 1), 0.5, 28, r_in=0.44))
    m.add("aperture", "mirror", "#0E1116", disc((0, 0, zf - 0.01), (0, 0, 1), 0.44, 28))
    # silvered radiator windows on the side faces, each on a thin block standing off the blanket
    m.add("radiators", "body", "#C9CFD6", merge([box((s * (SX / 2 + 0.04), y, z), (0.03, 0.3, 0.45), faces="xXyYzZ") for s, y, z in ((1, 0.25, 0.2), (1, -0.25, -0.35), (-1, 0.0, 0.1))]
                                               + [box((x, -(SY / 2 + 0.04), z), (0.35, 0.03, 0.3), faces="xXyYzZ") for x, z in ((0.25, 0.3), (-0.2, -0.4))]))
    # the silver cylinder standing off a corner of the -Y face, a dark cap
    m.add("cylinder", "body", "#C3C8CE", frustum((-0.4, -SY / 2 - 0.02, SZ / 2 - 0.25), (-0.4, -SY / 2 - 0.45, SZ / 2 - 0.25), 0.08, 0.08, 12, caps=False))
    m.add("cylinder-cap", "body", "#1E2025", disc((-0.4, -SY / 2 - 0.45, SZ / 2 - 0.25), (0, -1, 0), 0.08, 12))
    # two panels, one each side, level with the sky end, cells to the sky (-Z), backs dark with red harness
    z = -SZ / 2 + 0.12
    for s in (-1, 1):
        cx = s * (SX / 2 + 0.12 + PL / 2)
        cm, lm, bm = flush_cells((cx, 0, z - 0.012), (0, 1, 0), (1, 0, 0), PW, PL, (6, 6), 0.012, 0.03)
        m.add("cells", "solar-panel", "#1C2438", cm)
        m.add("panel-lines", "body", "#3A4150", merge([lm, bm]))
        m.add("panel-back", "body", "#2E2420", box((cx, 0, z), (PL, PW, 0.024), faces="xXyYZ"))
        m.add("harness", "body", "#B8402E", merge([box((cx + dx, 0, z + 0.016), (0.012, PW * 0.8, 0.008), faces="xXyYZ") for dx in (-0.25, 0.1)]
                                                 + [box((cx, dy, z + 0.016), (PL * 0.7, 0.012, 0.008), faces="xXyYZ") for dy in (-0.2, 0.25)]))
        m.add("yokes", "body", "#8A9099", merge([rod((s * (SX / 2 + 0.02), dy, z), (s * (SX / 2 + 0.14), dy, z), 0.02, 6) for dy in (-0.3, 0.3)]))
    flib.tracker_clear(m, (0.35, 0.35, -SZ / 2 - 0.05), (0.3, 0.3, -1), up=(1, 0, 0), r=0.04)
    return palette(m, {(None, "#1E2025"): "#1E2025"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
