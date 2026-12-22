"""SaudiSat 2 (smallsat batch, 22 Dec 2026): KACST's 35 kg remote-sensing technology microsatellite (Dnepr, 29 Jun 2004, with DEMETER and
SaudiComsat 1 and 2), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT SAUDISAT 2 (written down before building, read off the photograph):
  1. a TALL square-section box, about 0.3 x 0.3 x 0.5 m, standing on its square end;
  2. every long side one body-mounted grid of deep-blue cells (9 across, about 18 up) on a WHITE board, the board's bottom margin wider,
     with a short row of two loose cells at its right;
  3. bright aluminium corner posts and rims round each side;
  4. a top deck with gold-foil bundles and a thin whip standing straight up near one corner;
  5. a plain bottom with a round separation interface (it sits on a silver dispenser drum, which is not the satellite).
Photograph, looked at only (not shipped, nothing traced): the clean-room photograph of SaudiComsat 1 and 2 with SaudiSat 2 (face-on, on its
dispenser) in the KACST talk 'Space Research at KACST' (A. Altwaijry, NOAA SWPC Space Weather Workshop 2010,
www.swpc.noaa.gov/sites/default/files/images/u33/ALTWAIJRY%20SWW%202010.pdf, no licence stated, credit KACST). It shows one side and the edge
of the top only.
Sizes: 35 kg, shape 'Box', 0.5 m long and 0.3 m across (GCAT satcat, J. McDowell, read 2026-12-22). The photograph agrees: the side is 1.8 times
as tall as it is wide, and next to the 0.2 m SaudiComsat cubes.
WHAT IS OURS: the cell count and size (read off one small photograph), the top deck's gear (only its edge shows: gold foil and a dark bar), the
whip's length (0.45 m: it leaves the photograph) and corner, the other three sides (drawn like the one seen), the bottom.
Metres, the app's axes for a satellite: the long axis is Z with the whip end on +Z (which end faced Earth is not published), sides on +/-X, +/-Y.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "saudisat-2"

ALU = "#C4C9CF"        # corner posts, rims, top deck
BOARD = "#E2E4E1"      # the white board round and between the cells
CELL = "#22397E"       # deep-blue cells
GOLD = "#C99A3E"       # Kapton foil bundles on the top deck
DARK = "#25282E"
WHIP = "#B8BCC2"
SILVER_D = "#8F97A3"

SX, SZ = 0.30, 0.50     # square section, height (GCAT: 0.3 across, 0.5 long)
P = 0.012               # corner post
np = lib.np


def flush_cells(f, x0, x1, y0, y1, nu, nv, gap):
    """A cell block on one face, flush: cells and the gaps between them are separate faces of one plane (no overlap). f(x, y) -> point,
    with the face's axes u, v; returns (cells, gaps) as lists of quads."""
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


def frame_around(f, outer, hole):
    """The four quads of the rectangle `outer` (x0, x1, y0, y1) round the rectangle `hole`, without overlap."""
    X0, X1, Y0, Y1 = outer
    x0, x1, y0, y1 = hole
    q = [f.quad(X0, X1, Y0, y0), f.quad(X0, X1, y1, Y1), f.quad(X0, x0, y0, y1), f.quad(x1, X1, y0, y1)]
    return [m for m in q if m is not None]


class Face:
    """A plane through c with axes u, v (u x v = outward normal): quad(x0, x1, y0, y1) in face coordinates."""
    def __init__(self, c, u, v):
        self.c, self.u, self.v = V(c), V(u), V(v)

    def quad(self, x0, x1, y0, y1):
        if x1 - x0 < 1e-6 or y1 - y0 < 1e-6:
            return None
        return lib.grid(self.c + self.u * (x0 + x1) / 2 + self.v * (y0 + y1) / 2, self.u, self.v, x1 - x0, y1 - y0)


def sides(m):
    h = SX / 2
    w = SX - 2 * P          # each side panel sits between the corner posts
    hz = SZ - 0.016         # and between the top and bottom rims
    spec = [((h, 0, 0), (0, 1, 0)), ((-h, 0, 0), (0, -1, 0)), ((0, h, 0), (-1, 0, 0)), ((0, -h, 0), (1, 0, 0))]
    boards, cells, under = [], [], []
    for c, u in spec:
        c, u, v = V(c), V(u), V(0, 0, 1)
        n = np.cross(u, v)
        R = np.column_stack([u, v, n])
        under.append(lib.box(c + n * 0.0015, (w, hz, 0.003), R, faces="xXyYz"))   # the board's edges; its outer face is cut below
        f = Face(c + n * 0.003, u, v)
        X0, X1, Y0, Y1 = -w / 2, w / 2, -hz / 2, hz / 2
        hole = (X0 + 0.012, X1 - 0.012, Y0 + 0.045, Y1 - 0.012)
        cm, gm = flush_cells(f, *hole, 9, 18, 0.0022)
        cells += cm
        boards += gm
        # the two loose cells in the wide bottom margin, at the right
        small = (X1 - 0.07, X1 - 0.014, Y0 + 0.012, Y0 + 0.03)
        cm2, gm2 = flush_cells(f, *small, 2, 1, 0.0022)
        cells += cm2
        boards += gm2
        margin_low = (X0, X1, Y0, hole[2])
        boards += frame_around(f, margin_low, small)
        boards += frame_around(f, (X0, X1, hole[2], Y1), hole)
    m.add("board-edges", "body", BOARD, lib.merge(under + boards))
    m.add("cells", "solar-panel", CELL, lib.merge(cells))


def frame(m):
    h = SX / 2
    zh = SZ / 2
    parts = [lib.box((x * (h - P / 2 + 0.001), y * (h - P / 2 + 0.001), 0), (P, P, SZ)) for x in (-1, 1) for y in (-1, 1)]
    for z in (-1, 1):
        for s in (-1, 1):
            parts.append(lib.box((s * (h - 0.002), 0, z * (zh - 0.004)), (0.006, SX - 2 * P, 0.008)))
            parts.append(lib.box((0, s * (h - 0.002), z * (zh - 0.004)), (SX - 2 * P, 0.006, 0.008)))
    m.add("frame", "body", ALU, lib.merge(parts + [lib.box((0, 0, zh - 0.003), (SX - 0.01, SX - 0.01, 0.006), faces="Z"),
                                                    lib.box((0, 0, -zh + 0.003), (SX - 0.01, SX - 0.01, 0.006), faces="z")]))
    # the separation interface under the bottom
    sep = [lib.frustum((0, 0, -zh + 0.01), (0, 0, -zh - 0.012), 0.075, 0.07, 24)]
    sep += [lib.frustum((x * 0.1, y * 0.1, -zh + 0.01), (x * 0.1, y * 0.1, -zh - 0.008), 0.006, 0.006, 8) for x in (-1, 1) for y in (-1, 1)]
    m.add("sep", "body", SILVER_D, lib.merge(sep))


def top(m):
    zt = SZ / 2
    # gold-foil bundles at the -X half of the top deck, a dark electronics bar along +X, a small silver box
    m.add("foil", "foil", GOLD, lib.merge([lib.box((-0.06, 0.03, zt + 0.02), (0.1, 0.12, 0.04), crinkle=0.003, seed=3, div=0.025, faces="xXyYZ"),
                                           lib.box((-0.07, -0.08, zt + 0.014), (0.07, 0.06, 0.028), crinkle=0.003, seed=5, div=0.025, faces="xXyYZ")]))
    m.add("top-dark", "body", DARK, lib.merge([lib.box((0.06, 0.0, zt + 0.012), (0.05, 0.18, 0.024), faces="xXyYZ"),
                                               lib.frustum((0.02, -0.08, zt - 0.01), (0.02, -0.08, zt + 0.03), 0.022, 0.022, 14)]))
    m.add("top-box", "body", ALU, lib.box((0.07, 0.1, zt + 0.018), (0.05, 0.05, 0.036), faces="xXyYZ"))
    # the whip near the +X+Y corner, on a gold-coloured feed
    h = SX / 2
    base = V(h - 0.03, h - 0.03, zt)
    m.add("whip-feed", "body", GOLD, lib.box(base + V(0, 0, 0.008), (0.02, 0.02, 0.016), faces="xXyYZ"))
    m.add("whip", "body", WHIP, lib.rod(base + V(0, 0, 0.016), base + V(0, 0, 0.46), 0.0018, 5))


def build():
    m = Model("saudisat_2")
    sides(m)
    frame(m)
    top(m)
    return m
