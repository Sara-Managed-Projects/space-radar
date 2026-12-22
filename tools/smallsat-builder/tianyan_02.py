"""Tianyan-02 (smallsat batch, 22 Dec 2026): Xingshidai-8 (星时代-8, 'StarTime-8'), a 10 kg 6U-class remote-sensing cubesat built by MinoSpace
(Beijing Weina Xingkong) with ADA Space (Chengdu Guoxing Yuhang), 3 m imaging, launched 20 Dec 2019 on a Long March 4B from Taiyuan with
CBERS-4A. NORAD 44882 (COSPAR 2019-093D in Wikipedia 'Tianyan (satellite)'), catalogued TIANYAN 02. On the part library of
tools/stage-builder/lib.py.
NOTE: GCAT (satcat.tsv, read 22 Dec 2026) gives Xingshidai 8 / Tianyan 02 as 2019-093L (unnumbered, flagged '?') and 2019-093D to an ASES
craft; the 2019-093 pieces are not firmly identified. This model follows the catalogue name TIANYAN 02.

WHAT MAKES IT STARTIME-8 (written down before building, read off MinoSpace's render on its product page):
  1. a tall 6U-format box in gold foil, the narrow long face covered by small body-mounted cells in three groups;
  2. the broad long faces bare silver-white (radiators);
  3. two long wings at the top (anti-Earth) end, each two panels of dark cells in a 4-wide grid with copper-coloured frame lines,
     opened out flat across the top of the box;
  4. at the Earth end the camera's round dark aperture and a small gold helical antenna.
Picture, looked at only (MinoSpace, all rights reserved; not public domain or CC; nothing traced, nothing shipped): the StarTime-8 render on
MinoSpace's product page (en.minospace.cn/pro_detail.html?id=143, read 22 Dec 2026).
Sizes: 10 kg and 3 m resolution are that page's; '6U CubeSat' is Wikipedia 'Tianyan (satellite)' (read 22 Dec 2026) and GCAT
('Cubesat 6U', 0.3 x 0.2 m). The box is the 6U standard 0.113 x 0.226 x 0.366 m (CubeSat Design Specification 6U envelope).
WHAT IS OURS: the wings' panel size (0.34 x 0.20 m, two per wing: they fold down onto the broad faces, which they fit), the cell counts,
the body-cell layout's exact size, the aperture (0.07 m) and helix size, and the placement of the camera on the Earth end face (the render
shows it low on the box at a slant).
Metres, the app's axes: camera end (Earth) +Z, long axis Z, wings out of +/-X across the -Z end with their cells facing -Z (away from the
Earth, as rendered; cf. neonsat.py), the body cells +Y.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "tianyan-02"

GOLD = "#C9A23A"
SILVER = "#C9CDD2"      # radiator faces
CELL = "#1A2134"
BCELL = "#22325E"       # the body cells: bluer in the render
FRAME = "#7A5A34"       # copper-brown panel frame lines
BACK = "#2E3136"
DARK = "#16181C"
RAIL = "#A9ADB3"        # the cubesat rails


class P:
    BX, BY, BZ = 0.113, 0.226, 0.366
    PW, PL, GAP = 0.20, 0.34, 0.006   # panel across (Y), along the wing (X)
    T = 0.012


def body(m, p):
    # foil on +/-Y (narrow long faces) and the ends; silver radiators on +/-X
    m.add("foil", "foil", GOLD, lib.box((0, 0, 0), (p.BX - 0.004, p.BY - 0.002, p.BZ - 0.002), crinkle=0.003, seed=5, div=0.06, faces="yzZ"))
    m.add("radiators", "body", SILVER, lib.box((0, 0, 0), (p.BX, p.BY - 0.012, p.BZ - 0.012), faces="xX"))
    rails = [lib.box((sx * (p.BX / 2 - 0.002), sy * (p.BY / 2 - 0.002), 0), (0.016, 0.016, p.BZ + 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))
    # body cells on +Y: the face itself cut into three cell groups (flush, no plate on a face)
    y = p.BY / 2 - 0.001
    zc = [0.13, 0.0, -0.11]
    hs = [0.06, 0.11, 0.08]
    cells = []
    for z, h in zip(zc, hs):
        cm, gm = lib.tiled_face(V(0, y + 0.001, z), (0, 0, 1), (1, 0, 0), h, 0.095, (max(1, int(h / 0.03)), 2), 0.004, border=0.003)
        cells.append(cm)
        m.add("cell-gaps", "body", SILVER, gm)
    m.add("body-cells", "solar-panel", BCELL, lib.merge(cells))
    # the +Y face between the groups: gold foil strips (flush, separate faces)
    strips = []
    edges = [p.BZ / 2] + sum([[z + h / 2, z - h / 2] for z, h in zip(zc, hs)], []) + [-p.BZ / 2]
    for k in range(0, len(edges), 2):
        top, bot = edges[k], edges[k + 1]
        if top - bot > 1e-4:
            strips.append(lib.grid(V(0, y + 0.001, (top + bot) / 2), (0, 0, 1), (1, 0, 0), top - bot, p.BX - 0.004))
    # and the foil beside the cell groups
    for z, h in zip(zc, hs):
        for sx in (-1, 1):
            strips.append(lib.grid(V(sx * (0.0475 + (p.BX / 2 - 0.0475) / 2), y + 0.001, z), (0, 0, 1), (1, 0, 0), h, p.BX / 2 - 0.0475))
    m.add("foil-face", "foil", GOLD, lib.merge(strips))


def earth_end(m, p):
    z = p.BZ / 2
    m.add("lens-barrel", "body", DARK, lib.frustum((0, 0.045, z - 0.005), (0, 0.045, z + 0.012), 0.036, 0.034, 20))
    m.add("lens-ring", "body", RAIL, lib.disc((0, 0.045, z + 0.016), (0, 0, 1), 0.036, 20, r_in=0.028))
    # the small gold helix: a coil of short rods on a post
    import math
    pts = [V(0.0 + 0.012 * math.cos(t), -0.07 + 0.012 * math.sin(t), z + 0.012 + 0.004 * t) for t in [k * 0.6 for k in range(16)]]
    coil = [lib.rod(pts[i], pts[i + 1], 0.0025, 5) for i in range(len(pts) - 1)]
    coil.append(lib.frustum((0.0, -0.07, z), (0.0, -0.07, z + 0.012), 0.016, 0.014, 10))
    m.add("helix", "body", GOLD, lib.merge(coil))


def wings(m, p):
    z = -p.BZ / 2 - p.T / 2 - 0.004
    hinges = []
    for s in (-1, 1):
        for k in range(2):
            xc = s * (p.BX / 2 + 0.006 + p.PL / 2 + k * (p.PL + p.GAP))
            # u = X, v = Y: n = +Z; we want the cells on -Z, so v = -Y
            for role, col, mesh in lib.cell_panel(V(xc, 0, z), (1, 0, 0), (0, -1, 0), p.PL, p.PW, (8, 4), 0.006, FRAME, cell_col=CELL, thick=p.T, back_col=BACK, border=0.008, flush=True):
                m.add("wing", role, col, mesh)
        hinges += [lib.box((s * (p.BX / 2 + 0.003), dy, z), (0.014, 0.03, p.T + 0.008)) for dy in (-0.07, 0.07)]
        xh = s * (p.BX / 2 + 0.006 + p.PL + p.GAP / 2)
        hinges += [lib.box((xh, dy, z), (p.GAP + 0.012, 0.03, p.T + 0.008)) for dy in (-0.07, 0.07)]
    m.add("hinges", "body", RAIL, lib.merge(hinges))


def build():
    m = Model("tianyan-02")
    body(m, P)
    earth_end(m, P)
    wings(m, P)
    return m
