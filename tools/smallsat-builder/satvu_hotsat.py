"""SatVu HOTSAT (smallsat batch, 22 Dec 2026): Satellite Vu's mid-wave infrared (thermal) imaging satellites HOTSAT-1, -2 and -3, built by
SSTL on its Carbonite small-satellite platform (GCAT bus 'DarkCarb', 130 kg, 'Box+cone+1 pan?'), on the part library of
tools/stage-builder/lib.py. Also the shared Carbonite parts: tools/smallsat-builder/sstl_carbsar.py (CarbSAR-IOD) builds on
`core()`, `cell_face()` and `sep_ring()` here.

WHAT MAKES IT HOTSAT (written down before building, and read off SSTL's two clean-room photographs and its render):
  1. an upright box, taller than wide, with a silver aluminium honeycomb frame at its edges and a body-mounted solar panel standing
     off each side face: near-black clipped-corner cells in rows, the copper-red substrate showing between them, a copper border;
  2. ONE of those side panels is hinged at its anti-Earth edge and swings out to stand off the craft's side, tilted toward the sun,
     its cells facing away from the Earth (the '1 pan' of GCAT; the render and ESA's HotSat-2 infographic both show it);
  3. on the Earth face the thermal telescope's barrel in green-gold MLI, standing proud of the box and narrowing to its aperture
     (GCAT's 'cone'), with two black square-horn baffles at opposite corners of that face;
  4. on the anti-Earth face the launch-separation ring with its bolts round a white centre and two copper patch antennas.
Pictures, looked at only (nothing traced, nothing shipped): SSTL's photograph 'Pathfinder-with-flag-cropped-final.jpg' (HOTSAT-1 in the
clean room, three-quarter view from the telescope end, on SSTL's launched-missions page 2020-2029, sstl.co.uk; SSTL, all rights
reserved); SatVu's 'HotSat-1 on the bench at SSTL' (the same unit from the other corner, satellitevu.com news of June 2023; SatVu, all
rights reserved); SSTL's artist's rendition of HotSat-1 in orbit (ESA Earth Online, earth.esa.int/eogateway/missions/hotsat, 'Image
credit: SSTL', and the same render on satellitevu.com); ESA's 'Discovering HotSat-2 thermal data' infographic (its satellite icon;
earth.esa.int, ESA). The clean-room covers, black handling handles and the flag in the photographs are ground equipment: not drawn.
Sizes: 130 kg, 1.0 x 0.5 m and span 1.0 m are GCAT's (satcat.tsv rows 56954, 68465 and satcat100k.tsv row 100924, with '?' on the size);
SSTL lists 160 kg and the Carbonite platform (launched-missions page). The box's 0.60 x 0.60 x 0.80 m is OURS, read off the clean-room
photographs by counting cells (about 14 cells of about 40 mm across a side face, the face about 1.35 times as tall as wide); with the
telescope it makes GCAT's 1.0 m length.
WHAT IS OURS: the box's size (above), the cell grid (13 x 9 rows of two-cell strings drawn as one), the deployed panel's angle (20 degrees
past square, from the render) and which face it comes from, the telescope barrel's diameter (0.38 m) and length, the horns' size, the
separation ring's size, the anti-Earth face's patch antennas (copper patches in the render), and the face under the deployed panel (drawn
bare silver honeycomb with its two hinge brackets: no picture shows it).
Metres, the app's axes for a satellite: Earth face (telescope) +Z, the deployed panel out of -X, the body panels on +/-X and +/-Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "satvu-hotsat"

SILVER = "#BFC4CA"      # aluminium honeycomb frame and core faces
SILVER_D = "#8E959D"    # brackets, bolts, hinges
CELL = "#161B2A"        # triple-junction cells, near black with a blue cast
COPPER = "#B5643C"      # the copper-red cell substrate showing between cells, the panel border
COPPER_D = "#6E3E28"    # the panels' backs and edges
MLI = "#A59A4C"         # the telescope's green-gold MLI
DARK = "#1C1E22"        # the horns, the aperture
WHITE = "#E4E5E2"       # the separation ring's centre
PATCH = "#C9773A"       # copper patch antennas


class P:
    W, H = 0.60, 0.80          # the box: across (X, Y), along the Earth axis (Z)
    POST = 0.028               # corner posts
    STAND = 0.006              # gap between a core face and the panel standing off it
    THICK = 0.012              # body panel
    CELLS = (13, 9)            # across, along Z
    TILT = 20.0                # the deployed panel past square, toward -Z (degrees)
    TEL_R, TEL_L = 0.19, 0.13  # telescope barrel
    TEL_R2, TEL_L2 = 0.15, 0.10


def flush_field(c, u, v, su, sv, nu, nv, margin, gap):
    """One plane cut into nu x nv cells and the strips round and between them (none overlapping): (cells, strips)."""
    c, u, v = V(c), lib.unit(V(u)), lib.unit(V(v))
    ew, eh = (su - 2 * margin - (nu - 1) * gap) / nu, (sv - 2 * margin - (nv - 1) * gap) / nv
    us = [-su / 2 + margin + i * (ew + gap) for i in range(nu)]
    vs = [-sv / 2 + margin + j * (eh + gap) for j in range(nv)]
    rect = lambda a0, a1, b0, b1: lib.grid(c + u * ((a0 + a1) / 2) + v * ((b0 + b1) / 2), u, v, a1 - a0, b1 - b0)
    cells = [rect(a, a + ew, b, b + eh) for a in us for b in vs]
    a0, a1, b0, b1 = -su / 2 + margin, su / 2 - margin, -sv / 2 + margin, sv / 2 - margin
    strips = [rect(-su / 2, su / 2, -sv / 2, b0), rect(-su / 2, su / 2, b1, sv / 2), rect(-su / 2, a0, b0, b1), rect(a1, su / 2, b0, b1)]
    strips += [rect(a0, a1, vs[j] + eh, vs[j + 1]) for j in range(nv - 1)]
    strips += [rect(us[i] + ew, us[i + 1], b, b + eh) for b in vs for i in range(nu - 1)]
    return lib.merge(cells), lib.merge(strips)


def cell_face(m, c, u, v, su, sv, cells, thick, label="body-panel", margin=0.022, gap=0.005, cell_col=CELL, sub_col=COPPER, back_col=COPPER_D):
    """A panel su x sv centred on c, its cells on the u x v face: a substrate box without that face, and that face cut flush into cells
    and the copper strips between them."""
    c, u, v = V(c), lib.unit(V(u)), lib.unit(V(v))
    n = np.cross(u, v)
    R = np.column_stack([u, v, n])
    m.add(label + "-back", "body", back_col, lib.box(c, (su, sv, thick), R, faces="xXyYz"))
    cl, st = flush_field(c + n * thick / 2, u, v, su, sv, cells[0], cells[1], margin, gap)
    m.add(label + "-cells", "solar-panel", cell_col, cl)
    m.add(label + "-sub", "body", sub_col, st)


def core(m, w, h, post=0.028, faces="xXyYzZ"):
    """The Carbonite box: silver honeycomb core faces and the four corner posts proud of the panels' plane (they close the panels' sides)."""
    m.add("core", "body", SILVER, lib.box((0, 0, 0), (w, w, h), faces=faces))
    o = w / 2 + 0.02 - post / 2   # post's outer faces 20 mm outside the core face, 2 mm past the panels' faces
    posts = [lib.box((sx * o, sy * o, 0), (post, post, h + 0.02)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("posts", "body", SILVER, lib.merge(posts))


def side_panels(m, p, skip=()):
    """Body panels standing off the side faces (cells outward), along Z the long way."""
    off = p.W / 2 + p.STAND + p.THICK / 2
    su, sv = p.W - 0.044, p.H - 0.03
    for key, n, u in (("X", (1, 0, 0), (0, 1, 0)), ("x", (-1, 0, 0), (0, -1, 0)), ("Y", (0, 1, 0), (-1, 0, 0)), ("y", (0, -1, 0), (1, 0, 0))):
        if key in skip:
            continue
        n, u = V(n), V(u)
        v = np.cross(n, u)       # u x v = n
        cell_face(m, n * off, u, v, su, sv, p.CELLS, p.THICK)
        # a round sun sensor set in the middle of the field, standing 4 mm proud (the photographs' ring)
        cen = n * (off + p.THICK / 2)
        m.add("sun-sensor", "body", SILVER_D, lib.merge([lib.frustum(cen, cen + n * 0.006, 0.024, 0.024, 14, caps=False), lib.disc(cen + n * 0.006, n, 0.024, 14, r_in=0.013)]))
        m.add("sun-sensor-eye", "body", DARK, lib.disc(cen + n * 0.0045, n, 0.013, 14))


def deployed_panel(m, p):
    """The one deployable panel: hinged at the anti-Earth edge of the -X face, swung out past square by TILT so its cells face -Z."""
    t = math.radians(p.TILT)
    hx, hz = -(p.W / 2 + 0.03), -p.H / 2 + 0.005
    d = V(-math.cos(t), 0, -math.sin(t))       # along the panel, away from the hinge
    v = V(0, 1, 0)
    n = np.cross(d, v)                         # (sin t, 0, -cos t): cells toward -Z
    su, sv = p.H - 0.03, p.W - 0.044
    c = V(hx, 0, hz) + d * (su / 2 + 0.02) - n * (p.THICK / 2 + 0.008)
    cell_face(m, c, d, v, su, sv, (p.CELLS[1], p.CELLS[0]), p.THICK, label="wing")
    # hinge brackets on the -X face's anti-Earth edge and the hinge pins
    br, pins = [], []
    for y in (-0.17, 0.17):
        br.append(lib.box((-(p.W / 2 + 0.014), y, hz + 0.01), (0.028, 0.05, 0.04)))
        a = V(hx, y - 0.03, hz)
        pins.append(lib.frustum(a, a + V(0, 0.06, 0), 0.011, 0.011, 10))
        pins.append(lib.box(V(hx, y, hz) + d * 0.02 - n * 0.006, (0.03, 0.05, 0.016), np.column_stack([d, v, n])))
    m.add("hinges", "body", SILVER_D, lib.merge(br + pins))


def sep_ring(m, z, r_out, r_in, h=0.03, bolts=16, centre_r=0.0):
    """The launch-separation ring on the anti-Earth face (-Z): a dark-grey annulus with its bolts, a white centre plate inside it."""
    a, b = V(0, 0, z), V(0, 0, z - h)
    inner = lib.frustum(a, b, r_in, r_in, 32, caps=False)
    ring = lib.merge([lib.frustum(a, b, r_out, r_out, 32, caps=False), (inner[0], inner[1][:, ::-1]), lib.disc(b, (0, 0, -1), r_out, 32, r_in=r_in)])
    m.add("sep-ring", "body", "#5B6068", ring)
    bl = []
    for k in range(bolts):
        q = 2 * math.pi * (k + 0.5) / bolts
        c = V((r_out + r_in) / 2 * math.cos(q), (r_out + r_in) / 2 * math.sin(q), z - h)
        bl.append(lib.prism(c, (0, 0, -1), 4, 0.012, 0.007))
    m.add("sep-bolts", "body", SILVER_D, lib.merge(bl))
    if centre_r:
        m.add("sep-centre", "body", WHITE, lib.frustum(V(0, 0, z), V(0, 0, z - 0.012), centre_r, centre_r, 28, open_top=False))


def telescope(m, p):
    """The MWIR telescope's barrel standing out of the Earth face (+Z), in green-gold MLI, narrowing to a black sunshade round the aperture."""
    z0 = p.H / 2
    z1 = z0 + p.TEL_L
    z2 = z1 + p.TEL_L2
    seg = 28
    m.add("tel-mli", "foil", MLI, lib.merge([
        lib.frustum((0, 0, z0), (0, 0, z1), p.TEL_R, p.TEL_R, seg, caps=False),
        lib.disc((0, 0, z1), (0, 0, 1), p.TEL_R, seg, r_in=p.TEL_R2),
        lib.frustum((0, 0, z1), (0, 0, z2), p.TEL_R2, p.TEL_R2 * 0.95, seg, caps=False)]))
    # the black sunshade lip and the aperture inside it
    m.add("tel-shade", "body", DARK, lib.merge([lib.frustum((0, 0, z2), (0, 0, z2 + 0.03), p.TEL_R2 * 0.95, p.TEL_R2 * 1.02, seg, caps=False),
                                                lib.disc((0, 0, z2), (0, 0, 1), p.TEL_R2 * 0.95, seg)]))
    m.add("tel-band", "body", SILVER_D, lib.frustum((0, 0, z1 - 0.004), (0, 0, z1 + 0.012), p.TEL_R2 + 0.006, p.TEL_R2 + 0.006, seg, caps=False))
    # two black square-horn baffles at opposite corners of the Earth face
    horns = []
    for sx, sy in ((-1, -1), (1, 1)):
        c = V(sx * (p.W / 2 - 0.07), sy * (p.W / 2 - 0.07), z0)
        horns.append(lib.prism(c, (0, 0, 1), 4, 0.05, 0.03))
        horns.append(lib.prism(c + V(0, 0, 0.03), (0, 0, 1), 4, 0.05, 0.08, across_end=0.12))
    m.add("horns", "body", DARK, lib.merge(horns))
    # an electronics box beside the barrel (the photographs show units round the bagged telescope)
    m.add("unit", "body", SILVER_D, lib.box((0.0, -(p.W / 2 - 0.06), z0 + 0.03), (0.16, 0.08, 0.06)))


def zenith(m, p):
    z = -p.H / 2
    sep_ring(m, z, 0.2, 0.17, centre_r=0.12)
    m.add("patches", "body", PATCH, lib.merge([lib.box((x, 0.2, z - 0.006), (0.07, 0.05, 0.012)) for x in (-0.11, 0.11)]))
    m.add("brackets", "body", DARK, lib.merge([lib.box((x, -0.22, z - 0.01), (0.05, 0.04, 0.02)) for x in (-0.16, 0.16)]))


def build():
    p = P
    m = Model("satvu-hotsat")
    core(m, p.W, p.H, p.POST)
    side_panels(m, p, skip=("x",))
    deployed_panel(m, p)
    telescope(m, p)
    zenith(m, p)
    return m
