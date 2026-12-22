"""Tianyan-01 (smallsat batch, 22 Dec 2026): Yizheng-1 (仪征一号, 'Zhengyi-01' on the maker's English page), MinoSpace's (Beijing Weina
Xingkong, 微纳星空) 72 kg sub-metre optical satellite on its MN50 platform, operated for Zhongxing Space Remote Sensing (Jiangsu) of Yizheng,
launched 20 Dec 2019 on a Long March 4B from Taiyuan with CBERS-4A. NORAD 44881 (COSPAR 2019-093C) as catalogued TIANYAN 01 and as
Wikipedia's 'Tianyan (satellite)' gives it; on the part library of tools/stage-builder/lib.py.
NOTE: GCAT (satcat.tsv, read 22 Dec 2026) puts 44881 on Tianqin-1 (TQ-OSCAR-108) and Yizheng-1 on an unassigned piece (2019-093H, flagged '?');
the 2019-093 pieces are not firmly identified. This model follows the catalogue name TIANYAN 01.

WHAT MAKES IT YIZHENG-1 / MN50 (written down before building, read off MinoSpace's renders):
  1. a long, low gold-foil body with bevelled lower corners, the camera's big round aperture in a gold collar at one end;
  2. a flat central solar panel laid over the whole body on a grey truss (X-braced side frames from the body's lower edges up to the panel
     edges; the panel is wider than the body and overhangs it), a small notch in it at the camera end;
  3. two side wings hinged to the central panel's long edges, in its plane, shorter than it and flush with its camera end;
  4. at the back end a dark square separation frame, small silver sensor heads and a thruster.
Pictures, looked at only (MinoSpace, all rights reserved; none public domain or CC; nothing traced, nothing shipped):
  - MinoSpace's Yizheng-1 product page, top view of the deployed craft (en.minospace.cn/pro_detail.html?id=131, read 22 Dec 2026);
  - MinoSpace's three MN50 platform renders on satsearch (satsearch.co/products/minospace-mn50-platform: side three-quarter, top, back
    end; the wings folded over the central panel), read 22 Dec 2026;
  - MinoSpace 'Aerospace Product Manuals: MN50 platform' datasheet (via satsearch), the configuration drawings, read 22 Dec 2026.
Sizes: 72 kg is the maker's page (above) and Wikipedia 'Tianyan (satellite)' (Yizheng press release); sub-metre resolution (Wikipedia: 0.9 m).
The MN50 datasheet gives 55-65 kg launch mass and a 17 kg 1 m-class camera. No dimension is published.
WHAT IS OURS: every absolute size: the central panel 0.58 x 0.94 m and the wings 0.34 x 0.77 m keep the ratios of the maker's top view
(207 x 333 px; wings 122 x 273 px), the body 0.40 x 0.26 x 0.90 m keeps the side render's ratios; the cell grid, the aperture's size (0.2 m),
the back-end parts.
Metres, the app's axes: camera end (Earth) +Z, the panels' plane XZ above the body with cells +Y, wings out of +/-X.
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "tianyan-01"

GOLD = "#C9A23A"        # foil
GOLD_D = "#9E7A2A"      # collar
TRUSS = "#8E9399"       # grey truss and frame
DARK = "#1B1D22"        # aperture, separation frame
CELL = "#161A24"
BACK = "#33363C"        # panel substrate
SILVER = "#C0C4C9"
WHITE = "#E3E5E7"


class P:
    BX, BY, BZ = 0.40, 0.26, 0.90
    BEV = 0.07                        # bevel of the lower long edges
    GAPY = 0.07                       # body top to panel underside
    CW, CL = 0.58, 0.94               # central panel across (X), along (Z)
    WW, WL = 0.34, 0.77               # wing
    T = 0.02
    AP_R = 0.10


def body(m, p):
    """The body: an octagon-section prism (bevelled lower corners) in foil, plus its top and end faces."""
    hx, hy, b = p.BX / 2, p.BY / 2, p.BEV
    sect = [(-hx, hy), (hx, hy), (hx, -hy + b), (hx - b, -hy), (-hx + b, -hy), (-hx, -hy + b)]
    z0, z1 = -p.BZ / 2, p.BZ / 2
    parts = []
    n = len(sect)
    for i in range(n):
        (x0, y0), (x1, y1) = sect[i], sect[(i + 1) % n]
        a, c = V(x0, y0, 0), V(x1, y1, 0)
        L = np.linalg.norm(c - a)
        u = (c - a) / L
        parts.append(lib.grid((a + c) / 2 + V(0, 0, 0), u, V(0, 0, -1), L, p.BZ, max(1, int(L / 0.09)), 9, crinkle=0.005, seed=3 + i))
    m.add("foil", "foil", GOLD, lib.merge(parts))
    # the two end faces (flat plates: the back end carries the dark frame, the front end the collar)
    for z, nz in ((z0, -1), (z1, 1)):
        P = np.array([[x, y, z] for x, y in sect], float)
        F = [[0, i + 1, i] if nz > 0 else [0, i, i + 1] for i in range(1, n - 1)]
        m.add("end", "body", GOLD_D if nz > 0 else GOLD, (P, np.array(F)))
    return sect


def camera(m, p):
    z = p.BZ / 2
    yc = -0.01
    m.add("collar", "foil", GOLD, lib.frustum((0, yc, z - 0.004), (0, yc, z + 0.07), p.AP_R + 0.02, p.AP_R + 0.025, 24, caps=False))
    m.add("collar-rim", "body", GOLD_D, lib.disc((0, yc, z + 0.07), (0, 0, 1), p.AP_R + 0.025, 24, r_in=p.AP_R))
    m.add("aperture", "body", DARK, lib.disc((0, yc, z + 0.006), (0, 0, 1), p.AP_R + 0.012, 24))


def back_end(m, p):
    z = -p.BZ / 2
    fr = [lib.box((0, -0.01, z - 0.012), (0.24, 0.025, 0.024)), lib.box((0, 0.09, z - 0.012), (0.24, 0.025, 0.024))]
    fr += [lib.box((sx * 0.11, 0.04, z - 0.012), (0.025, 0.13, 0.024)) for sx in (-1, 1)]
    m.add("sep-frame", "body", DARK, lib.merge(fr))
    m.add("sensors", "body", SILVER, lib.merge([lib.box((-0.15, 0.06, z - 0.025), (0.05, 0.06, 0.05)),
                                                lib.box((0.15, -0.04, z - 0.02), (0.05, 0.05, 0.04)),
                                                lib.frustum((0.15, 0.08, z), (0.15, 0.08, z - 0.04), 0.022, 0.022, 12)]))
    m.add("thruster", "body", TRUSS, lib.merge([lib.rod((-p.BX / 2 + 0.02, 0.0, z), (-p.BX / 2 - 0.04, 0.0, z - 0.03), 0.012, 8),
                                                *lib.nozzle(V(-p.BX / 2 - 0.04, 0.0, z - 0.03), lib.unit(V(-1, 0, -0.5)), 0.04, 0.008, 0.02, 12)]))
    m.add("patches", "body", WHITE, lib.merge([lib.box((-0.15, -0.06, z - 0.006), (0.05, 0.05, 0.012))]))


def truss_and_panels(m, p):
    yp = p.BY / 2 + p.GAPY + p.T / 2          # panel centre height
    yb = -p.BY / 2 + p.BEV                    # lower edge of the side faces
    ex = p.CW / 2 - 0.02
    rods = []
    # posts from the body top to the panel, and the X-braced side frames
    for sx in (-1, 1):
        for zz in (-p.BZ / 2 + 0.06, 0.0, p.BZ / 2 - 0.08):
            rods.append(lib.rod(V(sx * (p.BX / 2 - 0.03), p.BY / 2, zz), V(sx * (p.BX / 2 - 0.03), yp - p.T / 2, zz), 0.008, 6))
        za, zb = -p.BZ / 2 + 0.08, p.BZ / 2 - 0.1
        lo, hi = sx * (p.BX / 2 + 0.006), sx * ex
        rods.append(lib.rod(V(lo, yb, za), V(lo, yb, zb), 0.008, 6))               # bottom rail along the body's lower side edge
        rods.append(lib.rod(V(hi, yp - p.T / 2 - 0.006, za), V(hi, yp - p.T / 2 - 0.006, zb), 0.008, 6))   # under the panel edge
        for z_ in (za, zb):
            rods.append(lib.rod(V(lo, yb, z_), V(hi, yp - p.T / 2 - 0.006, z_), 0.008, 6))
        zm = (za + zb) / 2
        rods.append(lib.rod(V(lo, yb, za), V(hi, yp - p.T / 2 - 0.006, zm), 0.007, 6))
        rods.append(lib.rod(V(lo, yb, zb), V(hi, yp - p.T / 2 - 0.006, zm), 0.007, 6))
        rods.append(lib.rod(V(lo, yb, zm), V(hi, yp - p.T / 2 - 0.006, zm), 0.007, 6))
    m.add("truss", "body", TRUSS, lib.merge(rods))
    zc = 0.0
    # central panel (cells +Y): u = Z, v = X gives n = Z x X = +Y
    for role, col, mesh in lib.cell_panel(V(0, yp, zc), (0, 0, 1), (1, 0, 0), p.CL, p.CW, (14, 8), 0.004, BACK, cell_col=CELL, thick=p.T, back_col=BACK, border=0.012, flush=True):
        m.add("panel", role, col, mesh)
    # wings flush with the camera end, hinged to the central panel's long edges
    zw = zc + p.CL / 2 - p.WL / 2
    hinges = []
    for sx in (-1, 1):
        xw = sx * (p.CW / 2 + 0.012 + p.WW / 2)
        for role, col, mesh in lib.cell_panel(V(xw, yp, zw), (0, 0, 1), (1, 0, 0), p.WL, p.WW, (12, 4), 0.004, BACK, cell_col=CELL, thick=p.T, back_col=BACK, border=0.012, flush=True):
            m.add("wing", role, col, mesh)
        hinges += [lib.box(V(sx * (p.CW / 2 + 0.006), yp, zw + dz), (0.026, p.T + 0.012, 0.05)) for dz in (-0.25, 0.25)]
    m.add("hinges", "body", TRUSS, lib.merge(hinges))


def build():
    m = Model("tianyan-01")
    body(m, P)
    camera(m, P)
    back_end(m, P)
    truss_and_panels(m, P)
    return m
