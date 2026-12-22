"""IRIDE HEO (smallsat batch, 21 Dec 2026): the Argotec "HAWK for Earth Observation" microsatellites of Italy's IRIDE programme (ASI / ESA), on the part library of
tools/stage-builder/lib.py. On the map: IRIDE-MS2-HEO-1 ... (GCAT: maker ARGOT, bus HAWK, "Box+2 pan", 65 kg).

WHAT MAKES IT HEO (written down before building, read off Argotec's own renders and the cleanroom photographs):
  1. a bare-aluminium box, taller along the camera's axis than it is wide, with screwed panel seams and small gold sun-sensor squares;
  2. on the Earth end, ONE big round camera opening (white lip, black inside) set inside the dark segmented ring of the separation system;
  3. two square-ish wings in the plane of the cell-covered top face, each of two panels hinged edge to edge, dark cells in yellow edges, the backs pale
     with gold squares, white triangular hold-down fittings and a red harness; a 2 x 2 block of gold-framed cells on the top face itself;
  4. a raised silver block at the back of the top face (X-band antenna, sun sensor);
  5. on the back end four thruster nozzles, a white GNSS patch, an S-band patch and the propellant filling port; a star tracker and an S-band TMTC patch below.
References, looked at only (nothing traced, nothing shipped): Argotec's "HAWK for Earth Observation (HEO)" datasheet in NASA RSDO's Rapid IV catalogue (cover
render and the two labelled renders on page 2, which name every part above); ESA's "IRIDE Pathfinder Hawk satellite" (Argotec, Jan 2025: the flight unit
in the cleanroom, wings folded, black cells with orange string tabs); ESA's "IRIDE HEO constellation in the cleanroom" and "IRIDE first constellation in
the cleanroom" (June 2025, Argotec / OHB Italia: flight units with the red cover on the camera end); Argotec's HAWK LITE product renders (panel hinges, edge tabs).
Sizes: stowed 482 x 544 x 693 mm, wet mass < 72.6 kg, payload volume 300 x 300 x 475 mm, 200 W (the datasheet); 2.0 m span, 0.7 m long, 65 kg (GCAT, McDowell).
Body 0.46 x 0.46 x 0.60 m: 0.544 m stowed less two folded wings, 0.693 m less the separation ring and the top block; the payload volume fits inside.
WHAT IS OURS: the wing panels' size (0.375 x 0.58 m, so that four of them and the body give GCAT's 2.0 m and each folds onto a 0.46 x 0.60 m side face),
the cell counts, the ring's radii and lug count, the opening's radius (0.125 m, from the renders against the body's width), every small part's size and place.
Metres, the app's axes: the camera's axis is Z with the Earth end (opening, separation ring) on +Z, wings out of the +/-X edges, cells facing +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "iride-hawk"

ALU = "#B8BCC2"        # bare aluminium panels
ALU_D = "#868B93"      # rails, seams, ring lugs
RING = "#3A3D43"       # the separation ring, dark anodised
BLACK = "#0E0F12"      # the opening, nozzles, star-tracker baffle
WHITE = "#E6E7E4"      # the opening's lip, GNSS patch, hold-down fittings
GOLD = "#D4B13A"       # yellow panel edges and the sun-sensor / label squares
CELL = "#161B2A"       # dark cells
BACK = "#CFCFCB"       # pale panel backs
TAB = "#C2622F"        # orange string tabs on the cells
RED = "#B3262A"        # the harness

BX, BY, BZ = 0.46, 0.46, 0.60
PW, PL, GAP = 0.375, 0.58, 0.012   # one wing panel: across (X), along (Z), the hinge gap
PT = 0.018                          # panel thickness
YT = BY / 2                         # the top face


def _seams(c, n, u, su, sv, nu, nv, width=0.006, h=0.004):
    """lib.seams_on_face without the coplanar layer: each strip rises h from the face, with no face of its own on the face's plane."""
    c, n, u = V(c), lib.unit(n), lib.unit(u)
    v = np.cross(n, u)
    R = np.column_stack([u, v, n])
    out = [lib.box(c + u * (-su / 2 + su * i / nu) + n * (h / 2), (width, sv, h), R, faces="xXyYZ") for i in range(1, nu)]
    out += [lib.box(c + v * (-sv / 2 + sv * j / nv) + n * (h / 2), (su, width, h), R, faces="xXyYZ") for j in range(1, nv)]
    return lib.merge(out)


def body(m):
    m.add("body", "body", ALU, lib.box((0, 0, 0), (BX, BY, BZ)))
    # edge rails along the twelve edges, standing 4 mm proud of every face they run along or end on (no face within 3 mm of the body's: depth fights)
    r, o = 0.018, 0.004
    rails = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            rails.append(lib.box((sx * (BX / 2 - r / 2 + o), sy * (BY / 2 - r / 2 + o), 0), (r, r, BZ + 2 * o)))
            rails.append(lib.box((sx * (BX / 2 - r / 2 + o), 0, sy * (BZ / 2 - r / 2 + o)), (r, BY + 2 * o, r)))
            rails.append(lib.box((0, sx * (BY / 2 - r / 2 + o), sy * (BZ / 2 - r / 2 + o)), (BX + 2 * o, r, r)))
    m.add("rails", "body", ALU_D, lib.merge(rails))
    # screwed panel seams on the side, bottom and back faces: strips standing 4 mm out of the face, their hidden inner face left out
    seams = [_seams((s * BX / 2, 0, 0), (s, 0, 0), (0, 0, 1), BZ, BY, 3, 2) for s in (-1, 1)]
    seams.append(_seams((0, -BY / 2, 0), (0, -1, 0), (1, 0, 0), BX, BZ, 2, 3))
    seams.append(_seams((0, 0, -BZ / 2), (0, 0, -1), (1, 0, 0), BX, BY, 3, 3))
    m.add("seams", "body", ALU_D, lib.merge(seams))
    # gold squares: sun sensors and labels, as the renders show on each side and near the opening
    sq = [lib.box((s * (BX / 2 + 0.002), -0.08, 0.17), (0.004, 0.05, 0.05)) for s in (-1, 1)]
    sq += [lib.box((-0.16, -BY / 2 - 0.002, 0.2), (0.05, 0.004, 0.05)), lib.box((0.185, 0.185, BZ / 2 + 0.003), (0.035, 0.035, 0.004)),
           lib.box((-0.185, -0.185, BZ / 2 + 0.003), (0.035, 0.035, 0.004))]
    m.add("gold-squares", "body", GOLD, lib.merge(sq))


def earth_end(m):
    """The separation ring round the camera's opening on +Z."""
    z = BZ / 2
    m.add("sep-ring", "body", RING, lib.merge([lib.frustum((0, 0, z), (0, 0, z + 0.03), 0.205, 0.2, 32, open_top=True),
                                                lib.disc((0, 0, z + 0.03), (0, 0, 1), 0.2, 32, r_in=0.14)]))
    lugs, bolts = [], []
    for k in range(24):
        a = 2 * math.pi * k / 24
        rad, tang = V(math.cos(a), math.sin(a), 0), V(-math.sin(a), math.cos(a), 0)
        Rm = np.column_stack([rad, tang, V(0, 0, 1)])
        lugs.append(lib.box(rad * 0.172 + V(0, 0, z + 0.038), (0.05, 0.024, 0.016), Rm))
        if k % 2 == 0:
            bolts.append(lib.frustum(rad * 0.212 + V(0, 0, z), rad * 0.212 + V(0, 0, z + 0.012), 0.006, 0.006, 6))
    m.add("sep-lugs", "body", ALU_D, lib.merge(lugs + bolts))
    # the camera's opening: a white lip standing proud, black inside, a grey inner wall seen at the rim
    zt = z + 0.05
    m.add("lip", "body", WHITE, lib.merge([lib.frustum((0, 0, z + 0.03), (0, 0, zt), 0.135, 0.135, 32, open_top=True),
                                            lib.disc((0, 0, zt), (0, 0, 1), 0.135, 32, r_in=0.122)]))
    m.add("bore-wall", "body", ALU_D, lib.disc((0, 0, zt - 0.002), (0, 0, 1), 0.122, 32, r_in=0.1))
    m.add("bore", "body", BLACK, lib.disc((0, 0, zt - 0.003), (0, 0, 1), 0.1, 32))
    # a square fitting in two corners of the face (the renders' small dark blocks by the ring)
    m.add("corner-blocks", "body", ALU_D, lib.merge([lib.box((sx * 0.195, sy * 0.195, z + 0.01), (0.03, 0.03, 0.02)) for sx, sy in ((1, -1), (-1, 1))]))


def top_face(m):
    """The 2 x 2 gold-framed cell block and the silver block at the back of the top face (+Y)."""
    z0, z1 = -0.17, BZ / 2 - 0.02
    zs = (z1 - z0) / 2
    for i in range(2):
        for j in range(2):
            c = V(-BX / 4 + 0.005 + j * (BX / 2 - 0.01), YT + 0.004, z0 + zs * (i + 0.5))
            for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), zs - 0.012, BX / 2 - 0.03, (6, 4), 0.003, GOLD, cell_col=CELL, thick=0.006, back_col=ALU_D, border=0.012, flush=True):
                m.add("top-cells", role, col, mesh)
    # the raised block (X-band antenna and sun sensor) at the back
    bc = V(0.02, YT + 0.035, -BZ / 2 + 0.075)
    m.add("xband-block", "body", ALU, lib.box(bc, (0.3, 0.07, 0.11)))
    # the rim stands 5 mm over the block's top (no face of its own on the block's top face)
    m.add("xband-block-rim", "body", ALU_D, lib.box(bc + V(0, 0.0375, 0), (0.29, 0.005, 0.1), faces="xXYzZ"))
    m.add("xband-ports", "body", BLACK, lib.merge([lib.frustum(bc + V(dx, 0.036, 0), bc + V(dx, 0.046, 0), 0.012, 0.012, 10) for dx in (-0.1, -0.06)]))
    m.add("xband-patch", "body", GOLD, lib.box(bc + V(0.07, 0.042, 0), (0.07, 0.008, 0.07)))  # sunk in the rim, 6 mm over it
    m.add("top-sun-sensor", "body", WHITE, lib.box((-0.19, YT + 0.012, -BZ / 2 + 0.06), (0.04, 0.024, 0.04)))


def wings(m):
    """Two wings of two panels each, hinged along Z at the top edges of the +/-X faces, in the plane of the top face."""
    y = YT - PT / 2
    for sgn in (-1, 1):
        for k in range(2):
            xc = sgn * (BX / 2 + GAP + PW / 2 + k * (PW + GAP))
            c = V(xc, y, 0.0)
            for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), PL, PW, (10, 6), 0.003, ALU_D, cell_col=CELL, thick=PT, back_col=BACK, border=0.016, flush=True):
                m.add("panel", role, col, mesh)
            # the yellow edges round each panel
            e, yt = 0.012, PT / 2 + 0.003
            m.add("panel-edge", "body", GOLD, lib.merge([lib.box(c + V(0, yt, s_ * (PL / 2 - e / 2)), (PW, 0.002, e)) for s_ in (-1, 1)] +
                                                        [lib.box(c + V(s_ * (PW / 2 - e / 2), yt, 0), (e, 0.002, PL)) for s_ in (-1, 1)]))
            # orange string tabs across both ends and the middle of the cells
            tabs = [lib.box(c + V(0, PT / 2 + 0.006, dz), (PW - 0.05, 0.002, 0.008)) for dz in (-PL / 2 + 0.03, 0.0, PL / 2 - 0.03)]
            m.add("string-tabs", "body", TAB, lib.merge(tabs))
            # the back: gold squares, a white triangular hold-down fitting, the hinges
            yb = y - PT / 2 - 0.002
            m.add("back-squares", "body", GOLD, lib.merge([lib.box(c + V(dx, -PT / 2 - 0.002, dz), (0.05, 0.003, 0.05)) for dx, dz in ((-0.06, 0.12), (0.06, -0.1))]))
            tri = [c + V(-0.045, -PT / 2 - 0.006, 0.17 * (1 if k else -1)), c + V(0.045, -PT / 2 - 0.006, 0.17 * (1 if k else -1)),
                   c + V(0, -PT / 2 - 0.006, 0.17 * (1 if k else -1) + 0.07)]
            m.add("hdrm-fitting", "body", WHITE, lib.merge([lib.plate(tri, 0.008, (0, -1, 0)),
                                                            lib.frustum(c + V(0, -PT / 2, 0.17 * (1 if k else -1) + 0.02), c + V(0, -PT / 2 - 0.018, 0.17 * (1 if k else -1) + 0.02), 0.008, 0.008, 8)]))
            xh = sgn * (BX / 2 + GAP / 2 + k * (PW + GAP))
            m.add("hinges", "body", ALU_D, lib.merge([lib.rod((xh, y, dz - 0.04), (xh, y, dz + 0.04), 0.006, 6) for dz in (-0.18, 0.18)]))
        # the harness: a red cable from the body over the inner panel's back
        p0 = V(sgn * (BX / 2 + 0.004), YT - 0.05, -0.05)
        p1 = V(sgn * (BX / 2 + GAP + 0.06), yb - 0.004, -0.05)
        p2 = V(sgn * (BX / 2 + GAP + 0.24), yb - 0.004, -0.02)
        m.add("harness", "body", RED, lib.merge([lib.rod(p0, p1, 0.005, 5), lib.rod(p1, p2, 0.005, 5)]))
        # hold-down brackets on the side face where the folded wing is clamped at launch
        m.add("hdrm-body", "body", WHITE, lib.merge([lib.box((sgn * (BX / 2 + 0.008), -0.12, dz), (0.016, 0.04, 0.04)) for dz in (-0.17, 0.17)]))


def bottom_and_back(m):
    """Star tracker and S-band TMTC patch below (-Y), thrusters, GNSS, S-band and filling port on the back (-Z)."""
    yb = -BY / 2
    # star tracker: a box with a black baffle tilted away from the body
    st = V(0.12, yb - 0.035, 0.16)
    m.add("star-tracker", "body", ALU_D, lib.box(st, (0.07, 0.07, 0.07)))
    d = lib.unit(V(0.3, -1, 0.35))
    # the baffle's mouth is a black ring round the white lens in one plane (no cap under the lens)
    m.add("st-baffle", "body", BLACK, lib.merge([lib.frustum(st + d * 0.03, st + d * 0.1, 0.026, 0.036, 14, open_top=True),
                                                 lib.disc(st + d * 0.1, d, 0.036, 14, r_in=0.03)]))
    m.add("st-lens", "body", WHITE, lib.disc(st + d * 0.1, d, 0.03, 14))
    m.add("sband-tmtc", "body", WHITE, lib.box((-0.1, yb - 0.006, -0.05), (0.09, 0.012, 0.09)))
    m.add("sband-tmtc-feed", "body", GOLD, lib.box((-0.1, yb - 0.013, -0.05), (0.04, 0.006, 0.04)))
    zb = -BZ / 2
    noz = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * 0.15, sy * 0.15, zb)
            noz.append(lib.frustum(p, p + V(0, 0, -0.012), 0.024, 0.024, 12))
            noz.append(lib.frustum(p + V(0, 0, -0.012), p + V(0, 0, -0.03), 0.01, 0.018, 12))
    m.add("thrusters", "body", BLACK, lib.merge(noz))
    m.add("gnss", "body", WHITE, lib.merge([lib.frustum((0.03, -0.04, zb), (0.03, -0.04, zb - 0.014), 0.05, 0.045, 20),
                                             lib.box((-0.1, 0.03, zb - 0.006), (0.07, 0.07, 0.012))]))
    m.add("fill-port", "body", ALU_D, lib.merge([lib.frustum((0.1, 0.03, zb), (0.1, 0.03, zb - 0.03), 0.011, 0.011, 8),
                                                 lib.frustum((0.13, 0.03, zb), (0.13, 0.03, zb - 0.03), 0.011, 0.011, 8)]))
    m.add("back-gold", "body", GOLD, lib.box((-0.1, 0.03, zb - 0.013), (0.03, 0.03, 0.006)))


def build():
    m = Model("iride_hawk")
    body(m)
    earth_end(m)
    top_face(m)
    wings(m)
    bottom_and_back(m)
    return m
