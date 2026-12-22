"""NEONSAT (New-space Earth Observation Satellite constellation, KAIST SaTReC with Satrec Initiative, South Korea; smallsat batch, 21 Dec 2026): the ~100 kg optical
microsatellites NEONSAT-1 (2024), NEONSAT-1A (2026) and NEONSAT-02 ... -06 (Nuri flight 5, 2026), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT NEONSAT (written down before building, read off the flight-unit photographs and KAIST's 1:1 display model):
  1. a squat square bus box, silver-white frame with gold-coloured corner rails, every side face carrying a stowed solar panel (two dark cell columns);
  2. on top of the box (the Earth end) a gold-foil camera section twice as tall as the box: a stepped, widening foil skirt, then a narrower square tube whose
     mouth is a foil collar with four ears;
  3. in orbit the four side panels swing out about the box's back edges into a flat "+" (windmill) of four two-segment wings behind the bus, cells facing away
     from the camera;
  4. a small silver horn antenna and star-tracker stubs sticking out of the foil skirt; a bronze back plate with patch antennas.
References, looked at only (nothing traced or shipped): KAIST News 2026-10-06 (mng_no 67890 Korean / 67930 English) photographs of the five NEONSAT 2-6 flight units
in the Naro clean room (on stands, and stacked on Nuri's payload adapter) and the KAIST/KASA concept-of-operations illustration (deployed "+" wings, orange camera);
korea.kr policy briefing 2024-04-23 (newsId 148928464, KOGL type 1 with attribution): MSIT photographs of KAIST's 1:1 deployed model in front of the shipping
container, and of NEONSAT-1 on Electron's kick stage at Rocket Lab.
Sizes: GCAT (J. McDowell, read 2026-12-21): 100 kg, length 1.0 m, diameter 0.5 m, span 1.0 m, "Box+Cyl+ 4 pan". The box width 0.48 m is GCAT's 0.5 m diameter;
the other heights are ratios measured off the Rocket Lab photograph (box 0.55 of its width tall, skirt 0.47, tube 0.58 and 0.53 of the box width wide).
WHAT IS OURS: the wing length. GCAT's 1.0 m span would make each wing a single 0.26 m panel; the 1:1 display model's wings are each longer than the box is wide,
and the flight units' stowed panels show two cell columns per face (a two-layer stack), so we fold each wing as two 0.27 m segments (span 1.6 m) -- the model
photograph wins over the catalogue's span. Also ours: the cell counts, the back-plate fittings, the horn and star-tracker positions, the foil's wrinkles.
Metres, the app's axes: camera aperture (Earth end) on +Z, box at the -Z end, wings in the plane of the back face (out of +/-X and +/-Y), cells facing -Z
(this is a four-wing windmill, so the cells cannot all face +Y as on two-wing craft).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "neonsat"

GOLD = "#C98A3A"        # the foil (copper-gold Kapton in the clean-room photographs)
FRAME = "#C9CDD2"       # silver-white bus frame
RAIL = "#B8953E"        # gold-coloured corner rails and hinge lines
CELL = "#1B2133"
PANEL = "#3B3F46"       # panel substrate / back
BRONZE = "#8C6A3E"      # the back plate (bronze in the display model)
SILVER = "#B9BDC4"
DARK = "#1E2026"
WHITE = "#E6E8EA"

BW, BH = 0.48, 0.27     # box: width (GCAT diameter), height
Z0 = -0.43              # back face of the box
ZB = Z0 + BH            # top of the box, where the foil starts
SK = (0.48, 0.40, 0.33)  # foil skirt: three steps, widths
SKH = 0.225             # skirt height
TW, TH = 0.255, 0.28    # camera tube: width, height
WL, WW, WG = 0.27, 0.40, 0.012  # one wing segment: length, width, gap


def bus(m):
    """The box: a silver-white frame, gold-coloured corner rails; with the wings out, each side face is a grey panel with harness boxes and a wing hold-down."""
    zc = Z0 + BH / 2
    m.add("bus", "body", FRAME, lib.box((0, 0, zc), (BW - 0.01, BW - 0.01, BH)))
    rails = [lib.box((sx * (BW / 2 - 0.01), sy * (BW / 2 - 0.01), zc), (0.022, 0.022, BH + 0.008)) for sx in (-1, 1) for sy in (-1, 1)]  # ends 4 mm past the box's faces (2 mm fought them, smallsat-2)
    rails += [lib.box((0, 0, z), (BW + 0.002, BW + 0.002, 0.012), faces="xXyY") for z in (Z0 + 0.006, ZB - 0.006)]
    m.add("bus-rails", "body", RAIL, lib.merge(rails))
    # side faces: dark avionics panels and small boxes seen behind the stowed wings in the clean-room photographs
    dark, boxes = [], []
    for k in range(4):
        a = k * math.pi / 2
        n = V(math.cos(a), math.sin(a), 0)
        t = V(-math.sin(a), math.cos(a), 0)
        c = n * (BW / 2 - 0.004)
        dark.append(lib.grid(c + n * 0.002 + V(0, 0, zc - 0.01), t, V(0, 0, 1), BW - 0.12, BH - 0.09))
        dark.append(lib.box(c + t * 0.14 + V(0, 0, zc - 0.02) + n * 0.01, (0.05, 0.016, 0.012), np.column_stack([t, n, V(0, 0, 1)])))
        R = np.column_stack([t, V(0, 0, 1), n])
        for dx, dz in ((-0.12, 0.05), (0.1, -0.04), (0.0, 0.07)):
            boxes.append(lib.box(c + t * dx + V(0, 0, zc + dz) + n * 0.012, (0.06, 0.04, 0.02), R))
    m.add("bus-faces", "body", "#8E949B", lib.merge(dark))
    m.add("bus-boxes", "body", SILVER, lib.merge(boxes))
    # back plate: bronze, with S-band / GNSS patches and a star tracker's square baffle
    m.add("back-plate", "body", BRONZE, lib.box((0, 0, Z0 - 0.006), (BW - 0.02, BW - 0.02, 0.012)))
    pat = [lib.box((x, y, Z0 - 0.015), (0.06, 0.06, 0.006)) for x, y in ((-0.12, -0.12), (0.12, 0.12), (0.12, -0.12))]
    m.add("patches", "body", WHITE, lib.merge(pat))
    m.add("back-gear", "body", SILVER, lib.merge([lib.frustum((-0.12, 0.12, Z0 - 0.012), (-0.12, 0.12, Z0 - 0.05), 0.03, 0.03, 14),
                                                   lib.box((0.0, 0.0, Z0 - 0.02), (0.12, 0.08, 0.02))]))


def foil_payload(m):
    """The camera section in its foil: a stepped skirt widening down to the box, the square tube, the collar with four ears, the dark aperture."""
    parts = []
    h = SKH / 3
    for i, w in enumerate(SK):
        z = ZB + h * (i + 0.5)
        parts.append(lib.box((0, 0, z), (w, w, h + 0.004), crinkle=0.008, seed=3 + i, div=0.05))
    zt0 = ZB + SKH
    parts.append(lib.box((0, 0, zt0 + TH / 2), (TW, TW, TH), crinkle=0.007, seed=11, div=0.05, faces="xXyY"))
    zc = zt0 + TH
    parts.append(lib.box((0, 0, zc + 0.03), (TW + 0.05, TW + 0.05, 0.06), crinkle=0.006, seed=17, div=0.05, faces="xXyYz"))
    for sx, sy in ((-1, -1), (1, -1), (-1, 1), (1, 1)):  # the four ears at the collar's corners
        parts.append(lib.box((sx * (TW / 2 + 0.035), sy * (TW / 2 + 0.01), zc + 0.035), (0.05, 0.05, 0.05), crinkle=0.005, seed=21 + sx + 2 * sy, div=0.05))
    # a foil bulge on one face of the skirt (the electronics box under the blanket, -X side in the photographs)
    parts.append(lib.box((-0.2, 0.0, ZB + 0.12), (0.1, 0.22, 0.12), crinkle=0.008, seed=31, div=0.05))
    m.add("foil", "foil", GOLD, lib.merge(parts))
    # the collar's top rim (a thin frame) and the dark aperture with the camera's front ring
    m.add("aperture", "body", DARK, lib.disc((0, 0, zc + 0.061), (0, 0, 1), TW / 2 - 0.005, 24))
    m.add("aperture-ring", "body", SILVER, lib.disc((0, 0, zc + 0.062), (0, 0, 1), TW / 2 + 0.01, 24, r_in=TW / 2 - 0.005))
    m.add("lens", "body", "#2C3550", lib.disc((0, 0, zc + 0.03), (0, 0, 1), 0.08, 20))


def appendages(m):
    """The silver horn antenna (X-band downlink) on the +Y side of the skirt, two star-tracker stubs, red-tipped launch-lock pins removed."""
    zs = ZB + 0.12
    base = V(0.06, SK[1] / 2 + 0.03, zs)
    m.add("horn", "body", SILVER, lib.merge([lib.frustum(base, base + V(0, 0.0, 0.11), 0.018, 0.045, 16, open_top=True),
                                            lib.box(base - V(0, 0.0, 0.02), (0.05, 0.05, 0.04))]))
    st = []
    for p, d in ((V(-SK[1] / 2 - 0.01, 0.13, ZB + 0.15), V(-0.7, 0.3, 0.65)), (V(0.13, -SK[1] / 2 - 0.01, ZB + 0.15), V(0.3, -0.7, 0.65))):
        d = d / np.linalg.norm(d)
        st.append(lib.frustum(p, p + d * 0.07, 0.024, 0.03, 14))
    m.add("star-trackers", "body", DARK, lib.merge(st))
    m.add("st-rims", "body", RAIL, lib.merge([lib.torus(p + (d / np.linalg.norm(d)) * 0.07, d, 0.03, 0.004, 14, 4)
                                              for p, d in ((V(-SK[1] / 2 - 0.01, 0.13, ZB + 0.15), V(-0.7, 0.3, 0.65)),
                                                           (V(0.13, -SK[1] / 2 - 0.01, ZB + 0.15), V(0.3, -0.7, 0.65)))]))


def wings(m):
    """Four wings, one off each side face, hinged at the box's back edge and laid flat in the back-face plane; each two segments long, cells on -Z."""
    hinges = []
    for k in range(4):
        a = k * math.pi / 2
        n = V(math.cos(a), math.sin(a), 0)   # out along the wing
        t = V(-math.sin(a), math.cos(a), 0)  # across the wing
        for s in range(2):
            r = BW / 2 + WG + WL / 2 + s * (WL + WG)
            c = n * r + V(0, 0, Z0 - 0.004)
            # u = n, v = -t so that u x v = -Z: the cells face away from the camera
            for role, col, mesh in lib.cell_panel(c, n, -t, WL, WW, (4, 6), 0.004, RAIL, cell_col=CELL, thick=0.012, back_col=PANEL, border=0.012, flush=True):
                m.add("wing", role, col, mesh)
            # the hinge line at the inner edge of this segment
            hc = n * (r - WL / 2 - WG / 2) + V(0, 0, Z0 - 0.004)
            hinges.append(lib.rod(hc - t * (WW / 2 - 0.03), hc + t * (WW / 2 - 0.03), 0.006, 6))
        # the panel's grey back (+Z side) shows a central stiffener rib and hold-down cups
        hinges.append(lib.box(n * (BW / 2 + WG + WL + WG / 2) + V(0, 0, Z0 + 0.006), (0.02, 0.02, 0.008),
                              np.column_stack([n, t, V(0, 0, 1)])))
    m.add("hinges", "body", SILVER, lib.merge(hinges))


def build():
    m = Model("neonsat")
    bus(m)
    foil_payload(m)
    appendages(m)
    wings(m)
    return m
