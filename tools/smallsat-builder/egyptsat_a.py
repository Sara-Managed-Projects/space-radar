"""EgyptSat-A / MisrSat-A (smallsat batch, 22 Dec 2026): Egypt's 1 m optical imaging satellite, built by RSC Energia (RKK Energia, Korolev) on its 559GK
platform with Egypt's NARSS, launched 21 Feb 2019 on a Soyuz-2.1b/Fregat from Baikonur (GCAT 2019-008A, NORAD 44047). It replaced EgyptSat-2 (2014-021A,
the same 559GK design, lost in 2015), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT EGYPTSAT-A (written down before building, read off RKK Energia's render and structure drawings and the EgyptSat-2 flight-unit photograph):
  1. a long six-sided body (a triangle with its corners cut: three long faces, three short), in bright yellow-gold foil, white radiators with black
     harness lines on the long faces;
  2. at the Earth end a big round camera baffle standing out of the end face, black inside with ribbed rings;
  3. three solar wings, one off the aft edge of each long face, radiating out like a three-bladed fan; white backs with black wiring lines toward the
     Earth, dark cells away from it;
  4. two bell-shaped star-tracker hoods at the lower corners of the camera end, a white dome sensor, a bolted bracket over the baffle carrying the
     high-rate radio antenna, a star-tracker / electronics pair on top;
  5. at the aft end two electric (plasma) thrusters, seen firing between the wings in Roscosmos's on-board video.
References, looked at only (nothing traced, nothing shipped): RussianSpaceWeb 'EgyptSat-A enters orbit' (A. Zak, russianspaceweb.com/egyptsat-a.html, read
22 Dec 2026): the deployed-craft render (egyptsat_a_silo_2016_1.jpg, RKK Energia render as published there), RKK Energia's exploded structure drawing
(structure_unfolded_1.jpg: body panels, three wings, optical module, baffle, high-rate antenna, magnetometer boom) and stowed drawing (structure_2.jpg),
and the Roscosmos / RKK Energia on-board video still of the thrusters firing between two wings (ion_1.jpg); Wikipedia 'EgyptSat 2' infobox photograph
(File:EgyptSat_2.jpg, non-free, from energia.ru: the flight unit in its turning rig, gold foil, one stowed wing of dark cells).
Sizes: GCAT (J. McDowell, planet4589.org, read 2026-12-22) for EgyptSat-2, the same 559GK design: length 2.0 m, diameter 0.8 m, span 5.0 m,
'Hex + 3 pan', 1080 kg. (GCAT's own row for EgyptSat-A, 44047, says Yuzhnoye / 'Egyptsat' bus / 0.5 m, flagged '?': it is copied from EgyptSat-1;
Wikipedia, NASASpaceFlight and RussianSpaceWeb all name RKK Energia and the 559GK bus, so the EgyptSat-2 row is the one we use.) Wikipedia
'EgyptSat 2': hexagonal body, three deployable fixed arrays, 1050 kg.
WHAT IS OURS: the hexagon's long and short sides (0.72 and 0.20 m, giving GCAT's 0.8 m across), the body length (1.55 m) and baffle (0.62 m wide,
0.30 m out) so the whole is 2.0 m; the wings' 1.80 x 0.70 m (GCAT's span 5.0 m over three wings, and the stowed drawing's wings as long as the body),
laid flat in the aft plane (the render shows them swept a little; we keep them flat); the cell count, the radiators' extent, the lines on them, every
small part's size and place, the thrusters' place on the aft face (the video shows two between the wings), the magnetometer boom's length.
Metres, the app's axes: camera baffle (Earth end) +Z, long axis Z; the three wings out at 30, 150 and 270 degrees round Z (two out toward +/-X, one to
-Y: a three-wing fan cannot have all wings on +/-X), cells facing -Z (away from the Earth; the render shows the wings' white backs from the camera end).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "egyptsat-a"

GOLD = "#D2A93A"        # the yellow-gold foil of the render and the flight unit
YELLOW = "#C9A030"      # painted frame, baffle skin, brackets (a shade apart from the foil)
WHITE = "#E4E6E6"       # radiators, wing backs, dome
DARK = "#1D2026"        # baffle inside, harness lines, mouths
RIB = "#3C424C"         # the baffle's inner rings
CELL = "#1B2236"
FRAME = "#4A4F58"       # cell-side substrate and frame
SILVER = "#AEB3BA"
CERAMIC = "#D9D2C2"     # the thrusters' discharge-channel ring
GREEN = "#3E6B4A"       # star-tracker electronics boards

LS, SS = 0.72, 0.20     # hexagon: long side, short (cut corner) side
Z0, Z1 = -0.85, 0.70    # body: aft and front planes (1.55 m)
BR, BH = 0.31, 0.30     # baffle: outer radius, height out of the front face
PL, PW, STAND = 1.80, 0.70, 0.08   # one wing: radial length, width, gap from the body face
WING_AZ = (30.0, 150.0, 270.0)     # long-face normals, degrees round Z


def hexagon():
    """The six corners (x, y) of the cut triangle, counter-clockwise seen from +Z, and the outward normals of its six faces in the same order
    (long face k between corners 2k and 2k+1)."""
    T = LS + 2 * SS                    # side of the uncut triangle
    r_in = T / (2 * math.sqrt(3))      # its inradius: the long faces' distance from the axis
    pts, normals = [], []
    for a in WING_AZ:
        n = V(math.cos(math.radians(a)), math.sin(math.radians(a)), 0)
        t = V(-n[1], n[0], 0)
        pts += [n * r_in - t * LS / 2, n * r_in + t * LS / 2]
    for i in range(6):
        a, b = pts[i], pts[(i + 1) % 6]
        e = b - a
        normals.append(lib.unit(V(e[1], -e[0], 0)))
    return pts, normals, r_in


def fan(pts, z, up):
    """A flat convex polygon at height z (pts counter-clockwise seen from +Z); its face toward +Z if up, else toward -Z."""
    P = np.array([[p[0], p[1], z] for p in pts])
    c = P.mean(axis=0)
    Vv = np.vstack([c, P])
    n = len(pts)
    F = [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]
    F = np.array(F if up else [(a, c_, b) for a, b, c_ in F])
    return Vv, F


def body(m):
    pts, normals, r_in = hexagon()
    foil, rad, lines, rails = [], [], [], []
    zr0, zr1 = Z0 + 0.22, Z1 - 0.30          # the radiators' extent on the long faces
    for i in range(6):
        a, b = pts[i], pts[(i + 1) % 6]
        n = normals[i]
        mid = (a + b) / 2
        w = float(np.linalg.norm(b - a))
        u = lib.unit(b - a)                    # along the face; flipped below so that u x v = n
        v = V(0, 0, 1)
        if np.dot(np.cross(u, v), n) < 0:
            u = -u
        if i % 2 == 0:                         # a long face: foil band, white radiator, foil band
            for z0, z1, seed in ((Z0, zr0, 3 + i), (zr1, Z1, 9 + i)):
                foil.append(lib.grid(mid + V(0, 0, (z0 + z1) / 2), u, v, w, z1 - z0, max(2, int(w / 0.12)), max(2, int((z1 - z0) / 0.12)),
                                     crinkle=0.006, seed=seed))
            zc = (zr0 + zr1) / 2
            rad.append(lib.grid(mid + V(0, 0, zc), u, v, w, zr1 - zr0))
            # black harness lines, 6 mm proud, no face on the radiator's plane
            R = np.column_stack([u, v, n])
            for du, dz, su, sz in ((-0.18, 0.0, 0.035, zr1 - zr0 - 0.12), (-0.05, 0.22, 0.26, 0.03), (0.12, -0.15, 0.03, 0.42),
                                   (0.05, -0.36, 0.30, 0.025), (0.22, 0.25, 0.025, 0.30)):
                lines.append(lib.box(mid + u * du + V(0, 0, zc + dz) + n * 0.003, (su, sz, 0.006), R, faces="xXyYZ"))
        else:                                  # a short face: foil all along
            foil.append(lib.grid(mid + V(0, 0, (Z0 + Z1) / 2), u, v, w, Z1 - Z0, 2, 12, crinkle=0.006, seed=21 + i))
        # a frame rail down each corner, standing 5 mm proud of both faces
        rails.append(lib.rod(V(a[0], a[1], Z0 - 0.004), V(a[0], a[1], Z1 + 0.004), 0.013, 4))
    # end faces: foil fans (the baffle's dark floor stands 10 mm over the front one)
    foil.append(fan(pts, Z1, True))
    foil.append(fan(pts, Z0, False))
    m.add("foil", "foil", GOLD, lib.merge(foil))
    m.add("radiators", "body", WHITE, lib.merge(rad))
    m.add("harness", "body", DARK, lib.merge(lines))
    # rings round the two end edges (the painted frame of the render), 5 mm proud
    ring = []
    for z in (Z0 + 0.012, Z1 - 0.012):
        for i in range(6):
            a, b = pts[i], pts[(i + 1) % 6]
            ring.append(lib.rod(V(a[0], a[1], z), V(b[0], b[1], z), 0.011, 4))
    m.add("frame", "body", YELLOW, lib.merge(rails + ring))
    return pts, normals, r_in


def baffle(m):
    """The camera baffle: a yellow drum out of the front face, open, black inside with ribbed rings, a collar at its foot."""
    zb, zt = Z1, Z1 + BH
    outer = lib.frustum((0, 0, zb), (0, 0, zt), BR, BR, 32, caps=False)
    m.add("baffle", "body", YELLOW, lib.merge([outer, lib.frustum((0, 0, zb), (0, 0, zb + 0.06), BR + 0.035, BR + 0.03, 32, caps=False),
                                                lib.disc((0, 0, zb + 0.06), (0, 0, 1), BR + 0.03, 32, r_in=BR)]))
    ri = BR - 0.012
    inner = lib.lathe((0, 0, zb + 0.01), (0, 0, 1), [(0.0, ri), (BH - 0.01, ri)], seg=32)
    inner = (inner[0], inner[1][:, ::-1])
    floor = lib.disc((0, 0, zb + 0.01), (0, 0, 1), ri, 32)        # the telescope's dark floor, 10 mm over the foil of the end face
    lip = lib.disc((0, 0, zt), (0, 0, 1), BR, 32, r_in=ri)
    m.add("baffle-in", "body", DARK, lib.merge([inner, floor]))
    m.add("baffle-lip", "body", SILVER, lip)
    # ribs: flat rings standing in from the wall (vanes), their faces 75 mm apart
    ribs = [lib.disc((0, 0, zt - 0.03 - k * 0.07), (0, 0, 1), ri, 28, r_in=ri - 0.022) for k in range(4)]
    m.add("baffle-ribs", "body", RIB, lib.merge(ribs))
    # the secondary-mirror glint far down the tube
    m.add("mirror", "body", "#5A6A86", lib.frustum((0, 0, zb + 0.01), (0, 0, zb + 0.05), 0.10, 0.08, 20))


def front_gear(m, pts, normals, r_in):
    """Star-tracker hoods at the two lower corners of the front, the white dome sensor, the bolted antenna bracket over the baffle."""
    z = Z1
    hoods, mounts = [], []
    for i in (3, 5):                           # the two short faces either side of the -Y wing: the 'lower corners' of the render
        a, b = pts[i], pts[(i + 1) % 6]
        mid = (a + b) / 2
        n = normals[i]
        base = V(mid[0], mid[1], z - 0.05) + n * 0.06
        d = lib.unit(n * 0.6 + V(0, 0, 1))
        mounts.append(lib.box(base - d * 0.03, (0.1, 0.1, 0.08)))
        o, inn = lib.nozzle(base, d, 0.16, 0.045, 0.085, 12)
        hoods.append(o)
        m.add("hood-in", "body", DARK, inn)
    m.add("hood-mounts", "body", YELLOW, lib.merge(mounts))
    m.add("hoods", "body", GOLD, lib.merge(hoods))
    # white dome sensor near the -Y corner, a small blue-glass sensor beside it
    cs = [V(math.cos(math.radians(a)), math.sin(math.radians(a)), 0) * 0.37 for a in (330, 210, 90)]
    m.add("dome", "body", WHITE, lib.dome(V(cs[0][0], cs[0][1], z), 0.04, axis=(0, 0, 1), nlat=3, nlon=10))
    m.add("sensor", "body", DARK, lib.box(V(cs[1][0], cs[1][1], z + 0.02), (0.07, 0.05, 0.04)))
    # the bolted bracket over the baffle (toward +Y) with the high-rate (X-band) antenna: a short horn on a turret
    q = V(0.0, 0.40, z)
    m.add("ant-bracket", "body", YELLOW, lib.merge([lib.box(q + V(0, 0, 0.05), (0.16, 0.10, 0.10)),
                                                    lib.box(q + V(0, 0.0, 0.13), (0.06, 0.06, 0.06))]))
    bolts = [lib.frustum(q + V(sx * 0.07, sy * 0.04, 0.10), q + V(sx * 0.07, sy * 0.04, 0.12), 0.012, 0.012, 8) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("bolts", "body", SILVER, lib.merge(bolts + [lib.frustum(q + V(0, 0, 0.16), q + V(0, 0, 0.24), 0.02, 0.05, 14, open_top=True)]))


def top_gear(m, pts, normals):
    """On the +Y short face (the render's top): a pair of star-tracker heads with green boards, and the magnetometer boom."""
    best = max(range(1, 6, 2), key=lambda i: normals[i][1])
    a, b = pts[best], pts[(best + 1) % 6]
    n = normals[best]
    mid = (a + b) / 2
    u = lib.unit(b - a)
    R = np.column_stack([u, V(0, 0, 1), n])
    zc = Z1 - 0.18
    heads, boards = [], []
    for du in (-0.05, 0.05):
        c = V(mid[0], mid[1], zc) + u * du + n * 0.05
        heads.append(lib.box(c, (0.07, 0.09, 0.09), R))
        boards.append(lib.box(c + n * 0.05, (0.06, 0.07, 0.012), R))
    m.add("st-heads", "body", DARK, lib.merge(heads))
    m.add("st-boards", "body", GREEN, lib.merge(boards))
    # magnetometer boom off the aft end of the same face
    p0 = V(mid[0], mid[1], Z0 + 0.15) + n * 0.01
    p1 = p0 + n * 0.45 + V(0, 0, -0.10)
    m.add("mag-boom", "body", SILVER, lib.merge([lib.rod(p0, p1, 0.01, 6), lib.box(p1, (0.06, 0.06, 0.06))]))


def aft_gear(m, normals):
    """The aft face: the separation ring and two plasma thrusters on mounts, between the wings (Roscosmos on-board video)."""
    z = Z0
    m.add("sep-ring", "body", SILVER, lib.frustum((0, 0, z), (0, 0, z - 0.05), 0.22, 0.22, 28, caps=False))
    m.add("sep-ring-in", "body", DARK, lib.disc((0, 0, z - 0.05), (0, 0, -1), 0.22, 28, r_in=0.19))
    mounts, bodies, chan = [], [], []
    for i in (3, 5):
        n = normals[i]
        c = n * 0.30
        mounts.append(lib.frustum(V(c[0], c[1], z), V(c[0], c[1], z - 0.06), 0.06, 0.08, 4))
        p0 = V(c[0], c[1], z - 0.06)
        bodies.append(lib.frustum(p0, p0 + V(0, 0, -0.07), 0.075, 0.075, 18, caps=False))
        chan.append(lib.disc(p0 + V(0, 0, -0.07), (0, 0, -1), 0.075, 18, r_in=0.03))
        m.add("thr-core", "body", DARK, lib.disc(p0 + V(0, 0, -0.072), (0, 0, -1), 0.03, 12))
    m.add("thr-mounts", "body", YELLOW, lib.merge(mounts))
    m.add("thrusters", "body", SILVER, lib.merge(bodies))
    m.add("thr-channel", "body", CERAMIC, lib.merge(chan))


def wings(m, r_in):
    """Three wings, each off the aft edge of a long face, radial, flat in the aft plane: cells on -Z, white backs with black wiring lines on +Z."""
    zw = Z0 + 0.06
    hinges, lines = [], []
    for a in WING_AZ:
        d = V(math.cos(math.radians(a)), math.sin(math.radians(a)), 0)
        t = V(-d[1], d[0], 0)
        c = d * (r_in + STAND + PL / 2) + V(0, 0, zw)
        # u = t, v = d: u x v = -Z, so the cells face away from the Earth
        for role, col, mesh in lib.cell_panel(c, t, d, PW, PL, (4, 11), 0.006, FRAME, cell_col=CELL, thick=0.024, back_col=WHITE, border=0.014, flush=True):
            m.add("wing", role, col, mesh)
        # the yoke: a bracket on the body face and two short struts to the panel's root
        root = d * (r_in + STAND) + V(0, 0, zw)
        hinges.append(lib.box(d * (r_in + 0.02) + V(0, 0, zw), (0.06, 0.06, 0.06), np.column_stack([d, t, V(0, 0, 1)])))
        hinges += [lib.rod(d * (r_in + 0.03) + V(0, 0, zw), root + t * s * PW * 0.35, 0.01, 6) for s in (-1, 1)]
        # the back's black wiring lines (the render): a trunk along the panel, branches across; 5 mm proud of the white back
        zb = zw + 0.012 + 0.003
        R = np.column_stack([d, t, V(0, 0, 1)])   # right-handed (t, d, Z is not)
        trunk = c + t * PW * 0.12
        lines.append(lib.box(V(trunk[0], trunk[1], zb), (PL - 0.08, 0.08, 0.006), R, faces="xXyYZ"))
        for k in range(5):
            s = -PL / 2 + 0.2 + k * 0.34
            q = c + d * s + t * (-PW * 0.12)
            lines.append(lib.box(V(q[0], q[1], zb), (0.035, PW * 0.5, 0.006), R, faces="xXyYZ"))
    m.add("wing-yokes", "body", YELLOW, lib.merge(hinges))
    m.add("wing-lines", "body", DARK, lib.merge(lines))


def build():
    m = Model("egyptsat-a")
    pts, normals, r_in = body(m)
    baffle(m)
    front_gear(m, pts, normals, r_in)
    top_gear(m, pts, normals)
    aft_gear(m, normals)
    wings(m, r_in)
    return m
