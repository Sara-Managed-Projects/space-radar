"""BlackSky Gen-3 (BlackSky Global 31 onward), BlackSky's third-generation 35 cm imagers launched one or two at a time on Electron since
February 2025: forge #174 (families). Gen-2 keeps its own file (blacksky-gen2); Gen-3 is a larger craft with a different layout.

Metres, the app's axes for a satellite: the telescope's mouth to the Earth (+Z), the hinged panel out of -X, its cells on -Z.

PUBLISHED (Gunter's Space Page, BlackSky Global (Gen. 3), read 2026-12-22): 138 kg; a 35 cm panchromatic and multispectral imager
with SWIR; solar cells and batteries; highly agile.
READ OFF A PICTURE, LOOKED AT ONLY (BlackSky's rendition as Gunter's Space Page prints it; not free, in no file): a pale box with
panel lines, one end covered in gold blanket with a star tracker and a small horn; the telescope's long barrel wrapped in crinkled
silver blanket along one side, its rim at the Earth end; one flat panel with a white back hinged out from a long edge on two arms.
OURS (not published): every size: the 0.5 x 0.45 x 0.85 m box, the barrel's 0.2 m radius and 0.8 m length, the 0.8 x 0.5 m panel.
No coplanar layers: the box's tiles are cut flush (flib.flush_field) and everything else stands clear.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "blacksky-gen3"
BX, BY, BZ = 0.5, 0.45, 0.85
RT, LT = 0.2, 0.8
PALE = "#D6D9DC"
LINE = "#A9AEB5"
DARK = "#2A2D33"
CELL = "#24345A"
SILVER = ["#C9CDD2", "#B3B8BF", "#DADDE1"]


def build():
    m = Model("blacksky-gen3")
    # the pale box: its +/-Y faces cut into tiles and the lines between them; the other faces plain; the sky end in gold blanket
    m.add("box", "body", PALE, box((0, 0, 0), (BX, BY, BZ), faces="xXZ"))
    for s in (-1, 1):
        el, st = flush_field((0, s * BY / 2, 0), (-s, 0, 0), (0, 0, 1), BX, BZ, 2, 3, margin=0.02, gap=0.012)
        m.add("box", "body", PALE, el)
        m.add("box-lines", "body", LINE, st)
    flib.blanket_box(m, "end-foil", (0, 0, -BZ / 2 - 0.03), (BX, BY, 0.06), FOIL_GOLD, faces="xXyYz", seed=61, panels=(1, 1))
    flib.tracker_clear(m, (-0.12, 0.1, -BZ / 2 - 0.1), (-0.3, 0.2, -1), up=(1, 0, 0), r=0.035)
    m.add("horn", "body", "#B8913E", frustum((0.14, -0.1, -BZ / 2 - 0.07), (0.14, -0.1, -BZ / 2 - 0.16), 0.015, 0.04, 8, caps=False))
    # the telescope's barrel along +X: a ring of crinkled silver facets, a dark rim and mouth at the Earth end
    cx = BX / 2 + RT + 0.01
    segs, rows = 16, 4
    rr = lambda i, j: RT * (1 + 0.04 * math.sin(2.7 * (i % segs) + 4 * j) * (0 < j < rows))
    bar = [[], [], []]
    for i in range(segs):
        a0, a1 = 2 * math.pi * i / segs, 2 * math.pi * (i + 1) / segs
        for j in range(rows):
            z0, z1 = -BZ / 2 + 0.03 + j * LT / rows, -BZ / 2 + 0.03 + (j + 1) * LT / rows
            p = [V(cx + rr(i, j) * math.cos(a0), rr(i, j) * math.sin(a0), z0), V(cx + rr(i + 1, j) * math.cos(a1), rr(i + 1, j) * math.sin(a1), z0),
                 V(cx + rr(i + 1, j + 1) * math.cos(a1), rr(i + 1, j + 1) * math.sin(a1), z1), V(cx + rr(i, j + 1) * math.cos(a0), rr(i, j + 1) * math.sin(a0), z1)]
            mid = sum(p) / 4
            bar[(i + j) % 3].append(quad(*p, 1, 1, outward=V(mid[0] - cx, mid[1], 0)))
    for k in range(3):
        m.add("barrel-foil", "foil", SILVER[k], merge(bar[k]))
    ze = -BZ / 2 + 0.03 + LT
    m.add("barrel-rim", "body", DARK, frustum((cx, 0, ze), (cx, 0, ze + 0.05), RT * 1.06, RT * 1.06, 20, caps=False))
    m.add("barrel-mouth", "mirror", "#101318", disc((cx, 0, ze - 0.04), (0, 0, 1), RT * 0.95, 20))
    m.add("barrel-cap", "body", DARK, disc((cx, 0, -BZ / 2 + 0.03), (0, 0, -1), RT, 20))
    m.add("brackets", "body", DARK, merge([box((BX / 2 + 0.005, 0, z), (0.02, 0.16, 0.05)) for z in (-0.25, 0.2)]))
    # the hinged panel out of the -X face's lower edge, tilted 25 degrees, on two arms; white back on +Z, cells on -Z
    t = math.radians(25)
    out = V(-math.cos(t), 0, -math.sin(t))
    L, W = 0.8, 0.5
    hinge = V(-BX / 2 - 0.02, 0, BZ / 2 - 0.12)
    c = hinge + out * (L / 2 + 0.05)
    n = unit(np.cross(V(0, 1, 0), out))
    if n[2] > 0:
        n = -n
    u, v = (V(0, 1, 0), out) if np.dot(np.cross(V(0, 1, 0), out), n) > 0 else (out, V(0, 1, 0))
    su, sv = (W, L) if abs(u[1]) > 0.5 else (L, W)
    cm, lm, bm = flush_cells(c + n * 0.011, u, v, su, sv, (4, 6) if abs(u[1]) > 0.5 else (6, 4), 0.01, 0.025)
    m.add("cells", "solar-panel", CELL, cm)
    m.add("panel-lines", "body", "#3A3F48", merge([lm, bm]))
    Rm = np.column_stack([u, v, np.cross(u, v)])
    m.add("panel-back", "body", "#E4E6E3", box(c, (su, sv, 0.022), Rm, faces="xXyYz"))
    m.add("arms", "body", DARK, merge([rod(hinge + V(0, y, 0), c + V(0, y, 0) - out * 0.1, 0.01, 4) for y in (-0.15, 0.15)]))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
