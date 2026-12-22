"""Jilin-1 Optical-A (Jilin-1 Guangxue A xing, CGSTL, 2015), the first Jilin-1 satellite: an ILLUSTRATIVE FORM (forge #174, families).
No picture of it from a source this project may use was found, so the route says made 'form' and generic, and the card says so.

PUBLISHED: GCAT (J. McDowell, satcat.tsv of 2026-12-20, CC BY 4.0): CGSTL, bus JL-1, 420 kg, 2.0 m long, 1.5 m across, span 2.0 m
(so no wing past the body); Wikipedia (Jilin-1, read 2026-12-22): launched 7 October 2015, 0.72 m panchromatic.
OURS (no picture): a box at the published size with cells on two faces, the telescope's barrel on the Earth face, every part's size
and place.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "jilin1-gxa"
SX, SY, SZ = 1.5, 1.5, 2.0      # +Z to the Earth: the long axis carries the telescope


def build():
    m = Model("jilin1-gxa")
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (SX, SY, SZ), flib.FOIL_GOLD, faces="yYzZ", seed=41, panels=(2, 2), crinkle=0.016)
    m.add("side-panels", "body", "#2A2D33", merge([box((s * SX / 2, 0, 0), (0.02, SY, SZ), faces="xX"[(s + 1) // 2]) for s in (-1, 1)]))
    for s in (-1, 1):
        el, st = flush_field((s * (SX / 2 + 0.016), 0, 0), (0, s, 0), (0, 0, 1), SY - 0.1, SZ - 0.1, 4, 6, margin=0.03, gap=0.02)
        m.add("cells", "body", "#1C2236", el)
        m.add("cell-frame", "body", "#8E959E", st)
    z0 = SZ / 2 + 0.02
    m.add("barrel", "body", "#2B2E34", frustum((0, 0, z0 - 0.03), (0, 0, z0 + 0.45), 0.4, 0.4, 20, caps=False))
    m.add("barrel-lip", "body", "#C9CED4", disc((0, 0, z0 + 0.45), (0, 0, 1), 0.44, 20, r_in=0.36))
    m.add("barrel-lip-side", "body", "#C9CED4", frustum((0, 0, z0 + 0.45), (0, 0, z0 + 0.4), 0.44, 0.44, 20, caps=False))
    m.add("aperture", "mirror", "#1A2230", disc((0, 0, z0 + 0.3), (0, 0, 1), 0.36, 20))
    m.add("barrel-inner", "body", "#14171C", frustum((0, 0, z0 + 0.3), (0, 0, z0 + 0.45), 0.36, 0.36, 20, caps=False))
    m.add("x-band", "body", "#E8E6DE", frustum((0.55, -0.5, z0 - 0.01), (0.55, -0.5, z0 + 0.2), 0.05, 0.13, 12))
    flib.tracker_clear(m, (0.4, 0.4, -SZ / 2 - 0.02), (0.3, 0.3, -1), up=(1, 0, 0), r=0.045)
    m.add("adapter-ring", "body", "#5A5F68", frustum((0, 0, -SZ / 2 - 0.01), (0, 0, -SZ / 2 - 0.1), 0.45, 0.45, 22, caps=False))
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
