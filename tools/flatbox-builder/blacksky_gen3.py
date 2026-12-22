"""BlackSky Gen-3 (BlackSky Global 31 onward), BlackSky's third-generation 35 cm imagers launched one or two at a time on Electron since
February 2025: forge #174 (families). Gen-2 keeps its own file (blacksky-gen2); Gen-3 is a larger craft with a different layout.

REDRAWN 22 Dec 2026 (the owner's licence rule): the first drawing followed a copy of BlackSky's picture on a site whose terms forbid
reuse. This one follows BlackSky's own render on its Gen-3 page, LOOKED AT ONLY (blacksky.com/gen-3/, 'Gen-3-Satellite_v04_Cam13';
all rights reserved; nothing of it is in the file).
READ OFF THE RENDER: a long flat deck in orange; the telescope's barrel lying along it, wrapped in crinkled silver blanket, its open
mouth at one end; the barrel's back half inside a shroud of perforated grey sheet, a five-sided tunnel with bolted edges; at the far
end the bus, a box with orange isogrid walls, a dark patch on its side, two star trackers on its top; two flat panels in the deck's own
plane, one out of each long edge and staggered along it, each held by a thin strut from its outer corner to the shroud; small grey
hold-down brackets where the panels meet the deck; a thin whip antenna.
PUBLISHED (BlackSky's Gen-3 page and its press releases, read 2026-12-22): 35 cm resolution, multispectral with SWIR, launched on
Rocket Lab's Electron, first imagery within hours to days of launch. OURS: every size: the deck's 0.5 x 1.15 m, the barrel's 0.2 m
radius and 0.8 m length, the bus's 0.46 x 0.4 x 0.32 m, the panels' 0.5 x 0.55 m, and the panels' cells on the side the render hides.
Metres, the app's axes: the telescope's mouth to the Earth (+Z), the panels along X, their cells on +Y (the deck's far side).
No coplanar layers: tiles and cells are cut flush (flib.flush_field, flush_cells) and everything else stands clear.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "blacksky-gen3"
ORANGE = "#D98E2B"
ORANGE_D = "#B87420"
GREY = "#9FA4AB"
GREY_L = "#B9BDC2"
DARK = "#2A2D33"
CELL = "#1F2E52"
LINE = "#3A4458"
SILVER = ["#C9CDD2", "#B3B8BF", "#DADDE1"]
RT, Z0, Z1 = 0.2, -0.1, 0.7       # the barrel's radius, its back and its mouth
YB = -0.21                        # the barrel's axis, on the -Y side of the deck (the deck at y = 0)


def barrel(m):
    segs, rows = 18, 5
    rr = lambda i, j: RT * (1 + 0.04 * math.sin(2.7 * (i % segs) + 4 * j) * (0 < j < rows))
    bar = [[], [], []]
    for i in range(segs):
        a0, a1 = 2 * math.pi * i / segs, 2 * math.pi * (i + 1) / segs
        for j in range(rows):
            z0, z1 = Z0 + j * (Z1 - Z0) / rows, Z0 + (j + 1) * (Z1 - Z0) / rows
            p = [V(rr(i, j) * math.cos(a0), YB + rr(i, j) * math.sin(a0), z0), V(rr(i + 1, j) * math.cos(a1), YB + rr(i + 1, j) * math.sin(a1), z0),
                 V(rr(i + 1, j + 1) * math.cos(a1), YB + rr(i + 1, j + 1) * math.sin(a1), z1), V(rr(i, j + 1) * math.cos(a0), YB + rr(i, j + 1) * math.sin(a0), z1)]
            mid = sum(p) / 4
            bar[(i + j) % 3].append(quad(*p, 1, 1, outward=V(mid[0], mid[1] - YB, 0)))
    for k in range(3):
        m.add("barrel-foil", "foil", SILVER[k], merge(bar[k]))
    m.add("barrel-rim", "body", "#C9D3DA", torus((0, YB, Z1), (0, 0, 1), RT * 1.02, 0.012, 24, 6))
    m.add("barrel-mouth", "mirror", "#101318", disc((0, YB, Z1 - 0.06), (0, 0, 1), RT * 0.96, 24))


def shroud(m):
    """The perforated grey tunnel over the barrel's back half: five flat sides, bolted edges."""
    za, zb = -0.17, 0.3
    w0, h, w1 = 0.5, 0.46, 0.3                 # its foot on the deck, its height, its top
    pts = [V(-w0 / 2, -0.012, 0), V(-w1 / 2 - 0.06, -h * 0.8, 0), V(-w1 / 2, -h, 0), V(w1 / 2, -h, 0), V(w1 / 2 + 0.06, -h * 0.8, 0), V(w0 / 2, -0.012, 0)]
    faces = []
    for a, b in zip(pts[:-1], pts[1:]):
        c = (a + b) / 2 + V(0, 0, (za + zb) / 2)
        u = unit(b - a)
        n = unit(np.cross(u, V(0, 0, 1)))
        if n[1] > 0 and abs(n[0]) < 0.99:
            n = -n
        el, ln = flib.flush_field(c, u, (0, 0, 1) if np.dot(np.cross(u, V(0, 0, 1)), n) > 0 else (0, 0, -1), float(np.linalg.norm(b - a)), zb - za, 1, 2,
                                  margin=0.012, gap=0.012)
        faces += [el]
        m.add("shroud-edge", "body", GREY, ln)
    m.add("shroud", "body", GREY_L, merge(faces))
    m.add("shroud-bolts", "body", DARK, merge([box(V(p[0], p[1], z) + V(0, -0.004, 0), (0.02, 0.012, 0.02)) for p in pts[1:-1] for z in (za + 0.03, zb - 0.03)]))


def bus(m):
    """The box at the sky end: orange isogrid walls cut flush, a dark patch, two trackers on its top, a whip."""
    c, sx, sy, sz = V(0, -0.2, -0.33), 0.46, 0.4, 0.32
    for n, u, su, sv in (((1, 0, 0), (0, 0, 1), sz, sy), ((-1, 0, 0), (0, 0, -1), sz, sy), ((0, 0, -1), (1, 0, 0), sx, sy), ((0, -1, 0), (0, 0, 1), sz, sx)):
        n, u = V(n), V(u)
        v = np.cross(n, u)
        half = {0: sx, 1: sy, 2: sz}[int(np.argmax(np.abs(n)))] / 2
        el, ln = flib.flush_field(c + n * half, u, v, su, sv, 4, 3, margin=0.015, gap=0.012)
        m.add("bus-isogrid", "body", ORANGE, el)
        m.add("bus-ribs", "body", ORANGE_D, ln)
    m.add("bus-patch", "body", DARK, box(c + V(sx / 2 + 0.006, 0.02, 0.02), (0.01, 0.12, 0.12)))
    for x in (-0.1, 0.12):
        flib.tracker_clear(m, c + V(x, -sy / 2 - 0.005, -0.05), (x * 2, -1, -0.4), up=(0, 0, 1), r=0.03)
    m.add("whip", "body", GREY, rod(c + V(-0.15, -sy / 2, 0.15), c + V(-0.2, -sy / 2 - 0.25, 0.2), 0.004, 4))
    m.add("feed", "body", "#B8913E", frustum(c + V(0.15, -sy / 2, 0.12), c + V(0.15, -sy / 2 - 0.08, 0.12), 0.012, 0.012, 8))


def panel(m, s, z0, z1, x1):
    """A flat panel in the deck's plane out of one long edge: orange back on -Y, cells cut flush on +Y, a strut to the shroud."""
    x0 = s * 0.255
    cx, cz, w, l = (x0 + s * x1) / 2, (z0 + z1) / 2, x1 - 0.255, z1 - z0
    m.add("panel-edge", "body", ORANGE_D, box((cx, 0, cz), (w, 0.02, l), faces="xXzZy"))
    cm, lm, bm = flush_cells((cx, 0.01, cz), (0, 0, 1), (1, 0, 0), l, w, (7, 6), 0.008, 0.02)  # face +Y
    m.add("cells", "solar-panel", CELL, cm)
    m.add("panel-lines", "body", LINE, merge([lm, bm]))
    m.add("strut", "body", GREY, rod((s * (x1 - 0.05), -0.012, cz + s * 0.1), (s * 0.2, -0.36, cz), 0.008, 6))
    m.add("hold-down", "body", GREY_L, merge([box((s * 0.27, -0.025, z), (0.07, 0.02, 0.06)) for z in (z0 + 0.1, z1 - 0.1)]))


def build():
    m = Model(FILE_ID)
    # the deck: orange, its -Y face (the barrel's side) cut into tiles, edges and +Y face plain
    m.add("deck", "body", ORANGE_D, box((0, 0, 0.17), (0.5, 0.02, 1.15), faces="xXzZY"))
    el, ln = flib.flush_field((0, -0.01, 0.17), (1, 0, 0), (0, 0, 1), 0.5, 1.15, 1, 3, margin=0.01, gap=0.01)  # face -Y
    m.add("deck-face", "body", ORANGE, el)
    m.add("deck-lines", "body", ORANGE_D, ln)
    barrel(m)
    m.add("cradle", "body", GREY, merge([box((0, -0.035, z), (0.36, 0.04, 0.04)) for z in (0.42, 0.58)]))
    shroud(m)
    bus(m)
    panel(m, -1, -0.45, 0.1, 0.8)
    panel(m, 1, 0.12, 0.67, 0.8)
    fold = {"#1E2025": DARK, "#2E3238": DARK}
    return palette(m, {(None, k): v for k, v in fold.items()})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
