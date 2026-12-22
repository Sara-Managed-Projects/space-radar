"""Meridian Space's First Customer Link (FCL; GCAT 'Meridian-1', 2026-227N, NORAD 100895; smallsat batch, 22 Dec 2026): Meridian's first
reflectarray communications satellite on a Kongsberg NanoAvionics MP42 microsatellite bus, launched 1 Oct 2026 on Transporter-18 (GCAT launch A11991),
on the part library of tools/stage-builder/lib.py. Not the Russian Meridian (site/models/meridian.glb): a different craft.

WHAT MAKES IT FCL (written down before building, read off Meridian's / NanoAvionics' flight-unit photograph):
  1. a squat MP42 bus box in bare aluminium whose broad side face carries a pink-violet cell panel cut to a pentagon, its point toward the antenna end,
     with the round hold-down/release mechanism of the solar wing at that point;
  2. a single wing of two near-square panels (dark carbon-fibre backs with aluminium edge frames, bronze hinges, a hold-down cup and a ring hole on
     the backs) hinged on that face's far edge and unfolding in the plane of the face, away from the antenna end;
  3. at the antenna end the payload: two hexagonal reflectarray panels (white faces, black border, gold-taped aluminium edges) meeting at a corner in a
     shallow V, each with its feed block held out in front on tan composite struts;
  4. two silver star-tracker barrels splayed out at the antenna end's corners, and an open payload bay of boxes and harness between bus and reflectarrays.
References, looked at only (nothing traced, nothing shipped; all rights reserved by their owners, none under a free licence):
  - 'Meridian Space's First Customer Link satellite ahead of launch' (credit Meridian Space), satellitetoday.com, 16 Nov 2026,
    https://www.satellitetoday.com/wp-content/uploads/2026/09/Meridian-FCL.jpeg ; the same photograph credited Kongsberg NanoAvionics on satnews.com,
    5 Oct 2026 (FCL-Satellite.-Credits-Kongsberg-NanoAvionics.jpg): every feature above.
  - satnews.com's second picture 'FCL Satellite in Space, credits Meridian Space' is a stock MP42-style render (EXIF copyright Mihai Andritoiu, 2016)
    whose payload does not match the flight unit: NOT used for shape.
Sizes: GCAT (J. McDowell, satcat100k.tsv, read 2026-12-22): 150 kg?, length 0.2, diameter 2.0?, span 4.0?, 'Disk + 2 pan', maker MERID, bus 'MeridianS'.
GCAT's numbers do not fit the flight photograph (they look like a flat-satellite guess); the photograph wins. Bus: Kongsberg NanoAvionics MP42
(satnews.com 5 Oct 2026); MP42 payload envelope 625 x 460 x 370 mm (NanoAvionics / satsearch.co). Our sizes are read off the photograph against a
0.56 m bus height: bus 0.56 (X) x 0.45 (Y) x 0.45 (Z), panels 0.58 x 0.43 m each, hexagons 0.42 m corner to corner, feeds 0.3 m out.
WHAT IS OURS: the bus depth (only one side face is seen), the faces not seen (the +Y face's radiator, the -Z face's separation ring), the cell side of the
wing (seen only from the back: dark-blue cells, ours), the V angle of the reflectarrays (18 deg), the feeds' exact place and strut count, the payload
bay's boxes, the star trackers' flight look (the photograph has red remove-before-flight caps; we draw black apertures), and whether a second wing sits on
the far face (not seen; we draw the one wing the photograph shows, which matches GCAT's '2 pan').
Metres, the app's axes: reflectarrays (Earth end) on +Z, the pink face on -Y, the wing in its plane trailing toward -Z, wing cells facing +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "meridian-fcl"

ALU = "#C9CDD2"       # bare aluminium bus, frames, feed blocks
PINK = "#B184A6"      # the side cell panel as photographed (pink-violet)
CFRP = "#2C2D32"      # wing panel backs
CELL = "#1B2238"      # wing cells (ours)
WHITE = "#ECEAE3"     # reflectarray faces
BLACK = "#16171B"     # reflectarray borders, lenses
GOLD = "#C9A13B"      # Kapton tape on the reflectarray edges, connectors
TAN = "#C8B590"       # composite struts, hinges
GREY = "#8E949B"      # payload bay boxes

BX, BY = 0.56, 0.45   # bus along X and Y
Z0, Z1 = -0.25, 0.20  # bus box along Z (wing end, antenna end)
PW, PL = 0.58, 0.43   # one wing panel: along X, along Z
R = 0.21              # reflectarray circumradius
TILT = math.radians(18)
ZA = 0.43             # the V's apex


def hexagon(c, a, b, r):
    """Six corners round c in the plane (a, b), a corner along a."""
    return [c + r * (math.cos(k * math.pi / 3) * a + math.sin(k * math.pi / 3) * b) for k in range(6)]


def fan(pts, n):
    """A convex polygon as a triangle fan, facing n."""
    P = np.array(pts)
    F = [[0, i, i + 1] for i in range(1, len(pts) - 1)]
    F = np.array(F, dtype=np.int64)
    if np.dot(np.cross(P[1] - P[0], P[2] - P[0]), n) < 0:
        F = F[:, ::-1]
    return P, F


def ring(outer, inner, n):
    """The band between two polygons with the same number of corners, facing n."""
    k = len(outer)
    P = np.array(list(outer) + list(inner))
    F = []
    for i in range(k):
        j = (i + 1) % k
        F += [[i, j, k + j], [i, k + j, k + i]]
    F = np.array(F, dtype=np.int64)
    if np.dot(np.cross(P[1] - P[0], P[k + 1] - P[0]), n) < 0:
        F = F[:, ::-1]
    return P, F


def slab_sides(front, back):
    """The side walls between two outlines (no caps)."""
    k = len(front)
    P = np.array(list(front) + list(back))
    c = P.mean(axis=0)
    F = []
    for i in range(k):
        j = (i + 1) % k
        tri = [i, j, k + j]
        m = (P[i] + P[j] + P[k + j]) / 3
        if np.dot(np.cross(P[j] - P[i], P[k + j] - P[i]), m - c) < 0:
            F += [[i, k + j, j], [i, k + i, k + j]]
        else:
            F += [tri, [i, k + j, k + i]]
    return P, np.array(F, dtype=np.int64)


def bus(m):
    y = -BY / 2
    zc = (Z0 + Z1) / 2
    # the box without its -Y face (the pink panel and two aluminium corners make that face)
    m.add("bus", "body", ALU, lib.box((0, 0, zc), (BX, BY, Z1 - Z0), faces="xXYzZ"))
    # the -Y face: a pentagon of cells pointing +Z; aluminium triangles fill the corners beside its point
    xp, zs, zp = BX / 2 - 0.02, Z1 - 0.12, Z1 - 0.02
    pent = [V(-xp, y - 0.006, Z0 + 0.02), V(xp, y - 0.006, Z0 + 0.02), V(xp, y - 0.006, zs), V(0, y - 0.006, zp), V(-xp, y - 0.006, zs)]
    m.add("side-cells", "solar-panel", PINK, fan(pent, (0, -1, 0)))
    fill = [fan([V(-BX / 2, y, Z0), V(BX / 2, y, Z0), V(BX / 2, y, Z0 + 0.02), V(-BX / 2, y, Z0 + 0.02)], (0, -1, 0)),
            fan([V(BX / 2, y, Z0 + 0.02), V(BX / 2, y, Z1), V(xp, y, Z1), V(xp, y, Z0 + 0.02)], (0, -1, 0)),
            fan([V(-xp, y, Z0 + 0.02), V(-xp, y, Z1), V(-BX / 2, y, Z1), V(-BX / 2, y, Z0 + 0.02)], (0, -1, 0)),
            fan([V(xp, y, zs), V(xp, y, Z1), V(0, y, Z1), V(0, y, zp)], (0, -1, 0)),
            fan([V(-xp, y, zs), V(0, y, zp), V(0, y, Z1), V(-xp, y, Z1)], (0, -1, 0))]
    # the cell panel's back fills the 6 mm between it and the face: its rim as side walls
    back = [p + V(0, 0.006, 0) for p in pent]
    m.add("side-frame", "body", ALU, lib.merge(fill + [slab_sides(pent, back)]))
    # the wing's hold-down/release mechanism at the pentagon's point, and a few bolt heads standing 5 mm proud
    hd = V(0, y - 0.006, zs - 0.01)
    m.add("hdrm", "body", ALU, lib.merge([lib.frustum(hd, hd + V(0, -0.03, 0), 0.045, 0.04, 12),
                                          lib.frustum(hd + V(0, -0.03, 0), hd + V(0, -0.045, 0), 0.02, 0.02, 8)]))
    bolts = [lib.disc((x, y - 0.011, z), (0, -1, 0), 0.006, 5) for x in (-0.2, -0.1, 0.1, 0.2) for z in (-0.17, -0.05, 0.05)]
    m.add("bolts", "body", ALU, lib.merge(bolts))
    # +Y face (not seen): a white radiator 6 mm proud (ours)
    m.add("radiator", "body", WHITE, lib.box((0, BY / 2 + 0.006, zc), (0.40, 0.012, 0.32), faces="xXYzZ"))
    # -Z end (not seen): a separation ring (ours), clear of the wing's plane
    m.add("sep-ring", "body", GREY, lib.frustum((0, 0.03, Z0), (0, 0.03, Z0 - 0.035), 0.16, 0.16, 20, caps=False))
    m.add("sep-plate", "body", GREY, lib.disc((0, 0.03, Z0 - 0.035), (0, 0, -1), 0.16, 20))


def wing(m):
    """The one wing: two panels in the -Y face's plane, unfolding toward -Z; cells face +Y, the carbon backs -Y."""
    y = -BY / 2 - 0.03
    t = 0.022
    for k in range(2):
        zc = Z0 - 0.02 - PL / 2 - k * (PL + 0.02)
        c = V(0, y, zc)
        for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), PL, PW, (5, 7), 0.006, ALU, cell_col=CELL, thick=t,
                                              back_col=CFRP, border=0.025, flush=True):
            m.add("wing", role, col, mesh)
        # aluminium edge frame round the back (stands 4 mm proud of the carbon back, outside its area)
        yb = y - t / 2
        fr = [lib.box((0, yb - 0.004, zc + s * (PL / 2 - 0.008)), (PW, 0.008, 0.016)) for s in (-1, 1)]
        fr += [lib.box((s * (PW / 2 - 0.008), yb - 0.004, zc), (0.016, 0.008, PL - 0.032)) for s in (-1, 1)]
        m.add("wing-frame", "body", ALU, lib.merge(fr))
        # hold-down cup (outer panel) or ring hole (inner panel) on the back
        if k == 1:
            m.add("hd-cup", "body", WHITE, lib.frustum((0, yb, zc), (0, yb - 0.012, zc), 0.045, 0.04, 14))
        else:
            m.add("hd-ring", "body", ALU, lib.disc((0, yb - 0.005, zc), (0, -1, 0), 0.04, 14, r_in=0.025))
        # bronze hinges on the panel's +Z edge
        ze = zc + PL / 2 + 0.01
        m.add("hinges", "body", TAN, lib.merge([lib.box((x, y, ze), (0.06, 0.03, 0.03)) for x in (-0.19, 0.19)]))


def payload(m):
    """The open payload bay, the two hexagonal reflectarrays in a V, their feeds on struts, two star trackers."""
    # bay: a smaller box and a few boxes and harness bundles
    m.add("bay", "body", GREY, lib.box((0, 0, Z1 + 0.05), (0.40, 0.34, 0.10), faces="xXyYZ"))
    m.add("bay-boxes", "body", ALU, lib.merge([lib.box((0.12, -0.12, Z1 + 0.05), (0.10, 0.08, 0.08)),
                                               lib.box((-0.12, -0.12, Z1 + 0.045), (0.08, 0.08, 0.07)),
                                               lib.frustum((0, -0.17, Z1 + 0.02), (0, -0.17, Z1 + 0.09), 0.025, 0.025, 8)]))
    m.add("bay-harness", "body", WHITE, lib.merge([lib.rod(V(x, -0.172, Z1 + 0.01), V(x * 0.6, -0.172, Z1 + 0.09), 0.006, 5) for x in (-0.15, 0.08, 0.17)]))
    b = V(0, 1, 0)
    faces_w, faces_b, backs, sides, feeds, conns, struts = [], [], [], [], [], [], []
    for s in (1, -1):
        a = V(s * math.cos(TILT), 0, -math.sin(TILT))          # in-plane, toward the outer corner
        n = V(s * math.sin(TILT), 0, math.cos(TILT))           # the face's normal
        c = V(0, 0, ZA) + a * R
        outer = hexagon(c, a, b, R)
        inner = hexagon(c, a, b, R * 0.9)
        faces_w.append(fan(inner, n))
        faces_b.append(ring(outer, inner, n))
        rear = [p - n * 0.006 for p in outer]
        back = [p - n * 0.035 for p in outer]
        sides.append(slab_sides(rear, back))                     # gold-taped edge, starting 6 mm behind the face
        sides.append(slab_sides(outer, rear))
        backs.append(fan(back, -n))
        # feed block out in front, a little outboard of the centre
        f = c + n * 0.30 + a * 0.10
        feeds.append(lib.box(f, (0.12, 0.12, 0.08), R=np.column_stack([a, b, n])))
        conns.append(lib.frustum(f - a * 0.055, f - a * 0.09, 0.018, 0.018, 8))
        for p in (c + a * R * 0.95, c - a * R * 0.55 + b * R * 0.5, c - a * R * 0.55 - b * R * 0.5):
            struts.append(lib.rod(p + n * 0.002, f - n * 0.03, 0.009, 5))
        # mounts from the bay to the hexagon's back
        struts.append(lib.rod(V(s * 0.17, 0, Z1 + 0.10), c - n * 0.03, 0.012, 6))
    m.add("ra-face", "body", WHITE, lib.merge(faces_w))
    m.add("ra-border", "body", BLACK, lib.merge(faces_b))
    m.add("ra-edge", "body", GOLD, lib.merge(sides))
    m.add("ra-back", "body", ALU, lib.merge(backs))
    m.add("feeds", "body", ALU, lib.merge(feeds))
    m.add("feed-conn", "body", GOLD, lib.merge(conns))
    m.add("struts", "body", TAN, lib.merge(struts))
    m.add("apex-block", "body", ALU, lib.box((0, 0, ZA - 0.03), (0.05, 0.10, 0.05)))
    # two star trackers splayed out from the antenna end's corners
    trk, lens = [], []
    for s in (1, -1):
        base = V(s * (BX / 2 - 0.05), -BY / 2 + 0.07, Z1 - 0.02)
        d = lib.unit(V(s * 0.65, -0.35, 0.55))
        trk.append(lib.box(base, (0.07, 0.07, 0.06)))
        trk.append(lib.frustum(base + d * 0.03, base + d * 0.13, 0.035, 0.042, 12, open_top=True))
        lens.append(lib.disc(base + d * 0.12, d, 0.036, 12))
    m.add("trackers", "body", ALU, lib.merge(trk))
    m.add("tracker-lens", "body", BLACK, lib.merge(lens))


def build():
    m = Model("meridian_fcl")
    bus(m)
    wing(m)
    payload(m)
    return m
