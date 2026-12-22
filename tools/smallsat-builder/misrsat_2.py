"""MisrSat-2 (smallsat batch, 22 Dec 2026): Egypt's 2 m optical remote-sensing satellite of the China-funded MisrSat II project, built by Aerospace
Dongfanghong (DFH Satellite Co., CAST) with the Egyptian Space Agency, assembled and tested at EgSA's AIT centre near Cairo, launched 4 Dec 2023 on a
Long March 2C from Jiuquan (GCAT 2023-187B, NORAD 58497), on the part library of tools/stage-builder/lib.py. Also the shared parts of
tools/smallsat-builder/horus.py (HORUS 1 and 2, illustrative: no picture of them is public).

WHAT MAKES IT MISRSAT-2 (written down before building, read off CAST's render and the Xinhua photographs of the two prototypes):
  1. a near-cubic box wrapped all over in crinkled BLACK foil (the flight render; the prototypes are gold-foil and silver);
  2. on one face the camera: a short round barrel with a white rim ring round a dark lens, a few gold hold-down studs round it;
  3. two single rectangular wings, one off the top and one off the bottom face, hinged at the back edge and set toward one side, in the plane of the
     back face; a fine cell grid on a pale blue-grey face;
  4. two black boxes with white octagonal faces at the corners of one side (the prototypes show them on the camera face's corners);
  5. on the other side two white cones with gold tips and a black whip, a pair of dark star-tracker barrels on a bracket, and white cables looping over
     the top to the wing hinge.
References, looked at only (nothing traced, nothing shipped): CGTN 2023-12-04 'China launches jointly developed MisrSat-2 satellite' render, credited
'China Academy of Space Technology' (also on Al-Monitor 2023-12-04); Xinhua English 2023-06-27 'Roundup: China-funded prototype satellites delivered to
Egypt' photographs (Xinhua; the two prototypes on stands: silver structural model with the barrel, white cones and the black octagon boxes; gold-foil
model; and the flight model's shipping container); CGTN 2023-06-26 handover-ceremony photograph (a prototype's camera face behind the signing table).
All rights reserved by their owners; none is public domain or CC.
Sizes: GCAT (J. McDowell, planet4589.org, read 2026-12-22): 350 kg ('?'), length 1.5 m, diameter 1.0 m, span 4.0 m, 'Box + 2 Pan', maker NCSC/DFHZ,
bus 'CAST-2000?'. The render's proportions (box 1.1 m along the wing axis, 0.82 of that across the camera face, wing 1.27 x the box long and 0.67 of
the camera face wide) scaled so the span is GCAT's 4.0 m. Resolution 2 m pan / 8 m multispectral (CGTN, Xinhua; not used for geometry).
WHAT IS OURS: the box's depth (1.0 m: the render shows that face only at a slant; GCAT's 1.5 m length is not borne out by the render or the
prototypes, so we do not use it), the barrel's 0.07 m, the cell count, every small part's size and place, the foil's wrinkles, and the wings' cells
facing the camera's way (+Z): the render shows the cell side from the camera side; we keep that rather than turn the wings to +Y.
Metres, the app's axes: camera (Earth face) +Z, wings out of +/-X (the render's top and bottom faces), the octagon boxes on +Y, the cones on -Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "misrsat-2"

FOIL = "#26282C"        # the black foil, crinkled
DARK = "#16181C"        # lens well, boxes, whip, star-tracker barrels
WHITE = "#E8E9E8"       # rim ring, cones, octagon plates, cables
GOLD = "#C9A23E"        # hold-down studs, cone tips
CELL = "#34466A"        # pale-sky-blue cells of the render, deepened
GRID = "#A9B2BE"        # the white-ish lines between cells
BACK = "#4A4E55"        # wing back and edges
SILVER = "#9EA4AC"      # hinge brackets, barrel collar
GLASS = "#2B3A55"       # the lens


class P:
    """MisrSat-2's numbers (see the docstring)."""
    BX, BY, BZ = 1.10, 0.90, 1.00      # box: along the wings, across the camera face, toward the Earth
    PL, PW = 1.40, 0.60                # one wing: along X, along Y
    STAND = 0.03                       # box face to the wing's root edge
    YW = -0.15                         # the wing's centre in Y (set toward the cone side, as the render shows)
    CELLS = (11, 8)                    # along X, along Y
    RING = (0.21, 0.26)                # camera rim: inner, outer radius
    BARREL = 0.07


def body(m, p):
    bx, by, bz = p.BX, p.BY, p.BZ
    m.add("foil", "foil", FOIL, lib.box((0, 0, 0), (bx, by, bz), crinkle=0.005, seed=5, div=0.11))
    # edge battens: the frame shows at the box's edges in the render; 12 mm proud of the faces (8 mm fought the crinkled foil), ends flush with the crossing battens
    eds = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            eds.append(lib.box((sx * bx / 2, sy * by / 2, 0), (0.024, 0.024, bz + 0.024)))
        for sz in (-1, 1):
            eds.append(lib.box((sx * bx / 2, 0, sz * bz / 2), (0.024, by + 0.024, 0.024)))
    for sy in (-1, 1):
        for sz in (-1, 1):
            eds.append(lib.box((0, sy * by / 2, sz * bz / 2), (bx + 0.024, 0.024, 0.024)))
    m.add("battens", "body", BACK, lib.merge(eds))


def camera(m, p):
    """The camera on +Z: a short dark barrel, a white rim ring on its front, the lens dome inside, gold studs on the face."""
    z = p.BZ / 2 + 0.008               # over the foil's crinkle
    r_in, r_out = p.RING
    zt = z + p.BARREL
    m.add("barrel", "body", SILVER, lib.frustum((0, 0, z - 0.01), (0, 0, zt), r_out + 0.01, r_out, 32, caps=False))
    m.add("rim", "body", WHITE, lib.disc((0, 0, zt), (0, 0, 1), r_out, 32, r_in=r_in))
    well = lib.lathe((0, 0, z), (0, 0, 1), [(0.0, r_in), (p.BARREL, r_in)], seg=32)
    m.add("well", "body", DARK, lib.merge([(well[0], well[1][:, ::-1]), lib.disc((0, 0, z), (0, 0, 1), r_in, 32)]))
    m.add("lens", "body", GLASS, lib.dome((0.03, 0.0, z), 0.15, axis=(0, 0, 1), nlat=4, nlon=20, height=0.05))
    studs = [lib.frustum((x, y, p.BZ / 2), (x, y, p.BZ / 2 + 0.02), 0.012, 0.01, 8)
             for x, y in ((0.40, 0.05), (0.40, -0.04), (0.06, 0.33), (-0.06, 0.33), (-0.42, 0.0), (0.0, -0.34))]
    m.add("studs", "body", GOLD, lib.merge(studs))


def octagon_boxes(m, p):
    """Two black boxes at the +Y corners of the camera end, each with a white octagonal plate facing +Z (sun sensor or antenna heads)."""
    boxes, plates = [], []
    for sx in (-1, 1):
        c = V(sx * (p.BX / 2 - 0.07), p.BY / 2 + 0.06, p.BZ / 2 - 0.07)
        boxes.append(lib.box(c, (0.13, 0.12, 0.13)))
        plates.append(lib.prism(c + V(0, 0, 0.065), (0, 0, 1), 8, 0.10, 0.006))
    m.add("oct-boxes", "body", DARK, lib.merge(boxes))
    m.add("oct-plates", "body", WHITE, lib.merge(plates))


def side_gear(m, p):
    """The -Y face: two white cones with gold tips and a black whip pointing out low near the camera end; a pair of star-tracker barrels on a
    bracket at mid-height; white cables from the barrels over the top (+X) face to the upper wing's hinge."""
    y = -p.BY / 2
    cones, tips = [], []
    for k, x in enumerate((-0.30, -0.40)):
        a = V(x, y - 0.005, p.BZ / 2 - 0.12 - 0.05 * k)
        cones.append(lib.frustum(a, a + V(0, -0.11, 0), 0.03, 0.012, 12))
        tips.append(lib.frustum(a + V(0, -0.11, 0), a + V(0, -0.135, 0), 0.012, 0.002, 8))
    m.add("cones", "body", WHITE, lib.merge(cones))
    m.add("cone-tips", "body", GOLD, lib.merge(tips))
    w0 = V(-0.22, y - 0.005, p.BZ / 2 - 0.18)
    st_c = V(0.05, y - 0.07, p.BZ / 2 - 0.30)
    d1, d2 = lib.unit(V(0.4, -0.6, 0.7)), lib.unit(V(-0.2, -0.7, 0.7))
    dark = [lib.rod(w0, w0 + V(0, -0.2, 0.0), 0.008, 6),
            lib.box(st_c + V(0, 0.035, 0), (0.12, 0.07, 0.08)),
            lib.frustum(st_c, st_c + d1 * 0.13, 0.03, 0.04, 14, open_top=True),
            lib.frustum(st_c + V(0.0, 0.0, -0.06), st_c + V(0.0, 0.0, -0.06) + d2 * 0.12, 0.03, 0.04, 14, open_top=True)]
    m.add("st-whip", "body", DARK, lib.merge(dark))
    # the cables: up the -Y face from the bracket, over the +X top edge, along the top to the hinge (3 strands)
    cab = []
    for k in range(3):
        dz = -0.03 + 0.03 * k
        pts = [st_c + V(0.06, 0.06, dz), V(p.BX / 2 + 0.008, y + 0.04, st_c[2] + dz - 0.05),
               V(p.BX / 2 + 0.012, y + 0.12 + 0.02 * k, -p.BZ / 2 + 0.06), V(p.BX / 2 + 0.012, p.YW, -p.BZ / 2 + 0.04)]
        pts[0] = V(pts[0][0], y - 0.01, pts[0][2])
        pts.insert(1, V(p.BX / 2 - 0.05, y - 0.01, pts[0][2]))
        for a, b in zip(pts[:-1], pts[1:]):
            cab.append(lib.rod(a, b, 0.006, 4))
    m.add("cables", "body", WHITE, lib.merge(cab))


def wings(m, p):
    """One wing off each +/-X face at the back (-Z) edge, in the back face's plane, set toward -Y; cells toward +Z (as the render shows)."""
    zw = -p.BZ / 2 + 0.03
    hinge = []
    for s in (-1, 1):
        c = V(s * (p.BX / 2 + p.STAND + p.PL / 2), p.YW, zw)
        # u = X, v = Y: u x v = +Z
        for role, col, mesh in lib.cell_panel(c, (1, 0, 0), (0, 1, 0), p.PL, p.PW, p.CELLS, 0.006, GRID, cell_col=CELL, thick=0.022, back_col=BACK,
                                              border=0.012, flush=True):
            m.add("wing", role, col, mesh)
        for dy in (-0.2, 0.2):
            q = V(s * (p.BX / 2 + p.STAND / 2), p.YW + dy, zw)
            hinge.append(lib.box(q, (p.STAND + 0.03, 0.05, 0.05)))
    m.add("hinges", "body", SILVER, lib.merge(hinge))


def craft(name, p=P):
    m = Model(name)
    body(m, p)
    camera(m, p)
    octagon_boxes(m, p)
    side_gear(m, p)
    wings(m, p)
    return m


def build():
    return craft("misrsat-2")
