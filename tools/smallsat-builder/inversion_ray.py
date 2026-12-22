"""Ray 1.0 (smallsat batch, 22 Dec 2026): Inversion Space's first flight, a pathfinder bus carrying a small re-entry capsule (NORAD 62627,
2025-009U, launched 14 Jan 2025 on SpaceX Transporter-12 from Vandenberg), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT RAY (written down before building, and read off Inversion's own photographs):
  1. on top, the 20-inch capsule: a shallow silver cone (the backshell) over a dark rim and a dark dome underneath, sitting on
  2. a black central column that runs down to the separation ring;
  3. four round black propellant tanks at the corners of the deck, each with round orange heater patches (black and orange in the
     in-orbit picture too);
  4. on each face a white-board solar panel shaped like a T: a wide panel of 6 x 2 cells on each side of the column and, standing up
     from it in the middle, a narrow strip of 2 x 8 cells; at the top of the strip two square white patch antennas with gold centres.
Pictures, looked at only (Inversion Space, all rights reserved; nothing traced, nothing shipped), all on https://www.inversionspace.com/ray
(read 22 Dec 2026): the face-on clean-room photograph of the flight craft with its tanks under MLI (sanity.io image bd708e00...), the
vibration-table photograph with the tanks bare and black with orange patches (406fac8a...), the close photograph of a tank and the panel
edge (c29a2210...), the in-orbit photograph of a black tank with orange patches over the Earth (6ddbef78...), and the capsule-part
photographs (3693a3c3..., 46d9c27f...).
Sizes: capsule 20 in (0.51 m) across: Inversion's Ray page (above, read 22 Dec 2026). 0.9 m long, 0.7 m across, 0.9 m span, 44 kg at
launch (32 kg dry): GCAT satcat.tsv row S62627 (read 22 Dec 2026). Every other size is scaled off the face-on photograph from the capsule's
0.51 m: wide panel 0.96 x 0.20 m, strip 0.24 x 0.455 m, tanks 0.30 m, column 0.47 m across; overall height from it 0.77 m (GCAT's 0.9 m
is a round figure and may count the launch adapter).
WHAT IS OURS: that all four faces carry the same T panel (the photographs show one face and the edges of two others), the depth of the
deck and the panel ring, the strip's mounting, the tank patches' count (two per tank) and size, the capsule's underside profile, every
small size. The tanks are drawn bare, as the in-orbit picture shows them.
Metres, the app's axes: the column on Z with the separation ring on +Z (the launch interface; no Earth-pointing face is published) and
the capsule on -Z; panel faces on +/-X and +/-Y, the patch antennas on +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "inversion-ray"
KIND = "built-from-dimensions"

CELL = "#1A1E33"      # dark cells
BOARD = "#E3E5E7"     # white panel boards
TANK = "#1C1D21"      # black tanks
HEAT = "#D2582F"      # orange heater patches
SILVER = "#C7CACF"    # the capsule's silver backshell
DARK = "#27292E"      # the column, the capsule's underside
ALU = "#A9AEB5"       # separation ring, brackets
GOLD = "#C9A13F"      # patch centres

W = 0.96              # the wide panel's width (= the square's side)
HP = 0.20             # the wide panel's height
SW, SH = 0.24, 0.455  # the strip
RT = 0.15             # tank radius
RC = 0.235            # column radius
CAP_R = 0.254         # capsule radius (20 in)
Z0 = 0.30             # the bottom edge of the panel ring (+Z is down toward the separation ring)


def faces():
    """(outward normal n, in-plane horizontal u) for the four faces, u x (-Z) ... chosen so cells face outward."""
    out = []
    for k in range(4):
        a = math.radians(90 * k + 90)            # k=0 -> +Y
        n = V(math.cos(a), math.sin(a), 0)
        u = V(-math.sin(a), math.cos(a), 0)
        out.append((n, u))
    return out


def panels(m):
    zc = Z0 - HP / 2
    for n, u in faces():
        # the wide panel: two blocks of 6 x 2 cells either side of the strip; one board, cut flush
        c = n * (W / 2) + V(0, 0, zc)
        v = V(0, 0, -1)
        # u x v must equal n for the cells to face out
        uu = u if np.dot(np.cross(u, v), n) > 0 else -u
        for s in (-1, 1):
            cs = c + uu * s * (SW / 2 + (W - SW) / 4)
            for role, col, mesh in lib.cell_panel(cs, uu, v, (W - SW) / 2, HP, (6, 2), 0.006, BOARD, cell_col=CELL, thick=0.016,
                                                  back_col=BOARD, border=0.012, flush=True):
                m.add("wide-panel", role, col, mesh)
        # the strip: 2 x 8 cells, from the panel ring's bottom edge up
        zs = Z0 - SH / 2
        cs = n * (W / 2 + 0.002) + V(0, 0, zs)
        for role, col, mesh in lib.cell_panel(cs, uu, v, SW, SH, (2, 8), 0.006, BOARD, cell_col=CELL, thick=0.02,
                                              back_col=BOARD, border=0.012, flush=True):
            m.add("strip", role, col, mesh)
    # the deck under the tanks (the top of the panel ring), dark
    m.add("deck", "body", DARK, lib.merge([lib.box((0, 0, z), (W - 0.04, W - 0.04, 0.012)) for z in (Z0 - HP + 0.006, Z0 - 0.006)]))


def column(m):
    ztop = Z0 - SH - 0.02
    m.add("column", "body", DARK, lib.frustum((0, 0, Z0 + 0.065), (0, 0, ztop), RC, RC, 28))
    m.add("sep-ring", "body", ALU, lib.frustum((0, 0, Z0 + 0.065), (0, 0, Z0 + 0.085), RC * 0.92, RC * 0.9, 28))
    # strip brackets back to the column
    br = []
    for n, u in faces():
        br.append(lib.rod(n * (RC - 0.01) + V(0, 0, Z0 - SH + 0.06), n * (W / 2 - 0.012) + V(0, 0, Z0 - SH + 0.06), 0.008, 6))
    m.add("brackets", "body", ALU, lib.merge(br))


def tanks(m):
    zc = Z0 - HP - RT + 0.01
    sph, pat, pipes = [], [], []
    for sx in (-1, 1):
        for sy in (-1, 1):
            c = V(sx * 0.29, sy * 0.29, zc)
            sph.append(lib.sphere(c, RT, nlat=9, nlon=16, axis=(0, 0, 1)))
            out = lib.unit(V(sx, sy, 0))
            for d in (lib.unit(out + V(0, 0, -0.25) + np.cross(out, V(0, 0, 1)) * 0.9),
                      lib.unit(out + V(0, 0, -0.25) - np.cross(out, V(0, 0, 1)) * 0.9)):
                # a round heater patch: a cap of a sphere 5 mm proud of the tank
                cap = lib.sphere(c, RT + 0.005, nlat=2, nlon=12, top=24.0, axis=-d)
                pat.append(cap)
            top = c + V(0, 0, -RT)
            pipes.append(lib.rod(top, top + V(0, 0, -0.05), 0.006, 6))
            pipes.append(lib.rod(top + V(0, 0, -0.05), top + V(-sx * 0.06, -sy * 0.06, -0.08), 0.004, 6))
    m.add("tanks", "body", TANK, lib.merge(sph))
    m.add("heaters", "body", HEAT, lib.merge(pat))
    m.add("lines", "body", ALU, lib.merge(pipes))


def capsule(m):
    """The capsule: a dark dome underneath (into the column top), a dark rim, the silver backshell cone up to a small flat."""
    zr = Z0 - SH - 0.06          # the rim
    m.add("capsule-under", "body", DARK, lib.lathe(V(0, 0, zr), (0, 0, 1), [(0.0, CAP_R - 0.006), (0.035, CAP_R * 0.82),
                                                                           (0.06, CAP_R * 0.55), (0.072, 0.0)], seg=28))
    m.add("capsule-rim", "body", HEAT, lib.frustum((0, 0, zr + 0.002), (0, 0, zr - 0.006), CAP_R, CAP_R, 28, caps=False))
    m.add("backshell", "body", SILVER, lib.lathe(V(0, 0, zr - 0.006), (0, 0, -1), [(0.0, CAP_R), (0.012, CAP_R - 0.004),
                                                                                  (0.09, 0.09), (0.112, 0.03), (0.115, 0.0)], seg=28))


def antennas(m):
    n = V(0, 1, 0)
    z = Z0 - SH - 0.042
    pads, mid = [], []
    for x in (-0.07, 0.07):
        c = n * (W / 2 + 0.006) + V(x, 0, z)
        pads.append(lib.box(c, (0.085, 0.012, 0.075)))
        mid.append(lib.box(c + n * 0.005, (0.04, 0.008, 0.035)))   # 3 mm proud of the white pad, its back 5 mm inside it
    m.add("patches", "body", BOARD, lib.merge(pads))
    m.add("patch-centres", "body", GOLD, lib.merge(mid))


def build():
    m = Model("inversion-ray")
    panels(m)
    column(m)
    tanks(m)
    capsule(m)
    antennas(m)
    # centre the craft on its middle
    lo, hi = m.bounds()
    m.transform(t=(0, 0, -(lo[2] + hi[2]) / 2))
    return m
