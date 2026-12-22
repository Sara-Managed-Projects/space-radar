"""EOS SAT-1 (EOS Agrisat-1; smallsat batch, 22 Dec 2026): EOS Data Analytics' first agricultural Earth-observation satellite, built by
Dragonfly Aerospace (Stellenbosch, South Africa) on its uDragonfly bus with the twin DragonEye camera (NORAD 55053, 2023-001AW, launched
3 Jan 2023 on SpaceX Transporter-6), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT EOS SAT-1 (written down before building, and read off the flight-unit photographs and the operator's renders):
  1. a long prism-shaped body lying along its camera axis, its upper long edges cut away in broad chamfers (GCAT calls it a
     pentagonal cylinder), most of it in crinkled gold foil, on a wide pale base plate;
  2. on the Earth end two big round DragonEye apertures side by side, each a short barrel with a dark lens (red covers on the ground);
  3. body-mounted cell grids on two long faces (the renders' top and side), a white radiator panel on another;
  4. small parts: a star tracker's baffle near the Earth end, thruster/feet nubs round the base.
Pictures, looked at only (EOS Data Analytics and Dragonfly Aerospace, all rights reserved; nothing traced, nothing shipped):
  - 'Engineers are preparing the EOS SAT-1 satellite ... for launch' (eos.com/wp-content/uploads/2023/01/...jpg) and Dragonfly's
    'EOS SAT-1 leaves Dragonfly Aerospace facility' (dragonflyaerospace.com/wp-content/uploads/2022/10/press-release-1.png): the flight
    unit on its lifting frame, end-on to the cameras: the long gold body, chamfers, cameras, base plate, radiator.
  - 'features-of-the-EOS-SAT-1.jpg', 'eos-sat-1-launched-into-orbit-main-eng.jpg', 'EOSSAT.jpg', 'EOS-SAT-1-components.jpg'
    (eos.com blog, Jan 2023 and 2021): the renders: cell grids on two faces, twin barrels, gold edge frames.
Sizes: 178 kg, uDragonfly bus, 140 W orbit-average power, DragonEye 1.4 m pan / 2.8 m multispectral: EOS 'EOS SAT-1 Satellite' figure
(eos.com/wp-content/uploads/2022/12/features-of-the-EOS-SAT-1.jpg, read 22 Dec 2026). GCAT satcat.tsv row S55053 (read 22 Dec 2026): 178 kg,
0.5 x 0.5 m, span 0.5 m, 'Pent cyl + 2 pan', maker DRFLY, bus EOS-SAT.
WHAT IS OURS: the length. GCAT's 0.5 m cube does not match the flight photographs, where the body is about twice as long as its end face is
high (the people beside it give the scale), so we draw 0.95 m long on a 0.56 x 0.50 m end face; the chamfers' size; the barrels' size
(0.18 m apertures, from the end-face proportions); which long faces carry the cells (the renders show two adjoining ones); the radiator,
star tracker and nubs. GCAT's '2 pan' is read as the two body-mounted cell faces (its 0.5 m span rules out deployed wings).
Metres, the app's axes: the camera axis is Z with the apertures on the Earth end (+Z); cells face +Y (the top flat) and +X; the base plate
is -Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "eos-sat-1"
KIND = "built-from-dimensions"

GOLD = "#C89A3A"      # foil
GOLD_D = "#9A7428"    # edge frames
BASE = "#B8B2A2"      # the pale base plate
CELL = "#191E2C"
FRAME = "#2E3138"
WHITE = "#E4E5E2"     # radiator
DARK = "#16171B"      # lenses, baffle inside
ALU = "#A7ACB3"

LZ = 0.95             # length along the camera axis
WX = 0.56             # width
HY = 0.50             # height (base -Y to top +Y)
CH = 0.13             # chamfer size at the two upper long edges


def section():
    """The end-face outline in (x, y), counter-clockwise: base, right side, right chamfer, top, left chamfer, left side."""
    x, y0, y1 = WX / 2, -HY / 2, HY / 2
    return [(-x, y0), (x, y0), (x, y1 - CH), (x - CH, y1), (-x + CH, y1), (-x, y1 - CH)]


def faces():
    """Each long face: (centre (x, y), outward normal (x, y), width along the outline, label)."""
    pts = section()
    out = []
    names = ["base", "side+x", "chamfer+x", "top", "chamfer-x", "side-x"]
    for k in range(len(pts)):
        a, b = np.array(pts[k]), np.array(pts[(k + 1) % len(pts)])
        t = b - a
        w = float(np.linalg.norm(t))
        t = t / w
        n = np.array([t[1], -t[0]])
        out.append(((a + b) / 2, n, t, w, names[k]))
    return out


def body(m):
    cells_done = 0
    foil, frames = [], []
    for (c2, n2, t2, w, name) in faces():
        c = V(c2[0], c2[1], 0.0)
        n = V(n2[0], n2[1], 0.0)
        u = V(t2[0], t2[1], 0.0)
        v = V(0, 0, 1)
        if np.dot(np.cross(u, v), n) < 0:
            u = -u
        if name in ("top", "side+x"):
            cells_m, gaps_m = lib.tiled_face(c, u, v, w, LZ, (4 if name == "top" else 5, 12), 0.008, border=0.03)
            m.add("cells", "solar-panel", CELL, cells_m)
            m.add("cell-frame", "body", FRAME, gaps_m)
        elif name == "base":
            m.add("base", "body", BASE, lib.grid(c, u, v, w, LZ))
        elif name == "side-x":
            # foil with a white radiator window cut into it (the window is its own part of the face, flush)
            rz0, rz1 = -0.30, 0.15
            ry = 0.22
            parts = [lib.grid(c + v * ((-LZ / 2 + rz0) / 2), u, v, w, rz0 + LZ / 2, 3, 5, crinkle=0.006, seed=5),
                     lib.grid(c + v * ((rz1 + LZ / 2) / 2), u, v, w, LZ / 2 - rz1, 3, 5, crinkle=0.006, seed=6)]
            side = (w - ry) / 2
            for s in (-1, 1):
                parts.append(lib.grid(c + u * s * (ry / 2 + side / 2) + v * ((rz0 + rz1) / 2), u, v, side, rz1 - rz0, 1, 3, crinkle=0.004, seed=7 + s))
            m.add("foil", "foil", GOLD, lib.merge(parts))
            m.add("radiator", "body", WHITE, lib.grid(c + v * ((rz0 + rz1) / 2), u, v, ry, rz1 - rz0))
        else:
            foil.append(lib.grid(c, u, v, w, LZ, 3, 10, crinkle=0.006, seed=hash(name) % 97))
    m.add("foil", "foil", GOLD, lib.merge(foil))
    # the end faces: +Z (Earth, cameras) in foil, -Z a plain dark-gold panel
    pts = section()
    for z, nz, col, role in ((LZ / 2, 1, GOLD, "foil"), (-LZ / 2, -1, GOLD_D, "body")):
        P = np.array([V(x, y, z) for x, y in pts] + [V(0, 0, z)])
        k = len(pts)
        F = [[k, i, (i + 1) % k] if nz > 0 else [k, (i + 1) % k, i] for i in range(k)]
        m.add("end", role, col, (P, np.array(F, dtype=np.int64)))
    # the base plate: wider than the body, under it (its top 6 mm below the body's base face)
    m.add("base-plate", "body", BASE, lib.box((0, -HY / 2 - 0.006 - 0.008, 0), (WX + 0.08, 0.016, LZ + 0.04)))
    # edge frames along the long edges (a few mm proud)
    ed = []
    for (x, y) in pts:
        ed.append(lib.box((x, y, 0), (0.016, 0.016, LZ + 0.012)))
    m.add("edges", "body", GOLD_D, lib.merge(ed))


def cameras(m):
    z = LZ / 2
    bar, rings, lens = [], [], []
    for x in (-0.13, 0.13):
        c = V(x, -0.02, z)
        rings.append(lib.frustum(c + V(0, 0, -0.01), c + V(0, 0, 0.02), 0.112, 0.112, 24))
        bar.append(lib.frustum(c + V(0, 0, 0.02), c + V(0, 0, 0.09), 0.098, 0.094, 24, caps=False))
        lens.append(lib.disc(c + V(0, 0, 0.06), (0, 0, 1), 0.094, 24))
    m.add("camera-rings", "body", GOLD_D, lib.merge(rings))
    m.add("barrels", "body", ALU, lib.merge(bar))
    m.add("lenses", "body", DARK, lib.merge(lens))


def small_parts(m):
    # star tracker on the -X chamfer near the Earth end, its baffle leaning out
    c = V(-WX / 2 + CH / 2 - 0.01, HY / 2 - CH / 2 + 0.01, LZ / 2 - 0.12)
    d = lib.unit(V(-1, 1, 0.6))
    m.add("st-body", "body", ALU, lib.box(c, (0.07, 0.07, 0.07)))
    m.add("st-baffle", "body", DARK, lib.frustum(c + d * 0.03, c + d * 0.11, 0.03, 0.042, 14, caps=False))
    # nubs: four small feet/thruster pods at the base plate's corners
    nubs = [lib.frustum((sx * (WX / 2 + 0.02), -HY / 2 - 0.022, sz * (LZ / 2 + 0.0)), (sx * (WX / 2 + 0.02), -HY / 2 - 0.06, sz * (LZ / 2 + 0.0)), 0.014, 0.01, 10)
            for sx in (-1, 1) for sz in (-1, 1)]
    m.add("nubs", "body", ALU, lib.merge(nubs))
    # an S-band patch on the base plate's underside, toward the Earth end
    m.add("s-patch", "body", WHITE, lib.box((0, -HY / 2 - 0.022 - 0.004, LZ / 2 - 0.2), (0.08, 0.008, 0.08)))


def build():
    m = Model("eos-sat-1")
    body(m)
    cameras(m)
    small_parts(m)
    return m
