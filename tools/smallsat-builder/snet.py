"""S-NET A, B, C, D (smallsat batch, 22 Dec 2026): TU Berlin's formation of four nanosatellites for S-band inter-satellite links, on the
TUBiX10 bus (GCAT: 2018-014G/H/J/K, NORAD 43186..43189, launched 1 Feb 2018 on Soyuz-2.1a/Fregat from Vostochny), on the part library of
tools/stage-builder/lib.py. The four are identical; one model serves all.

WHAT MAKES IT S-NET (written down before building, read off TU Berlin's flight-unit photograph and its CAD views):
  1. a 24 cm cube with no wings: four bright aluminium corner posts standing a few mm past the cube at each end with round domed feet, and
     aluminium edge bars round both end faces;
  2. every side face a bright green circuit board carrying body-mounted cells: a row of five tall black cells with clipped corners (the red
     board showing in the corners) over a band of connectors, a sun sensor (an aluminium plate with two small dark windows), and a row of three
     cells plus the S-band ISL patch antenna (a copper square on a dark-grey plate) in one lower corner;
  3. on the Earth face two copper S-band patches on grey plates in opposite corners, a strip of four and a strip of three short cells between
     them, the UHF antenna release gear in the middle, a camera eye and a small retro-reflector;
  4. two long thin brass UHF whips with white hinge blocks, leaning out from two corners of the Earth face.
Pictures, looked at only (nothing traced, nothing shipped): the photograph of a flight unit on TU Berlin / DLR / DeSK's flyer 'S-NET Mission:
Successful demonstration of a inter-satellite communication' (2019, desk-sat.com, S-NET-Flyer_2019_TUB_DLR_DeSK.pdf; a CMYK image, looked at with
its colours restored); the labelled CAD views (Solarzellen, Sonnensensor, DL/ISL-Antenne, UL-Patch-Antenne, CAM, LRR, EGSE, UHF-Antenne,
Separationsschalter) and the renders of the four craft over the Earth in Z. Yoon et al., TU Berlin, 'System design of inter-satellite
communication mission S-NET', ITU small-satellite symposium, Prague 2015 (itu.int, S-Net.pdf); the S-NET overview figures in Z. Yoon,
W. Frese, K. Briess, 'Design and Implementation of a Narrow-Band Intersatellite Network with Limited Onboard Resources for IoT', Sensors 19(19)
4212, 2019 (MDPI, CC BY 4.0).
Sizes: the 240 mm cube: GCAT satcat (TUBiX10, 0.240 x 0.240 x 0.240 m, 8 kg, 'Box'); TU Berlin's TUBiX10 description (static.tu.berlin,
TUBiX10-COM.pdf) and the CEAS Space Journal paper doi 10.1007/s12567-025-00612-z (240 mm cube, at most 10 kg) as quoted by the search index;
8.8 kg per craft: the Sensors paper; about 9 kg: the flyer (all read 22 Dec 2026).
WHAT IS OURS: every size inside the face (cells 38 x 80 mm side cells and 26 x 40 mm Earth-face cells, the 30 mm connector band, patch plates
and copper squares) read off the photograph's proportions; the post and edge-bar sections (16 mm); the two hidden side faces (drawn as the
two seen, the patch in the same corner turning round the cube; the photograph's two faces agree with that); the anti-Earth face (from the
2015 CAD: one DL/ISL patch, a sun sensor and three strips of cells; not in the photograph); the whips' 0.32 m length and lean (the photograph
crops nothing but foreshortens them; the CAD shows them as tapes); the screws' count. Left out: test cables, the 'X-' marking, lettering.
Which way is the Earth: the CAD puts the camera and the uplink patch on its Z+ face, which is the photograph's top; we draw it +Z.
Metres, the app's axes: Earth face +Z, side faces +/-X and +/-Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
from aprizesat import flat_face, clipped_cell  # noqa: E402

FILE = "tu-berlin-s-net"

ALU = "#C8CCD0"         # corner posts, edge bars, sun-sensor plates, connector rings
PCB = "#4FAE45"         # the green face boards
CELL = "#13151C"        # black cells
RED = "#A8342C"         # the board showing in the cells' clipped corners
PLATE = "#5E6268"       # the patch antennas' dark-grey plates
COPPER = "#B57E5C"      # the patches' copper squares
BRASS = "#C3A253"       # UHF whips
WHITE = "#E6E4DC"       # whip hinge blocks, release gear
DARK = "#1D1F24"        # windows, connector sockets, camera eye
SCREW = "#9DA3A9"       # screw heads, domed feet

S = 0.240
H = S / 2
POST = 0.016            # corner post and edge bar section
FACE = H - 0.003        # every board is one plane 3 mm inside the frame's outer faces
EU = H - POST           # board half extent between the posts
EV = H - 0.014          # side board half extent between the edge bars

CW, CH, CG, CLIP = 0.038, 0.080, 0.003, 0.009     # side cells
ROW_HI, ROW_LO = 0.052, -0.058                    # side rows' centres (v = +Z)

# the four side faces: normal and u (v = +Z, u x v = n); the patch is in the lower u+ corner of each, turning round the cube
SIDES = (((1, 0, 0), (0, 1, 0)), ((0, 1, 0), (-1, 0, 0)), ((-1, 0, 0), (0, -1, 0)), ((0, -1, 0), (1, 0, 0)))


def frame(m):
    """Four corner posts (6 mm past the cube at each end, domed feet on them) and the eight edge bars round the end faces."""
    posts, bars, feet = [], [], []
    for sx in (-1, 1):
        for sy in (-1, 1):
            c = V(sx * (H - POST / 2), sy * (H - POST / 2), 0)
            posts.append(lib.box(c, (POST, POST, S + 0.012)))
            for sz in (-1, 1):
                feet.append(lib.dome(c + V(0, 0, sz * (H + 0.006)), 0.006, axis=(0, 0, sz), nlat=2, nlon=8))
    L = S - 2 * POST
    for sz in (-1, 1):
        z = sz * (H - 0.007)
        for s in (-1, 1):
            bars.append(lib.box((0, s * (H - POST / 2), z), (L, POST, 0.014)))
            bars.append(lib.box((s * (H - POST / 2), 0, z), (POST, L, 0.014)))
    m.add("posts", "body", ALU, lib.merge(posts + bars))
    m.add("feet", "body", SCREW, lib.merge(feet))


def side_faces(m):
    cells, red, put = [], [], {}
    fittings = []
    for n, u in SIDES:
        n, u = V(n), V(u)
        v = V(0, 0, 1)
        c = n * FACE
        rects = []
        for row, vc in ((0, ROW_HI), (1, ROW_LO)):
            count = 5 if row == 0 else 3
            for k in range(count):
                uc = -EU + 0.003 + CW / 2 + k * (CW + CG)
                rects.append((uc - CW / 2, uc + CW / 2, vc - CH / 2, vc + CH / 2, "cell"))
                clipped_cell(c + u * uc + v * vc, u, v, CW, CH, CLIP, cells, red)
        # the ISL patch plate in the lower u+ corner (its foot is a hole in the board)
        pu0, pu1, pv0, pv1 = 0.020, EU - 0.002, -EV + 0.004, -0.016
        rects.append((pu0, pu1, pv0, pv1, "hole"))
        fittings.append(("patch", c + u * (pu0 + pu1) / 2 + v * (pv0 + pv1) / 2, u, v, n, (pu1 - pu0, pv1 - pv0)))
        fittings.append(("sun", c + u * 0.060 + v * -0.002, u, v, n, None))
        for uu, vv in ((-0.085, -0.004), (-0.010, 0.000), (0.034, -0.006), (0.090, 0.004)):
            fittings.append(("conn", c + u * uu + v * vv, u, v, n, None))
        for k, ms in flat_face(c, u, v, EU, EV, rects).items():
            put.setdefault(k, []).extend(ms)
    m.add("side-boards", "body", PCB, lib.merge(put.get("sub", [])))
    return cells, red, fittings


def end_faces(m, cells, red, fittings):
    put = {}
    # Earth face (+Z): patches at (-x,+y) and (+x,-y), a strip of four cells at +y right, a strip of three at -y left (the photograph)
    for sz, patches, strips, extra in (
            (1, [(-0.062, 0.066, 0.076, 0.062), (0.062, -0.066, 0.076, 0.062)],
             [(0.046, 0.074, 4), (-0.050, -0.072, 3)],
             [("release", (0.004, 0.018)), ("cam", (0.064, 0.028)), ("lrr", (-0.040, -0.020)), ("sun", (0.004, -0.034))]),
            (-1, [(0.062, 0.066, 0.076, 0.062)],
             [(-0.040, 0.074, 3), (-0.040, 0.010, 3), (0.000, -0.062, 4)],
             [("sun", (0.062, 0.002))])):
        n = V(0, 0, sz)
        u = V(1, 0, 0)
        v = np.cross(n, u)                     # u x v = n
        c = n * FACE
        rects = []
        for x, y, w, h in patches:
            vc = y * sz                        # v = n x u flips with n: y * sz keeps the layout in world x, y on both faces
            rects.append((x - w / 2, x + w / 2, vc - h / 2, vc + h / 2, "hole"))
            fittings.append(("patch", c + u * x + v * (y * sz), u, v, n, (w, h)))
        for x, y, k in strips:
            cw, chh, g = 0.026, 0.040, 0.002
            for i in range(k):
                uc = x + (i - (k - 1) / 2) * (cw + g)
                vc = y * sz
                rects.append((uc - cw / 2, uc + cw / 2, vc - chh / 2, vc + chh / 2, "cell"))
                clipped_cell(c + u * uc + v * vc, u, v, cw, chh, 0.004, cells, red)
        for kind, (x, y) in extra:
            fittings.append((kind, c + u * x + v * (y * sz), u, v, n, None))
        for k, ms in flat_face(c, u, v, EU, EU, rects).items():
            put.setdefault(k, []).extend(ms)
    m.add("end-boards", "body", PCB, lib.merge(put.get("sub", [])))


def fit(m, fittings):
    plate, copper, alu, dark, white, screws = [], [], [], [], [], []
    for kind, c, u, v, n, size in fittings:
        R = np.column_stack([u, v, n])
        if kind == "patch":
            w, h = size
            plate.append(lib.box(c + n * 0.001, (w, h, 0.006), R, faces="xXyYZ"))          # 4 mm proud of the board
            cw = min(w, h) * 0.62
            copper.append(lib.box(c + n * 0.0045, (cw * (1.25 if w > h else 1.0), cw, 0.005), R, faces="xXyYZ"))   # 3 mm above the plate
            for su in (-1, 1):
                for sv in (-1, 1):
                    q = c + u * su * (w / 2 - 0.006) + v * sv * (h / 2 - 0.006) + n * 0.004
                    screws.append(lib.box(q + n * 0.00175, (0.004, 0.004, 0.0035), R, faces="xXyYZ"))
        elif kind == "sun":
            alu.append(lib.box(c + n * 0.001, (0.036, 0.018, 0.006), R, faces="xXyYZ"))
            for k in (-1, 1):
                dark.append(lib.box(c + u * k * 0.009 + n * 0.0045, (0.011, 0.011, 0.005), R, faces="xXyYZ"))
        elif kind == "conn":
            alu.append(lib.frustum(c - n * 0.001, c + n * 0.004, 0.0065, 0.0060, 10))
            dark.append(lib.frustum(c + n * 0.002, c + n * 0.0085, 0.0035, 0.0035, 8, caps=True))
        elif kind == "cam":
            alu.append(lib.frustum(c - n * 0.001, c + n * 0.008, 0.016, 0.014, 18))
            dark.append(lib.frustum(c + n * 0.006, c + n * 0.0125, 0.009, 0.008, 16))
        elif kind == "lrr":
            alu.append(lib.frustum(c - n * 0.001, c + n * 0.005, 0.011, 0.011, 14))
            white.append(lib.dome(c + n * 0.005, 0.008, axis=n, nlat=2, nlon=12, height=0.004))
        elif kind == "release":
            # the UHF antenna release gear: white blocks and small aluminium brackets on the middle of the Earth face
            for du, dv, sx, sy in ((-0.030, 0.0, 0.020, 0.014), (0.0, 0.008, 0.018, 0.016), (0.030, -0.004, 0.020, 0.014)):
                white.append(lib.box(c + u * du + v * dv + n * 0.006, (sx, sy, 0.014), R, faces="xXyYZ"))   # tops 4 mm above the brackets
            alu.append(lib.box(c + u * 0.0 + v * -0.016 + n * 0.0025, (0.070, 0.010, 0.007), R, faces="xXyYZ"))
            for du in (-0.015, 0.015):
                alu.append(lib.rod(c + u * du + v * 0.024 + n * 0.006, c + u * (du + 0.008) + v * 0.024 + n * 0.006, 0.003, 6))
    m.add("patch-plates", "body", PLATE, lib.merge(plate))
    m.add("patches", "body", COPPER, lib.merge(copper))
    m.add("fittings", "body", ALU, lib.merge(alu))
    m.add("windows", "body", DARK, lib.merge(dark))
    m.add("white-parts", "body", WHITE, lib.merge(white))
    # screw heads along the Earth face's edge bars and the anti-Earth one's (3 per side, 3 mm proud)
    for sz in (-1, 1):
        for s in (-1, 1):
            for t in (-0.06, 0.0, 0.06):
                for p in (V(t, s * (H - POST / 2), sz * H), V(s * (H - POST / 2), t, sz * H)):
                    screws.append(lib.box(p + V(0, 0, sz * 0.00125), (0.006, 0.006, 0.0045), faces="xXyYzZ"))
    m.add("screws", "body", SCREW, lib.merge(screws))


def whips(m):
    """The two UHF whips: brass rods from white hinge blocks at two corners of the Earth face, leaning out and back."""
    blocks, rods, tips = [], [], []
    for base, d in ((V(-0.095, 0.020, FACE), V(-0.75, 0.25, 0.62)), (V(0.094, 0.094, FACE), V(0.55, 0.50, 0.66))):
        d = lib.unit(d)
        blocks.append(lib.box(base + V(0, 0, 0.0075), (0.016, 0.016, 0.017), faces="xXyYZ"))   # foot 1 mm inside the board
        a = base + V(0, 0, 0.014)
        rods.append(lib.rod(a, a + d * 0.315, 0.0018, 6))   # ends where the white tip begins
        tips.append(lib.frustum(a + d * 0.315, a + d * 0.33, 0.0028, 0.0028, 6))
    m.add("whip-blocks", "body", WHITE, lib.merge(blocks + tips))
    m.add("whips", "body", BRASS, lib.merge(rods))


def build():
    m = Model(FILE)
    frame(m)
    cells, red, fittings = side_faces(m)
    end_faces(m, cells, red, fittings)
    m.add("cells", "solar-panel", CELL, lib.merge(cells))
    m.add("cell-corners", "body", RED, lib.merge(red))
    fit(m, fittings)
    whips(m)
    return m
