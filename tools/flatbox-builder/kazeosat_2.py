"""KazEOSat-2 (Kazakhstan Gharysh Sapary; SSTL, 2014), formerly KazMRES: forge #174 (families).

PUBLISHED (SSTL's KazEOSat-2 page, read 2026-12-22): 180 kg; 6.5 m GSD over a 77 km swath; 630 km sun-synchronous; launched 19 June
2014 on Dnepr. No size is published.
READ OFF A PHOTOGRAPH, LOOKED AT ONLY (SSTL's photograph of the flight-ready craft, on that page; not free, in no file): a box with no
wings, its side faces silver frames round body-mounted solar cells; on the Earth deck, in gold blanket, two camera barrels wrapped in
gold, side by side and canted apart for the wide swath. (The handles and clear covers in the photograph are ground equipment, not drawn.)
OURS (nothing published): the 0.8 x 0.75 x 0.65 m box, scaled by eye, the barrels' size and cant.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "kazeosat-2"
SX, SY, SZ = 0.8, 0.75, 0.65


def build():
    m = Model("kazeosat-2")
    cells, lines, frames = [], [], []
    for n, u, su in (((1, 0, 0), (0, 1, 0), SY), ((-1, 0, 0), (0, -1, 0), SY), ((0, 1, 0), (-1, 0, 0), SX), ((0, -1, 0), (1, 0, 0), SX)):
        n, u = V(n), V(u)
        d = SX / 2 if abs(n[0]) else SY / 2
        c, l, b = flush_cells(n * d, u, V(0, 0, 1), su, SZ, (7, 6), 0.008, 0.07)
        cells.append(c); lines.append(l); frames.append(b)
    m.add("cells", "solar-panel", "#1C2030", merge(cells))
    m.add("cell-lines", "body", "#B89A5A", merge(lines))
    m.add("face-frames", "body", "#C9CED4", merge(frames))
    m.add("sky-deck", "body", "#9AA1AB", grid((0, 0, -SZ / 2), (0, 1, 0), (1, 0, 0), SY, SX))
    flib.blanket(m, "earth-deck", V(0, 0, SZ / 2), V(1, 0, 0), V(0, 1, 0), SX, SY, flib.FOIL_GOLD, seed=12, crinkle=0.008, panels=(2, 2))
    # two camera barrels in gold blanket, canted apart across the track (about X), dark mouths
    for s in (-1, 1):
        t = math.radians(9 * s)
        axis = V(0, math.sin(t), math.cos(t))
        base = V(0.12, s * 0.15, SZ / 2 + 0.02)
        top = base + axis * 0.42
        m.add("camera-barrels", "foil", flib.FOIL_GOLD[0], frustum(base, top, 0.1, 0.1, 14, caps=False))
        m.add("camera-lips", "body", "#C9CED4", frustum(top - axis * 0.02, top + axis * 0.02, 0.105, 0.11, 14, caps=False))
        m.add("camera-mouths", "mirror", "#1A2230", disc(top - axis * 0.03, axis, 0.1, 14))
    m.add("fittings", "body", "#9AA1AB", merge([box((x, y, SZ / 2 + 0.035), (0.05, 0.05, 0.05)) for x, y in ((-0.28, 0.25), (-0.28, -0.25), (-0.15, 0.0))]))
    flib.tracker_clear(m, (-0.2, 0.2, -SZ / 2 - 0.05), (-0.3, 0.3, -1), up=(1, 0, 0), r=0.025)
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
