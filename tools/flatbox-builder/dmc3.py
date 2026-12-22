"""DMC3 (SSTL for 21AT, the TripleSat constellation), the three DMC3-FM1 to FM3 launched together in July 2015: forge #174 (families).

Metres, the app's axes for a satellite: the telescope to the Earth (+Z), the bus on the sky end above it.

PUBLISHED (SSTL's DMC3/TripleSat mission page, read 2026-12-22): three SSTL-300S1 platforms, 1 metre imagery, 45 degree off-pointing,
440 kg, launched 10 July 2015 on PSLV from Sriharikota.
READ OFF A PICTURE, LOOKED AT ONLY (SSTL's own photograph of the three flight craft in its clean room, on the same page; all rights
reserved; nothing of it is in the file; redrawn 22 Dec 2026 to cite it instead of a copy on a site whose terms forbid reuse): the bus
with dark cells on its upright faces in silver frames; the telescope's long barrel standing on it, wrapped in crinkled gold blanket, white
tabs round its open end; small fittings round the bus's rim where the barrel meets it.
OURS (not published): every size: the bus's 0.62 m corner radius and 0.75 m height, the barrel's 0.36 m radius and 1.1 m length.
The barrel's crinkle is drawn as a ring of facets in three gold tones, not as a blanket box.
No coplanar layers: each cell face is cut flush (flib.flush_cells) and the bus's own core sits behind it.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "dmc3"
RB, HB = 0.62, 0.75          # the bus: corner radius, height
RT, LT = 0.36, 1.1           # the barrel: radius, length
SILVER = "#C3C8CE"
DARK = "#2A2D33"
CELL = "#2B4AB0"
GOLD = ["#C9A24A", "#D6B25C", "#B8913E"]


def build():
    m = Model("dmc3")
    zb = -LT / 2 - HB / 2          # the bus's centre, above the barrel (sky end, -Z)
    ap = RB * math.cos(math.pi / 6)
    side = RB
    # the bus: a dark six-sided core a little inside its faces, the faces cut into cells, silver end plates
    m.add("bus-core", "body", DARK, frustum((0, 0, zb + HB / 2), (0, 0, zb - HB / 2), RB - 0.02, RB - 0.02, 6, caps=False))
    cells, lines = [], []
    for i in range(6):
        a = math.radians(30 + 60 * i)
        n = V(math.cos(a), math.sin(a), 0)
        u = V(-math.sin(a), math.cos(a), 0)
        cm, lm, bm = flush_cells(n * (ap + 0.002) + V(0, 0, zb), u, V(0, 0, 1), side - 0.02, HB - 0.08, (4, 5), 0.01, 0.025)
        cells.append(cm); lines += [lm, bm]
    m.add("bus-cells", "solar-panel", CELL, merge(cells))
    m.add("bus-frame", "body", "#3A3F48", merge(lines))
    for z, d in ((zb - HB / 2, -1), (zb + HB / 2, 1)):
        m.add("bus-end", "body", SILVER, frustum((0, 0, z), (0, 0, z + d * 0.04), RB + 0.01, RB + 0.01, 6))
    # the telescope's barrel under the bus: a ring of gold facets (the crinkled blanket), a dark rim and mouth at the Earth end
    segs = 18
    bar = []
    for k in range(3):
        bar.append([])
    for i in range(segs):
        a0, a1 = 2 * math.pi * i / segs, 2 * math.pi * (i + 1) / segs
        for j in range(4):
            z0, z1 = -LT / 2 + j * LT / 4, -LT / 2 + (j + 1) * LT / 4
            rr = lambda ii, jj: RT * (1 + 0.035 * math.sin(2.3 * (ii % segs) + 5 * jj) * (0 < jj < 4))
            p = [V(rr(i, j) * math.cos(a0), rr(i, j) * math.sin(a0), z0), V(rr(i + 1, j) * math.cos(a1), rr(i + 1, j) * math.sin(a1), z0),
                 V(rr(i + 1, j + 1) * math.cos(a1), rr(i + 1, j + 1) * math.sin(a1), z1), V(rr(i, j + 1) * math.cos(a0), rr(i, j + 1) * math.sin(a0), z1)]
            mid = sum(p) / 4
            bar[(i + j) % 3].append(quad(*p, 1, 1, outward=V(mid[0], mid[1], 0)))
    for k in range(3):
        m.add("barrel-foil", "foil", GOLD[k], merge(bar[k]))
    m.add("barrel-rim", "body", DARK, frustum((0, 0, LT / 2), (0, 0, LT / 2 + 0.05), RT * 1.05, RT * 1.05, 24, caps=False))
    m.add("barrel-mouth", "mirror", "#101318", disc((0, 0, LT / 2 - 0.05), (0, 0, 1), RT * 0.95, 24))
    m.add("barrel-root", "body", SILVER, frustum((0, 0, -LT / 2 - 0.0), (0, 0, -LT / 2 + 0.06), RT * 1.08, RT * 1.08, 24, caps=False))
    # two thruster pods on the barrel's side and fittings round the bus's lower rim
    for y in (-0.12, 0.12):
        c = V(RT + 0.06, y, LT / 2 - 0.25)
        m.add("pods", "body", SILVER, frustum(c, c + V(0, 0, 0.14), 0.04, 0.04, 10))
        m.add("pod-nozzles", "body", DARK, frustum(c + V(0, 0, 0.14), c + V(0, 0, 0.2), 0.02, 0.035, 10, caps=False))
    m.add("fittings", "body", SILVER, merge([box((0.5 * math.cos(a), 0.5 * math.sin(a), zb + HB / 2 + 0.07), (0.08, 0.08, 0.06))
                                              for a in (0.3, 2.4, 4.4)]))
    flib.tracker_clear(m, (-0.3, 0.2, zb - HB / 2 - 0.06), (-0.3, 0.3, -1), up=(1, 0, 0), r=0.03)
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
