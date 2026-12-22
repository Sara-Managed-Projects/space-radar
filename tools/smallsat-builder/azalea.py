"""Azalea Cluster 1 (smallsat batch, 22 Dec 2026): BAE Systems' three RF-sensing microsatellites AC1-001, AC1-002 and AC1-003 (GCAT 2025-276Z,
2025-276CG, 2025-276CH; NORAD 66689, 66744, 66745), designed and built by BAE Systems' In-Space Missions on its P10 bus and launched on
Transporter-15 (28 Nov 2025), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT AZALEA (written down before building, read off BAE Systems' four renders of the cluster):
  1. a truncated square pyramid: a wide square base (the Earth face) narrowing to a small square top, the four sloping faces outlined by
     bright silver edge rails and standing on a dark base flange whose rim is pierced by a row of round holes;
  2. body-mounted cells on three of the sloping faces: near-black cells grouped in small modules (three across, two up) with gold
     interconnects, four modules in the bottom row and fewer up the narrowing face; the fourth face a bare silver radiator with a few boxes;
  3. on the small top face a large gold launch-adapter ring (wider than the top face) with a raised rim ringed by about twenty small silver
     clamp blocks, and inside it a 2 x 2 block of square silver finned units; a short post with a small box at the ring's edge;
  4. two small silver tabs sticking out of one base corner.
References, looked at only (BAE Systems, all rights reserved; nothing traced, nothing shipped): the render 'Azalea satellite cluster travelling
through space above Earth' (baesystems.com dam jcr:505c6c49...) in the article 'British designed satellites successfully launched in space'
(baesystems.com, read 22 Dec 2026), the 'Azalea satellite cluster' render (jcr:65dba03c...), the 'Azalea infographic' (jcr:e105fd9d...) and the
'Azalea radio frequency mapping capability' banner (jcr:0d45b0eb...) on the Azalea product page (baesystems.com/en/product/azalea). No
photograph of the flight craft was found; the renders are the maker's own, of these satellites, and agree with GCAT's 'Trunc pyramid'.
Sizes: GCAT (J. McDowell, satcat.tsv read 22 Dec 2026): 140 kg, length, diameter and span 0.9 m, shape 'Trunc pyramid', bus P10, maker INSBAE;
BAE's launch article: 'around 150 kilograms'. The base is GCAT's 0.9 m; the top face (0.42 of the base), the slope (face slant about 0.6 of the base
edge) and the ring (0.52 of the base) are ratios measured off the renders.
WHAT IS OURS: the height (0.48 m frustum + flange + spacer + ring + top units = 0.71 m, from the render ratios; GCAT's 0.9 m length reads
as a round envelope figure), the Earth face (never shown in any render: drawn as a dark plate with four white patch antennas and a sensor box for the
wideband RF payload), which side face is the radiator (the renders show one bare silver face; we put it on -Y, the back face is never seen),
the cell and module counts, the clamp-block count, the finned units' fin count, the post, the tabs, the hole count.
Metres, the app's axes: wide base (Earth face) on +Z, ring at -Z; cells on +X, -X and +Y (body-mounted, so they face out of their slopes).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "bae-azalea"

BODY = "#2E3238"        # dark grey sloping faces and the cell substrate
FLANGE = "#24272C"      # base flange
SILVER = "#BCC0C6"      # edge rails, clamp blocks, tabs
RAD = "#C9CDD2"         # the silver radiator face
CELL = "#161B26"        # near-black cells
GOLD = "#C99B45"        # the adapter ring, interconnects
GOLD_D = "#9A7632"      # the ring's rim
FIN = "#8C929A"         # finned units' grooves
BLACK = "#0E1013"       # holes, sensor windows
WHITE = "#E2E4E6"       # patch antennas

B = 0.45                # half the base edge (GCAT 0.9 m)
T = 0.19                # half the top edge
H = 0.48                # frustum height
FL = 0.045              # base flange thickness
Z_TOP = -H / 2          # top face plane (the ring side)
Z_BASE = H / 2          # base plane (the flange starts here)
RING_R, RING_H = 0.235, 0.035


def corner(sx, sy, z):
    """A corner of the frustum at height z (base +H/2 .. top -H/2)."""
    t = (H / 2 - z) / H
    w = B + (T - B) * t
    return V(sx * w, sy * w, z)


def face_frame(k):
    """Face k (0:+X 1:+Y 2:-X 3:-Y): centre of its base edge, across-unit u, up-slope unit v (u x v outward), slant length L."""
    a = k * math.pi / 2
    n0 = V(round(math.cos(a)), round(math.sin(a)), 0)
    across = V(-n0[1], n0[0], 0)
    base_mid = n0 * B + V(0, 0, Z_BASE)
    top_mid = n0 * T + V(0, 0, Z_TOP)
    v = lib.unit(top_mid - base_mid)
    u = across
    if np.dot(np.cross(u, v), n0) < 0:
        u = -u
    return base_mid, u, v, float(np.linalg.norm(top_mid - base_mid))


def body(m):
    """The frustum as its own faces (each face one colour, nothing laid on anything): three dark cell faces, the silver radiator face, the top."""
    faces = {BODY: [], RAD: []}
    for k in range(4):
        a = k * math.pi / 2
        n0 = V(round(math.cos(a)), round(math.sin(a)), 0)
        t0 = V(-n0[1], n0[0], 0)
        zb = Z_BASE + 0.005          # 5 mm into the flange: the base cap is hidden inside it
        p = [n0 * B + t0 * B + V(0, 0, zb), n0 * B - t0 * B + V(0, 0, zb), n0 * T - t0 * T + V(0, 0, Z_TOP), n0 * T + t0 * T + V(0, 0, Z_TOP)]
        out = n0 - V(0, 0, 0.4)
        faces[RAD if k == 3 else BODY].append(lib.quad(p[0], p[1], p[2], p[3], 1, 1, outward=out))
    faces[BODY].append(lib.grid((0, 0, Z_TOP), (0, 1, 0), (1, 0, 0), 2 * T, 2 * T))
    for col, parts in faces.items():
        m.add("body-" + col, "body", col, lib.merge(parts))
    # the silver edge rails along the four sloping edges and round the top
    rails = []
    for sx, sy in ((1, 1), (1, -1), (-1, 1), (-1, -1)):
        rails.append(lib.rod(corner(sx, sy, Z_BASE), corner(sx, sy, Z_TOP), 0.013, 6))
    for k in range(4):
        a = k * math.pi / 2
        n0 = V(round(math.cos(a)), round(math.sin(a)), 0)
        t0 = V(-n0[1], n0[0], 0)
        rails.append(lib.rod(n0 * T + t0 * (T + 0.012) + V(0, 0, Z_TOP), n0 * T - t0 * (T + 0.012) + V(0, 0, Z_TOP), 0.01, 6))
    m.add("rails", "body", SILVER, lib.merge(rails))


def flange(m):
    """The dark base flange, its rim of round holes, the corner tabs, and the Earth face (ours: no render shows it)."""
    zc = Z_BASE + FL / 2
    m.add("flange", "body", FLANGE, lib.box((0, 0, zc), (2 * B + 0.02, 2 * B + 0.02, FL), faces="xXyYz"))
    # the Earth face: its own surface cut into the plate and the patch antennas (flush, no plate on plate)
    zf = Z_BASE + FL
    cells, rest = lib.tiled_face((0, 0, zf), (1, 0, 0), (0, 1, 0), 2 * B + 0.02, 2 * B + 0.02, (2, 2), 0.32, border=0.16)
    m.add("earth-face", "body", FLANGE, rest)
    m.add("patches", "body", WHITE, cells)
    m.add("rf-box", "body", BODY, lib.box((0, 0, zf + 0.02), (0.16, 0.16, 0.04), faces="xXyY"))
    win, frame = lib.tiled_face((0, 0, zf + 0.04), (1, 0, 0), (0, 1, 0), 0.16, 0.16, (1, 1), 0.03)
    m.add("rf-window", "body", BLACK, win)
    m.add("rf-frame", "body", BODY, frame)
    holes = []
    for k in range(4):
        a = k * math.pi / 2
        n0 = V(round(math.cos(a)), round(math.sin(a)), 0)
        t0 = V(-n0[1], n0[0], 0)
        for i in range(9):
            s = -0.4 + 0.1 * i
            holes.append(lib.disc(n0 * (B + 0.014) + t0 * (s * 2 * B) + V(0, 0, zc), n0, 0.011, 8))
    m.add("holes", "body", BLACK, lib.merge(holes))
    # two silver tabs out of the (-X, -Y) base corner, along its edge
    d = lib.unit(V(-1, -1, 0))
    tabs = []
    for off in (-0.05, 0.05):
        c = corner(-1, -1, Z_BASE) + d * 0.04 + V(0, 0, FL / 2) + lib.unit(V(1, -1, 0)) * off
        R = np.column_stack([d, lib.unit(V(1, -1, 0)), V(0, 0, 1)])
        tabs.append(lib.box(c, (0.09, 0.035, 0.012), R))
    m.add("tabs", "body", SILVER, lib.merge(tabs))


def cells(m):
    """Cell modules (3 across x 2 up), rows narrowing up the slope, on +X, +Y and -X; gold interconnects between modules."""
    MW, MH, GAPM = 0.155, 0.15, 0.018
    gold = []
    for k in (0, 1, 2):
        base_mid, u, v, L = face_frame(k)
        n = np.cross(u, v)
        s = 0.04
        for row in range(3):
            s_top = s + MH
            half_w = B + (T - B) * (s_top / L) - 0.02       # the face's half width at the row's top edge, less the rail
            count = int((2 * half_w + GAPM) // (MW + GAPM))
            span = count * MW + (count - 1) * GAPM
            for i in range(count):
                x = -span / 2 + MW / 2 + i * (MW + GAPM)
                c = base_mid + u * x + v * (s + MH / 2) + n * 0.003      # board 16 mm thick: back 5 mm inside the face, cells 11 mm out
                for role, col, mesh in lib.cell_panel(c, u, v, MW, MH, (3, 3), 0.006, BODY, cell_col=CELL, thick=0.016, border=0.0, flush=True):
                    m.add("cells", role, col, mesh)
                if i < count - 1:
                    gold.append(lib.box(c + u * (MW / 2 + GAPM / 2) + n * 0.005, (GAPM - 0.008, 0.03, 0.02), np.column_stack([u, v, n])))
            # a gold harness bar under each row
            gold.append(lib.box(base_mid + v * (s - 0.012) + n * 0.002, (span * 0.8, 0.008, 0.012), np.column_stack([u, v, n])))
            s += MH + GAPM
    m.add("interconnects", "body", GOLD, lib.merge(gold))


def radiator(m):
    """The bare silver -Y face: a few small dark boxes and a silver rib (as the renders show)."""
    base_mid, u, v, L = face_frame(3)
    n = np.cross(u, v)
    R = np.column_stack([u, v, n])
    boxes = [lib.box(base_mid + u * x + v * s + n * 0.006, (0.06, 0.04, 0.02), R) for x, s in ((-0.2, 0.12), (0.2, 0.12), (0.0, 0.32), (-0.1, 0.48), (0.1, 0.48))]
    m.add("rad-boxes", "body", BODY, lib.merge(boxes))


def ring(m):
    """The gold launch-adapter ring on the top face, its raised rim and clamp blocks; the 2 x 2 finned units; the post."""
    # the ring stands on a short dark spacer (a dark recess shows under it in the renders)
    m.add("spacer", "body", FLANGE, lib.frustum((0, 0, Z_TOP + 0.01), (0, 0, Z_TOP - 0.03), 0.165, 0.165, 24, caps=False))
    z0 = Z_TOP - 0.025                    # the ring's foot (5 mm over the spacer's top)
    z1 = z0 - RING_H                      # the ring's top plane
    m.add("ring", "body", GOLD, lib.frustum((0, 0, z0), (0, 0, z1), RING_R, RING_R, 40))
    m.add("rim", "body", GOLD_D, lib.torus((0, 0, z1 - 0.004), (0, 0, -1), RING_R - 0.014, 0.012, 32, 4))
    blocks = []
    for i in range(20):
        a = 2 * math.pi * (i + 0.5) / 20
        d = V(math.cos(a), math.sin(a), 0)
        t = V(-d[1], d[0], 0)
        blocks.append(lib.box(d * (RING_R + 0.004) + V(0, 0, z1 + 0.004), (0.028, 0.03, 0.036), np.column_stack([d, t, V(0, 0, 1)])))
    m.add("clamps", "body", SILVER, lib.merge(blocks))
    # 2 x 2 square finned units: sides silver, tops cut into fins and grooves (one surface)
    S, HU, G = 0.115, 0.05, 0.012
    sides, fins, grooves = [], [], []
    for sx in (-1, 1):
        for sy in (-1, 1):
            c = V(sx * (S + G) / 2, sy * (S + G) / 2, z1 + 0.005 - HU / 2)
            sides.append(lib.box(c, (S, S, HU), faces="xXyYZ"))
            f, g = lib.tiled_face(c - V(0, 0, HU / 2), (0, 1, 0), (1, 0, 0), S, S, (1, 6), 0.007, border=0.006)
            fins.append(f)
            grooves.append(g)
    m.add("units", "body", SILVER, lib.merge(sides + fins))
    m.add("unit-grooves", "body", FIN, lib.merge(grooves))
    # a short post with a small box at the ring's +Y edge (a GNSS antenna or sensor head)
    p = V(0.0, RING_R - 0.05, z1 + 0.004)
    m.add("post", "body", SILVER, lib.rod(p, p + V(0, 0, -0.06), 0.008, 6))
    m.add("post-head", "body", BODY, lib.box(p + V(0, 0, -0.072), (0.04, 0.03, 0.024)))


def build():
    m = Model("bae-azalea")
    body(m)
    flange(m)
    cells(m)
    radiator(m)
    ring(m)
    return m
