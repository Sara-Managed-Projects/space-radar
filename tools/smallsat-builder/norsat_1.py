"""NorSat-1 (smallsat batch, 22 Dec 2026): Norway's space-weather and AIS microsatellite, built by the UTIAS Space Flight Laboratory (SFL)
on its NEMO bus for the Norwegian Space Agency, NORAD 42826 (GCAT 2017-042B), launched 14 July 2017 on a Soyuz-2.1a from Baikonur; on
the part library of tools/stage-builder/lib.py. Also the shared NEMO parts of the family: norsat_2.py (NorSat-2) and norsat_3.py
(NorSat-3) build on `nemo_box()`, `nemo_wings()`, `rails()` and the colours here.

WHAT MAKES IT NorSat-1 (written down before building, and read off SFL's anechoic-chamber photograph and the agency's render):
  1. a bare aluminium box (23 x 29 x 44 cm) on edge rails, its long side faces carrying a row of seven tall dark cells on copper-edged
     boards, an end face of stacked cells with a round white patch antenna and a GPS square;
  2. two fixed ('pre-deployed') solar wings in ONE plane under one long face, standing off on struts and reaching out past both long
     sides, part cells, part bare aluminium;
  3. the four m-NLP Langmuir probes (University of Oslo): pale tan booms along the top edges, two forward, two aft, each with a fine
     needle at its tip, well past the ends of the box;
  4. on the top deck two black upright vanes and the CLARA radiometer (PMOD/WRC) with its round apertures; thin AIS whips.
Pictures, looked at only (nothing traced, nothing shipped): 'NorSat-1 in the anechoic chamber' (UTIAS/SFL photograph, as printed by
Marine Link, 'Microsatellites Launched for Maritime Monitoring, Comms and Science', 2017, images.marinelink.com/.../norsat1-antennas-
75892.jpg; all rights reserved); the Norwegian Space Agency's render 'NorSat-1 in orbit' (romsenter.no, 'Satellites, space infrastructure
and their use', the NorSat-1 card; all rights reserved); the agency's earlier illustration on Store norske leksikon ('NorSat-serien',
snl.no, credited Norsk Romsenter, 'Begrenset gjenbruk'), which shows a cube-like concept that is NOT the flown craft (not used for shape).
Sizes: '23x29x44 cm, 16 kg' is the agency's NorSat-1 card on romsenter.no (read 22 Dec 2026); 15.6 kg in SFL's 4S 2018 paper as cited by
the search index (the paper's own file is gone from utias-sfl.net); the 0.92 m span is GCAT's (planet4589.org satcat, 'Box +2 pan+4 ant';
its 30 kg is not used); 'four probes each at the end of a boom' is the Norwegian Space Centre's 2013 abstract (Brekke, lasp.colorado.edu).
WHAT IS OURS: which 23/29 cm side is which (29 cm stands up from the wing plane, as the photograph reads), the panels' 0.38 m length and
the cell layout on them, the cells per face on the hidden faces, the booms' length (0.30 m past the box) and the needles' size, the AIS
whips' count (four) and length (0.55 m: the photograph has them taken off, the render crops them), the vanes' and CLARA's size and place.
Metres, the app's axes: long axis Z (+Z the end with the white patch), the wing plane under the -Y face with cells facing +Y and the wings
reaching out along +/-X; the top deck (booms, vanes, CLARA) is +Y.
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

FILE = "norsat-1"

AL = "#C4C7CB"          # bare aluminium face plates
RAIL = "#9DA3AA"        # edge rails, struts, screw heads
CELL = "#151A2A"        # triple-junction cells
BOARD = "#B4723E"       # copper-edged cell boards (clipped corners)
BLACK = "#1E2026"       # black vanes, patch grounds, panel backs
WHITE = "#ECECE6"       # patch radomes
GOLD = "#C99A3E"        # gold foil and anodised parts
TAN = "#CDBB94"         # the Langmuir booms
WIRE = "#B9BDC4"        # whips, needles, Yagi elements
GLASS = "#2E4B68"       # windows
PANEL = "#3A3F48"       # panel substrate

# the face keys: normal and the face's 'up' (v); u = v x n so that u x v faces out
FRAMES = {"X": ((1, 0, 0), (0, 1, 0)), "x": ((-1, 0, 0), (0, 1, 0)),
          "Y": ((0, 1, 0), (1, 0, 0)), "y": ((0, -1, 0), (1, 0, 0)),
          "Z": ((0, 0, 1), (0, 1, 0)), "z": ((0, 0, -1), (0, 1, 0))}


def face_frame(key, size):
    n, v = V(FRAMES[key][0]), V(FRAMES[key][1])
    u = np.cross(v, n)
    half = np.array(size) / 2
    c = n * float(np.abs(n) @ half)
    return c, u, v, float(np.abs(u) @ half), float(np.abs(v) @ half)


def cells(u0, v0, nu, nv, cw, ch, gap=0.003, border=0.006):
    """A block of nu x nv cells with its copper board round them, lower-left cell's centre at (u0, v0): rects for flat_face."""
    out = []
    for i in range(nu):
        for j in range(nv):
            x, y = u0 + i * (cw + gap), v0 + j * (ch + gap)
            out.append((x - cw / 2, x + cw / 2, y - ch / 2, y + ch / 2, "cell"))
    out.append((u0 - cw / 2 - border, u0 + (nu - 1) * (cw + gap) + cw / 2 + border,
                v0 - ch / 2 - border, v0 + (nv - 1) * (ch + gap) + ch / 2 + border, "board"))
    return out


def nemo_box(m, size, spec, colours=None, centre=(0, 0, 0)):
    """The six faces of a box, each ONE plane cut by flat_face into cells (octagonal, clipped corners showing the board), boards, and other
    kinds; what no rect covers is the face plate. spec: {face key: [rects]}. colours: {kind: (role, colour)} beyond cell/board/sub."""
    col = {"board": ("body", BOARD), "sub": ("body", AL), "black": ("body", BLACK), "white": ("body", WHITE), "gold": ("body", GOLD)}
    col.update(colours or {})
    put = {}
    cl, corners = [], []
    for key in "xXyYzZ":
        c, u, v, eu, ev = face_frame(key, size)
        c = c + V(centre)
        rects = spec.get(key, [])
        for r in rects:
            if r[4] == "cell":
                w, h = r[1] - r[0], r[3] - r[2]
                clipped_cell(c + u * (r[0] + r[1]) / 2 + v * (r[2] + r[3]) / 2, u, v, w, h, min(w, h) * 0.12, cl, corners)
        for k, ms in flat_face(c, u, v, eu, ev, rects).items():
            put.setdefault(k, []).extend(ms)
    put.setdefault("board", []).extend(corners)
    m.add("cells", "solar-panel", CELL, lib.merge(cl))
    for k, ms in put.items():
        role, colour = col[k]
        m.add("face-" + k, role, colour, lib.merge(ms))


def rails(m, size, centre=(0, 0, 0), axis=2, w=0.012):
    """Four edge rails along one axis, at the box's corners, standing 6 mm proud of both faces they border and 5 mm past each end."""
    c0 = V(centre)
    half = np.array(size) / 2
    a, b = [k for k in range(3) if k != axis]
    parts = []
    for sa in (-1, 1):
        for sb in (-1, 1):
            c = c0.copy()
            c[a] += sa * half[a]
            c[b] += sb * half[b]
            s = [w, w, w]
            s[axis] = size[axis] + 0.01
            parts.append(lib.box(c, s))
    return parts


def nemo_wings(m, BX, BY, z0, z1, x_in, x_out, standoff, layout, gap_y=0.0):
    """The fixed wings: one plane under the -Y face (y = -BY/2 - standoff), a panel each side from |x| = x_in to x_out and from z0 to z1, cells facing
    +Y (n = Z x X). layout: list of (nu along Z, nv along X, z-centre fraction) cell blocks per panel; the rest bare aluminium. Struts to the body."""
    y = -BY / 2 - standoff
    th = 0.012
    L = z1 - z0
    zc = (z0 + z1) / 2
    cl, corners, plate, boards = [], [], [], []
    backs, struts = [], []
    for s in (-1, 1):
        xc = s * (x_in + x_out) / 2
        W = x_out - x_in
        c = V(xc, y + th / 2, zc)
        u, v = V(0, 0, 1), V(1, 0, 0)          # u x v = +Y
        rects = []
        for nu, nv, fz, cw, ch in layout:
            # cells: nu along Z (u), nv along X (v), the block centred at z fraction fz, centred in the panel's outboard 70 %
            gw = nu * cw + (nu - 1) * 0.003
            gh = nv * ch + (nv - 1) * 0.003
            u0 = (fz - 0.5) * L - gw / 2 + cw / 2
            v0 = s * (W * 0.12) - gh / 2 + ch / 2
            rects += cells(u0, v0, nu, nv, cw, ch)
        for r in rects:
            if r[4] == "cell":
                w, h = r[1] - r[0], r[3] - r[2]
                clipped_cell(c + u * (r[0] + r[1]) / 2 + v * (r[2] + r[3]) / 2, u, v, w, h, min(w, h) * 0.12, cl, corners)
        for k, ms in flat_face(c, u, v, L / 2, W / 2, rects).items():
            (boards if k == "board" else plate).extend(ms)
        backs.append(lib.box(V(xc, y, zc), (W, th, L), faces="xXyzZ"))
        # struts from the body's -Y face down to the panel: two per side, a V
        for zf in (0.25, 0.75):
            zz = z0 + zf * L
            struts.append(lib.rod(V(s * (x_in + 0.03), -BY / 2 + 0.004, zz), V(s * (x_in + 0.03), y, zz), 0.006, 6))
            struts.append(lib.rod(V(s * 0.04, -BY / 2 + 0.004, zz), V(s * (x_in + 0.10), y, zz), 0.005, 6))
        # the panel's edge frame: thin bars round the edges, 5 mm proud of the cell face
        for zz in (z0 + 0.005, z1 - 0.005):
            struts.append(lib.box(V(xc, y + th / 2 + 0.004, zz), (W, 0.008, 0.01)))
    m.add("wing-cells", "solar-panel", CELL, lib.merge(cl))
    m.add("wing-boards", "body", BOARD, lib.merge(boards + corners))
    m.add("wing-face", "body", AL, lib.merge(plate))
    m.add("wing-back", "body", PANEL, lib.merge(backs))
    return struts


def patch(c, u, v, n, a, b, r=0.008, lift=0.001, thick=0.008):
    """A rounded-rectangle patch radome standing proud of a face (its foot `lift` above the plane, its top 'thick' above that)."""
    pts = []
    for cx, cy, a0 in ((a - r, b - r, 0), (-a + r, b - r, 90), (-a + r, -b + r, 180), (a - r, -b + r, 270)):
        for k in range(4):
            t = math.radians(a0 + 30 * k)
            pts.append(c + u * (cx + r * math.cos(t)) + v * (cy + r * math.sin(t)) + n * lift)
    return lib.plate(pts, thick, n)


class P:
    BX, BY, BZ = 0.23, 0.29, 0.44
    STAND = 0.035                       # body -Y face to the wing plane
    X_IN, X_OUT = 0.07, 0.46            # 0.92 m span
    WZ0, WZ1 = -0.19, 0.19              # the wings' length along Z
    BOOM_OUT = 0.30
    WHIP_L = 0.55


def body(m, p):
    bx, by, bz = p.BX, p.BY, p.BZ
    cw, ch = 0.040, 0.205
    spec = {}
    # the long side faces (+/-X; u along -Z for +X): a row of seven tall cells toward one end, the rest plate (the photograph)
    for key in ("X", "x"):
        _, u, v, eu, ev = face_frame(key, (bx, by, bz))
        # the row runs from z = -bz/2 + 0.03 toward +Z (u is -Z on +X, +Z on -X)
        z_lo, z_hi = -bz / 2 + 0.03, -bz / 2 + 0.03 + 7 * cw + 6 * 0.003
        u_lo = min(z_lo * u[2], z_hi * u[2])
        spec[key] = cells(u_lo + cw / 2, -0.005, 7, 1, cw, ch)
        zc = 0.13                       # a connector beyond the row
        spec[key].append((zc * u[2] - 0.02, zc * u[2] + 0.02, -0.06, -0.02, "black"))
    # +Z end: a column of four cells, two more beside a white patch, a GPS square (black ground, white patch) low
    _, u, v, eu, ev = face_frame("Z", (bx, by, bz))
    spec["Z"] = cells(0.052, -0.098, 1, 4, 0.090, 0.058) + cells(-0.052, -0.035, 1, 2, 0.090, 0.058)
    spec["Z"].append((-0.105, -0.010, -0.135, -0.075, "black"))
    # -Z end (ours): two columns of four
    spec["z"] = cells(-0.048, -0.098, 2, 4, 0.090, 0.058)
    # top deck +Y: plate with two small cell blocks (the render's row of cells on the top face), the rest bare
    spec["Y"] = cells(-0.19, -0.05, 3, 2, 0.050, 0.048)
    nemo_box(m, (bx, by, bz), spec)
    m.add("rails", "body", RAIL, lib.merge(rails(m, (bx, by, bz))))
    # the white patch radome on +Z (upper left), the GPS patch on its black ground
    c, u, v, _, _ = face_frame("Z", (bx, by, bz))
    n = V(0, 0, 1)
    m.add("patches", "body", WHITE, lib.merge([
        lib.frustum(c + u * -0.045 + v * 0.095, c + u * -0.045 + v * 0.095 + n * 0.010, 0.034, 0.032, 24),
        patch(c + u * -0.0575 + v * -0.105, u, v, n, 0.018, 0.018)]))


def deck(m, p):
    """The top deck (+Y): two black upright vanes, CLARA's box with three round apertures, the AIS whips' bases."""
    y = p.BY / 2
    vanes = [lib.box(V(sx * 0.035, y + 0.045, -0.02), (0.006, 0.09, 0.075)) for sx in (-1, 1)]
    m.add("vanes", "body", BLACK, lib.merge(vanes))
    clara = V(0.0, y + 0.03, 0.13)
    m.add("clara", "body", GOLD, lib.box(clara, (0.10, 0.06, 0.08)))
    m.add("clara-ports", "body", BLACK, lib.merge([lib.frustum(clara + V(dx, 0.03 - 0.002, 0), clara + V(dx, 0.036, 0), 0.011, 0.011, 12) for dx in (-0.03, 0, 0.03)]))
    # the AIS whips: four, two along -X and two along +X from small blocks at the deck's ends (a canted turnstile, ours)
    bases, whips = [], []
    for sx in (-1, 1):
        for sz in (-1, 1):
            p0 = V(sx * (p.BX / 2 - 0.03), y + 0.012, sz * (p.BZ / 2 - 0.035))
            bases.append(lib.box(p0, (0.022, 0.024, 0.022)))
            d = lib.unit(V(sx, 0.25, sz * 0.12))
            whips.append(lib.rod(p0 + V(0, 0.008, 0), p0 + V(0, 0.008, 0) + d * p.WHIP_L, 0.0018, 5))
    return bases, whips


def booms(m, p):
    """The four m-NLP booms: two along the top long edges toward -Z, two out of the +Z end's upper corners toward +Z, each with a needle probe."""
    y = p.BY / 2 + 0.012
    out, needles, feet = [], [], []
    for sx in (-1, 1):
        a = V(sx * (p.BX / 2 - 0.012), y, p.BZ / 2 - 0.06)
        b = V(sx * (p.BX / 2 - 0.012), y, -p.BZ / 2 - p.BOOM_OUT)
        out.append(lib.rod(a, b, 0.0065, 8))
        needles.append(lib.rod(b + V(0, 0, 0.004), b + V(0, 0, -0.035), 0.0014, 5))
        feet.append(lib.box(a + V(0, -0.002, 0), (0.024, 0.02, 0.03)))
        a2 = V(sx * 0.09, p.BY / 2 - 0.017, p.BZ / 2 - 0.004)
        b2 = a2 + V(sx * 0.03, 0.02, p.BOOM_OUT + 0.02)
        out.append(lib.rod(a2, b2, 0.0065, 8))
        d = lib.unit(b2 - a2)
        needles.append(lib.rod(b2 - d * 0.004, b2 + d * 0.035, 0.0014, 5))
        feet.append(lib.box(a2 + V(0, 0, 0.008), (0.022, 0.022, 0.016)))
    m.add("booms", "body", TAN, lib.merge(out))
    return feet, needles


def build():
    p = P
    m = Model("norsat-1")
    body(m, p)
    struts = nemo_wings(m, p.BX, p.BY, p.WZ0, p.WZ1, p.X_IN, p.X_OUT, p.STAND,
                        [(6, 4, 0.5, 0.052, 0.062)])
    bases, whips = deck(m, p)
    feet, needles = booms(m, p)
    m.add("struts", "body", RAIL, lib.merge(struts + bases + feet))
    m.add("whips", "body", WIRE, lib.merge(whips + needles))
    return m
