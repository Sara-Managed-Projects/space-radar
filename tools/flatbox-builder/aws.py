"""Arctic Weather Satellite (ESA and EUMETSAT, built by OHB Sweden, 2024): forge #174 (families).

PUBLISHED (Wikipedia's Arctic Weather Satellite, read 2026-12-22): 120 kg on OHB Sweden's InnoSat platform, 160 W, a 600 km
sun-synchronous orbit, launched 16 August 2024 on Falcon 9; a cross-track microwave radiometer. GCAT (J. McDowell, CC BY 4.0):
125 kg, 1.0 m long, 0.9 m across, 5.3 m span.
LOOKED AT ONLY (ESA's rendering of the design, 2021, on Wikimedia Commons, CC BY-SA 3.0 IGO; in no file): a box in crinkled gold
blanket; one wing of two panels of cells off one side on a short yoke; on the Earth side the radiometer, a stepped gold-wrapped
housing round its rotating reflector, a small white unit beside it.
OURS: every size (scaled by eye from the rendering; the wing is shorter than GCAT's 5.3 m span); the reflector drawn as a drum in
the housing with a dark opening; the radiometer's side is the Earth face (+Z).
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "aws"
GOLD = ("#C9A24A", "#E3C062", "#AE8833", "#D6B255")  # wider than FOIL_GOLD so the sheets read at the sheet scale
BX, BY, BZ = 0.9, 0.7, 0.8
PL, PW = 1.1, 0.75           # one panel: out along +Y, along X


def build():
    m = Model("aws")
    flib.blanket_box(m, "bus-blanket", (0, 0, 0), (BX, BY, BZ), GOLD, faces="xXyYzZ", seed=101, cut=0.11, crinkle=0.03, panels=(3, 3))
    # the radiometer on the Earth face: a stepped housing round a drum with an opening, a white unit beside
    flib.blanket_box(m, "radiometer", (0.1, 0, BZ / 2 + 0.03 + 0.2), (0.62, 0.5, 0.4), GOLD, faces="xXyYZ", seed=103, cut=0.11, crinkle=0.024, panels=(2, 2))
    flib.blanket_box(m, "radiometer-step", (0.18, 0, BZ / 2 + 0.03 + 0.4 + 0.012 + 0.11), (0.4, 0.4, 0.22), GOLD, faces="xXyYZ", seed=107, cut=0.11, crinkle=0.02, panels=(2, 1))
    zd = BZ / 2 + 0.25
    m.add("drum", "body", "#B9BEC6", frustum((-0.21 - 0.02, 0, zd), (-0.21 - 0.14, 0, zd), 0.17, 0.17, 18))
    m.add("drum-opening", "body", "#14171C", box((-0.21 - 0.145, 0, zd), (0.012, 0.16, 0.2), faces="x"))
    m.add("unit", "body", "#E8E6DE", box((-0.3, -0.2, BZ / 2 + 0.1), (0.14, 0.14, 0.14), faces="xXyYZ"))
    m.add("nadir-plate", "body", "#5A5F68", box((0.1, 0, BZ / 2 + 0.02), (0.66, 0.54, 0.02), faces="xXyY"))
    # the wing: two panels out along +Y on a short yoke, cells on -X (the sun side in this drawing)
    y0 = BY / 2 + 0.25
    m.add("yoke", "body", "#B9BEC6", merge([rod((0, BY / 2 + 0.012, z), (0, y0, z), 0.015, 5) for z in (-0.2, 0.2)]))
    for k in range(2):
        yc = y0 + PL / 2 + k * (PL + 0.03)
        m.add("panel-back", "body", "#3A3F48", box((0.012, yc, 0), (0.02, PL, PW), faces="XyYzZ"))
        el, st = flush_field((0.002, yc, 0), (0, 1, 0), (0, 0, -1), PL, PW, 10, 7, margin=0.02, gap=0.008)
        m.add("cells", "solar-panel", "#2C3A8C", el)
        m.add("cell-frame", "body", "#2A2D33", st)
        m.add("hinge", "body", "#B9BEC6", box((0.012, yc + PL / 2 + 0.015, 0), (0.03, 0.03, 0.08), faces="xXzZ"))
    # a star tracker, an S-band patch and the separation ring on the sky face
    flib.tracker_clear(m, (0.25, -0.2, -BZ / 2 - 0.03), (0.3, -0.3, -1), up=(1, 0, 0), r=0.03)
    m.add("s-band", "body", "#E8E6DE", box((-0.3, 0.2, -BZ / 2 - 0.03), (0.1, 0.1, 0.02), faces="xXyYz"))
    m.add("sep-ring", "body", "#5A5F68", frustum((0, 0, -BZ / 2 - 0.015), (0, 0, -BZ / 2 - 0.08), 0.2, 0.2, 18, caps=False))
    return palette(m, {(None, "#1E2025"): "#2A2D33", (None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#B9BEC6", (None, "#1A2230"): "#14171C"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
