"""Jilin-1 Gaofen-07 (CGSTL, 2026; GF07A, B and C, eight craft): an ILLUSTRATIVE FORM (forge #174, families).
No picture of them from a source this project may use was found, so the route says made 'form' and generic, and the card says so.

PUBLISHED: GCAT (J. McDowell, satcat.tsv of 2026-12-20, CC BY 4.0): Jilin-1 GF07A/B/C, CGSTL, bus JL-1GF07, 50 kg, 1.5 m long,
1.0 m across, span 1.5 m (so no wing past the body).
OURS (no picture): a box at the published size with cells on two faces and the camera's barrel on the Earth face, every part's size
and place.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "jilin1-gf07"
SX, SY, SZ = 1.0, 1.0, 1.5      # +Z to the Earth


def build():
    m = Model("jilin1-gf07")
    m.add("body", "body", "#C9CED4", box((0, 0, 0), (SX, SY, SZ), faces="yYzZ"))
    m.add("side-panels", "body", "#2A2D33", merge([box((s * SX / 2, 0, 0), (0.02, SY, SZ), faces="xX"[(s + 1) // 2]) for s in (-1, 1)]))
    for s in (-1, 1):
        el, st = flush_field((s * (SX / 2 + 0.016), 0, 0), (0, s, 0), (0, 0, 1), SY - 0.08, SZ - 0.08, 3, 5, margin=0.025, gap=0.016)
        m.add("cells", "body", "#1C2236", el)
        m.add("cell-frame", "body", "#8E959E", st)
    z0 = SZ / 2
    m.add("barrel", "foil", flib.FOIL_GOLD[0], frustum((0, 0, z0 - 0.02), (0, 0, z0 + 0.3), 0.28, 0.28, 18, caps=False))
    m.add("barrel-lip", "body", "#2A2D33", disc((0, 0, z0 + 0.3), (0, 0, 1), 0.3, 18, r_in=0.24))
    m.add("barrel-lip-side", "body", "#2A2D33", frustum((0, 0, z0 + 0.3), (0, 0, z0 + 0.26), 0.3, 0.3, 18, caps=False))
    m.add("aperture", "mirror", "#1A2230", disc((0, 0, z0 + 0.18), (0, 0, 1), 0.24, 18))
    m.add("barrel-inner", "body", "#14171C", frustum((0, 0, z0 + 0.18), (0, 0, z0 + 0.3), 0.24, 0.24, 18, caps=False))
    m.add("radiator", "body", "#E8E6DE", box((0, SY / 2 + 0.012, -0.2), (0.6, 0.02, 0.6), faces="Y"))
    flib.tracker_clear(m, (0.25, 0.25, -SZ / 2 - 0.02), (0.3, 0.3, -1), up=(1, 0, 0), r=0.035)
    m.add("adapter-ring", "body", "#5A5F68", frustum((0, 0, -SZ / 2 - 0.01), (0, 0, -SZ / 2 - 0.07), 0.3, 0.3, 20, caps=False))
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
