"""exactView-1 (EV-1, ex ADS-1b; built by SSTL on the SSTL-100 platform for COM DEV International and exactEarth; smallsat batch, 22 Dec 2026):
the 95-100 kg AIS ship-tracking microsatellite launched 22 Jul 2012 on a Soyuz-Fregat from Baikonur, sold to Myriota in 2020.
On the part library of tools/stage-builder/lib.py.

WHAT MAKES IT EXACTVIEW-1 (written down before building, read off SSTL's test-chamber photograph):
  1. an SSTL-100 cube of about 0.6 m whose side faces are body-mounted solar arrays: a 12 x 12-looking grid of dark-blue cells with silver
     lines, a narrow dark band of small boxes along the top edge;
  2. ONE deployable solar panel, the same size as a side face, with a copper-orange frame and orange cell-row lines and orange hold-down
     pads (stowed against one face in the photograph, swung out in orbit);
  3. a small square window with a round lens in the middle of one cell face;
  4. on the end face two coiled whip antennas standing up, one rising out of a white cone, and a small gold dome.
References, looked at only (nothing traced, nothing shipped):
  - 'exactView-1 during environmental testing at Rutherford Appleton Laboratories. Photo courtesy of SSTL.' (SatNews, 8 Jul 2012,
    satnews.com/images_upload/582156065/SSTL_exactView1.jpg; SSTL, all rights reserved): everything above.
  - 'exactView-1 being lifted on to the Fregat, photo courtesy of SSTL.' (SatNews, 26 Jul 2012): the stowed panel and cell faces from below,
    too small for detail.
Sizes: 'the 100kg exactView-1', 'based on the SSTL-100 platform', 'an additional deployable solar panel': SSTL press release 22 Jul 2012
(sstl.co.uk/media-hub/latest-news/2012/sstl-announces-the-successful-launch-of-exactview-, read 22 Dec 2026); 'S- and C-band links' and
'about 100 kg': SatNews 8 Jul 2012 (read 22 Dec 2026); 95 kg, 0.6 x 0.6 m, span 0.9 m (flagged uncertain), 'Box+ 1 pan': GCAT S38709
(J. McDowell, read 22 Dec 2026). The face sizes are GCAT's 0.6 m; the height ratio is measured off the photograph (about as tall as wide).
WHAT IS OURS: how the panel deploys. No in-orbit picture shows it; we swing it 90 degrees about the face's vertical edge so it stands out
sideways with its cells facing +Y (the app's convention), a span of 1.24 m against GCAT's uncertain 0.9 m. Also ours: which end is the
Earth end (we put the whips there, as AIS needs the Earth; the photograph shows them on the end away from the test stand), the faces the
photograph does not show (drawn like the cell face it shows), the cell counts (fewer than the real small cells), the coil's turns, the
S-band patches and C-band horn on the end face, and the base ring.
Metres, the app's axes: Earth end (whips) +Z, the deployed panel out of the -X face, cells +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "exactview-1"

CELL = "#18203A"        # dark-blue cells
LINE = "#B4BAC2"        # silver lines between body cells
ORANGE = "#C8642A"      # the deployable panel's frame, lines and pads
BACK = "#3A3F48"        # panel back, dark bands
DARK = "#23262C"
GREY = "#8E949B"        # base, brackets
WHITE = "#E6E8EA"       # cone, patches
GOLD = "#C9A04A"        # the small dome
LENS = "#4C8FB0"
ROD = "#C4C8CD"         # the whips

S = 0.60                # cube edge (GCAT 0.6 m)
BAND = 0.07             # the dark band along the Earth-end edge of each cell face
PW, PH = 0.58, 0.60     # deployable panel: width (out from the body), height
PT = 0.025


def body(m):
    h = S / 2
    cells, lines, bands = [], [], []
    # +Y, +X, -Y: cell faces; u along the face (horizontal), v = +Z, normal = u x v outward
    for n, u in ((V(0, 1, 0), V(-1, 0, 0)), (V(1, 0, 0), V(0, 1, 0)), (V(0, -1, 0), V(1, 0, 0))):
        c = n * h
        cm, gm = lib.tiled_face(c + V(0, 0, -BAND / 2), u, V(0, 0, 1), S, S - BAND, (7, 7), 0.006, border=0.012)
        cells.append(cm); lines.append(gm)
        bands.append(lib.grid(c + V(0, 0, h - BAND / 2), u, V(0, 0, 1), S, BAND))
    m.add("cells", "solar-panel", CELL, lib.merge(cells))
    m.add("cell-lines", "body", LINE, lib.merge(lines))
    m.add("bands", "body", BACK, lib.merge(bands))
    # -X: the face under the stowed panel: a grey radiator plate; +Z and -Z ends grey
    m.add("ends", "body", GREY, lib.merge([lib.grid(V(-h, 0, 0), V(0, -1, 0), V(0, 0, 1), S, S),
                                           lib.grid(V(0, 0, h), V(1, 0, 0), V(0, 1, 0), S, S, 2, 2),
                                           lib.grid(V(0, 0, -h), V(0, 1, 0), V(1, 0, 0), S, S, 2, 2)]))
    # corner rails along the vertical edges, 6 mm past the end faces
    rails = [lib.box((sx * h, sy * h, 0), (0.014, 0.014, S + 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", DARK, lib.merge(rails))
    # small boxes along the bands
    bx = []
    for n, u in ((V(0, 1, 0), V(-1, 0, 0)), (V(1, 0, 0), V(0, 1, 0)), (V(0, -1, 0), V(1, 0, 0))):
        for k, w in ((-0.18, 0.08), (0.02, 0.10), (0.2, 0.06)):
            bx.append(lib.box(n * (h + 0.01) + u * k + V(0, 0, h - BAND / 2), (abs(u[0]) * w + abs(n[0]) * 0.02 + 0.001,
                                                                                 abs(u[1]) * w + abs(n[1]) * 0.02 + 0.001, 0.045)))
    m.add("band-boxes", "body", GREY, lib.merge(bx))
    # the lens window in the middle of the +Y face, 8 mm proud
    m.add("window", "body", WHITE, lib.box(V(0, h + 0.004, -0.04), (0.12, 0.008, 0.12)))
    m.add("lens", "body", LENS, lib.frustum(V(0, h + 0.008, -0.04), V(0, h + 0.03, -0.04), 0.038, 0.03, 16))
    m.add("lens-eye", "body", DARK, lib.disc(V(0, h + 0.036, -0.04), V(0, 1, 0), 0.02, 12))  # 6 mm proud of the lens (1 mm fought it)


def panel(m):
    """The deployable panel out of -X, in the X-Z plane at the +Y edge, cells +Y; hinge brackets at the corner; orange pads."""
    h = S / 2
    y = h - 0.03
    xc = -h - 0.02 - PW / 2
    c = V(xc, y, 0)
    m.addmany("panel", lib.cell_panel(c, V(0, 0, 1), V(1, 0, 0), PH, PW, (10, 6), 0.006, ORANGE, cell_col=CELL, thick=PT,
                                      back_col=BACK, border=0.02, flush=True))
    hinges = [lib.box(V(-h - 0.012, y, sz * 0.2), (0.036, 0.042, 0.05)) for sz in (-1, 1)]  # 8 mm past the panel's faces
    m.add("hinges", "body", DARK, lib.merge(hinges))
    pads = []
    for dx, dz in ((0.1, 0.22), (0.1, -0.22), (-0.1, 0.05), (-0.1, -0.12), (0.1, 0.0)):
        q = c + V(dx, PT / 2, dz)
        pads.append(lib.box(q + V(0, 0.004, 0), (0.03, 0.008, 0.035)))
    m.add("pads", "body", ORANGE, lib.merge(pads))
    # hold-down cups on the -X face (where the stowed panel was held)
    cups = [lib.frustum(V(-h, yy, zz), V(-h - 0.02, yy, zz), 0.02, 0.016, 10) for yy, zz in ((0.1, 0.22), (0.1, -0.22), (-0.1, 0.05), (-0.1, -0.12))]
    m.add("cups", "body", ORANGE, lib.merge(cups))


def coil(base, length, r, turns):
    """A coiled whip: a thin core and a stack of alternating fat and thin rings (the coil read at map distance)."""
    parts = [lib.rod(base, base + V(0, 0, length), r * 0.5, 6)]
    n = turns
    for k in range(n):
        z0 = base[2] + length * (0.08 + 0.9 * k / n)
        parts.append(lib.frustum(V(base[0], base[1], z0), V(base[0], base[1], z0 + length * 0.9 / n * 0.55), r, r, 8))
    return lib.merge(parts)


def earth_end(m):
    h = S / 2
    z = h
    # the white cone and its coiled whip, near the (-X, -Y) corner; a second whip near (-X, +Y)
    a = V(-0.20, -0.18, z)
    m.add("cone", "body", WHITE, lib.frustum(a, a + V(0, 0, 0.13), 0.05, 0.008, 16))
    b = V(-0.22, 0.22, z)
    m.add("whip-base", "body", DARK, lib.frustum(b, b + V(0, 0, 0.03), 0.018, 0.014, 10))
    m.add("whips", "body", ROD, lib.merge([coil(a + V(0, 0, 0.12), 0.24, 0.009, 7), coil(b + V(0, 0, 0.03), 0.28, 0.008, 8)]))
    m.add("gps", "body", GOLD, lib.dome(V(-0.06, -0.02, z), 0.03, axis=(0, 0, 1), nlat=3, nlon=12, height=0.02))
    m.add("patches", "body", WHITE, lib.merge([lib.box(V(0.15, 0.15, z + 0.005), (0.08, 0.08, 0.01)),
                                               lib.box(V(0.15, -0.15, z + 0.005), (0.08, 0.08, 0.01))]))
    m.add("horn", "body", DARK, lib.frustum(V(0.10, 0.0, z), V(0.10, 0.0, z + 0.07), 0.02, 0.045, 12, caps=False))
    m.add("horn-foot", "body", GREY, lib.box(V(0.10, 0.0, z + 0.006), (0.06, 0.06, 0.012)))


def base(m):
    """The anti-Earth end: a darker tray and the separation ring."""
    h = S / 2
    m.add("tray", "body", BACK, lib.box(V(0, 0, -h - 0.015), (S - 0.04, S - 0.04, 0.03), faces="xXyYz"))
    m.add("sep-ring", "body", GREY, lib.frustum(V(0, 0, -h - 0.03), V(0, 0, -h - 0.06), 0.16, 0.16, 24, caps=False))
    m.add("sep-lip", "body", GREY, lib.disc(V(0, 0, -h - 0.06), V(0, 0, -1), 0.175, 24, r_in=0.16))


def build():
    m = Model("exactview-1")
    body(m)
    panel(m)
    earth_end(m)
    base(m)
    return m
