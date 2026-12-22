"""AprizeSat (smallsat batch, 21 Dec 2026): SpaceQuest's 25 cm store-and-forward / AIS microsatellites (AprizeSat 3 to 10, later exactView / Myriota), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT APRIZESAT (written down before building, and read off the photographs):
  1. a bare 25 cm cube, no wings: every face is a body-mounted panel; each of the four sides carries a 3 x 5 field of large black
     triple-junction cells with clipped corners (white diamonds where four cells meet), one slot of the fifteen filled by a yellow Kapton plate
     instead of a cell, the slot changing from face to face;
  2. a bright machined aluminium frame: square corner posts with rows of screw heads, a gold (PCB) border round each cell field, threaded-rod
     studs standing proud of the top corners and edges;
  3. on the top face a white round GPS puck off-centre, and between them the antennas: one long thin vertical monopole from the middle and four
     short tan whips canted outward along the diagonals (an X seen from the side);
  4. under the bottom face a wider base flange with four conical feet (the launch-adapter interface), and the bottom panel's seven cells round a
     yellow centre with a connector.
Photographs, looked at only (nothing traced or shipped), all SpaceQuest's: eoPortal 'AprizeSat-3 and -4' Figure 1 (AprizeSat-3, three-quarter view,
studio), Figure 2 (bare tray stack), Figure 3 (bottom solar panel), Figure 9 (AprizeSat-3 and -4 on the Dnepr head module, 2009); SpaceQuest's own
'AprizeSat-9-10' picture (clean room, 2014; archived spacequest.com); Gunter's Space Page 'AprizeSat 3 [SpaceQuest]' (the Figure 1 photograph).
Sizes: the 25 cm cube and 13 kg are eoPortal's (SpaceQuest's) and Wikipedia's 250 x 250 x 250 mm; SpaceQuest's 2009 launch release says '10 inch
cubes' of 25 lb; GCAT gives 11 to 14 kg. Cells: four side panels of two strings of seven UTJ cells and one string each on top and bottom (eoPortal),
which is the 14 cells + 1 Kapton plate of each side in the photographs and the 7 cells of the bottom photograph; a UTJ cell is about 40 x 70 mm.
Antennas: eoPortal lists two AIS monopoles and four UHF antennas combined into one circular UHF antenna.
WHAT IS OURS: the monopoles' length (0.46 m, a quarter wave at the AIS 162 MHz; the photographs crop it), the second AIS monopole put on the bottom
face's centre connector (the photographs never show the bottom in flight trim), the whips' length (0.18 m, about a quarter wave at UHF, matching
their projection against the cube in the photographs) and 40-degree cant, the GPS puck's size (about 70 mm across, from the photograph), the
Kapton plates' slots, the screw count, the top face's cell layout (copied from the bottom photograph), and the S-band antenna (not drawn: no picture).
Metres, the app's axes for a satellite: the photographs' top (GPS puck, antennas: space-facing) is -Z, the bottom with the feet is +Z (Earth),
the four cell faces are +/-X and +/-Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "aprizesat"

CELL = "#14161C"        # UTJ cells: near black
SUB = "#D8D7D0"         # the panel substrate showing between the clipped corners
FRAME = "#B9BDC3"       # machined aluminium
FRAME_D = "#8D939B"     # screw heads, studs, feet
GOLDB = "#B8912F"       # the gold PCB border round each cell field
KAPTON = "#D9B92B"      # the yellow plate in one slot per face
GPS = "#ECEBE4"         # the white GPS puck
WHIP = "#C7A866"        # the tan UHF whips
MONO = "#CDD1D6"        # the steel AIS monopoles
DARK = "#2A2D33"        # connectors

S = 0.25                # outer size of the cube
H = S / 2
POST = 0.014            # corner posts, square
CW, CH, CG = 0.068, 0.040, 0.004  # one cell (u, v) and the gap: 3 x 5 cells = 0.212 x 0.216


def octagon(c, u, v, w, h, clip):
    """A flat cell with clipped corners: 8 points, 6 triangles, face u x v."""
    c, u, v = V(c), lib.unit(u), lib.unit(v)
    a, b = w / 2, h / 2
    pts = [(-a + clip, -b), (a - clip, -b), (a, -b + clip), (a, b - clip), (a - clip, b), (-a + clip, b), (-a, b - clip), (-a, -b + clip)]
    P = np.array([c + x * u + y * v for x, y in pts])
    F = np.array([[0, i, i + 1] for i in range(1, 7)], dtype=np.int64)
    return P, F


def flat_face(c, u, v, eu, ev, rects):
    """One plane (face u x v) cut into non-overlapping pieces (the smallsat-2 depth-fight rule: no layer over another): the rectangle
    +/-eu x +/-ev, split along every edge of `rects` [(u0, u1, v0, v1, kind), first wins]; pieces covered by kind 'cell' or 'hole' are left out (the
    caller draws the clipped cells there; holes sit inside the corner posts), the rest go to their kind, and what no rect covers to 'sub'. Runs of one kind in a row are merged."""
    c, u, v = V(c), lib.unit(u), lib.unit(v)
    cl = lambda x, e: min(max(x, -e), e)
    us = sorted({-eu, eu} | {cl(x, eu) for r in rects for x in r[:2]})
    vs = sorted({-ev, ev} | {cl(y, ev) for r in rects for y in r[2:4]})
    out = {}
    for j in range(len(vs) - 1):
        v0, v1 = vs[j], vs[j + 1]
        if v1 - v0 < 1e-9:
            continue
        run = None
        for i in range(len(us) - 1):
            u0, u1 = us[i], us[i + 1]
            if u1 - u0 < 1e-9:
                continue
            mu, mv = (u0 + u1) / 2, (v0 + v1) / 2
            kind = next((r[4] for r in rects if r[0] < mu < r[1] and r[2] < mv < r[3]), "sub")
            if run and run[2] == kind:
                run[1] = u1
            else:
                if run:
                    runs_out(out, c, u, v, run, v0, v1)
                run = [u0, u1, kind]
        if run:
            runs_out(out, c, u, v, run, v0, v1)
    return out


def runs_out(out, c, u, v, run, v0, v1):
    u0, u1, kind = run
    if kind not in ("cell", "hole"):
        out.setdefault(kind, []).append(lib.grid(c + u * (u0 + u1) / 2 + v * (v0 + v1) / 2, u, v, u1 - u0, v1 - v0))


def clipped_cell(c, u, v, w, h, clip, cells, sub):
    """An octagonal cell into `cells` and its four clipped corners (the substrate showing) into `sub`, all in one plane."""
    cells.append(octagon(c, u, v, w, h, clip))
    c, u, v = V(c), lib.unit(u), lib.unit(v)
    a, b = w / 2, h / 2
    for sa in (-1, 1):
        for sb in (-1, 1):
            k, p1, p2 = (sa * a, sb * b), (sa * (a - clip), sb * b), (sa * a, sb * (b - clip))
            P = np.array([c + x * u + y * v for x, y in (k, p1, p2)])
            sub.append((P, np.array([[0, 1, 2] if sa * sb > 0 else [0, 2, 1]], dtype=np.int64)))


def ring(w_out, h_out, w_in, h_in, kind):
    """A rectangular ring as four rects for flat_face (half sizes)."""
    return [(-w_out, w_out, h_in, h_out, kind), (-w_out, w_out, -h_out, -h_in, kind),
            (w_in, w_out, -h_in, h_in, kind), (-w_out, -w_in, -h_in, h_in, kind)]


# the four side faces: normal, v (the photographs' up = -Z; u = v x n so that u x v faces out), and the Kapton slot (column, row from the top)
SIDES = (((1, 0, 0), (0, 0, -1), (1, 3)),
         ((0, 1, 0), (0, 0, -1), (1, 2)),
         ((-1, 0, 0), (0, 0, -1), (0, 2)),
         ((0, -1, 0), (0, 0, -1), (2, 3)))
FACE = H - 0.002        # every panel face is one flat plane 2 mm inside the frame's outer faces (smallsat-2: cells, border, Kapton cut into it)
RAIL_IN = H - 0.008     # the edge rails' inner edge (top and bottom faces end there)
SIDE_V = H - 0.010      # the rails' inner edge along a side face (side faces end there; the posts close u at H - POST)


def body(m):
    """The six body panels, each one plane cut into cells, clipped corners, gold border, Kapton and substrate: nothing lies on anything,
    and the frame's posts and rails close the cube round them (no substrate box behind)."""
    cells, kap, gold, sub = [], [], [], []
    put = {"gold": gold, "kap": kap, "sub": sub}
    for n, v, (kc, kr) in SIDES:
        n, v = V(n), V(v)
        u = np.cross(v, n)
        c = n * FACE
        rects = []
        for col in range(3):
            for row in range(5):
                x = (col - 1) * (CW + CG)
                y = (2 - row) * (CH + CG)
                r = (x - CW / 2, x + CW / 2, y - CH / 2, y + CH / 2)
                if (col, row) == (kc, kr):
                    rects.append(r + ("kap",))
                else:
                    rects.append(r + ("cell",))
                    clipped_cell(c + u * x + v * y, u, v, CW, CH, 0.006, cells, sub)
        rects += ring(0.112, 0.112, 0.104, 0.104, "gold")
        for k, ms in flat_face(c, u, v, H - POST, SIDE_V, rects).items():
            put[k] += ms
    # top (-Z) and bottom (+Z): seven cells each, a row of three, one alone at the side, a row of three; the bottom's middle is yellow PCB (the photograph), the top's gold (ours)
    for zs, n in ((-1, V(0, 0, -1)), (1, V(0, 0, 1))):
        u = V(1, 0, 0)
        v = np.cross(n, u)
        c = n * FACE
        rects = []
        for col in range(3):
            for yy in (-1, 1):
                x, y = (col - 1) * (CW + CG), yy * 0.072
                rects.append((x - CW / 2, x + CW / 2, y - 0.029, y + 0.029, "cell"))
                clipped_cell(c + u * x + v * y, u, v, CW, 0.058, 0.007, cells, sub)
        x = -(CW + CG)
        rects.append((x - CW / 2, x + CW / 2, -0.033, 0.033, "cell"))
        clipped_cell(c + u * x, u, v, CW, 0.066, 0.007, cells, sub)
        rects.append((0.036 - 0.07, 0.036 + 0.07, -0.039, 0.039, "kap" if zs > 0 else "gold"))
        rects += ring(0.112, 0.112, 0.104, 0.104, "gold")
        # the corners under the posts' end faces are cut out (a face 2 mm under the post end fought it)
        rects = [(min(sx * (H - POST), sx * H), max(sx * (H - POST), sx * H), min(sy * (H - POST), sy * H), max(sy * (H - POST), sy * H), "hole")
                 for sx in (-1, 1) for sy in (-1, 1)] + rects
        for k, ms in flat_face(c, u, v, RAIL_IN, RAIL_IN, rects).items():
            put[k] += ms
    m.add("panels", "body", SUB, lib.merge(sub))
    m.add("cells", "solar-panel", CELL, lib.merge(cells))
    m.add("kapton", "body", KAPTON, lib.merge(kap))
    m.add("cell-border", "body", GOLDB, lib.merge(gold))


def frame(m):
    """Corner posts with screw heads, the edge rails round top and bottom, studs on top, the base flange and the feet."""
    parts = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            parts.append(lib.box((sx * (H - POST / 2), sy * (H - POST / 2), 0), (POST, POST, S)))
    # edge rails round the top and bottom faces
    for z in (-H + 0.005, H - 0.005):
        for ax in (0, 1):
            for s in (-1, 1):
                c = [0, 0, z]
                c[1 - ax] = s * (H - 0.004)
                size = [0, 0, 0.01]
                size[ax] = S - 2 * POST
                size[1 - ax] = 0.008
                parts.append(lib.box(c, size))
    # the base flange round the bottom (+Z) face: a ring a little wider than the cube
    for ax in (0, 1):
        for sgn in (-1, 1):
            c = [0, 0, H + 0.004]
            c[1 - ax] = sgn * (H - 0.003)
            size = [S + 0.012, S + 0.012, 0.008]
            size[1 - ax] = 0.018
            parts.append(lib.box(c, size))
    m.add("frame", "body", FRAME, lib.merge(parts))
    heads, studs = [], []
    # screw heads down each post, on both faces it borders
    for sx in (-1, 1):
        for sy in (-1, 1):
            for k in range(7):
                z = -H + 0.02 + k * (S - 0.04) / 6
                heads.append(lib.box((sx * (H + 0.0015), sy * (H - POST / 2), z), (0.004, 0.007, 0.007), faces="yYzZ" + ("X" if sx > 0 else "x")))  # 3.5 mm proud: clear of the post's face
                heads.append(lib.box((sx * (H - POST / 2), sy * (H + 0.0015), z), (0.007, 0.004, 0.007), faces="xXzZ" + ("Y" if sy > 0 else "y")))
    # threaded-rod studs standing proud of the top (-Z) at the corners and the middle of each edge
    for sx, sy in ((-1, -1), (-1, 1), (1, -1), (1, 1), (0, -1), (0, 1), (-1, 0), (1, 0)):
        p = V(sx * (H - 0.007), sy * (H - 0.007), -H)
        studs.append(lib.frustum(p, p + V(0, 0, -0.014), 0.0042, 0.0042, 8, caps=True))
        studs.append(lib.frustum(p + V(0, 0, -0.004), p + V(0, 0, -0.007), 0.0065, 0.0065, 6))  # a nut
    # the four conical feet under the flange (+Z)
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (H - 0.008), sy * (H - 0.008), H + 0.008)
            studs.append(lib.frustum(p, p + V(0, 0, 0.012), 0.009, 0.009, 12))
            studs.append(lib.frustum(p + V(0, 0, 0.012), p + V(0, 0, 0.022), 0.009, 0.003, 12))
    m.add("screw-heads", "body", FRAME_D, lib.merge(heads + studs))


def antennas(m):
    top = -H - 0.0012
    # the GPS puck, off-centre on the top face
    gp = V(0.0, 0.072, top)
    m.add("gps", "body", GPS, lib.merge([lib.frustum(gp, gp + V(0, 0, -0.012), 0.035, 0.033, 24),
                                          lib.disc(gp + V(0, 0, -0.012), (0, 0, -1), 0.033, 24)]))
    # the AIS monopoles: one from the middle of the top, one from the bottom's centre connector
    L = 0.46
    mono = [lib.rod((0, 0, top - 0.005), (0, 0, top - L), 0.0016, 6), lib.rod((0, 0, H + 0.0062), (0, 0, H + 0.001 + L), 0.0016, 6)]  # foot caps 5 mm inside the bases
    m.add("ais-monopoles", "body", MONO, lib.merge(mono))
    bases = [lib.prism(V(0, 0, top), (0, 0, -1), 6, 0.016, 0.012), lib.prism(V(0, 0, H + 0.0012), (0, 0, 1), 6, 0.016, 0.012)]
    # the four UHF whips, canted outward along the diagonals from small blocks round the monopole
    whips = []
    el = math.radians(40)
    for k in range(4):
        a = math.radians(45 + 90 * k)
        d = V(math.cos(a), math.sin(a), 0)
        p0 = V(0, 0, top) + d * 0.03 + V(0, 0, -0.006)
        bases.append(lib.box(p0 + V(0, 0, 0.002), (0.012, 0.012, 0.01), np.column_stack([d, V(-d[1], d[0], 0), V(0, 0, 1)])))
        tip = p0 + (d * math.cos(el) + V(0, 0, -math.sin(el))) * 0.18
        whips.append(lib.rod(p0, tip, 0.0017, 5))
    m.add("uhf-whips", "body", WHIP, lib.merge(whips))
    m.add("antenna-bases", "body", DARK, lib.merge(bases))


def build():
    m = Model("aprizesat")
    body(m)
    frame(m)
    antennas(m)
    return m
