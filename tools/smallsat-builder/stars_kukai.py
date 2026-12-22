"""STARS (Space Tethered Autonomous Robotic Satellite), named KUKAI (Kagawa University; smallsat batch, 22 Dec 2026): a mother 'KU' and a daughter 'KAI'
joined by a tether, launched docked on H-IIA F15 with GOSAT on 23 Jan 2009 (GCAT 2009-002G, NORAD 33498, 'STARS-1 Mother'). On the part library of
tools/stage-builder/lib.py.

WHAT WE DREW: THE DOCKED PAIR, as it flew. The tether was let out only a few centimetres to a few tens of centimetres (APRSAF 2009 report, below; AMSAT says
'several centimetres' because of a launch lock) and the pair never drew apart, so the one tracked object is the mother with the daughter on its end. A
tether of a few centimetres is inside the 5 mm gap we leave between them and is not drawn.

WHAT MAKES IT KUKAI (written down before building, read off Kagawa University's photograph of the flight unit and its two renders):
  1. a tall square column 16 cm across: the longer mother box under the shorter daughter box, with a thin seam between them;
  2. every side face covered in black cells on a gold-olive board, four rows of two on the mother, two rows of two on the daughter, gold edge rails;
  3. four small cell paddles on hinges at the column's two ends: two opening up and out from the daughter's top edges, two hanging down and out from the
     mother's bottom edges; their backs pale grey;
  4. thin whip antennas and small gold posts on the ends.
References, looked at only (nothing traced, nothing shipped; all Kagawa University's, all rights reserved unless stated):
  - APRSAF Newsletter feature 89 'Report on current operational status of small satellite KUKAI (STARS)' (Kagawa University, 2009,
    https://www.aprsaf.org/newsmails_newsletters/pastnews_2009/feature_89.php): photograph of the flight unit, docked, paddles open (f_089_3.jpg, right) and
    the KU/KAI render (same picture, left); the size 16 x 16 x 40 cm docked; masses 4.2 and 3.8 kg; the tether let out a few cm to tens of cm.
  - AMSAT 'Stars-1' page (https://amsat.org/st, read 2026-12-22): the render of KU and KAI apart (kukai.jpg), 160 x 160 x 365 mm, 4.35 and 3.61 kg, a 5 m
    tether, the daughter's arm.
  - Japanese Wikipedia 'STARS (人工衛星)' (CC BY-SA 4.0, text only, no picture): masses, about 160 mm square, tether a few cm to tens of cm.
Sizes: 160 x 160 mm across (AMSAT, APRSAF), 365 mm long docked (AMSAT; APRSAF rounds to 40 cm; GCAT gives the mother 0.253 x 0.160 m and a 1.0 m span, read
2026-12-22). We split the 365 mm as 240 mm mother, 120 mm daughter and a 5 mm seam, from the flight photograph's cell rows (four rows against two).
WHAT IS OURS: the split above; the paddles' size (0.15 x 0.10 m, 2 x 4 cells) and angles (45 degrees off the column's axis) and which faces carry them
(the photograph shows one pair at each end on neighbouring faces; we put the daughter's on +/-X and the mother's on +/-Y); the whips (one 0.17 m UHF whip
at each end and one 0.5 m VHF uplink whip on the mother, from the 437 MHz downlinks and 144 MHz uplink AMSAT lists); the posts. The daughter's arm and
camera are folded between the two boxes when docked and are not drawn.
Metres, the app's axes: the column along Z with the daughter at +Z, cells on all four side faces (so on +Y too), paddles out of the column's ends.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "stars-kukai"

RAIL = "#B59843"       # gold edge rails
BOARD = "#8C7D3A"      # gold-olive board between cells
CELL = "#15171D"       # black cells
CORE = "#5E5A4C"       # the seam and ends' structure
END = "#A9ACB0"        # end plates
BACK = "#B9BCC1"       # paddle backs
ROD = "#C3C6CB"        # whips
GOLD = "#CDA54A"       # posts

S = 0.160
LM, LD, SEAM = 0.240, 0.120, 0.005
RW = 0.008
Z0 = -(LM + SEAM + LD) / 2          # bottom of the mother
ZM = Z0 + LM / 2                    # mother centre
ZD = Z0 + LM + SEAM + LD / 2        # daughter centre
PA, PB = 0.15, 0.10                 # paddle: along the hinge, out


def box_unit(m, zc, L, rows, tag):
    """One box: a core, four gold rails, end plates, and on each side face one flush cell face (cells and board between them)."""
    m.add(tag + "-core", "body", CORE, lib.box((0, 0, zc), (S - 0.02, S - 0.02, L - 0.012)))
    rails = [lib.box((sx * (S / 2 - RW / 2), sy * (S / 2 - RW / 2), zc), (RW, RW, L)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))
    for s in (-1, 1):
        m.add("end-plate", "body", END, lib.box((0, 0, zc + s * (L / 2 - 0.002)), (S - 2 * RW, S - 2 * RW, 0.006)))
    w = S - 2 * RW
    for n, u in ((V(1, 0, 0), V(0, 0, 1)), (V(-1, 0, 0), V(0, 0, 1)), (V(0, 1, 0), V(0, 0, 1)), (V(0, -1, 0), V(0, 0, 1))):
        v = np.cross(n, u)
        c = V(0, 0, zc) + n * (S / 2 - 0.001)
        cells, board = lib.tiled_face(c, u, v, L - 0.012, w, (rows, 2), 0.004, border=0.005)
        m.add("cells", "solar-panel", CELL, cells)
        m.add("board", "body", BOARD, board)


def paddle(m, hinge, along, d, up):
    """A paddle hinged at `hinge` along `along`, reaching out along d; cells on the side facing `up`."""
    c = hinge + d * (PB / 2 + 0.004)
    u, v = lib.unit(along), lib.unit(d)
    if np.dot(np.cross(u, v), up) < 0:
        u = -u
    for role, col, mesh in lib.cell_panel(c, u, v, PA, PB, (4, 2), 0.004, BOARD, cell_col=CELL, thick=0.004, back_col=BACK, border=0.005, flush=True):
        m.add("paddle", role, col, mesh)
    m.add("paddle-hinge", "body", RAIL, lib.merge([lib.rod(hinge + along * t - along * 0.02, hinge + along * t + along * 0.02, 0.004, 8) for t in (-0.05, 0.05)]))


def build():
    m = Model("stars-kukai")
    box_unit(m, ZM, LM, 4, "mother")
    box_unit(m, ZD, LD, 2, "daughter")
    # the seam between the two boxes: a dark band set in
    m.add("seam", "body", CORE, lib.box((0, 0, Z0 + LM + SEAM / 2), (S - 0.03, S - 0.03, SEAM + 0.004)))
    a = math.radians(45)
    ztop = ZD + LD / 2
    zbot = Z0
    for s in (-1, 1):
        # the daughter's paddles: from the top edges of the +/-X faces, up and out, cells facing up
        paddle(m, V(s * (S / 2 + 0.004), 0, ztop), V(0, 1, 0), V(s * math.sin(a), 0, math.cos(a)), V(0, 0, 1))
        # the mother's paddles: from the bottom edges of the +/-Y faces, down and out, cells facing up and out
        paddle(m, V(0, s * (S / 2 + 0.004), zbot), V(1, 0, 0), V(0, s * math.sin(a), -math.cos(a)), V(0, s * math.cos(a), math.sin(a)))
    # whips and posts on the ends
    whips = [lib.rod((0.05, -0.05, ztop + 0.006), (0.05, -0.05, ztop + 0.17), 0.0018, 6),
             lib.rod((-0.05, 0.05, zbot - 0.006), (-0.05, 0.05, zbot - 0.17), 0.0018, 6),
             lib.rod((0.05, 0.05, zbot - 0.006), (0.05 + 0.5 * math.sin(0.3), 0.05, zbot - 0.5 * math.cos(0.3)), 0.002, 6)]
    m.add("whips", "body", ROD, lib.merge(whips))
    posts = [lib.frustum((x, y, ztop + 0.001), (x, y, ztop + 0.018), 0.006, 0.005, 10) for x, y in ((-0.04, -0.03), (0.0, 0.04), (0.035, 0.03))]
    posts.append(lib.frustum((0.05, -0.05, ztop + 0.001), (0.05, -0.05, ztop + 0.012), 0.007, 0.006, 10))
    posts += [lib.frustum((x, y, zbot - 0.001), (x, y, zbot - 0.012), 0.007, 0.006, 10) for x, y in ((-0.05, 0.05), (0.05, 0.05))]
    m.add("posts", "body", GOLD, lib.merge(posts))
    return m
