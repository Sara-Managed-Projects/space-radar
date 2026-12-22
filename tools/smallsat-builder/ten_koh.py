"""TEN-KOH (smallsat batch, 22 Dec 2026): Kyushu Institute of Technology's low-Earth-orbit environment observation satellite (NORAD 43677, COSPAR
2018-084G, launched 29 Oct 2018 on H-IIA F40 with GOSAT-2; Kyutech, on the bus of Shin'en 2), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT TEN-KOH (written down before building, read off the flight-model photograph and the CAD views of the paper below):
  1. a 0.5 m black carbon-fibre polyhedron of hexagons and squares (a truncated octahedron standing on a hexagon), black bolted faces;
  2. twelve small gold circuit-board solar panels, one on each slanted face, each with a 2 x 3 block of black cells (one cell short);
  3. thin monopole whips with black sleeves sticking out of the corners, top and bottom;
  4. on the top hexagon the magnetometer box, the GNSS antenna and the material-samples board; under the bottom hexagon the gold separation
     ring; two gold Langmuir-probe balls on brackets on opposite sides; bright aluminium plates on some hexagons.
Pictures looked at (nothing traced, nothing shipped): Fig. 1 ('Ten-Koh satellite flight model configuration once in orbit': CAD render, flight
photograph on the separation stand, three dimensioned CAD views) and Fig. 6 (payload arrangement, external views with the monopoles, GNSS
antenna, magnetometer and DLP probes labelled) of I. Fajardo, A. A. Lidtke, et al. (Kyutech), 'Design, Implementation, and Operation of a
Small Satellite Mission to Explore the Space Weather Effects in LEO', Aerospace 2019, 6(10), 108 (MDPI, CC BY 4.0;
https://www.mdpi.com/2226-4310/6/10/108, read 22 Dec 2026).
Sizes (same paper): 500 x 500 x 500 mm launch envelope, 23.5 kg; Fig. 1(b): 491.78 and 495.97 mm across, 494.1 mm tall with the ring and the
top box, 450.47 and 442.27 mm across the top view; Fig. 6(d): the separation interface 309.42 mm across; 'twelve solar panels, each with
five triple-junction cells'. GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026): 22.3 kg, 0.5 m, 'Polyhedron', bus Shinen-2.
WHAT IS OURS: that the body is an exact truncated octahedron (edge 0.172 m gives 0.487 m between opposite squares and 0.42 m between the
hexagons, near the paper's figures); which faces carry the aluminium plates, the panel's place on each hexagon, the whips' count (four),
length (0.28 m) and exact corners, the probes' size, the top parts' sizes.
Metres, the app's axes: top hexagon (payloads) on +Z, separation ring on -Z.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "ten-koh"

CFRP = "#1D1F23"        # black carbon-fibre faces
EDGE = "#33363C"        # face rims
PCB = "#B8913A"         # gold circuit-board panels
CELL = "#1B2240"        # black triple-junction cells
ALU = "#C6CACE"         # aluminium plates, brackets, magnetometer box
GOLDR = "#C9A23A"       # separation ring, probe balls
GREEN = "#3F6A4C"       # material-samples board
WHITE = "#E2E3E0"       # GNSS antenna
ROD = "#B9BDC2"
DARK = "#0E0F12"        # whip sleeves

A = 0.172               # the truncated octahedron's edge (ours, from the paper's sizes)


def solid():
    """Vertices of a truncated octahedron of edge A, turned so a hexagon (the (1,1,1) face) is on +Z; and its faces as point lists."""
    k = A / math.sqrt(2)
    P = []
    for perm in ((0, 1, 2), (0, 2, 1), (1, 0, 2), (1, 2, 0), (2, 0, 1), (2, 1, 0)):
        for s1 in (-1, 1):
            for s2 in (-1, 1):
                v = [0.0, 0.0, 0.0]
                v[perm[1]] = s1 * 1.0
                v[perm[2]] = s2 * 2.0
                P.append(V(*v) * k)
    P = np.array(P)
    z = lib.unit(V(1, 1, 1))
    x = lib.unit(V(1, -1, 0))
    y = np.cross(z, x)
    R = np.vstack([x, y, z])          # rows: the new axes
    P = P @ R.T
    normals = [V(*n) for n in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1))]
    normals += [V(a, b, c) / math.sqrt(3) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]
    faces = []
    for n in normals:
        n = R @ n
        d = P @ n
        idx = np.where(d > d.max() - 1e-6)[0]
        pts = P[idx]
        c = pts.mean(axis=0)
        u, v = lib.frame(n)
        ang = np.arctan2((pts - c) @ v, (pts - c) @ u)
        faces.append((n, pts[np.argsort(ang)]))
    return P, faces


def fan(pts, out):
    P = np.array(pts)
    c = P.mean(axis=0)
    k = len(P)
    F = np.array([[k, i, (i + 1) % k] for i in range(k)], dtype=np.int64)
    if np.dot(np.cross(P[1] - P[0], P[2] - P[0]), out) < 0:
        F = F[:, ::-1]
    return np.vstack([P, c]), F


def panel(m, c, n, up, w, h):
    """A gold board 6 mm proud with a 2 x 3 block of cells (one place empty, as on the flight panels: five cells), flush."""
    v = lib.unit(up - np.dot(up, n) * n)
    u = np.cross(v, n)
    t = 0.006
    m.add("panel-board", "body", PCB, lib.box(c + n * (t / 2), (w, h, t), np.column_stack([u, v, n]), faces="xXyYz"))
    cells, rest = lib.tiled_face(c + n * t, u, v, w, h, (2, 3), 0.004, 0.008)
    # take the cell at the bottom right out (the five-cell panels): split the cell mesh's last tile back to the board
    Vc, Fc = cells
    tiles = len(Fc) // 2
    cen = np.array([Vc[Fc[2 * i]].mean(axis=0) for i in range(tiles)])
    s = (cen - c) @ u - (cen - c) @ v
    drop = int(np.argmax(s))
    keep = [i for i in range(tiles) if i != drop]
    Fk = np.vstack([Fc[2 * i:2 * i + 2] for i in keep])
    Fd = Fc[2 * drop:2 * drop + 2]
    m.add("cells", "solar-panel", CELL, (Vc, Fk))
    m.add("panel-board", "body", PCB, lib.merge([rest, (Vc, Fd)]))


def build():
    m = Model("ten-koh")
    P, faces = solid()
    shell, rims = [], []
    Z = V(0, 0, 1)
    hexes = [f for f in faces if len(f[1]) == 6 and abs(f[0][2]) < 0.99]
    for n, pts in faces:
        shell.append(fan(pts, n))
    m.add("shell", "body", CFRP, lib.merge(shell))
    # rims along every edge (the structure's edge frames), round rods 4 mm thick
    E = set()
    for n, pts in faces:
        for i in range(len(pts)):
            a, b = pts[i], pts[(i + 1) % len(pts)]
            key = tuple(sorted((tuple(np.round(a, 5)), tuple(np.round(b, 5)))))
            if key not in E:
                E.add(key)
                rims.append(lib.rod(a, b, 0.005, 4))
    m.add("rims", "body", EDGE, lib.merge(rims))
    # twelve panels: on the six squares (centred) and the six side hexagons (low on the face), plates above them on three hexagons
    plates = []
    for n, pts in faces:
        c = pts.mean(axis=0)
        if len(pts) == 4:
            up = Z if abs(n[2]) < 0.99 else V(0, 1, 0)
            panel(m, c, n, up, 0.14, 0.15)
        elif abs(n[2]) < 0.99:
            v = lib.unit(Z - np.dot(Z, n) * n)
            panel(m, c - v * 0.045, n, Z, 0.14, 0.15)        # the board low on the hexagon, as in the photograph
            if n[0] > -0.2:                                   # an aluminium plate above it on some hexagons
                plates.append(lib.box(c + v * 0.085 + n * 0.002, (0.09, 0.05, 0.004), np.column_stack([np.cross(v, n), v, n])))
    m.add("plates", "body", ALU, lib.merge(plates))
    top = [f for f in faces if f[0][2] > 0.99][0]
    zt = top[1][0][2]
    zb = -zt
    # top hexagon: magnetometer box on a bracket, GNSS patch, material-samples board
    m.add("mag-box", "body", ALU, lib.box((0.02, 0.07, zt + 0.022), (0.10, 0.055, 0.044)))
    m.add("gnss", "body", WHITE, lib.box((-0.08, -0.02, zt + 0.008), (0.045, 0.045, 0.016)))
    m.add("samples", "body", GREEN, lib.box((0.03, -0.06, zt + 0.006), (0.09, 0.06, 0.012)))
    # the separation ring under the bottom hexagon (309 mm across)
    m.add("sep-ring", "body", GOLDR, lib.merge([lib.frustum((0, 0, zb), (0, 0, zb - 0.035), 0.155, 0.155, 28, caps=False),
                                                lib.disc((0, 0, zb - 0.035), (0, 0, -1), 0.155, 28, r_in=0.13)]))
    # whips: from four corners, two upper, two lower, opposite
    R = np.linalg.norm(P, axis=1)
    up_ix = sorted(range(len(P)), key=lambda i: -P[i][2])
    upper = [i for i in up_ix if 0.03 < P[i][2] < 0.1]
    lower = [i for i in up_ix if -0.1 < P[i][2] < -0.03]
    pick = [upper[0], lower[-1]]
    a0 = math.atan2(P[upper[0]][1], P[upper[0]][0])
    def opposite(cands, ang):
        return max(cands, key=lambda i: abs(math.remainder(math.atan2(P[i][1], P[i][0]) - ang, 2 * math.pi)))
    pick.append(opposite(upper, a0))
    pick.append(opposite(lower, math.atan2(P[lower[-1]][1], P[lower[-1]][0])))
    sleeves, rods = [], []
    for i in pick:
        p = P[i]
        d = lib.unit(p + V(0, 0, 0.15 * np.sign(p[2])))
        sleeves.append(lib.rod(p - d * 0.01, p + d * 0.05, 0.006, 6))
        rods.append(lib.rod(p + d * 0.05, p + d * 0.30, 0.0025, 5))
    m.add("whip-sleeves", "body", DARK, lib.merge(sleeves))
    m.add("whips", "body", ROD, lib.merge(rods))
    # Langmuir probes: gold balls on aluminium brackets on two opposite side hexagons, at their upper corners
    br, balls = [], []
    sides = sorted(hexes, key=lambda f: math.atan2(f[0][1], f[0][0]))
    for n, pts in (sides[0], sides[3]):
        top_v = pts[np.argmax(pts[:, 2])]
        c = pts.mean(axis=0)
        q = c + (top_v - c) * 0.62
        br.append(lib.box(q + n * 0.003, (0.035, 0.035, 0.006), np.column_stack([lib.frame(n)[0], lib.frame(n)[1], n])))
        tip = q + n * 0.045
        br.append(lib.rod(q + n * 0.006, tip, 0.004, 6))
        balls.append(lib.sphere(tip + n * 0.01, 0.012, 6, 10))
    m.add("probe-brackets", "body", ALU, lib.merge(br))
    m.add("probes", "body", GOLDR, lib.merge(balls))
    return m
