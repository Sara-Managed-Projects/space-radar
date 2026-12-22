"""ALSAT-1B (smallsat batch 6, 22 Dec 2026): the Algerian Space Agency's (ASAL) 12 m / 24 m medium-resolution imaging microsatellite, built
by Surrey Satellite Technology Ltd (SSTL) on its SSTL-100 platform with assembly, integration and imager test by ASAL in Oran (NORAD 41785,
PSLV-C35, 26 Sept 2016, Disaster Monitoring Constellation). On the part library of tools/stage-builder/lib.py.

WHAT MAKES IT ALSAT-1B / SSTL-100 (written down before building, read off SSTL's clean-room photograph):
  1. a plain cube about 0.6 m a side, no wings: three side faces are body-mounted solar panels nearly edge to edge, a brown-copper PCB
     face carrying a fine grid of dark cells in rows, with a few copper pads (two U-shaped tabs at the top edge, squares in the field) and
     short black bars on it;
  2. the fourth side face is bare, pale (rose-tinted) aluminium in its upper part, with a gold, finned lens barrel standing out of a
     square window at about 45 degrees, and a smaller cell panel across its lower part;
  3. dark corner posts with bolt heads along the cube's vertical edges;
  4. on one end deck a short mast carrying a gold-taped cylindrical head; on the other the launcher interface.
Pictures, looked at only (SSTL, all rights reserved; nothing traced, nothing shipped): 'AlSat-1B: Launched 2016' photograph
(sstl.co.uk/space-portfolio/launched-missions/2010-2019/alsat-1b-launched-2016, file Alsat1b-4345-med-res.jpg), the same scene in SSTL's
launch press release of 26 Sept 2016 ('AlSat-1B in manufacture, September 2015', page 3) and 'ASAL engineers with AlSat-1B, September 2015'
(page 2, the craft small in the background). These show only two side faces and the top deck; the other faces are ours.
Sizes: 100 kg, SSTL-100 platform, 24 m MS and 12 m pan imagers, S- and X-band downlinks: SSTL press releases of 10 July 2014 and 26 Sept
2016 and the SSTL mission page (read 22 Dec 2026). 103 kg, 0.6 m, 'Box + Ant': GCAT (planet4589.org, read 22 Dec 2026). Three body-mounted
panels, butane resistojets: Wikipedia 'Alsat-1B' (read 22 Dec 2026). The faces read as near-square in the photograph, so a 0.60 m cube.
WHAT IS OURS: which deck faces the Earth (we put the deck with the mast on +Z and draw the two imager apertures there; the photograph does
not show them, and no source says which face they look through), what the gold lens barrel is (we draw it as seen: it may be a star
tracker or a camera), the far two side faces (a third full panel on +X, as Wikipedia's 'three panels' and the photograph's partial panel
imply), the cell count (7 x 10 per face; the photograph shows many more, smaller cells in rows), the antennas' and resistojets' sizes and places.
Metres, the app's axes: Earth deck +Z, the bare face -Y, full panels on +X, -X and +Y (cells face out of each).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "alsat-1b"

STRUCT = "#C6B2A6"      # the bare, rose-tinted aluminium of the bare face and decks
POST = "#33363D"        # corner posts, black bars, lens rim
BOLT = "#9EA3AA"        # bolt heads, separation ring, nozzles
PCB = "#7E4A2C"         # the brown-copper panel board (gaps between cells, panel edge)
CELL = "#1A1E2A"        # dark cells
PAD = "#C27A4A"         # copper pads
GOLD = "#C9A04A"        # the lens barrel, the mast head's tape
WHITE = "#E6E8E8"       # patch antennas, mast tube
DARK = "#121418"        # apertures, lens glass

S = 0.60                # cube side
PT = 0.012              # panel thickness (board stands off the structure)
CELLS = (7, 10)         # across, along the face's height (Z)


def panel(m, n, u, v, su, sv, c, cells, label):
    """A body-mounted panel: board (PCB) with a flush cell face, normal n = u x v."""
    for role, col, mesh in lib.cell_panel(c, u, v, su, sv, cells, 0.004, PCB, cell_col=CELL, thick=PT, back_col=PCB, border=0.01, flush=True):
        m.add(label, role, col, mesh)


def body(m):
    h = S / 2
    m.add("structure", "body", STRUCT, lib.box((0, 0, 0), (S, S, S)))
    # corner posts: dark, 8 mm proud of each side face and of the panels' cell face
    posts = [lib.box((sx * (h - 0.004), sy * (h - 0.004), 0), (0.034, 0.034, S + 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("posts", "body", POST, lib.merge(posts))
    bolts = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            for z in (-h + 0.06, 0.0, h - 0.06):
                for nx, ny in ((sx, 0), (0, sy)):
                    c = V(sx * (h - 0.004) + nx * 0.019, sy * (h - 0.004) + ny * 0.019, z)
                    bolts.append(lib.box(c, (0.008 if nx else 0.012, 0.008 if ny else 0.012, 0.012)))
    m.add("bolts", "body", BOLT, lib.merge(bolts))

    # the three full panels: +X, -X, +Y; cells in rows, copper pads and black bars standing 5 mm proud
    pw = S - 0.05
    pads, bars = [], []
    for n, u in (((1, 0, 0), (0, 1, 0)), ((-1, 0, 0), (0, -1, 0)), ((0, 1, 0), (-1, 0, 0))):
        n, u = V(n), V(u)
        v = np.cross(n, u)
        c = n * (h + 0.001 + PT / 2)
        panel(m, n, u, v, pw, pw, c, CELLS, "panel")
        face = n * (h + 0.001 + PT)
        for du in (-0.06, 0.06):
            pads.append(lib.box(face + u * du + v * (pw / 2 - 0.03) + n * 0.0025, np.abs(u) * 0.04 + np.abs(v) * 0.05 + np.abs(n) * 0.005))
        for du, dv in ((0.0, 0.05), (0.0, -0.22)):
            pads.append(lib.box(face + u * du + v * dv + n * 0.0025, np.abs(u) * 0.045 + np.abs(v) * 0.045 + np.abs(n) * 0.005))
        bars.append(lib.box(face + u * 0.06 + v * 0.16 + n * 0.0025, np.abs(u) * 0.13 + np.abs(v) * 0.022 + np.abs(n) * 0.005))
        bars.append(lib.box(face + u * 0.06 + v * (-0.27) + n * 0.0025, np.abs(u) * 0.13 + np.abs(v) * 0.018 + np.abs(n) * 0.005))
    # the bare face (-Y): a smaller panel across its lower part
    n, u = V(0, -1, 0), V(1, 0, 0)
    v = np.cross(n, u)
    ph = 0.2
    panel(m, n, u, v, pw, ph, n * (h + 0.001 + PT / 2) + v * (-h + 0.025 + ph / 2), (CELLS[0], 3), "panel")
    m.add("pads", "body", PAD, lib.merge(pads))
    m.add("bars", "body", POST, lib.merge(bars))


def lens(m):
    """The gold finned lens barrel out of a dark square window in the bare face's upper part, leaning ~45 degrees down and sideways."""
    h = S / 2
    c0 = V(0.12, -h, 0.02)
    m.add("window", "body", POST, lib.box(c0 + V(0, -0.006, 0), (0.15, 0.012, 0.15)))
    d = lib.unit(V(-0.55, -1.0, -0.35))
    a = c0 + V(0, -0.006, 0)
    m.add("barrel", "body", GOLD, lib.frustum(a, a + d * 0.15, 0.052, 0.05, 18, caps=False))
    fins = [lib.frustum(a + d * t, a + d * (t + 0.01), 0.057, 0.057, 18, caps=False) for t in (0.05, 0.08, 0.11)]
    m.add("fins", "body", GOLD, lib.merge(fins))
    m.add("rim", "body", POST, lib.frustum(a + d * 0.15, a + d * 0.165, 0.056, 0.056, 18, caps=False))
    m.add("glass", "body", DARK, lib.disc(a + d * 0.145, d, 0.05, 18))
    # sun sensor on the bare face
    m.add("sun-sensor", "body", BOLT, lib.box((-0.16, -h - 0.008, 0.18), (0.05, 0.016, 0.05)))
    m.add("sun-glass", "body", DARK, lib.box((-0.16, -h - 0.018, 0.18), (0.03, 0.006, 0.03)))


def earth_deck(m):
    """+Z: the mast with its gold-taped head (as the photograph shows on the top deck), the two imagers' apertures, S- and X-band antennas."""
    z = S / 2
    feet = []
    for k in range(4):
        a = math.radians(45 + 90 * k)
        feet.append(lib.rod(V(0.11 * math.cos(a), 0.11 * math.sin(a), z), V(0.03 * math.cos(a), 0.03 * math.sin(a), z + 0.06), 0.007, 6))
    m.add("mast-feet", "body", BOLT, lib.merge(feet))
    m.add("mast", "body", WHITE, lib.frustum((0, 0, z + 0.05), (0, 0, z + 0.18), 0.045, 0.045, 16))
    m.add("mast-head", "body", GOLD, lib.frustum((0, 0, z + 0.18), (0, 0, z + 0.25), 0.055, 0.06, 16))
    m.add("mast-collar", "body", BOLT, lib.frustum((0, 0, z + 0.172), (0, 0, z + 0.184), 0.062, 0.062, 16, caps=False))
    # the two imagers' apertures (pan larger), each a dark disc deep in a short gold-ringed tube
    tubes, eyes = [], []
    for x, y, r in ((-0.15, -0.14, 0.06), (0.16, -0.15, 0.045)):
        tubes.append(lib.frustum((x, y, z), (x, y, z + 0.03), r + 0.012, r + 0.01, 18, caps=False))
        eyes.append(lib.disc((x, y, z + 0.004), (0, 0, 1), r + 0.012, 18))
    m.add("imager-tubes", "body", GOLD, lib.merge(tubes))
    m.add("imager-eyes", "body", DARK, lib.merge(eyes))
    m.add("s-patch", "body", WHITE, lib.box((-0.18, 0.18, z + 0.006), (0.08, 0.08, 0.012)))
    m.add("x-band", "body", WHITE, lib.frustum((0.17, 0.17, z + 0.012), (0.17, 0.17, z + 0.08), 0.035, 0.012, 12))
    m.add("x-base", "body", BOLT, lib.frustum((0.17, 0.17, z), (0.17, 0.17, z + 0.012), 0.045, 0.045, 12))


def back_deck(m):
    """-Z: the launcher interface ring, an S-band patch, a GPS patch and the butane resistojets."""
    z = -S / 2
    m.add("sep-ring", "body", BOLT, lib.frustum((0, 0, z), (0, 0, z - 0.03), 0.12, 0.12, 24, caps=False))
    m.add("s-patch-2", "body", WHITE, lib.box((0.18, -0.18, z - 0.006), (0.08, 0.08, 0.012)))
    m.add("gps", "body", WHITE, lib.dome((-0.18, 0.18, z), 0.04, axis=(0, 0, -1), nlat=3, nlon=14, height=0.02))
    noz = [lib.frustum((x, y, z), (x, y, z - 0.03), 0.006, 0.012, 10, caps=False) for x, y in ((0.2, 0.2), (-0.2, -0.2))]
    m.add("resistojets", "body", BOLT, lib.merge(noz))


def build():
    m = Model("alsat-1b")
    body(m)
    lens(m)
    earth_deck(m)
    back_deck(m)
    return m
