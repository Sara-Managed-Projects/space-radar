"""Orbitworks' Altair-1 (GCAT 'Altair-1', 2026-227Q, NORAD 100897; smallsat batch, 22 Dec 2026): the first of the Altair AI Earth-observation
satellites, built in Abu Dhabi by Orbitworks (Marlan Space and Loft Orbital) on Loft's Longbow bus (derived from the Airbus Arrow bus), launched
1 Oct 2026 on Transporter-18 (GCAT launch A11991); on the part library of tools/stage-builder/lib.py. Not site/models/altair-x258.glb (unrelated).

WHAT MAKES IT ALTAIR (written down before building, read off the two Orbitworks / Loft renders):
  1. a near-cubic Longbow box whose two broad faces are wrapped in gold foil with a fine dot grid, the two other faces in rumpled white-silver
     blanket, silver rails on every edge and gold tape tabs along the blanket faces' edges;
  2. a thin boom out of each gold face near the anti-Earth end (off-centre, the two booms on opposite sides, so the craft is two-fold symmetric),
     each carrying one long single solar panel at its tip (dark cells, a centre spine; dark backs);
  3. on one blanket face a grey box near the top with two angled star trackers under it; on the other a dark box at mid-height;
  4. the Earth end: a gold payload deck overhanging the box, one large and three smaller black sensor apertures, a row of short gold stubs round its
     rim, small white tabs at the corners, and a slim tapered dark antenna mast at one corner pointing at the Earth.
References, looked at only (nothing traced, nothing shipped; all rights reserved by Orbitworks / Loft Orbital, none under a free licence):
  - Orbitworks | Loft render, Loft newsroom card 'Orbitworks Launches the first large scale AI-native constellation...',
    https://loftorbital.com/wp-content/uploads/ai-cathedral-campaign-updated-assets-_newsroom-scaled.jpg (same render credited Loft Orbital on
    thenextweb.com, Sept 2026, satellite-constellation-render-orbit.jpg): gold faces, booms, wings, silver face with its dark box, deck stubs, mast;
  - Loft | Orbitworks render, https://loftorbital.com/wp-content/uploads/ais-phase-2-pr-newsroom-post.jpg (Loft newsroom, Sept 2026, the
    $1 billion programme): the white face with grey box and two star trackers, the Earth deck's four apertures, white tabs and mast, the panel backs;
  - Orbitworks clean-room photograph of an Altair bus in integration (thenationalnews.com, 2 Oct 2026, 'designed and assembled in Abu Dhabi.
    Photo: Orbitworks'): an open frame with harness, used only to confirm the craft is real hardware; no outer shape in it.
Sizes: GCAT (J. McDowell, satcat100k.tsv, read 2026-12-22): 200 kg?, length 1.3 m?, diameter 1.0 m?, span 5.0 m?, 'Prism+2 pan', owner/maker OWORKS (UAE),
bus 'Longbow'. Platform and sensors (optical, SWIR, thermal, hyperspectral, RF; up to eight years): WAM / Zawya / Khaleej Times, 2 Oct 2026.
Our box 0.80 (X, between the gold faces) x 0.95 (Y) x 0.95 (Z) is GCAT's 1.0 m diameter with the renders' proportions; deck, apertures and mast bring
the length to about 1.3 m; boom 0.62 m and panel 1.45 x 0.60 m give GCAT's 5.0 m span.
WHAT IS OURS: the exact box proportions (renders only, no published dimensions), the panel size and cell count, the aperture sizes and places, the number
of deck stubs, the -Z (separation) end's fittings (not seen), which blanket face carries which box, the dot grid's spacing.
Metres, the app's axes: Earth deck, apertures and mast on +Z; gold faces +/-X with the booms out of them; wings along +/-X, cells facing +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "altair-1"

GOLD = "#C99A3C"      # gold foil on the broad faces
DOT = "#9C7428"       # the foil's dot grid and small fittings
DECK = "#B98A33"      # payload deck, rim stubs
BLANK = "#D9DADB"     # white-silver blanket
ALU = "#BFC4CA"       # rails, booms, star trackers, tabs' brackets
GREY = "#9EA3A9"      # box on the +Y face
DARK = "#2A2D33"      # boom hubs, mast, -Y box
CELL = "#1B2238"
BACK = "#3A3D44"      # panel backs and frames
BLACK = "#0F1014"     # apertures
WHITE = "#F0F0EC"     # deck tabs

HX, HY, H = 0.40, 0.475, 0.95   # half-widths and height of the box
Z0, Z1 = -H / 2, H / 2
ZB = Z0 + 0.22                  # boom roots' height (near the anti-Earth end)
BOOM = 0.62
PL, PW = 1.45, 0.60             # panel along X, along Z


def body(m):
    faces = []
    for s, seed in ((1, 3), (-1, 5)):
        x = s * HX
        faces.append(lib.quad(V(x, -HY, Z0), V(x, HY, Z0), V(x, HY, Z1), V(x, -HY, Z1), 8, 8, crinkle=0.004, seed=seed, outward=(s, 0, 0)))
    m.add("gold-faces", "foil", GOLD, lib.merge(faces))
    sides = []
    for s, seed in ((1, 7), (-1, 9)):
        y = s * HY
        sides.append(lib.quad(V(-HX, y, Z0), V(HX, y, Z0), V(HX, y, Z1), V(-HX, y, Z1), 7, 8, crinkle=0.010, seed=seed, outward=(0, s, 0)))
    m.add("blankets", "foil", BLANK, lib.merge(sides))
    # edge rails: open-ended square bars along every edge
    rails = []

    def rail(p0, p1):
        return lib.frustum(p0, p1, 0.016, 0.016, 4, caps=False)
    for sx in (-1, 1):
        for sy in (-1, 1):
            rails.append(rail(V(sx * HX, sy * HY, Z0), V(sx * HX, sy * HY, Z1)))
        for z in (Z0, Z1):
            rails.append(rail(V(sx * HX, -HY, z), V(sx * HX, HY, z)))
    for sy in (-1, 1):
        for z in (Z0, Z1):
            rails.append(rail(V(-HX, sy * HY, z), V(HX, sy * HY, z)))
    m.add("rails", "body", ALU, lib.merge(rails))
    # the gold faces' dot grid (discs 15 mm proud: the foil rumples up to 4 mm) and a square fitting near the middle
    dots = []
    for s in (-1, 1):
        x = s * (HX + 0.015)
        for i in range(7):
            for j in range(7):
                y, z = -HY + 0.09 + j * (2 * HY - 0.18) / 6, Z0 + 0.09 + i * (H - 0.18) / 6
                dots.append(lib.disc((x, y, z), (s, 0, 0), 0.007, 4))
        dots.append(lib.box((s * (HX + 0.02), s * -0.05, 0.02), (0.02, 0.09, 0.07)))
    m.add("dot-grid", "body", DOT, lib.merge(dots))
    # gold tape tabs on the blanket faces' long edges (z3), 25 mm proud
    tabs = []
    for s in (-1, 1):
        y = s * (HY + 0.025)
        for sx in (-1, 1):
            for z in (Z0 + 0.2, Z1 - 0.25):
                tabs.append(lib.box((sx * (HX - 0.03), y, z), (0.03, 0.01, 0.12)))
    m.add("tape-tabs", "body", DECK, lib.merge(tabs))


def faces(m):
    """+Y: the grey box near the anti-Earth end and two angled star trackers under it (z3). -Y: a dark box at mid-height and a small aperture (z2)."""
    y = HY + 0.03
    m.add("box-py", "body", GREY, lib.box((0.02, y + 0.06, Z0 + 0.24), (0.40, 0.12, 0.30)))
    trk, lens = [], []
    for sx in (-1, 1):
        base = V(sx * 0.15, y + 0.04, Z0 + 0.50)
        d = lib.unit(V(sx * 0.5, 0.75, 0.45))
        trk.append(lib.box(base, (0.09, 0.08, 0.09)))
        trk.append(lib.frustum(base + d * 0.03, base + d * 0.12, 0.04, 0.05, 12, open_top=True))
        lens.append(lib.disc(base + d * 0.11, d, 0.042, 12))
    m.add("trackers", "body", ALU, lib.merge(trk))
    y = -HY - 0.03
    m.add("box-my", "body", DARK, lib.box((-0.08, y - 0.06, 0.0), (0.26, 0.12, 0.26)))
    lens.append(lib.box((0.20, y - 0.01, Z0 + 0.15), (0.08, 0.02, 0.10)))
    m.add("tracker-lens", "body", BLACK, lib.merge(lens))


def wings(m):
    """A boom out of each gold face near the anti-Earth end, one long panel at each tip; +X boom off-centre to +Y, -X boom to -Y."""
    for s in (1, -1):
        y = s * 0.18
        root = V(s * HX, y, ZB)
        tip = V(s * (HX + BOOM), y, ZB)
        m.add("boom-hub", "body", DARK, lib.sphere(root + V(s * 0.03, 0, 0), 0.045, 6, 10))
        m.add("boom", "body", ALU, lib.rod(root + V(s * 0.05, 0, 0), tip, 0.014, 8))
        m.add("yoke", "body", DARK, lib.box(tip + V(s * 0.02, 0, 0), (0.06, 0.05, 0.16)))
        c = tip + V(s * (0.05 + PL / 2), 0, 0)
        for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), PW, PL, (4, 12), 0.006, BACK, cell_col=CELL, thick=0.025, border=0.02, flush=True):
            m.add("panel", role, col, mesh)
        # the panel's spine on its back and two hold-down points
        m.add("panel-spine", "body", ALU, lib.box(c + V(0, -0.0165, 0), (PL - 0.04, 0.008, 0.02), faces="xXyzZ"))
        m.add("panel-hd", "body", ALU, lib.merge([lib.disc(c + V(dx, -0.0165, 0.15), (0, -1, 0), 0.02, 8) for dx in (-0.3, 0.35)]))
        # stowage brackets on the gold face (render z2: small fittings at the edges)
        m.add("stow-brackets", "body", ALU, lib.merge([lib.box((s * (HX + 0.03), yy, zz), (0.04, 0.05, 0.05)) for yy in (-0.38, 0.38) for zz in (-0.35, 0.3)]))


def deck(m):
    """The gold Earth deck: four black apertures, a rim of gold stubs, white corner tabs, the mast."""
    zt = Z1 + 0.04
    m.add("deck", "body", DECK, lib.box((0, 0, Z1 + 0.02), (2 * HX + 0.06, 2 * HY + 0.04, 0.04)))
    barrels, lenses = [], []
    for x, y, r, L in ((-0.16, -0.15, 0.12, 0.07), (0.16, -0.22, 0.075, 0.05), (0.02, 0.10, 0.065, 0.05), (0.22, 0.12, 0.05, 0.04)):
        barrels.append(lib.frustum((x, y, zt - 0.005), (x, y, zt + L), r, r, 18, open_top=True))
        lenses.append(lib.disc((x, y, zt + L - 0.01), (0, 0, 1), r * 0.97, 18))
    m.add("barrels", "body", BLACK, lib.merge(barrels))
    m.add("lenses", "body", DARK, lib.merge(lenses))
    stubs = []
    for sx in (-1, 1):
        for k in range(5):
            y = -0.36 + k * 0.18
            stubs.append(lib.frustum((sx * (HX - 0.04), y, zt - 0.005), (sx * (HX - 0.04), y, zt + 0.05), 0.032, 0.032, 10))
    m.add("rim-stubs", "body", DOT, lib.merge(stubs))
    tabs = [lib.box((sx * (HX + 0.05), sy * (HY - 0.12), Z1 + 0.03), (0.03, 0.09, 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    tabs += [lib.box((sx * 0.12, sy * (HY + 0.04), Z1 + 0.03), (0.09, 0.03, 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("deck-tabs", "body", WHITE, lib.merge(tabs))
    p = V(HX - 0.06, -HY + 0.06, zt)
    m.add("mast", "body", DARK, lib.frustum(p, p + V(0, 0, 0.30), 0.028, 0.009, 8))
    m.add("mast-tip", "body", ALU, lib.frustum(p + V(0, 0, 0.30), p + V(0, 0, 0.34), 0.009, 0.004, 6))


def top_end(m):
    """-Z end (not seen face-on): a separation interface and a few silver boxes along its edge (the renders' top-edge kit)."""
    z = Z0 - 0.015
    m.add("sep-plate", "body", GREY, lib.box((0, 0, z), (2 * HX - 0.06, 2 * HY - 0.06, 0.03), faces="xXyYz"))
    m.add("sep-ring", "body", ALU, lib.frustum((0, 0, z - 0.01), (0, 0, z - 0.05), 0.20, 0.20, 20))
    m.add("top-kit", "body", ALU, lib.merge([lib.box((x, 0.32, z - 0.035), (0.10, 0.08, 0.07)) for x in (-0.25, -0.05, 0.2)]
                                           + [lib.box((0.25, -0.30, z - 0.03), (0.08, 0.10, 0.06))]))


def build():
    m = Model("altair_1")
    body(m)
    faces(m)
    wings(m)
    deck(m)
    top_end(m)
    return m
