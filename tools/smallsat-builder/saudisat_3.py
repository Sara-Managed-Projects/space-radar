"""SaudiSat 3 (smallsat batch, 22 Dec 2026): KACST's Earth-imaging microsatellite (Dnepr, 17 Apr 2007, with SaudiComsat 3-7), on the part
library of tools/stage-builder/lib.py.

WHAT MAKES IT SAUDISAT 3 (written down before building, read off the photographs):
  1. a near-cube about half a metre on a side, every side ONE body-mounted grid of near-black cells (about 14 x 15 in the photographs) on a RED board;
  2. a dozen single red squares scattered through each grid, where a cell is left out;
  3. bright aluminium corner posts with gold tape tabs, and aluminium rims with screw heads along the top and bottom of every side;
  4. a busy silver top deck: a short slotted drum, a tall silver bracket block carrying a black sensor head tilted up, a copper-gold dome on
     a disc, thin whips and a wire hoop at one edge, short gold stubs, and a tall post at one corner;
  5. a plain bottom with a round separation interface.
Photographs, looked at only (not shipped, nothing traced), both in the KACST talk 'Space Research at KACST' (A. Altwaijry, NOAA SWPC Space
Weather Workshop 2010, www.swpc.noaa.gov/sites/default/files/images/u33/ALTWAIJRY%20SWW%202010.pdf, no licence stated, credit KACST): the
flight unit on the Dnepr adapter beside a SaudiComsat cube (three-quarter view from above: two sides and the top deck), and the team photograph
with SaudiComsat 3-7 (one side face-on).
Sizes: shape 'Box', 0.5 m long, 0.3 m across, 200 kg with a '?' (GCAT satcat, J. McDowell, read 2026-12-22). The photographs show a near-cube:
each side is about 2.5 times the 0.2 m SaudiComsat cube beside it and a little taller than wide, so we take 0.50 x 0.50 x 0.54 m (GCAT's 0.3 m
does not fit the pictures).
NOT DRAWN: the gold drum under the satellite in both photographs, with a copper pipe loop and a black camera-like tube on a bracket: we take it
to be the launch adapter (it sits between the satellite and the Dnepr's silver adapter cone) and leave it out.
WHAT IS OURS: the height (0.54 m), the cell count (12 x 13, fewer than the photographs' 14 x 15, to keep within the triangle budget) and where the red squares lie (a fixed scatter, not each side's real one), every top-deck
part's size and place (read off one oblique photograph), the whips' and post's lengths, the bottom.
Metres, the app's axes for a satellite: the top deck on +Z (which end faced Earth is not published), sides on +/-X, +/-Y.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "saudisat-3"

ALU = "#C4C9CF"        # corner posts, rims, top deck
BOARD = "#A3352C"      # the red board round and between the cells, and the red squares
CELL = "#17161C"       # near-black cells
GOLD = "#C99A3E"       # tape tabs, stubs
COPPER = "#B8743E"     # the dome
DARK = "#1F2227"
WHIP = "#B8BCC2"
SILVER_D = "#8F97A3"

S, SZ = 0.50, 0.54
P = 0.016               # corner post
RIM = 0.016             # the aluminium rim strips along the top and bottom of each side
NU, NV = 12, 13
RED = {(2, 1), (10, 1), (6, 3), (0, 5), (11, 5), (4, 6), (8, 7), (2, 9), (10, 9), (6, 10), (4, 12), (9, 12)}
np = lib.np


class Face:
    """A plane through c with axes u, v (u x v = outward normal): quad(x0, x1, y0, y1) in face coordinates."""
    def __init__(self, c, u, v):
        self.c, self.u, self.v = V(c), V(u), V(v)

    def quad(self, x0, x1, y0, y1):
        if x1 - x0 < 1e-6 or y1 - y0 < 1e-6:
            return None
        return lib.grid(self.c + self.u * (x0 + x1) / 2 + self.v * (y0 + y1) / 2, self.u, self.v, x1 - x0, y1 - y0)


def flush_cells(f, x0, x1, y0, y1, nu, nv, gap, marked=(), turn=0):
    """A cell block, flush: cells, the marked (left-out) cells and the gaps are separate faces of one plane. Returns (cells, marked, gaps)."""
    cw = (x1 - x0 - (nu - 1) * gap) / nu
    ch = (y1 - y0 - (nv - 1) * gap) / nv
    cells, mk, gaps = [], [], []
    for j in range(nv):
        ya = y0 + j * (ch + gap)
        for i in range(nu):
            xa = x0 + i * (cw + gap)
            key = ((i + turn * 3) % nu, (j + turn * 2) % nv)
            (mk if key in marked else cells).append(f.quad(xa, xa + cw, ya, ya + ch))
            if i < nu - 1:
                gaps.append(f.quad(xa + cw, xa + cw + gap, ya, ya + ch))
        if j < nv - 1:
            gaps.append(f.quad(x0, x1, ya + ch, ya + ch + gap))
    return cells, mk, gaps


def frame_around(f, outer, hole):
    X0, X1, Y0, Y1 = outer
    x0, x1, y0, y1 = hole
    q = [f.quad(X0, X1, Y0, y0), f.quad(X0, X1, y1, Y1), f.quad(X0, x0, y0, y1), f.quad(x1, X1, y0, y1)]
    return [m for m in q if m is not None]


def sides(m):
    h = S / 2
    w = S - 2 * P
    hz = SZ - 2 * RIM
    spec = [((h, 0, 0), (0, 1, 0)), ((-h, 0, 0), (0, -1, 0)), ((0, h, 0), (-1, 0, 0)), ((0, -h, 0), (1, 0, 0))]
    boards, cells, under = [], [], []
    for k, (c, u) in enumerate(spec):
        c, u, v = V(c), V(u), V(0, 0, 1)
        n = np.cross(u, v)
        R = np.column_stack([u, v, n])
        under.append(lib.box(c + n * 0.0015, (w, hz, 0.003), R, faces="xXyYz"))
        f = Face(c + n * 0.003, u, v)
        outer = (-w / 2, w / 2, -hz / 2, hz / 2)
        hole = (-w / 2 + 0.016, w / 2 - 0.016, -hz / 2 + 0.016, hz / 2 - 0.016)
        cm, mk, gm = flush_cells(f, *hole, NU, NV, 0.0025, RED, turn=k)
        cells += cm
        boards += mk + gm + frame_around(f, outer, hole)
    m.add("boards", "body", BOARD, lib.merge(under + boards))
    m.add("cells", "solar-panel", CELL, lib.merge(cells))


def frame(m):
    h, zh = S / 2, SZ / 2
    posts = [lib.box((x * (h - P / 2 + 0.001), y * (h - P / 2 + 0.001), 0), (P, P, SZ)) for x in (-1, 1) for y in (-1, 1)]
    rims, screws = [], []
    for z in (-1, 1):
        zc = z * (zh - RIM / 2)
        for s in (-1, 1):
            rims.append(lib.box((s * (h - 0.003), 0, zc), (0.008, S - 2 * P, RIM)))
            rims.append(lib.box((0, s * (h - 0.003), zc), (S - 2 * P, 0.008, RIM)))
            for t in np.linspace(-0.18, 0.18, 4):
                screws.append(lib.box((s * (h + 0.0025), t, zc), (0.005, 0.007, 0.007), faces="XyYzZ" if s > 0 else "xyYzZ"))
                screws.append(lib.box((t, s * (h + 0.0025), zc), (0.007, 0.005, 0.007), faces="xXYzZ" if s > 0 else "xXyzZ"))
    dk = S - 0.014   # the deck plates reach the rims (same colour where they meet the posts)
    deck = [lib.box((0, 0, zh - 0.003), (dk, dk, 0.006), faces="Z"), lib.box((0, 0, -zh + 0.003), (dk, dk, 0.006), faces="z")]
    m.add("frame", "body", ALU, lib.merge(posts + rims + deck))
    m.add("screws", "body", SILVER_D, lib.merge(screws))
    # gold tape tabs on the corner posts (their inner faces, on the post, are not drawn)
    tabs = []
    for x, y in ((1, 1), (-1, 1), (1, -1), (-1, -1)):
        for zt in (-0.17, 0.0, 0.17):
            px, py = x * (h + 0.003), y * (h - P / 2 + 0.001)
            tabs.append(lib.box((px, py, zt), (0.004, P * 0.7, 0.03), faces="XyYzZ" if x > 0 else "xyYzZ"))
    m.add("tabs", "body", GOLD, lib.merge(tabs))
    sep = [lib.frustum((0, 0, -zh + 0.01), (0, 0, -zh - 0.014), 0.13, 0.12, 28)]
    sep += [lib.frustum((x * 0.17, y * 0.17, -zh + 0.01), (x * 0.17, y * 0.17, -zh - 0.01), 0.008, 0.008, 8) for x in (-1, 1) for y in (-1, 1)]
    m.add("sep", "body", SILVER_D, lib.merge(sep))


def deck(m):
    zt = SZ / 2
    on = "xXyYZ"   # parts standing on the deck: their bottoms are not drawn
    # the short slotted drum near the middle, the tall silver bracket block behind it, the copper dome on its disc toward +X
    m.add("drum", "body", SILVER_D, lib.frustum((-0.02, -0.02, zt - 0.01), (-0.02, -0.02, zt + 0.045), 0.085, 0.085, 24))
    silver = [
              lib.box((0.03, 0.12, zt + 0.06), (0.11, 0.08, 0.12), faces=on),
              lib.box((-0.03, 0.12, zt + 0.045), (0.05, 0.05, 0.09), faces=on),
              lib.frustum((0.15, -0.02, zt - 0.01), (0.15, -0.02, zt + 0.03), 0.09, 0.09, 24)]
    m.add("deck-silver", "body", ALU, lib.merge(silver))
    slots = [lib.box((-0.02 + 0.0875 * math.cos(a), -0.02 + 0.0875 * math.sin(a), zt + 0.022), (0.006, 0.006, 0.03),
                     lib.rot((0, 0, 1), math.degrees(a)), faces="XyYzZ") for a in np.linspace(0, 2 * math.pi, 12, endpoint=False)]
    m.add("drum-slots", "body", DARK, lib.merge(slots))
    m.add("dome", "body", COPPER, lib.dome((0.15, -0.02, zt + 0.03), 0.075, axis=(0, 0, 1), nlat=4, nlon=20, height=0.04))
    # the black sensor head, tilted up out of the bracket block's +X side
    d = lib.unit(V(0.6, 0.2, 0.75))
    a = V(0.09, 0.13, zt + 0.1)
    m.add("sensor", "body", DARK, lib.merge([lib.frustum(a - d * 0.01, a + d * 0.05, 0.025, 0.03, 14),
                                             lib.box((0.08, 0.12, zt + 0.06), (0.02, 0.05, 0.05), faces="XyYzZ")]))
    # a flat box at the -Y edge
    m.add("deck-box", "body", ALU, lib.box((-0.1, -0.17, zt + 0.015), (0.12, 0.07, 0.03), faces=on))
    # short gold stubs, the whips and the wire hoop at the -X edge, the tall post at the +X+Y corner
    stubs = [lib.frustum((x, y, zt - 0.005), (x, y, zt + 0.06), 0.007, 0.007, 8) for x, y in ((-0.12, 0.17), (0.17, 0.12), (0.2, -0.17), (-0.06, -0.2), (0.09, 0.05))]
    m.add("stubs", "body", GOLD, lib.merge(stubs))
    h = S / 2
    rods = [lib.rod(V(-h + 0.04, y, zt), V(-h + 0.04, y, zt + L), 0.002, 5) for y, L in ((0.08, 0.26), (-0.02, 0.22))]
    hoop = [V(-h + 0.03, -0.12, zt), V(-h + 0.03, -0.12, zt + 0.11), V(-h + 0.03, -0.08, zt + 0.12), V(-h + 0.03, -0.08, zt)]
    rods += [lib.rod(hoop[i], hoop[i + 1], 0.002, 5) for i in range(3)]
    rods.append(lib.rod(V(h - 0.03, h - 0.03, zt), V(h - 0.03, h - 0.03, zt + 0.2), 0.006, 8))
    m.add("whips", "body", WHIP, lib.merge(rods))
    m.add("post-head", "body", SILVER_D, lib.box((h - 0.03, h - 0.03, zt + 0.215), (0.03, 0.03, 0.03)))


def build():
    m = Model("saudisat_3")
    sides(m)
    frame(m)
    deck(m)
    return m
