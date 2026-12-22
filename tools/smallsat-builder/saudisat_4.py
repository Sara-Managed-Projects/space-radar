"""SaudiSat 4 (smallsat batch, 22 Dec 2026): KACST's 110 kg science microsatellite carrying NASA Ames' UV-LED charge-management experiment
(Dnepr, 19 Jun 2014, from Dombarovsky), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT SAUDISAT 4 (written down before building, read off the photographs):
  1. a box about half a metre square and a little taller, its sides cell panels on a dark maroon-brown board;
  2. on two opposite sides the cells are LARGE (about 6 x 9 in an upper block) with a second, narrower block of 5 x 7 below it, set off
     by a band of bare board; on the other two sides a dense grid of small glossy grey cells;
  3. wide WHITE corner rails with a line of screw heads down every corner, and a white rim along the top;
  4. a silver top deck with gold-coloured masts topped by small T-caps, one long thin whip leaning out, a black sensor box, two small black
     cubes at the back corner and a camera head;
  5. the UV-LED payload sits inside, in the lower corner (not seen from outside).
Photographs, looked at only (not shipped, nothing traced): Figure 9 of 'Ground testing and flight demonstration of charge management of
insulated test masses using UV-LED electron photoemission' (S. Saraf, S. Buchman, K. Balakrishnan et al., Classical and Quantum Gravity 33
(2016) 245004; arXiv:1607.03564, arxiv.org/abs/1607.03564, arXiv's non-exclusive licence): left, the craft open in final tests at KACST
(the gold-alodined frame); right, 'SaudiSat-4 ready for launch on a Russian Dnepr-1 rocket' (two sides and the top deck, three-quarter
view). NASA Ames' UV-LED presentations on NTRS (ntrs.nasa.gov/citations/20190001778 and 20190002010, US Government work) show only the
payload box and its gold test mass.
Sizes: 110 kg, 61-86 W (the paper above, read 2026-12-22); shape 'Box', 0.5 m long, 0.3 m across, 100 kg (GCAT satcat, J. McDowell, read
2026-12-22). The launch photograph shows a near-cube a little taller than wide, so we take 0.50 x 0.50 x 0.60 m (GCAT's 0.3 m does not fit).
WHAT IS OURS: the height (0.60 m), the cell counts and the blocks' exact places, the two dense sides' cell count (8 x 20) and that they face
+/-X, the masts' and whip's sizes and places, the black parts' sizes, the bottom (not seen: a separation ring as on SaudiSat 3).
Metres, the app's axes for a satellite: the top deck on +Z (which end faced Earth is not published), sides on +/-X, +/-Y.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "saudisat-4"

WHITE = "#DCDDDA"      # corner rails and top rim
ALU = "#C4C9CF"        # the top deck
BOARD = "#5E2C25"      # maroon-brown board
CELL = "#141822"       # the large near-black cells
CELL_G = "#5A5A64"     # the dense glossy grey cells
GOLD = "#C9A24A"       # masts
DARK = "#1D1F24"
WHIP = "#B8BCC2"
SILVER_D = "#8F97A3"   # screws, separation ring

S, SZ = 0.50, 0.60
R = 0.045               # the corner rails' width on each side
RIM = 0.02
np = lib.np


class Face:
    """A plane through c with axes u, v (u x v = outward normal): quad(x0, x1, y0, y1) in face coordinates."""
    def __init__(self, c, u, v):
        self.c, self.u, self.v = V(c), V(u), V(v)

    def quad(self, x0, x1, y0, y1):
        if x1 - x0 < 1e-6 or y1 - y0 < 1e-6:
            return None
        return lib.grid(self.c + self.u * (x0 + x1) / 2 + self.v * (y0 + y1) / 2, self.u, self.v, x1 - x0, y1 - y0)


def flush_cells(f, x0, x1, y0, y1, nu, nv, gap):
    """A cell block, flush: cells and the gaps are separate faces of one plane. Returns (cells, gaps)."""
    cw = (x1 - x0 - (nu - 1) * gap) / nu
    ch = (y1 - y0 - (nv - 1) * gap) / nv
    cells, gaps = [], []
    for j in range(nv):
        ya = y0 + j * (ch + gap)
        for i in range(nu):
            xa = x0 + i * (cw + gap)
            cells.append(f.quad(xa, xa + cw, ya, ya + ch))
            if i < nu - 1:
                gaps.append(f.quad(xa + cw, xa + cw + gap, ya, ya + ch))
        if j < nv - 1:
            gaps.append(f.quad(x0, x1, ya + ch, ya + ch + gap))
    return cells, gaps


def sides(m):
    h = S / 2
    w = S - 2 * R
    z0, z1 = -SZ / 2 + 0.008, SZ / 2 - RIM      # the board from just over the bottom edge to the top rim
    spec = [((0, h, 0), (-1, 0, 0), "big"), ((0, -h, 0), (1, 0, 0), "big"), ((h, 0, 0), (0, 1, 0), "dense"), ((-h, 0, 0), (0, -1, 0), "dense")]
    boards, cells, grey, under = [], [], [], []
    for c, u, kind in spec:
        c, u, v = V(c), V(u), V(0, 0, 1)
        n = np.cross(u, v)
        Rm = np.column_stack([u, v, n])
        under.append(lib.box(c + n * 0.0015 + v * (z0 + z1) / 2, (w, z1 - z0, 0.003), Rm, faces="xXyYz"))
        f = Face(c + n * 0.003, u, v)
        X0, X1 = -w / 2, w / 2
        if kind == "big":
            # the upper block of large cells, the bare band, the narrower lower block set in from the right
            up = (X0 + 0.012, X1 - 0.02, 0.0, z1 - 0.014)
            lo = (X0 + 0.03, X1 - 0.075, z0 + 0.012, -0.02)
            cm, gm = flush_cells(f, *up, 6, 9, 0.004)
            cm2, gm2 = flush_cells(f, *lo, 5, 7, 0.004)
            cells += cm + cm2
            boards += gm + gm2
            boards += [f.quad(X0, X1, up[3], z1), f.quad(X0, up[0], up[2], up[3]), f.quad(up[1], X1, up[2], up[3]),
                       f.quad(X0, X1, lo[3], up[2]), f.quad(X0, lo[0], lo[2], lo[3]), f.quad(lo[1], X1, lo[2], lo[3]),
                       f.quad(X0, X1, z0, lo[2])]
        else:
            hole = (X0 + 0.01, X1 - 0.01, z0 + 0.012, z1 - 0.012)
            cm, gm = flush_cells(f, *hole, 8, 20, 0.0025)
            grey += cm
            boards += gm + [f.quad(X0, X1, z0, hole[2]), f.quad(X0, X1, hole[3], z1), f.quad(X0, hole[0], hole[2], hole[3]),
                            f.quad(hole[1], X1, hole[2], hole[3])]
    m.add("boards", "body", BOARD, lib.merge(under + [b for b in boards if b is not None]))
    m.add("cells", "solar-panel", CELL, lib.merge(cells))
    m.add("cells-dense", "solar-panel", CELL_G, lib.merge(grey))


def cross_plate(z, faces):
    """A deck plate that reaches the rims but stops short of the corner rails (whose end faces lie in the same plane)."""
    h, a = S / 2, S / 2 - R
    e = h - 0.007
    return lib.merge([lib.box((0, 0, z), (2 * a, 2 * e, 0.006), faces=faces)] +
                     [lib.box((s * (a + e) / 2, 0, z), (e - a, 2 * a, 0.006), faces=faces) for s in (-1, 1)])


def frame(m):
    h, zh = S / 2, SZ / 2
    # wide white corner rails (square in section: a strip R wide on each side), the white rim along the top, a thin bottom rim
    rails = [lib.box((x * (h - R / 2 + 0.001), y * (h - R / 2 + 0.001), 0), (R, R, SZ)) for x in (-1, 1) for y in (-1, 1)]
    for s in (-1, 1):
        rails.append(lib.box((s * (h - 0.003), 0, zh - RIM / 2), (0.008, S - 2 * R, RIM)))
        rails.append(lib.box((0, s * (h - 0.003), zh - RIM / 2), (S - 2 * R, 0.008, RIM)))
    m.add("rails", "body", WHITE, lib.merge(rails))
    m.add("bottom", "body", SILVER_D, lib.merge([lib.box((s * (h - 0.003), 0, -zh + 0.004), (0.008, S - 2 * R, 0.008)) for s in (-1, 1)] +
                                                [lib.box((0, s * (h - 0.003), -zh + 0.004), (S - 2 * R, 0.008, 0.008)) for s in (-1, 1)] +
                                                [cross_plate(-zh + 0.003, "z")]))
    # the screw heads down every rail, on both of its faces (their inner faces, on the rail, are not drawn)
    screws = []
    for x, y in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
        for z in np.linspace(-zh + 0.05, zh - 0.05, 6):
            screws.append(lib.box((x * (h + 0.0035), y * (h - R / 2), z), (0.005, 0.008, 0.008), faces=("XyYzZ" if x > 0 else "xyYzZ")))
            screws.append(lib.box((x * (h - R / 2), y * (h + 0.0035), z), (0.008, 0.005, 0.008), faces=("xXYzZ" if y > 0 else "xXyzZ")))
    m.add("screws", "body", SILVER_D, lib.merge(screws))
    sep = [lib.frustum((0, 0, -zh + 0.01), (0, 0, -zh - 0.014), 0.13, 0.12, 28)]
    sep += [lib.frustum((x * 0.17, y * 0.17, -zh + 0.01), (x * 0.17, y * 0.17, -zh - 0.01), 0.008, 0.008, 8) for x in (-1, 1) for y in (-1, 1)]
    m.add("sep", "body", SILVER_D, lib.merge(sep))


def deck(m):
    zt = SZ / 2
    on = "xXyYZ"
    m.add("deck", "body", ALU, cross_plate(zt - 0.003, "Z"))
    # gold masts with small T-caps
    masts, caps = [], []
    for x, y, L in ((-0.19, -0.16, 0.13), (-0.02, 0.17, 0.16), (0.09, 0.19, 0.14), (0.19, -0.05, 0.12)):
        masts.append(lib.frustum((x, y, zt - 0.005), (x, y, zt + L), 0.008, 0.008, 8))
        masts.append(lib.box((x, y, zt + 0.012), (0.03, 0.03, 0.024), faces=on))
        caps.append(lib.box((x, y, zt + L + 0.006), (0.045, 0.012, 0.012)))
    m.add("masts", "body", GOLD, lib.merge(masts + caps))
    # the long thin whip leaning out toward -X from a gold foot near the middle
    a = V(-0.05, -0.02, zt)
    d = lib.unit(V(-0.75, 0.05, 0.66))
    m.add("whip-foot", "body", GOLD, lib.box(a + V(0, 0, 0.01), (0.03, 0.03, 0.02), faces=on))
    m.add("whip", "body", WHIP, lib.rod(a + V(0, 0, 0.02), a + V(0, 0, 0.02) + d * 0.42, 0.0022, 5))
    # the black sensor box at the front-left, the two black cubes at the back corner, the camera head at the back
    blk = [lib.box((-0.13, -0.08, zt + 0.03), (0.09, 0.06, 0.06), faces=on),
           lib.box((0.17, 0.2, zt + 0.03), (0.05, 0.05, 0.06), faces=on),
           lib.box((0.17, 0.13, zt + 0.03), (0.05, 0.05, 0.06), faces=on)]
    m.add("black", "body", DARK, lib.merge(blk))
    m.add("camera", "body", SILVER_D, lib.merge([lib.box((-0.1, 0.17, zt + 0.035), (0.08, 0.07, 0.07), faces=on),
                                                 lib.frustum((-0.1, 0.2, zt + 0.04), (-0.1, 0.235, zt + 0.04), 0.024, 0.026, 14, caps=False)]))
    m.add("lens", "body", "#2E3A4C", lib.disc((-0.1, 0.235, zt + 0.04), (0, 1, 0), 0.026, 14))   # the open tube's only end face


def build():
    m = Model("saudisat_4")
    sides(m)
    frame(m)
    deck(m)
    return m
