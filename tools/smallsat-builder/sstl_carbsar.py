"""CarbSAR-IOD (smallsat batch, 22 Dec 2026): SSTL's X-band synthetic-aperture-radar demonstrator on its Carbonite platform (GCAT bus
SSTL-42, 100 kg, 0.7 x 0.7 m, span 2.0 m, 'Box+Dish'; launched 11 Jan 2026 on Falcon 9), with Oxford Space Systems' 3 m Wrapped Rib
Antenna, on the part library of tools/stage-builder/lib.py and the Carbonite parts of tools/smallsat-builder/satvu_hotsat.py.

WHAT MAKES IT CARBSAR (written down before building, and read off SSTL's flight-ready photograph, its in-orbit selfies, OSS's deployment
photograph and the antenna-range photograph):
  1. a near-cubic Carbonite box: a silver honeycomb frame at its edges, a body-mounted panel of near-black cells on the copper-red
     substrate on one side face, a copper plate with a band of green cells on the next, a big aluminium separation ring underneath;
  2. on the Earth face a 3 m mesh dish many times the box's width, centre-fed: about forty-eight thin bronze lenticular ribs radiating
     from a black hub, the pale metal mesh between them, a rim cord with a small black fitting at every rib tip;
  3. a Cassegrain secondary: a small black sub-reflector held about 1.2 m over the hub on four black struts, and a silver feed tube
     standing in the hub's centre;
  4. no solar wings: the body panels are its only arrays.
Pictures, looked at only (nothing traced, nothing shipped): SSTL's 'CarbSar-at-test-July-25' (the flight unit, stowed, at the vibration
table; SSTL news 'SSTL and Oxford Space Systems achieve flight readiness for CarbSAR', 2025, and the launched-missions page); SSTL's
in-orbit selfies 'PostDeployment-Aus-final-approved.jpg' and two more on the news page 'CarbSAR antenna successfully deploys' (29 Jan
2026; 'Image credit: SSTL'), and the antenna-range photograph on the same page (the antenna deployed, facing up, sub-reflector on its
mast); Oxford Space Systems' photograph of the deployed Wrapped Rib in its hall (harwellcampus.com news of July 2022, OSS). All rights
reserved by their owners.
Sizes: 3 m diameter, Cassegrain, centre-fed, metal mesh, carbon-fibre lenticular ribs, a deployable composite secondary and mast: OSS's
Wrapped Rib page (oxford.space/wrapped-rib, '3 m to 5 m') and the Harwell Campus release ('3m diameter parabolic reflector'); '100kg-class':
SSTL's launch release (Jan 2026); 100 kg, 0.7 x 0.7 m, span 2.0 m: GCAT satcat.tsv row 67397. (OSS's pages also quote 140 kg for CarbSAR.)
WHAT IS OURS: the box's height (0.62 m, from the flight-ready photograph's face proportions, under GCAT's 0.7 m length), the rib count
(48, counted roughly off OSS's photograph), the dish's depth (0.32 m) and the secondary's height (1.2 m), both read off the antenna-range
photograph against the 3 m rim, the secondary's size, the strut count (four, from OSS's photograph), the hub's size, which faces carry which
panel (only two side faces are seen in the photograph: the other two are drawn as their opposites), the green band's size, and the
selfie camera's box on the Earth face's corner. GCAT's 2.0 m span is under the 3 m dish: the dish is drawn at the makers' 3 m.
Metres, the app's axes for a satellite: Earth face (the dish's concave side) +Z, the cell panel on +Y.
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
import satvu_hotsat as hs  # noqa: E402

FILE = "sstl-carbsar"

MESH = "#D8D4C8"        # the metal mesh (front, concave side)
MESH_B = "#B9B3A4"      # the mesh seen from behind
RIB = "#7A5636"         # bronze CFRP ribs
RIB_F = "#9A7550"       # the ribs seen through the mesh
HUB = "#24272C"         # black hub, struts, sub-reflector, rim fittings
FEED = "#C6CBD1"        # silver feed tube
GREEN = "#2F4A3A"       # the band of green-tinted cells on the copper face
CORD = "#C9B07A"        # the rim cord


class P:
    W, H = 0.70, 0.62
    POST = 0.028
    STAND = 0.006
    THICK = 0.012
    CELLS = (14, 7)
    D, DEPTH = 3.0, 0.32       # the dish
    RIBS = 48
    HUB_R = 0.17
    SEC_H, SEC_R = 1.2, 0.17   # sub-reflector height over the vertex and radius


def copper_face(m, p, n, u):
    """A copper plate standing off a side face, with a flush band of green cells across its anti-Earth part."""
    n, u = V(n), V(u)
    v = np.cross(n, u)
    off = p.W / 2 + p.STAND + p.THICK / 2
    su, sv = p.W - 0.044, p.H - 0.03
    c = n * off
    R = np.column_stack([u, v, n])
    m.add("plate-back", "body", hs.COPPER_D, lib.box(c, (su, sv, p.THICK), R, faces="xXyYz"))
    f = c + n * p.THICK / 2
    # the band: 0.16 m tall, its centre 0.15 m below the face's middle (toward -Z = v's sign below)
    bh, bc = 0.16, -0.15 if v[2] > 0 else 0.15
    lo, hi = bc - bh / 2, bc + bh / 2
    plates = [lib.grid(f + v * ((-sv / 2 + lo) / 2), u, v, su, lo + sv / 2), lib.grid(f + v * ((hi + sv / 2) / 2), u, v, su, sv / 2 - hi)]
    cl, st = hs.flush_field(f + v * bc, u, v, su, bh, 12, 2, 0.02, 0.005)
    m.add("plate", "body", "#B87A45", lib.merge(plates))
    m.add("band-cells", "solar-panel", GREEN, cl)
    m.add("band-sub", "body", hs.COPPER, st)
    # rows of bolt heads down the plate's edges (the photograph)
    bolts = []
    for s in (-1, 1):
        for k in range(4):
            q = f + u * s * (su / 2 - 0.012) + v * (-sv / 2 + 0.05 + k * (sv - 0.1) / 3)
            bolts.append(lib.prism(q, n, 4, 0.01, 0.005))
    m.add("plate-bolts", "body", hs.SILVER_D, lib.merge(bolts))


def body(m, p):
    hs.core(m, p.W, p.H, p.POST)
    off = p.W / 2 + p.STAND + p.THICK / 2
    su, sv = p.W - 0.044, p.H - 0.03
    for n, u in (((0, 1, 0), (-1, 0, 0)), ((0, -1, 0), (1, 0, 0))):
        n, u = V(n), V(u)
        hs.cell_face(m, n * off, u, np.cross(n, u), su, sv, p.CELLS, p.THICK)
        cen = n * (off + p.THICK / 2)
        m.add("sun-sensor", "body", hs.SILVER_D, lib.merge([lib.frustum(cen, cen + n * 0.006, 0.024, 0.024, 14, caps=False), lib.disc(cen + n * 0.006, n, 0.024, 14, r_in=0.013)]))
        m.add("sun-sensor-eye", "body", hs.DARK, lib.disc(cen + n * 0.0045, n, 0.013, 14))
    copper_face(m, p, (1, 0, 0), (0, 1, 0))
    copper_face(m, p, (-1, 0, 0), (0, -1, 0))
    # the separation ring under the box (anti-Earth, -Z), and a few units on that face
    hs.sep_ring(m, -p.H / 2, 0.24, 0.205, h=0.04, bolts=12, centre_r=0.0)
    m.add("units", "body", hs.SILVER_D, lib.merge([lib.box((x, y, -p.H / 2 - 0.02), (0.08, 0.06, 0.04)) for x, y in ((-0.27, 0.26), (0.27, -0.26))]))
    # the selfie camera on the Earth face's corner, looking along the dish
    cam = V(-(p.W / 2 - 0.05), -(p.W / 2 - 0.05), p.H / 2)
    m.add("camera", "body", hs.SILVER_D, lib.box(cam + V(0, 0, 0.03), (0.06, 0.06, 0.06)))
    m.add("camera-lens", "body", hs.DARK, lib.merge([lib.frustum(cam + V(0, 0, 0.06), cam + V(0, 0, 0.075), 0.016, 0.016, 10, caps=False), lib.disc(cam + V(0, 0, 0.075), (0, 0, 1), 0.016, 10)]))


def dish(m, p):
    """The Wrapped Rib reflector: mesh gores between 48 ribs (front and back shells), the ribs 8 mm behind the mesh, the rim cord and its tip
    fittings, the hub on a short drum on the Earth face, the feed tube, four struts and the sub-reflector."""
    z0 = p.H / 2 + 0.16          # the paraboloid's vertex (inside the hub)
    R, Dp, N = p.D / 2, p.DEPTH, p.RIBS
    k = Dp / (R * R)             # z = k r^2
    rings = [p.HUB_R + (R - p.HUB_R) * (i / 5) for i in range(6)]

    def pt(r, a, dz=0.0):
        return V(r * math.cos(a), r * math.sin(a), z0 + k * r * r + dz)

    def shell(dz, flip):
        P_, F_ = [], []
        for r in rings:
            for j in range(N):
                P_.append(pt(r, 2 * math.pi * j / N, dz))
        for i in range(5):
            for j in range(N):
                jj = (j + 1) % N
                a0, a1, b0, b1 = i * N + j, i * N + jj, (i + 1) * N + j, (i + 1) * N + jj
                tri = [[a0, a1, b1], [a0, b1, b0]]
                F_ += [t[::-1] for t in tri] if flip else tri
        return np.array(P_), np.array(F_, dtype=np.int64)
    # front faces +Z (concave, toward the Earth): with the ring order above, (a0, a1, b1) winds about -normal of the concave face, so flip it
    front = shell(0.0, True)
    back = shell(-0.004, False)
    # check the winding against +Z and fix it if needed
    t = front[0][front[1][0]]
    if np.cross(t[1] - t[0], t[2] - t[0])[2] < 0:
        front = (front[0], front[1][:, ::-1])
        back = (back[0], back[1][:, ::-1])
    m.add("mesh", "body", MESH, front)
    m.add("mesh-back", "body", MESH_B, back)
    # the ribs: flat strips 30 mm wide, 12 mm behind the mesh, seen from behind (faces toward -Z side)
    ribs, fronts = [], []
    for j in range(N):
        a = 2 * math.pi * j / N
        tan = V(-math.sin(a), math.cos(a), 0)
        Pr, Fr = [], []
        steps = [p.HUB_R + (R - p.HUB_R) * (i / 4) for i in range(5)]
        for i, r in enumerate(steps):
            c = pt(r, a, -0.012)
            Pr += [c - tan * 0.015, c + tan * 0.015]
        for i in range(4):
            q = 2 * i
            Fr += [[q, q + 2, q + 3], [q, q + 3, q + 1]]
        Pr, Fr = np.array(Pr), np.array(Fr, dtype=np.int64)
        tt = Pr[Fr[0]]
        if np.cross(tt[1] - tt[0], tt[2] - tt[0])[2] > 0:
            Fr = Fr[:, ::-1]
        ribs.append((Pr, Fr))
        # the rib seen through the mesh from the front: a narrow strip 6 mm in front of the mesh, facing the Earth
        Pf = []
        for r in steps:
            c = pt(r, a, 0.006)
            Pf += [c - tan * 0.006, c + tan * 0.006]
        Pf = np.array(Pf)
        fronts.append((Pf, Fr[:, ::-1]))
    m.add("ribs", "body", RIB, lib.merge(ribs))
    m.add("ribs-front", "body", RIB_F, lib.merge(fronts))
    # rim cord and the tip fittings
    m.add("rim-cord", "body", CORD, lib.torus(V(0, 0, z0 + Dp - 0.004), (0, 0, 1), R + 0.01, 0.006, N, 3))
    tips = []
    for j in range(N):
        a = 2 * math.pi * j / N
        c = pt(R + 0.005, a, -0.01)
        out_, tan = V(math.cos(a), math.sin(a), 0.0), V(-math.sin(a), math.cos(a), 0)
        Pt = np.array([c - tan * 0.018, c + tan * 0.018, c + out_ * 0.045 + V(0, 0, 0.012), c + V(0, 0, -0.03)])
        tips.append((Pt, np.array([[0, 1, 2], [0, 3, 1], [1, 3, 2], [0, 2, 3]], dtype=np.int64)))
    m.add("rim-tips", "body", HUB, lib.merge(tips))
    # the drum on the Earth face (the stowed ribs' wrap ring), the hub, the feed tube
    zb = p.H / 2
    m.add("drum", "body", "#6C7179", lib.frustum((0, 0, zb), (0, 0, zb + 0.1), 0.30, 0.30, 32, caps=False))
    m.add("drum-top", "body", "#6C7179", lib.disc((0, 0, zb + 0.1), (0, 0, 1), 0.30, 32, r_in=p.HUB_R + 0.02))
    zh = z0 + k * p.HUB_R ** 2
    m.add("hub", "body", HUB, lib.merge([lib.frustum((0, 0, zb + 0.1), (0, 0, zh + 0.03), p.HUB_R + 0.02, p.HUB_R + 0.02, 24, caps=False),
                                         lib.disc((0, 0, zh + 0.03), (0, 0, 1), p.HUB_R + 0.02, 24, r_in=0.07)]))
    m.add("feed", "body", FEED, lib.frustum((0, 0, zh + 0.03), (0, 0, zh + 0.32), 0.065, 0.065, 20, open_top=False))
    # four struts from the hub to the sub-reflector, the sub-reflector (convex toward the dish) and its back ring
    zs = z0 + p.SEC_H
    struts = [lib.rod(V(0.13 * math.cos(a), 0.13 * math.sin(a), zh + 0.03), V(p.SEC_R * 0.85 * math.cos(a), p.SEC_R * 0.85 * math.sin(a), zs), 0.012, 4)
              for a in (math.pi / 4 + q * math.pi / 2 for q in range(4))]
    sub = lib.lathe(V(0, 0, zs), (0, 0, -1), [(0.0, p.SEC_R), (0.03, p.SEC_R * 0.7), (0.05, 0.0)], 24)
    m.add("struts", "body", HUB, lib.merge(struts + [sub, lib.disc((0, 0, zs), (0, 0, 1), p.SEC_R, 24)]))


def build():
    p = P
    m = Model("sstl-carbsar")
    body(m, p)
    dish(m, p)
    return m
