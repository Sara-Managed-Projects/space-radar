"""GHOSt (smallsat batch, 22 Dec 2026): Orbital Sidekick's Global Hyperspectral Observation Satellites GHOSt-3 (NORAD 56958), GHOSt-4 (59133) and
GHOSt-5 (59130), built by Astro Digital on its Corvus-XL bus (GCAT: owner ORBSK, maker ADIG, bus Corvus-XL, 85 kg, 'Box+dish'), on the part library of
tools/stage-builder/lib.py.

WHAT MAKES IT GHOSt (written down before building, read off Orbital Sidekick's GHOSt 3 render and Astro Digital's Corvus-XL 'Box' line drawing):
  1. a long square box with NO wings: gold-coloured skin and edge frame, every long face covered by body-mounted solar panels, three to a face, each
     panel spanning the face's width; one face of black square cells, the adjacent faces of large silvery cells;
  2. the Earth end is OPEN: a square gold frame round a shallow shroud whose dark inner walls carry a triangular isogrid;
  3. inside it the hyperspectral imager's telescope: a big light-grey ring (the primary's baffle) almost filling the face, black baffle vanes, the
     primary mirror, and in front a large round secondary mirror (its grey back seen) on a dark central tube, held by one strut across the ring;
  4. one thin whip antenna standing out from a corner of the open end; small sensor boxes and a row of brackets at the back end.
References, looked at only (nothing traced, nothing shipped): Orbital Sidekick, 'GHOSt 3 Satellite' render on orbitalsidekick.com (osk-ghost-satellite.png;
colours, the open end, the telescope, the black and silver panels, the whip); Orbital Sidekick, line illustration on orbitalsidekick.com/technology
(tech-satellite.jpg; long box, three panels a side, whips, back ring); Astro Digital, 'Corvus-XL-Box' line drawing on astrodigital.com (the telescope, isogrid
shroud, panel layout, whip, back-end brackets and ports). Astro Digital's 'Corvus-XL-Dish' and 'Corvus-XL_solarpanel' drawings (other Corvus-XL missions:
a dish antenna, a six-panel deployed array) were looked at and NOT used: GHOSt is the 'Box' variant.
Sizes: 0.56 x 0.56 x 1.113 m and 85 kg are the external dimensions and mass in Orbital Sidekick's FCC Part 25 application SAT-LOA-20210520-00069
(technical attachment; the filing misprints the width as '0.56 cm'); read 22 Dec 2026 from the search engine's quotation of the attachment, as fcc.report
refused our fetch (403). Astro Digital's Corvus-XL card (astrodigital.com, read 22 Dec 2026): 100 kg payload, 50 x 50 x 70 cm payload volume, 300 W.
GCAT (planet4589.org): 85 kg, 0.6 m, span 2.0 m.
WHAT IS OURS: the shroud's depth (0.17 m), the telescope's sizes (ring 0.46 m across, secondary 0.2 m, from their proportions to the face in the two
drawings), the cell counts, which faces carry black and which silver cells (the render shows one face of each; the fourth face, seen in neither, is
given a white radiator, a small cell grid and two star-tracker stubs, after the Orbital Sidekick line illustration), the back separation ring (0.38 m),
the whip's length (0.45 m) and angle, and the ports and brackets at the back end. GCAT's 2.0 m span is not drawn: no picture of GHOSt shows a wing.
Metres, the app's axes: the open telescope end (Earth) on +Z, the long axis Z, the black cells on +Y, silver cells on +X and -Y, the radiator on -X.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "orbital-sidekick-ghost"

GOLD = "#C7A160"        # the gold-coloured skin and edge frame (the render)
GOLD_D = "#8C6C36"      # isogrid ribs, brackets, the whip
INSIDE = "#2C2721"      # the shroud's dark inner walls
CELL_K = "#15171C"      # black square cells
SUB_K = "#3A3D44"       # their panel substrate and grid
CELL_S = "#99A3AE"      # the silvery cells
SUB_S = "#CBCDD0"       # their panel substrate and grid
RING = "#C3C7CB"        # the telescope's front ring
MIRROR = "#8EA3B8"      # the primary mirror
BAFFLE = "#111215"      # baffle tube, vanes, central tube
SEC = "#A9AEB4"         # the secondary mirror's back
WHITE = "#E4E6E8"       # the radiator
DARK = "#202227"        # star trackers, ports, whip base
ALU = "#B7BBC1"         # the separation ring

W = 0.56                # body width (FCC filing)
L = 1.113               # body length (FCC filing)
H = W / 2
Z0, ZF = -L / 2, L / 2  # back end, open front end
SHROUD = 0.17           # depth of the open shroud (ours)
ZB = ZF - SHROUD        # the bulkhead the telescope stands on
WALL = 0.012            # wall thickness at the open end
PT = 0.014              # solar panel thickness
PL, PG = 0.33, 0.022    # panel length along Z and the gap between panels
PW = 0.50               # panel width across the face


def flush_grid(c, u, v, su, sv, nu, nv, gap, border):
    """A flush cell field on one plane (face u x v): cells and the gaps between them are separate, non-overlapping faces. Cheaper than lib.tiled_face:
    full-length strips between rows, short pieces between cells in a row."""
    c, u, v = V(c), lib.unit(u), lib.unit(v)
    cu = (su - 2 * border - (nu - 1) * gap) / nu
    cv = (sv - 2 * border - (nv - 1) * gap) / nv
    cells, gaps = [], []
    # row strips (along u) at the bottom, between rows, at the top
    ys = [-sv / 2]
    for j in range(nv):
        y0 = -sv / 2 + border + j * (cv + gap)
        ys.append(y0)
        ys.append(y0 + cv)
    ys.append(sv / 2)
    for k in range(0, len(ys), 2):
        y0, y1 = ys[k], ys[k + 1]
        gaps.append(lib.grid(c + v * (y0 + y1) / 2, u, v, su, y1 - y0))
    for j in range(nv):
        y0 = -sv / 2 + border + j * (cv + gap)
        yc = y0 + cv / 2
        xs = [-su / 2]
        for i in range(nu):
            x0 = -su / 2 + border + i * (cu + gap)
            cells.append(lib.grid(c + u * (x0 + cu / 2) + v * yc, u, v, cu, cv))
            xs += [x0, x0 + cu]
        xs.append(su / 2)
        for k in range(0, len(xs), 2):
            x0, x1 = xs[k], xs[k + 1]
            gaps.append(lib.grid(c + u * (x0 + x1) / 2 + v * yc, u, v, x1 - x0, cv))
    return lib.merge(cells), lib.merge(gaps)


def panel(m, c, n, u, cells, cell_col, sub_col):
    """A body-mounted panel standing PT proud of the skin at c (on the skin plane), normal n, u across the face, v = n x u along Z: four edge faces and
    the flush cell field on top; no back face (it would lie on the skin)."""
    n, u = V(n), V(u)
    v = np.cross(n, u)
    R = np.column_stack([u, v, n])
    m.add("panel-edges", "body", sub_col, lib.box(V(c) + n * PT / 2, (PW, PL, PT), R, faces="xXyY"))
    cm, gm = flush_grid(V(c) + n * PT, u, v, PW, PL, cells[0], cells[1], 0.004, 0.012)
    m.add("cells", "solar-panel", cell_col, cm)
    m.add("panel-grid", "body", sub_col, gm)


FACES = (  # normal, u across (so that u x (n x u) faces out), cells, colours
    ((0, 1, 0), (1, 0, 0), (9, 6), CELL_K, SUB_K),     # +Y: black square cells (the render's lower face)
    ((1, 0, 0), (0, -1, 0), (5, 4), CELL_S, SUB_S),    # +X: silvery cells (the render's side face)
    ((0, -1, 0), (-1, 0, 0), (5, 4), CELL_S, SUB_S),   # -Y: the drawing's top face
)


def body(m):
    """The gold skin (open at +Z), corner rails, the front frame, the shroud's dark liner with its isogrid, the bulkhead."""
    m.add("skin", "body", GOLD, lib.box((0, 0, 0), (W, W, L), faces="xXyYz"))
    rails = [lib.box((sx * (H - 0.006), sy * (H - 0.006), 0), (0.02, 0.02, L + 0.008)) for sx in (-1, 1) for sy in (-1, 1)]
    # the front frame: a square ring on the open end, standing 5 mm past it
    fr = H + 0.004
    for ax in (0, 1):
        for s in (-1, 1):
            c = [0, 0, ZF + 0.002]
            c[ax] = s * (fr - 0.012)
            size = [2 * fr, 2 * fr, 0.014]
            size[ax] = 0.024
            rails.append(lib.box(c, size))
    m.add("frame", "body", GOLD, lib.merge(rails))
    # the shroud's liner: four inward faces WALL inside the skin, from the bulkhead to the open end, and the dark bulkhead
    hi = H - WALL
    liner, ribs = [], []
    zc, d = (ZB + ZF) / 2, ZF - ZB
    for k in range(4):
        a = k * math.pi / 2
        n = V(math.cos(a), math.sin(a), 0)       # outward normal of this wall
        t = V(-math.sin(a), math.cos(a), 0)
        c = n * hi + V(0, 0, zc)
        liner.append(lib.grid(c, V(0, 0, 1), t, d, 2 * hi))   # faces -n: (0,0,1) x t = -n for this frame
        # isogrid: ribs on the liner, 7 mm proud: two diagonals in each of two bays and the middle post
        for x0, x1 in ((-hi, 0.0), (0.0, hi)):
            for za, zb in ((ZB + 0.01, ZF - 0.01), (ZF - 0.01, ZB + 0.01)):
                p, q = c + t * x0 + V(0, 0, za - zc), c + t * x1 + V(0, 0, zb - zc)
                dd = lib.unit(q - p)
                R = np.column_stack([dd, -n, np.cross(dd, -n)])
                ribs.append(lib.box((p + q) / 2 - n * 0.0035, (np.linalg.norm(q - p), 0.007, 0.012), R, faces="xXYzZ"))
        ribs.append(lib.box(c - n * 0.0035 + V(0, 0, 0), (0.012, 0.007, d - 0.004), np.column_stack([t, -n, V(0, 0, 1)]), faces="xXYzZ"))
    m.add("liner", "body", INSIDE, lib.merge(liner))
    m.add("isogrid", "body", GOLD_D, lib.merge(ribs))
    # the open end's rim (between skin and liner), under the front frame: not drawn, the frame closes it
    m.add("bulkhead", "body", INSIDE, lib.grid((0, 0, ZB), (1, 0, 0), (0, 1, 0), 2 * hi, 2 * hi))


def telescope(m):
    """The imager: a baffle tube with a light front ring, black vanes, the primary mirror at its foot, the secondary on a dark central tube and one strut."""
    R0 = 0.23
    zr = ZB + 0.11                      # the front ring's plane
    # the baffle tube, seen from inside (inward faces) and outside
    tube = lib.lathe((0, 0, ZB + 0.002), (0, 0, 1), [(0.0, R0), (zr - ZB - 0.002, R0)], seg=32)
    m.add("baffle", "body", BAFFLE, lib.merge([tube, (tube[0], tube[1][:, ::-1].copy())]))
    m.add("ring", "body", RING, lib.merge([lib.disc((0, 0, zr), (0, 0, 1), R0 + 0.012, 32, r_in=R0 - 0.02),
                                           lib.frustum((0, 0, zr - 0.02), (0, 0, zr), R0 + 0.012, R0 + 0.012, 32, caps=False)]))
    # four curved-looking vanes inside the tube (flat black plates, leaning)
    vanes = []
    for k in range(4):
        a = math.radians(30 + 90 * k)
        r1, r2 = R0 - 0.005, R0 - 0.07
        p = [V(r1 * math.cos(a), r1 * math.sin(a), ZB + 0.02), V(r1 * math.cos(a + 0.5), r1 * math.sin(a + 0.5), zr - 0.01),
             V(r2 * math.cos(a + 0.45), r2 * math.sin(a + 0.45), zr - 0.015), V(r2 * math.cos(a), r2 * math.sin(a), ZB + 0.03)]
        vanes.append(lib.merge([(np.array(p), np.array([[0, 1, 2], [0, 2, 3]])), (np.array(p), np.array([[0, 2, 1], [0, 3, 2]]))]))
    m.add("vanes", "body", BAFFLE, lib.merge(vanes))
    # the primary: a shallow concave dish on the bulkhead
    prof = [(0.004 + 0.05 * (r / (R0 - 0.004)) ** 2, r) for r in np.linspace(R0 - 0.004, 0.04, 6)]
    dish = lib.lathe((0, 0, ZB), (0, 0, 1), prof, seg=32)
    m.add("primary", "mirror", MIRROR, dish)
    # the central tube from the primary's hole to the secondary, the secondary's housing and its grey back facing out
    zs = ZF - 0.012
    m.add("central-tube", "body", BAFFLE, lib.merge([lib.frustum((0, 0, ZB + 0.002), (0, 0, zs - 0.06), 0.045, 0.06, 20, caps=False),
                                                       lib.frustum((0, 0, zs - 0.06), (0, 0, zs - 0.004), 0.085, 0.1, 28, caps=True)]))
    m.add("secondary", "body", SEC, lib.disc((0, 0, zs), (0, 0, 1), 0.1, 28))
    # one strut across the ring through the secondary (the drawing's single bar), a diagonal
    a = math.radians(55)
    d = V(math.cos(a), math.sin(a), 0)
    m.add("strut", "body", BAFFLE, lib.merge([lib.rod(d * 0.1 + V(0, 0, zs - 0.03), d * (R0 - 0.004) + V(0, 0, zs - 0.03), 0.007, 6),
                                              lib.rod(-d * 0.1 + V(0, 0, zs - 0.03), -d * (R0 - 0.004) + V(0, 0, zs - 0.03), 0.007, 6)]))


def panels(m):
    zs = [Z0 + 0.03 + PL / 2 + i * (PL + PG) for i in range(3)]
    for n, u, cells, cc, sc in FACES:
        n, u = V(n), V(u)
        for z in zs:
            panel(m, n * H + V(0, 0, z), n, u, cells, cc, sc)


def minus_x(m):
    """The fourth face (-X, seen in no picture of GHOSt): a white radiator, a small cell field and two star-tracker stubs near the back (ours)."""
    n = V(-1, 0, 0)
    m.add("radiator", "body", WHITE, lib.box((-H - 0.004, 0, 0.12), (0.008, 0.44, 0.52), faces="xyYzZ"))
    cm, gm = flush_grid(V(-H - 0.01, 0, -0.27), (0, -1, 0), (0, 0, 1), 0.36, 0.24, 6, 3, 0.004, 0.012)
    m.add("small-cells", "solar-panel", CELL_K, cm)
    m.add("small-grid", "body", SUB_K, gm)
    m.add("small-edges", "body", SUB_K, lib.box((-H - 0.005, 0, -0.27), (0.01, 0.36, 0.24), faces="yYzZ"))
    st = []
    for y in (-0.17, 0.17):
        p = V(-H, y, Z0 + 0.1)
        dd = lib.unit(V(-0.6, 0.3 * np.sign(y), -0.6))
        st.append(lib.box(p + V(-0.02, 0, 0), (0.04, 0.06, 0.06), faces="xyYzZ"))
        st.append(lib.frustum(p + V(-0.03, 0, 0), p + V(-0.03, 0, 0) + dd * 0.07, 0.022, 0.03, 12, caps=True))
    m.add("star-trackers", "body", DARK, lib.merge(st))


def back_end(m):
    """The separation ring on the back face, a row of brackets along the back edge and ports at the back of +X (the drawing)."""
    m.add("sep-ring", "body", ALU, lib.merge([lib.frustum((0, 0, Z0), (0, 0, Z0 - 0.03), 0.19, 0.19, 32, caps=False),
                                              lib.disc((0, 0, Z0 - 0.03), (0, 0, -1), 0.19, 32, r_in=0.16)]))
    br = [lib.box((H - 0.06 - 0.06 * k, -H - 0.009, Z0 + 0.012), (0.03, 0.018, 0.024), faces="xXyzZ") for k in range(7)]
    m.add("brackets", "body", GOLD_D, lib.merge(br))
    ports = [lib.box((H + 0.008, y, Z0 + 0.012 + 0.0), (0.016, 0.07, 0.018), faces="XyYzZ") for y in (-0.12, 0.08)]
    m.add("ports", "body", DARK, lib.merge(ports))


def whip(m):
    """The whip antenna from the open end's -X/-Y corner, standing out diagonally and leaning back (both pictures show one there)."""
    p = V(-H - 0.004, -H - 0.004, ZF - 0.03)
    d = lib.unit(V(-1, -1, -0.5))
    m.add("whip-base", "body", DARK, lib.frustum(p, p + d * 0.04, 0.012, 0.009, 8))
    m.add("whip", "body", GOLD_D, lib.rod(p + d * 0.04, p + d * 0.45, 0.003, 5))


def build():
    m = Model("orbital-sidekick-ghost")
    body(m)
    telescope(m)
    panels(m)
    minus_x(m)
    back_end(m)
    whip(m)
    return m
