"""SaudiSat 1C, Saudi-OSCAR 50 (smallsat batch, 21 Dec 2026): KACST's 10 kg amateur-radio microsatellite (Dnepr, 20 Dec 2002), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT SAUDISAT 1C / SO-50 (written down before building, read off the photographs):
  1. a 23 cm cube whose four sides each carry two stacked panels of near-black cells on copper-coloured boards, split by a copper bar;
  2. an OPEN top deck, black, crowded with gear: two black cylinders, two silver boxes, white cable bundles and silver corner brackets;
  3. a stiff mast standing up from a block on one edge of the top deck;
  4. two thin quarter-wave whips leaning outward from two top corners (the 2 m receive antenna), and a short whip at a bottom corner canted 45 degrees inward (the 70 cm transmit antenna);
  5. bright aluminium corner edges and a plain bottom with a separation interface.
Photographs, looked at only (not shipped, nothing traced): 'SaudiSat1C-others-lab.jpg' (the flight unit beside UniSat-2, LatinSat and Rubin-2 on the Dnepr adapter, Dec 2002,
qsl.net/eb3fym/fotos/SaudiSat1C-others-lab.jpg from the page www.qsl.net/eb3fym/so-50cast.htm, no licence stated); AMSAT's SO-50 drawing (www.amsat.org/so-50/, so-50.gif:
a cube with cells and one whip, no licence stated); Gunter's Space Page photos of the sister craft SaudiSat 1A and 1B (space.skyrocket.de/doc_sdat/saudisat-1.htm).
Sizes: 'Configuration: 23 cm cube', 10 kg (Gunter's Space Page, SaudiSat 1a, 1b, 1c, read 2026-12-21); GCAT (J. McDowell, 2026-12-20) gives 15 kg and about 0.2 m. The antennas:
'a single element quarter wave whip on top of the spacecraft' (VHF) and 'a quarter wave antenna element on the bottom' (UHF) (KACST's letter to AMSAT-NA, Dec 2002, quoted at
qsl.net/eb3fym/so-50cast.htm); 'mounted in the bottom corner ... canted at 45 degrees inward' (Wikipedia, Saudi-OSCAR 50). Quarter waves: 145.85 MHz -> 0.51 m, 436.8 MHz -> 0.17 m.
WHAT IS OURS: the cell counts (12 x 5 per panel), the deck gear's sizes and places (read off one photograph from above), the mast's length (0.22 m), the corner whips' lean (25 degrees)
and that both top whips are 0.5 m (the photograph cuts them off), and the bottom.
Metres, the app's axes for a satellite: the top deck (mast, whips) on +Z (which end faced Earth is not published), panels on +/-X and +/-Y.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "saudisat-1c"

ALU = "#C3C8CE"
BOARD = "#A8603A"      # copper-coloured cell boards
CELL = "#1C1830"       # near-black (faintly violet) cells
DECK = "#202227"       # the black top deck
CABLE = "#E6E6E2"      # white cable bundles
GOLD = "#C9A24A"
WHIP = "#B8BCC2"
SILVER_D = "#8F97A3"

S = 0.23
P = 0.012
np = lib.np


def sides(m):
    h = S / 2
    spec = [((h, 0, 0), (0, 1, 0)), ((-h, 0, 0), (0, -1, 0)), ((0, h, 0), (-1, 0, 0)), ((0, -h, 0), (1, 0, 0))]
    boards, cells, bars = [], [], []
    w = S - 2 * P
    for c, u in spec:
        c, u, v = V(c), V(u), V(0, 0, 1)
        n = np.cross(u, v)
        R = np.column_stack([u, v, n])
        # the board without its outer face; that face is cut into the two cell blocks (lib.tiled_face) and the copper margins round them, one plane
        boards.append(lib.box(c + n * 0.0015, (w, w, 0.003), R, faces="xXyYz"))
        bars.append(lib.box(c + n * 0.0035, (w - 0.006, 0.006, 0.002), R, faces="xXyYZ"))
        pc = c + n * 0.003
        hw, hh = w - 0.016, w / 2 - 0.012
        nu, nv, g = 12, 5, 0.0018
        vcuts = [-w / 2]
        for half in (-1, 1):
            yc = half * (w / 4 + 0.0015)
            cm, gm = lib.tiled_face(pc + v * yc, u, v, hw, hh, (nu, nv), g, 0.0)
            cells.append(cm)
            if gm[1] is not None:
                boards.append(gm)
            vcuts += [yc - hh / 2, yc + hh / 2]
        vcuts.append(w / 2)
        for a, b in zip(vcuts[0::2], vcuts[1::2]):
            boards.append(lib.grid(pc + v * ((a + b) / 2), u, v, hw, b - a))
        for sg in (-1, 1):
            boards.append(lib.grid(pc + u * sg * (hw / 2 + w / 2) / 2, u, v, (w - hw) / 2, w))
    m.add("boards", "body", BOARD, lib.merge(boards + bars))
    m.add("cells", "solar-panel", CELL, lib.merge(cells))


def frame(m):
    h = S / 2
    parts = [lib.box((x * (h - P / 2 + 0.001), y * (h - P / 2 + 0.001), 0), (P, P, S)) for x in (-1, 1) for y in (-1, 1)]
    for z in (-1, 1):
        for x in (-1, 1):
            parts.append(lib.box((x * (h - 0.003), 0, z * (h - 0.004)), (0.006, S, 0.008)))
            parts.append(lib.box((0, x * (h - 0.003), z * (h - 0.004)), (S, 0.006, 0.008)))
    m.add("frame", "body", ALU, lib.merge(parts))
    m.add("bottom", "body", ALU, lib.box((0, 0, -h + 0.002), (S - 0.004, S - 0.004, 0.004)))
    m.add("sep", "body", SILVER_D, lib.merge([lib.frustum((0, 0, -h), (0, 0, -h - 0.01), 0.05, 0.05, 20)] +
                                             [lib.frustum((x * 0.08, y * 0.08, -h), (x * 0.08, y * 0.08, -h - 0.008), 0.005, 0.005, 8) for x in (-1, 1) for y in (-1, 1)]))


def deck(m):
    """The open top deck, as the flight photograph shows it from above."""
    h = S / 2
    zt = h - 0.03                       # the deck floor sits a little below the rim
    m.add("deck", "body", DECK, lib.merge([lib.box((0, 0, zt), (S - 2 * P, S - 2 * P, 0.004)),
                                           # the two black cylinders (an imager and a wheel-like drum) and a black housing
                                           lib.frustum((0.025, 0.045, zt), (0.025, 0.045, h + 0.012), 0.028, 0.028, 18, open_top=True),
                                           lib.disc((0.025, 0.045, h + 0.012), (0, 0, 1), 0.028, 18, r_in=0.02),
                                           lib.frustum((-0.045, 0.02, zt), (-0.045, 0.02, h - 0.002), 0.024, 0.024, 16),
                                           lib.box((-0.055, -0.045, zt + 0.02), (0.05, 0.06, 0.04))]))
    m.add("lens", "body", "#3B4A5E", lib.disc((0.025, 0.045, h + 0.012), (0, 0, 1), 0.02, 18))  # flush in the drum's open top, inside its black rim
    # silver boxes: the mast block at the +Y edge, a box at the -Y edge, corner brackets
    # (both stand on the deck floor: their bottoms, hidden in it, are not drawn)
    boxes = [lib.box((0.0, h - 0.03, h - 0.005), (0.06, 0.035, 0.05), faces="xXyYZ"),
             lib.box((0.02, -h + 0.045, zt + 0.025), (0.07, 0.05, 0.05), faces="xXyYZ")]
    for x, y in ((1, 1), (-1, -1), (1, -1)):
        boxes.append(lib.box((x * (h - 0.018), y * (h - 0.018), h - 0.004), (0.028, 0.028, 0.03)))
    m.add("deck-boxes", "body", ALU, lib.merge(boxes))
    # white cable bundles looping over the deck
    pts = [V(-0.07, -0.08, h - 0.01), V(-0.03, -0.02, h + 0.006), V(0.03, 0.0, h + 0.004), V(0.07, 0.05, h + 0.012), V(0.09, 0.09, h + 0.002)]
    pts2 = [V(0.09, -0.09, h), V(0.06, -0.03, h + 0.01), V(0.065, 0.03, h + 0.008), V(0.0, h - 0.04, h + 0.02)]
    pts3 = [V(-0.09, 0.09, h), V(-0.06, 0.05, h + 0.012), V(-0.02, 0.065, h + 0.006), V(0.0, h - 0.04, h + 0.02)]
    cab = []
    for line in (pts, pts2, pts3):
        cab += [lib.rod(line[i], line[i + 1], 0.0035, 5) for i in range(len(line) - 1)]
    m.add("cables", "body", CABLE, lib.merge(cab))


def antennas(m):
    h = S / 2
    # the stiff mast on its block at the +Y edge
    base = V(0.0, h - 0.03, h + 0.02)
    m.add("mast", "body", WHIP, lib.merge([lib.rod(base, base + V(0, 0, 0.22), 0.006, 8),
                                           lib.frustum(base + V(0, 0, 0.215), base + V(0, 0, 0.225), 0.008, 0.006, 8)]))
    feeds, rods = [], []
    # two top-corner whips leaning outward, 0.5 m (VHF quarter wave)
    for x, y in ((1, -1), (-1, -1)):
        p = V(x * (h - 0.012), y * (h - 0.012), h + 0.018)   # standing on its corner bracket (top at h + 0.011)
        d = lib.unit(V(x * math.sin(math.radians(25)) * 0.707, y * math.sin(math.radians(25)) * 0.707, math.cos(math.radians(25))))
        feeds.append(lib.box(p, (0.016, 0.016, 0.014)))
        rods.append(lib.rod(p, p + d * 0.5, 0.0018, 5))
    # the bottom-corner UHF whip, 0.17 m, canted 45 degrees inward (under the body)
    p = V(h - 0.012, h - 0.012, -h - 0.004)
    d = lib.unit(V(-0.5, -0.5, -0.707))
    feeds.append(lib.box(p, (0.016, 0.016, 0.012), faces="xXyYz"))   # its top is hidden in the bottom plate (drawn, it fought the plate's top 2 mm away)
    rods.append(lib.rod(p, p + d * 0.17, 0.0018, 5))
    m.add("whip-feeds", "body", GOLD, lib.merge(feeds))
    m.add("whips", "body", WHIP, lib.merge(rods))


def build():
    m = Model("saudisat_1c")
    sides(m)
    frame(m)
    deck(m)
    antennas(m)
    return m
