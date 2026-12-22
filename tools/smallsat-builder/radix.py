"""Fortastra's Watchdog V0 pair, RADIX-MK and RADIX-A (GCAT 'Radix-M' 2026-227BK, NORAD 100940; 'Radix-A' 2026-227BL, NORAD 100941;
smallsat batch, 22 Dec 2026): two maneuverable rendezvous-and-proximity-operations demonstrators, launched 1 Oct 2026 on Transporter-18
(GCAT launch A11991); on the part library of tools/stage-builder/lib.py.

KIND: an ILLUSTRATIVE FORM, 'a hexagonal rendezvous smallsat'. Fortastra has published no photograph, drawing or detailed render of the flight
craft: its own pictures are close-ups of hardware on the bench, and its two campaign renders (an RPO scene) show small dark craft with two wings at
a size where no detail can be read. So the outline is GCAT's ('Hex cyl + 2 pan', 0.4 m long, 0.2 m across, 1.0 m span, 25 kg) and every detail is ours.

WHAT WE DRAW (the published facts, in a form of our own):
  1. a hexagonal body 0.2 m across the flats and 0.4 m long (GCAT), dark anodised, silver end plates;
  2. two single solar panels hinged on opposite flats, 1.0 m tip to tip (GCAT), dark cells with silver gaps (as on the cell panel in Fortastra's
     'Strength among the stars' bench photograph, which shows a flat cell panel of two cell columns; it is not said to be a Watchdog panel);
  3. what a rendezvous craft needs (Fortastra: maneuverable, autonomous RPO): a camera and a range sensor on the front end, a main thruster and
     four small attitude thrusters on the back end, a star tracker, a radio patch and a GNSS patch.
References, looked at only (nothing traced, nothing shipped; all rights reserved by Fortastra, none under a free licence):
  - Fortastra campaign stills, 'Images provided' (exterrajsc.com, 'Twin spacecraft begin two-year autonomous...' Dec 2026) and autonomyglobal.co
    (Dec 2026, 1-2.png): small two-winged craft, a dark boxy body; nothing measurable;
  - fortastra.com home and newsroom pictures (home-solar-glint.webp, home-methodology-robot-test.jpg, news-strength-among-stars.webp, Series A
    header): bench hardware, a cell panel, a test article held by a robot arm; none identified as the flight craft.
Sizes: GCAT (J. McDowell, satcat100k.tsv, read 2026-12-22): both rows 25 kg?, length 0.4, diameter 0.2, span 1.0, 'Hex cyl + 2 pan', owner and maker
FORTA (US), bus 'Watchdog V0'; names RADIX-MK / RADIX-A in the catalogue, 'Watchdog V0-MK' / 'Watchdog V0-A' in GCAT. Operator facts: Fortastra
(Torrance, California) news release of 10 Dec 2026 via exterrajsc.com and autonomyglobal.co; launch on Transporter-18: eenewseurope.com Oct 2026.
WHAT IS OURS: everything below the outline -- the colours, the panel's size within the span (0.39 x 0.30 m) and cell count, which flats carry the
wings, every sensor, thruster and antenna and its place.
Metres, the app's axes: camera end on +Z, wings out of +/-X, cells facing +Y. Both craft are the same Watchdog V0 design: one file for both.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "radix"

BODY = "#363A41"      # dark anodised body
ALU = "#BCC2C9"       # end plates, hinges, thrusters
CELL = "#151A26"
GAP = "#9AA3AD"       # cell gaps and panel frames
BACK = "#2A2C31"      # panel backs
BLACK = "#0E0F12"     # lenses, nozzle throats
WHITE = "#E9E8E2"     # patch antennas
GOLD = "#C59A3E"      # tracker and thruster foil bands

AC = 0.20             # across the flats
L = 0.40
Z0, Z1 = -L / 2, L / 2
PL, PW = 0.39, 0.30   # panel along X, along Z


def flat(k):
    """Centre point and normal of flat k (0 = +X, counter-clockwise by 60 deg)."""
    a = math.radians(60 * k)
    n = V(math.cos(a), math.sin(a), 0)
    return n * AC / 2, n


def body(m):
    m.add("hex", "body", BODY, lib.prism((0, 0, Z0 + 0.01), (0, 0, 1), 6, AC, L - 0.02, start=(1, 0, 0)))
    plates = [lib.prism((0, 0, z), (0, 0, 1), 6, AC + 0.014, 0.016, start=(1, 0, 0)) for z in (Z0, Z1 - 0.016)]
    m.add("end-plates", "body", ALU, lib.merge(plates))
    # star tracker on flat 1 (60 deg), radio patch on flat 2, GNSS patch on flat 4 (all ours)
    c, n = flat(1)
    base = c + n * 0.03 + V(0, 0, 0.08)
    d = lib.unit(n * 0.8 + V(0, 0, 0.6))
    m.add("tracker", "body", ALU, lib.merge([lib.box(base, (0.05, 0.05, 0.05), R=np.column_stack([lib.unit(np.cross((0, 0, 1), n)), (0, 0, 1), n])),
                                             lib.frustum(base + d * 0.02, base + d * 0.07, 0.022, 0.028, 10, open_top=True)]))
    m.add("tracker-band", "body", GOLD, lib.frustum(base + d * 0.035, base + d * 0.045, 0.031, 0.031, 10, caps=False))
    lens = [lib.disc(base + d * 0.065, d, 0.022, 10)]
    patches = []
    for k, zc, s in ((2, -0.05, 0.08), (4, 0.06, 0.06)):
        c, n = flat(k)
        u = lib.unit(np.cross((0, 0, 1), n))
        patches.append(lib.box(c + n * 0.008 + V(0, 0, zc), (s, s, 0.008), R=np.column_stack([u, (0, 0, 1), n])))
    m.add("patches", "body", WHITE, lib.merge(patches))
    return lens


def front(m, lens):
    """+Z: a camera barrel and a range sensor (lidar) window, side by side (ours)."""
    z = Z1
    m.add("camera", "body", ALU, lib.frustum((0.03, 0.0, z - 0.005), (0.03, 0.0, z + 0.07), 0.035, 0.035, 14, open_top=True))
    m.add("camera-hood", "body", BLACK, lib.frustum((0.03, 0.0, z + 0.07), (0.03, 0.0, z + 0.09), 0.035, 0.042, 14, caps=False))
    lens.append(lib.disc((0.03, 0.0, z + 0.06), (0, 0, 1), 0.033, 14))
    m.add("lidar", "body", BODY, lib.box((-0.05, 0.0, z + 0.024), (0.05, 0.08, 0.04)))
    lens.append(lib.box((-0.05, 0.0, z + 0.046), (0.035, 0.06, 0.004), faces="xXyYZ"))
    m.add("lenses", "body", BLACK, lib.merge(lens))


def back(m):
    """-Z: the main thruster in the middle and four small attitude thrusters at the corners (ours)."""
    z = Z0
    noz = [lib.frustum((0, 0, z + 0.005), (0, 0, z - 0.02), 0.03, 0.03, 12)]
    noz.append(lib.frustum((0, 0, z - 0.02), (0, 0, z - 0.065), 0.014, 0.03, 14, caps=False))  # open bell: the throat disc closes it
    throats = [lib.disc((0, 0, z - 0.03), (0, 0, -1), 0.018, 14)]
    for k in (1, 2, 4, 5):
        c, n = flat(k)
        p = c * 0.72 + V(0, 0, z)
        d = lib.unit(n * 0.4 + V(0, 0, -1))
        noz.append(lib.frustum(p, p + d * 0.022, 0.004, 0.009, 8, open_top=True))
    m.add("thrusters", "body", ALU, lib.merge(noz))
    m.add("throats", "body", BLACK, lib.merge(throats))
    m.add("thruster-band", "body", GOLD, lib.frustum((0, 0, z - 0.004), (0, 0, z - 0.012), 0.036, 0.036, 12, caps=False))


def wings(m):
    for s in (1, -1):
        x_in = s * (AC / 2 + 0.02)
        c = V(x_in + s * PL / 2, 0, 0)
        for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), PW, PL, (2, 5), 0.006, GAP, cell_col=CELL, thick=0.012, back_col=BACK,
                                              border=0.012, flush=True):
            m.add("panel", role, col, mesh)
        m.add("hinges", "body", ALU, lib.merge([lib.box((s * (AC / 2 + 0.017), 0, zc), (0.026, 0.022, 0.04)) for zc in (-0.1, 0.1)]))


def build():
    m = Model("radix")
    lens = body(m)
    front(m, lens)
    back(m)
    wings(m)
    return m
