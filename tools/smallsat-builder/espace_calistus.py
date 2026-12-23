"""E-Space Calistus (smallsat batch, 22 Dec 2026): E-Space's first five 'Calistus' demonstration satellites, launched together on
Rocket Lab's Electron 'Live, Laugh, Launch' (flight 70) from LC-1A, New Zealand, 23 Aug 2025 22:42 UTC, to a ~655 km sun-synchronous
orbit: GCAT 2025-185 A/B/C/E/F = DRESDEN (NORAD 65297, Calistus A), FOURIER (65298, B), STARK (65299, C), BASIL (65301, D),
DOJO (65302, E). 2025-185D (NORAD 65300) is NOT one of them: it is the Electron 70 kick stage (GCAT: R3, 'Electron 70 Kick Stage',
RLABN, Curie motor, truncated cone), the five satellites' parent object. On the part library of tools/stage-builder/lib.py.

ILLUSTRATIVE: there is no public picture of these craft. Rocket Lab flew them for a 'confidential commercial customer'; the owner was
identified only from their Rwandan registration in the space-track catalogue (J. McDowell, Oct 2025). E-Space's site, its news
pages, the Wikipedia article and the launch coverage show no spacecraft, render or drawing, and New Zealand's permit summary
(MBIE, 'Permitting decision summary: Calistus, E-Space Africa Limited') sits behind a bot check and was not read. So this is an
honest form from GCAT's published numbers, NOT photo-matched.

Sizes (all GCAT, planet4589.org satcat.tsv, read 22 Dec 2026): mass 30 kg ('?' flag); body length 0.6 m and width ('diameter')
0.4 m; span 2.0 m ('?' flag); shape 'Box+ pan'; bus 'Calistus', maker and owner ESPACE, state RW. The mission purpose (IoT
technology demonstration) is the MBIE summary's title line as quoted in search results and the launch coverage (NASASpaceFlight forum,
nextspaceflight.com, Space Launch Now / Launch Library 2).
Sources NOT used, by rule: the closed sites scripts/model_licence.py lists.

WHAT MAKES IT CALISTUS (as far as published numbers go):
  1. a small box, 0.6 m long and 0.4 m wide (GCAT), long axis toward the Earth;
  2. one deployed wing each side, giving the 2.0 m span (GCAT 'Box+ pan');
  3. an IoT payload: a flat array of patch elements on the Earth face (the mission is an IoT demonstration);
  4. TT&C whips, GNSS and star tracker as every small LEO demonstrator of this class carries.
WHAT IS OURS (all guessed): the 0.30 m depth; which face is which; two panels per wing of 0.38 x 0.55 m and the cell count; the
patch array's 4 x 4 layout and size; the silver foil, white radiator and grey end faces; the two whips; every small part. No propulsion
is drawn (none is published).
Metres, the app's axes: Earth face (patch array, whips) +Z, long axis Z, wings out of +/-X, cells +Y.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "espace-calistus"

FOIL = "#B9BCC2"        # silver MLI, crinkled
GREY = "#8E949C"        # end faces, brackets
WHITE = "#E4E6E6"       # radiator, star-tracker shade, whip bases
DARK = "#22252B"        # rails, yokes, board, tracker eye
PATCH = "#D9CFB4"       # the payload's patch elements
CELL = "#1B2A55"
FRAME = "#3A3F48"
ROD = "#BFC3C8"
GOLD = "#B48A3A"        # GNSS patch, hold-down bushes


class P:
    BX, BY, BZ = 0.40, 0.30, 0.60      # between wing faces (GCAT width), depth (ours), Earth axis (GCAT length)
    PW, PL = 0.38, 0.55                # one panel: along X, along Z
    GAP, YOKE = 0.012, 0.02
    CELLS = (10, 8)                    # along Z, along X
    WHIP_L = 0.45


def body(m, p):
    bx, by, bz = p.BX, p.BY, p.BZ
    m.add("foil", "foil", FOIL, lib.box((0, 0, 0), (bx, by, bz), crinkle=0.004, seed=5, div=0.05, faces="xXY"))
    m.add("radiator", "body", WHITE, lib.box((0, 0, 0), (bx, by, bz), faces="y"))
    m.add("end-faces", "body", GREY, lib.box((0, 0, 0), (bx, by, bz), faces="z"))
    # the Earth face is covered by the payload board (below); the board has no bottom face, so the body's +Z face is left out too
    rails = [lib.box((sx * bx / 2, sy * by / 2, 0), (0.024, 0.024, bz + 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", DARK, lib.merge(rails))


def payload(m, p):
    """The IoT patch array on the Earth face: a dark board 14 mm proud, its top face cut flush into 4 x 4 patch elements."""
    z = p.BZ / 2
    t = 0.014
    su, sv = p.BX - 0.03, p.BY - 0.03
    m.add("board", "body", DARK, lib.box((0, 0, z + t / 2), (p.BX, p.BY, t), faces="xXyY"))
    m.add("board-rim", "body", DARK, lib.tiled_face((0, 0, z + t), (1, 0, 0), (0, 1, 0), p.BX, p.BY, (1, 1), 0.015)[1])
    cells, gaps = lib.tiled_face((0, 0, z + t), (1, 0, 0), (0, 1, 0), su, sv, (4, 4), 0.022, border=0.0)
    m.add("patches", "body", PATCH, cells)
    m.add("board-gaps", "body", DARK, gaps)


def whips(m, p):
    """Two TT&C whips from opposite corners of the Earth face, splayed outward."""
    z = p.BZ / 2
    rods, bases = [], []
    for s in (-1, 1):
        a = V(s * (p.BX / 2 - 0.004), s * (p.BY / 2 - 0.004), z - 0.03)
        d = lib.unit(V(s * 0.5, s * 0.35, 0.8))
        bases.append(lib.frustum(a + V(s * 0.007, s * 0.007, 0), a + V(s * 0.007, s * 0.007, 0) + d * 0.03, 0.01, 0.008, 8))
        rods.append(lib.rod(a + d * 0.03, a + d * p.WHIP_L, 0.003, 6))
    m.add("whip-bases", "body", WHITE, lib.merge(bases))
    m.add("whips", "body", ROD, lib.merge(rods))


def zenith(m, p):
    """The anti-Earth face (-Z): a GNSS patch, an S-band patch, a sun sensor; a star tracker on the radiator side."""
    z = -p.BZ / 2
    m.add("gnss-base", "body", GREY, lib.box((0.08, 0.04, z - 0.006), (0.09, 0.09, 0.012), faces="xXyYz"))
    m.add("gnss", "body", GOLD, lib.box((0.08, 0.04, z - 0.016), (0.06, 0.06, 0.008), faces="xXyYz"))
    m.add("sband", "body", WHITE, lib.box((-0.1, 0.05, z - 0.005), (0.07, 0.07, 0.010), faces="xXyYz"))
    m.add("sun-sensor", "body", DARK, lib.box((-0.1, -0.08, z - 0.007), (0.04, 0.04, 0.014), faces="xXyYz"))
    # star tracker on the -Y (radiator) face near the anti-Earth end, looking out and up
    y = -p.BY / 2
    a = V(0.08, y - 0.03, -p.BZ * 0.32)
    dvec = lib.unit(V(0.0, -0.7, -0.7))
    m.add("st-mount", "body", GREY, lib.box(a + V(0, 0.015, 0), (0.07, 0.03, 0.07), faces="xXyzZ"))
    m.add("st-shade", "body", WHITE, lib.frustum(a, a + dvec * 0.09, 0.03, 0.042, 16, caps=False))
    m.add("st-eye", "body", DARK, lib.disc(a + dvec * 0.004, dvec, 0.026, 14))


def wings(m, p):
    """One wing a side of two panels, in the X-Z plane (cells +Y), on a short black yoke from a hinge bracket."""
    bushes, yokes, hinges = [], [], []
    for s in (-1, 1):
        xr = s * p.BX / 2
        hinges.append(lib.box(V(xr + s * 0.01, 0, 0), (0.02, 0.04, 0.08), faces="yYzZ" + ("X" if s > 0 else "x")))
        x_in = s * (p.BX / 2 + p.YOKE)
        yokes += [lib.rod(V(xr + s * 0.018, 0, 0), V(x_in + s * 0.004, 0, dz * p.PL * 0.3), 0.006, 6) for dz in (-1, 1)]
        for k in range(2):
            xc = s * (p.BX / 2 + p.YOKE + p.PW / 2 + k * (p.PW + p.GAP))
            c = V(xc, 0, 0)
            for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), p.PL, p.PW, p.CELLS, 0.004, FRAME, cell_col=CELL,
                                                  thick=0.018, back_col=FRAME, border=0.012, flush=True):
                m.add("panel", role, col, mesh)
            for dx, dz in ((-0.38, -0.4), (0.38, 0.4)):
                q = c + V(dx * p.PW, 0.009, dz * p.PL)
                bushes.append(lib.frustum(q + V(0, -0.002, 0), q + V(0, 0.010, 0), 0.009, 0.007, 8))
            if k == 0:
                xh = s * (p.BX / 2 + p.YOKE + p.PW + p.GAP / 2)
                bushes += [lib.box(V(xh, 0, dz * p.PL * 0.3), (p.GAP + 0.016, 0.026, 0.04)) for dz in (-1, 1)]
    m.add("hinges", "body", GREY, lib.merge(hinges))
    m.add("yokes", "body", DARK, lib.merge(yokes))
    m.add("bushes", "body", GOLD, lib.merge(bushes))


def build():
    m = Model("espace-calistus")
    body(m, P)
    payload(m, P)
    whips(m, P)
    zenith(m, P)
    wings(m, P)
    return m
