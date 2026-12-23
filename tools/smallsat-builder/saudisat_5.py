"""SaudiSat 5A and 5B (smallsat batch; REDRAWN 23 Dec 2026 under the owner's licence rule): KACST's 425 kg Earth-observation pair (Long March 2D,
Jiuquan, 7 Dec 2018; NORAD 43831 and 43833), as OUR OWN ILLUSTRATIVE FORM on the part library of tools/stage-builder/lib.py.

SOURCES, open data only:
  GCAT, J. McDowell's satellite catalogue (satcat.tsv, CC BY 4.0, credited; read 2026-12-23): Saudisat-5A and 5B, maker KACST, bus 'Saudisat',
  425 kg, Length 2.0 m, Diameter 1.0 m, Span 2.0 m (all three flagged '?', uncertain), Shape 'Box', a 532 x 551 km sun-synchronous orbit at 97.6 deg.
  Nothing else: no picture of the craft was used for this drawing, and no operator artwork, drawing or photograph is cited for its shape.
The earlier builder of this file matched one all-rights-reserved operator render; that layout (its deck, barrel, panel frames and colours) is
dropped, and none of it is drawn here.

WHAT IS OURS (everything below GCAT's three sizes and its shape word): the reading of the sizes (2.0 m from the separation ring to the
telescope's lip on the Earth axis, a 1.0 m box across, and 2.0 m from wing tip to wing tip, so the two fixed wings reach exactly GCAT's span);
the split of the box into a 0.8 m service module and a 0.6 m payload module; the telescope barrel, its spider and baffle; the star trackers,
the X-band horn, the S-band and GNSS patches, the magnetometer boom; the radiators, the foil and its colours; the cell grids and the wings'
size. These are the house small-satellite layout of tools/smallsat-builder/microform.py (gold foil with a white radiator on -Y, cells to +Y,
wings out of +/-X on short yokes, the instrument on the Earth face, the separation ring and the patches on the aft face), drawn at this
craft's size. No logo, flag or lettering is on the mesh.
Cells, radiators and patches are faces of their surface or stand at least 4 mm proud (tools/stage-builder/coplanar.py at 3 mm: clean).
Metres, the app's axes for a satellite: the telescope's aperture on +Z (Earth), the separation ring on -Z, the wings out of +/-X, cells to +Y.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "saudisat-5"
np = lib.np

FOIL = "#C9A24A"       # the service module's gold blanket (house colour)
FOIL_D = "#A8822F"     # its radiator border
SILVER = "#C3C9D0"     # the payload module's silver blanket
WHITE = "#E4E6E8"      # radiators, patches
ALU = "#B9BEC6"        # decks, rails, yokes, ring
DECK = "#3A3E46"       # the Earth deck around the telescope
BARREL = "#2B2E35"     # the telescope barrel
DARK = "#15171B"       # the aperture
CELL = "#22346A"       # cells (house colour)
SUB = "#454B55"        # the board between cells
BACK = "#D8D2C4"       # the wings' backs

L = 2.0                    # GCAT length: ring to lip
W = 1.0                    # GCAT diameter: the box across X
SPAN = 2.0                 # GCAT span: wing tip to wing tip
Z0 = -L / 2                # the bottom of the separation ring
ZS0, ZS1 = Z0 + 0.05, -0.15   # the service module
ZP1 = 0.45                 # the payload module's top, the Earth deck
SX, SY = W, 0.9            # the service module's box
PX, PY = 0.9, 0.8          # the payload module's box, a step in
RT = 0.27                  # the telescope's radius
ZT1 = L / 2 - 0.03         # the barrel's lip (+0.03 for the lip ring makes 2.0 m)


def service(m):
    """The lower box: gold foil on -X and +X, a white radiator on -Y, a cell face on +Y, aluminium decks."""
    zc, h = (ZS0 + ZS1) / 2, ZS1 - ZS0
    m.add("sm-foil", "foil", FOIL, lib.box((0, 0, zc), (SX, SY, h), crinkle=0.006, seed=5, div=0.12, faces="xX"))
    m.add("sm-decks", "body", ALU, lib.box((0, 0, zc), (SX, SY, h), faces="zZ"))
    # -Y: a white radiator in a gold border, one plane (u x v = -Y)
    rw, rh = SX * 0.72, h * 0.7
    m.add("sm-radiator", "body", WHITE, lib.grid((0, -SY / 2, zc), (1, 0, 0), (0, 0, 1), rw, rh))
    for (cx, cz, w, hh) in (((SX + rw) / 4, 0, (SX - rw) / 2, h), (-(SX + rw) / 4, 0, (SX - rw) / 2, h),
                            (0, (h + rh) / 4, rw, (h - rh) / 2), (0, -(h + rh) / 4, rw, (h - rh) / 2)):
        m.add("sm-radiator-edge", "foil", FOIL_D, lib.grid((cx, -SY / 2, zc + cz), (1, 0, 0), (0, 0, 1), w, hh))
    # +Y: body-mounted cells, one plane (u = Z, v = +X: u x v = +Y)
    cm, gm = lib.tiled_face(V(0, SY / 2, zc), V(0, 0, 1), V(1, 0, 0), h, SX, (6, 8), 0.008, 0.03)
    m.add("sm-cells", "solar-panel", CELL, cm)
    m.add("sm-board", "body", SUB, gm)
    # corner rails 4 mm proud
    t = 0.022
    rails = [lib.box((sx * (SX / 2 - t / 2 + 0.004), sy * (SY / 2 - t / 2 + 0.004), zc), (t, t, h + 0.008)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("sm-rails", "body", ALU, lib.merge(rails))


def payload(m):
    """The upper box, a step in: flat silver-taped panels, a white radiator on -Y, a dark Earth deck."""
    zc, h = (ZS1 + ZP1) / 2, ZP1 - ZS1
    m.add("pm-foil", "foil", SILVER, lib.box((0, 0, zc), (PX, PY, h), div=0.12, faces="xXY"))
    m.add("pm-deck", "body", DECK, lib.box((0, 0, zc), (PX, PY, h), faces="Z"))
    rw, rh = PX * 0.6, h * 0.62
    m.add("pm-radiator", "body", WHITE, lib.grid((0, -PY / 2, zc), (1, 0, 0), (0, 0, 1), rw, rh))
    for (cx, cz, w, hh) in (((PX + rw) / 4, 0, (PX - rw) / 2, h), (-(PX + rw) / 4, 0, (PX - rw) / 2, h),
                            (0, (h + rh) / 4, rw, (h - rh) / 2), (0, -(h + rh) / 4, rw, (h - rh) / 2)):
        m.add("pm-radiator-edge", "foil", SILVER, lib.grid((cx, -PY / 2, zc + cz), (1, 0, 0), (0, 0, 1), w, hh))
    t = 0.018
    rails = [lib.box((sx * (PX / 2 - t / 2 + 0.006), sy * (PY / 2 - t / 2 + 0.006), zc), (t, t, h + 0.008)) for sx in (-1, 1) for sy in (-1, 1)]
    # a band round the module's foot, where it bolts to the service deck
    band = [lib.box((0, sy * (PY / 2 + 0.005), ZS1 + 0.02), (PX + 0.012, 0.01, 0.04), faces="yYZ") for sy in (-1, 1)]
    band += [lib.box((sx * (PX / 2 + 0.005), 0, ZS1 + 0.02), (0.01, PY, 0.04), faces="xXZ") for sx in (-1, 1)]
    m.add("pm-rails", "body", ALU, lib.merge(rails + band))


def telescope(m):
    """The imager on the Earth deck: a mount ring, a dark barrel, a lip, a baffle, the secondary on a four-leg spider."""
    z = ZP1
    m.add("tel-mount", "body", ALU, lib.frustum((0, 0, z), (0, 0, z + 0.05), RT + 0.05, RT + 0.02, 28, caps=False))
    m.add("tel-mount-top", "body", ALU, lib.disc((0, 0, z + 0.05), (0, 0, 1), RT + 0.02, 28, r_in=RT))
    m.add("barrel", "body", BARREL, lib.frustum((0, 0, z + 0.05), (0, 0, ZT1), RT, RT, 28, caps=False))
    m.add("barrel-bands", "body", ALU, lib.merge([lib.torus((0, 0, zz), (0, 0, 1), RT + 0.004, 0.008, 28, 4) for zz in (z + 0.2, z + 0.36)]))
    m.add("lip", "body", ALU, lib.merge([lib.frustum((0, 0, ZT1), (0, 0, ZT1 + 0.03), RT + 0.01, RT + 0.01, 28, caps=False),
                                         lib.disc((0, 0, ZT1 + 0.03), (0, 0, 1), RT + 0.01, 28, r_in=RT - 0.02)]))
    # inside: a dark baffle tube and the primary's face deep in it
    m.add("baffle", "body", DARK, lib.merge([lib.frustum((0, 0, ZT1 + 0.028), (0, 0, z + 0.12), RT - 0.02, RT - 0.04, 28, caps=False),
                                             lib.disc((0, 0, z + 0.12), (0, 0, 1), RT - 0.04, 28)]))
    legs = []
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2
        legs.append(lib.rod(V(0.05 * math.cos(a), 0.05 * math.sin(a), ZT1 - 0.04), V((RT - 0.025) * math.cos(a), (RT - 0.025) * math.sin(a), ZT1 - 0.04), 0.006, 6))
    legs.append(lib.frustum((0, 0, ZT1 - 0.09), (0, 0, ZT1 - 0.02), 0.06, 0.06, 16))
    m.add("spider", "body", ALU, lib.merge(legs))


def earth_deck(m):
    """Around the barrel: two star trackers in baffles, an X-band horn on a post, an S-band patch."""
    z = ZP1
    boxes, baffles = [], []
    for (x, y, dy) in ((-0.33, 0.27, 0.3), (-0.33, -0.27, -0.3)):
        base = V(x, y, z)
        d = lib.unit(V(-0.35, dy, 1.0))
        boxes.append(lib.box(base + V(0, 0, 0.03), (0.09, 0.09, 0.06), faces="xXyYZ"))
        baffles.append(lib.frustum(base + V(0, 0, 0.06), base + V(0, 0, 0.06) + d * 0.11, 0.035, 0.055, 14))
    m.add("trackers", "body", DECK, lib.merge(boxes))
    m.add("tracker-baffles", "body", BARREL, lib.merge(baffles))
    m.add("xband-post", "body", ALU, lib.rod((0.36, -0.3, z), (0.36, -0.3, z + 0.12), 0.015, 8))
    m.add("xband-horn", "body", WHITE, lib.frustum((0.36, -0.3, z + 0.12), (0.36, -0.3, z + 0.2), 0.022, 0.05, 14))
    m.add("sband-earth", "body", WHITE, lib.box((0.34, 0.27, z + 0.008), (0.1, 0.1, 0.016), faces="xXyYZ"))


def aft_deck(m):
    """The sky face (-Z): the separation ring, a GNSS patch and an S-band patch, the magnetometer on a boom."""
    z = ZS0
    m.add("sep-ring", "body", ALU, lib.merge([lib.frustum((0, 0, z), (0, 0, Z0), 0.3, 0.3, 32, caps=False),
                                              lib.disc((0, 0, Z0), (0, 0, -1), 0.31, 32, r_in=0.27)]))
    m.add("sep-ring-inside", "body", DECK, lib.disc((0, 0, z - 0.004), (0, 0, -1), 0.27, 32))
    m.add("aft-patches", "body", WHITE, lib.merge([lib.box((0.36, 0.3, z - 0.008), (0.1, 0.1, 0.016), faces="xXyYz"),
                                                  lib.box((-0.36, 0.3, z - 0.008), (0.08, 0.08, 0.016), faces="xXyYz")]))
    p0 = V(-0.42, -0.4, z)
    p1 = p0 + V(-0.26, -0.2, -0.03)
    m.add("mag-boom", "body", ALU, lib.rod(p0, p1, 0.008, 6))
    m.add("mag-head", "body", WHITE, lib.frustum(p1, p1 + lib.unit(p1 - p0) * 0.06, 0.02, 0.02, 10))


def wings(m):
    """Two fixed wings on short yokes out of the +/-X faces of the service module, tip to tip GCAT's 2.0 m span, cells to +Y."""
    zc = (ZS0 + ZS1) / 2
    pw = (SPAN - SX) / 2 - 0.03     # out from the yoke
    pl = 0.72                       # along Z
    yokes = []
    for s in (-1, 1):
        x0 = s * (SX / 2 + 0.03)
        for zz in (zc - 0.2, zc + 0.2):
            yokes.append(lib.rod((s * (SX / 2 + 0.004), 0, zz), (x0, 0, zz), 0.012, 8))
        yokes.append(lib.box((x0 - s * 0.006, 0, zc), (0.012, 0.03, 0.5)))
        xc = x0 + s * pw / 2
        for role, col, mesh in lib.cell_panel((xc, 0, zc), (0, 0, 1), (1, 0, 0), pl, pw, (7, 5), 0.008, SUB, cell_col=CELL,
                                              thick=0.022, back_col=BACK, border=0.018, flush=True):
            m.add("wing", role, col, mesh)
    m.add("yokes", "body", ALU, lib.merge(yokes))


def build():
    m = Model("saudisat_5")
    service(m)
    payload(m)
    telescope(m)
    earth_deck(m)
    aft_deck(m)
    wings(m)
    return m
