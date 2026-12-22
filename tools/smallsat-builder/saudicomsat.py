"""SaudiComsat 1-7 (smallsat batch, 21 Dec 2026): KACST's 12 kg store-and-forward messaging cubes (2 flew on Dnepr in 2004, 5 on Dnepr in 2007), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT SAUDICOMSAT (written down before building, read off the photographs):
  1. a small 0.2 m cube, every face but the bottom covered with ONE body-mounted grid of square cells (about 9 x 9) on a pale board;
  2. a bright aluminium frame: square corner posts standing a little proud of the faces, and top and bottom rims;
  3. a black anodised rail strip with a line of screws down one edge of each side face;
  4. thin whip antennas standing straight up from gold-coloured feed blocks at two top corners;
  5. a plain bottom plate with a round separation interface (it sits on a silver dispenser drum, which is not the satellite).
Photographs, looked at only (not shipped, nothing traced): the KACST talk 'Space Research at KACST' (A. Altwaijry, NOAA SWPC Space Weather Workshop 2010,
www.swpc.noaa.gov/sites/default/files/images/u33/ALTWAIJRY%20SWW%202010.pdf): a clean-room photo of SaudiComsat 1 and 2 beside SaudiSat 2 (2004, blue cells, whips at the top corners)
and a group photo of SaudiComsat 3-7 round SaudiSat 3 (2007, four with near-black cells and one with blue cells, top faces also carrying cells); Gunter's Space Page 'SaudiComsat 1 & 2'
(credit University of Arizona). Sizes: 12 kg and a shape 'Box' of about 0.2 m from GCAT (J. McDowell, read 2026-12-20); the 0.2 m cube agrees with the photographs, where the cube is
about a third of a person's shoulder width; Gunter gives 12 kg and 'based on the Saudisat 1 design'.
WHAT IS OURS: the cell count (9 x 9: the 2004 photo shows 9-10 columns), the cell colour (a deep blue, the 2004 units and one 2007 unit; four 2007 units have near-black cells), the frame
and rail sizes, the whips' length (0.45 m: they leave the top of the photographs) and which two corners carry them, and the bottom interface.
Metres, the app's axes for a satellite: the whip end on +Z (which end faced Earth is not published), faces on +/-X and +/-Y.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "saudicomsat"

ALU = "#C4C9CF"        # the bright frame
BOARD = "#DCDDD8"      # the pale board round the cells
CELL = "#1F3570"       # deep blue cells
BLACK = "#202227"      # the anodised rail strips, the bottom interface
SCREW = "#8C939C"
GOLD = "#C9A24A"       # whip feed blocks
WHIP = "#B8BCC2"

S = 0.20   # the cube, metres (GCAT ~0.2 m)
P = 0.014  # corner post


def faces(m):
    h = S / 2
    # (centre, u, v) with u x v outward: four sides and the top
    spec = [((h, 0, 0), (0, 1, 0), (0, 0, 1)), ((-h, 0, 0), (0, -1, 0), (0, 0, 1)),
            ((0, h, 0), (-1, 0, 0), (0, 0, 1)), ((0, -h, 0), (1, 0, 0), (0, 0, 1)),
            ((0, 0, h), (1, 0, 0), (0, 1, 0))]
    boards, cells, rails, screws = [], [], [], []
    for c, u, v in spec:
        c, u, v = V(c), V(u), V(v)
        n = lib.unit(lib.np.cross(u, v))
        w = S - 2 * P
        side = abs(n[2]) < 0.5
        cw = w - (0.024 if side else 0.012)
        off = (0.006 if side else 0)
        nc, g = 9, 0.0022
        # the board and its cells are ONE plane (lib.tiled_face): the cell block cut into cells and gaps, and the board's margin round it
        pc = c + n * 0.001
        cm, gm = lib.tiled_face(pc + u * off, u, v, cw, cw, (nc, nc), g, 0.003)
        cells.append(cm)
        boards.append(gm)
        lo, hi = off - cw / 2, off + cw / 2
        boards.append(lib.grid(pc + u * ((-w / 2 + lo) / 2), u, v, lo + w / 2, w))
        boards.append(lib.grid(pc + u * ((hi + w / 2) / 2), u, v, w / 2 - hi, w))
        for sg in (-1, 1):
            boards.append(lib.grid(pc + u * off + v * sg * (cw / 2 + w / 2) / 2, u, v, cw, (w - cw) / 2))
        if side:
            # the black rail strip with its screws, down the u-minus edge of each side face
            xr = -w / 2 + 0.008
            rails.append(lib.box(c + n * 0.003 + u * xr, (0.011, w, 0.004), lib.np.column_stack([u, v, n])))
            for k in range(6):
                y = -w / 2 + 0.02 + k * (w - 0.04) / 5
                p = c + n * 0.004 + u * xr + v * y
                screws.append(lib.frustum(p, p + n * 0.0042, 0.0018, 0.0018, 6))  # heads 3.2 mm proud of the rail (closer ones fought its face)
    m.add("boards", "body", BOARD, lib.merge(boards))
    m.add("cells", "solar-panel", CELL, lib.merge(cells))
    m.add("rails", "body", BLACK, lib.merge(rails))
    m.add("screws", "body", SCREW, lib.merge(screws))


def frame(m):
    h = S / 2
    parts = [lib.box((x * (h - P / 2 + 0.001), y * (h - P / 2 + 0.001), 0), (P, P, S + 0.004)) for x in (-1, 1) for y in (-1, 1)]
    for z in (-1, 1):
        for ax in range(2):
            for sgn in (-1, 1):
                c = [0, 0, z * (h - 0.004)]
                c[1 - ax] = sgn * (h - 0.002)
                size = [S, S, 0.008]
                size[1 - ax] = 0.006
                parts.append(lib.box(c, size))
    m.add("frame", "body", ALU, lib.merge(parts))
    # the bottom: a plain plate, a black separation ring and four spring plungers
    m.add("bottom", "body", ALU, lib.box((0, 0, -h - 0.002), (S - 0.004, S - 0.004, 0.004)))
    m.add("sep-ring", "body", BLACK, lib.merge([lib.frustum((0, 0, -h - 0.004), (0, 0, -h - 0.012), 0.05, 0.05, 20),
                                               lib.disc((0, 0, -h - 0.0121), (0, 0, -1), 0.05, 20)]))
    m.add("plungers", "body", SCREW, lib.merge([lib.frustum((x * 0.07, y * 0.07, -h - 0.004), (x * 0.07, y * 0.07, -h - 0.011), 0.005, 0.005, 8)
                                                for x in (-1, 1) for y in (-1, 1)]))


def whips(m):
    h = S / 2
    blocks, rods = [], []
    for x, y in ((1, 1), (-1, -1)):
        p = V(x * (h - P / 2), y * (h - P / 2), h + 0.002)
        blocks.append(lib.box(p + V(0, 0, 0.008), (0.018, 0.018, 0.016)))
        rods.append(lib.rod(p + V(0, 0, 0.016), p + V(0, 0, 0.466), 0.0015, 5))
    # a small fitting in the middle of the top face (seen on the 2007 units)
    blocks.append(lib.frustum((0, 0, h + 0.003), (0, 0, h + 0.012), 0.008, 0.006, 10))
    m.add("whip-feeds", "body", GOLD, lib.merge(blocks))
    m.add("whips", "body", WHIP, lib.merge(rods))


def build():
    m = Model("saudicomsat")
    faces(m)
    frame(m)
    whips(m)
    return m
