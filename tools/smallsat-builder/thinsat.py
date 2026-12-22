"""NSL ThinSat 'slice' (RAPSat-1A) (smallsat batch, 22 Dec 2026): NearSpace Launch's 3U x 2U x 1/4U ThinSat slice, the free-flying RAPSat-1A
(Transporter-13, 15 Mar 2025), on the part library of tools/stage-builder/lib.py. ILLUSTRATIVE: no picture of RAPSat-1A itself was found; the
form is NSL's published size for the slice and the look of its sister slices in NSL's own SWAP-E photographs.

WHAT MAKES IT AN NSL THINSAT SLICE (from NSL's ThinSat page photographs of the SWAP-E slices and of the 2019-2023 ThinSats):
  1. a thin flat slab, a 6U CubeSat's footprint (3U x 2U) only a quarter-unit thick: a "slice of bread";
  2. a grey anodised aluminium rim, closed on both broad faces by green circuit boards;
  3. body cells on the broad face (here a field of cells and a row of eight small solar-cell test coupons: RAPSat-1A carries 'eight NSCAP
     solar-cell coupons');
  4. pink-copper square patch antennas (NSL EyeStar S4 links) standing on the end face, a white GPS patch on the other broad face,
     small corner bumpers.
Pictures, looked at only (nothing traced, nothing shipped; NearSpace Launch, all rights reserved): nearspacelaunch.com/thinsat:
'SWAP-E in the launch configuration' (SWAP-E.png, the stacked slices with green boards, grey rims and pink patches) and 'SWAP-E in the deployed
state' (SWAP-E-deployed.png), ThinSat-2.jpg and ThinSat-Alta-Devices.png (the 2019 ThinSats: gold rims, green boards, black cells, white GPS
patch); the TROOP-F2 end-panel photograph (Figure 2) of SSC25-F3-07 (Dailey et al., NSL, SmallSat 2025, nearspacelaunch.com/publications),
for the pink 'Comm' patch.
Sizes: SSC25-F3-07 (read 2026-12-22): 'RAPSat-1 ... three ThinSats that fit inside a 6U dispenser (the center satellite is 3U x 2U x 1/2U
and the other two are 3U x 2U x 1/4U)'; GCAT (planet4589.org, read 2026-12-22): RAPSat-1A 3.2 kg (as RAPSat-1C; the 1/2U RAPSat-1B 3.9 kg),
bus 'Thinsat', length 0.03 m, diameter 0.3 m, 'Box'. We take 340 x 226 x 28 mm (3U and 2U CubeSat lengths, a quarter of 113.5 mm).
WHAT IS OURS: everything below the slab's size: whether the broad face carries cells (and their 4 x 6 layout), the coupons' place, the
patches' count and place, the GPS patch, bumpers, screws and the connector; and that the slice flies with nothing deployed (GCAT: 'Box').
Metres, the app's axes: cells +Y, long axis Z with the patch-antenna end on +Z.
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "nsl-thinsat"

RIM = "#8A8F95"         # grey anodised rim
BUMP = "#B4B8BD"        # corner bumpers, screws
GREEN = "#2C7A45"       # circuit boards
CELL = "#15171D"        # body cells
COUPON = "#26355E"      # the eight test coupons (bluer)
PINK = "#D7A08A"        # S4 patch antennas
COPPER = "#B8743E"
WHITE = "#E4E1D8"       # GPS patch
DARK = "#1B1D22"
RED = "#8E3B2C"

X, Y, Z = 0.226, 0.028, 0.340
BT = 0.003              # board thickness


def slab(m):
    yr = Y / 2 - BT
    m.add("rim", "body", RIM, lib.box((0, 0, 0), (X, 2 * yr, Z), faces="xXzZ"))
    boards = [lib.box((0, s * (yr + BT / 2), 0), (X - 0.002, BT, Z - 0.002), faces="xXzZ") for s in (-1, 1)]
    m.add("boards", "body", GREEN, lib.merge(boards))
    # +Y: the cell field and the eight coupons, flush and abutting (face X x -Z = +Y)
    zc0, zc1 = -Z / 2 + 0.001, 0.071
    cells, gaps = lib.tiled_face((0, Y / 2, (zc0 + zc1) / 2), (1, 0, 0), (0, 0, -1), X - 0.002, zc1 - zc0, (4, 6), 0.003, 0.008)
    m.add("cells", "solar-panel", CELL, cells)
    m.add("boards", "body", GREEN, gaps)
    zk1 = Z / 2 - 0.001
    cou, gaps = lib.tiled_face((0, Y / 2, (zc1 + zk1) / 2), (1, 0, 0), (0, 0, -1), X - 0.002, zk1 - zc1, (4, 2), 0.012, 0.012)
    m.add("coupons", "solar-panel", COUPON, cou)
    m.add("boards", "body", GREEN, gaps)
    # -Y: plain board (face X x Z = -Y)
    m.add("boards", "body", GREEN, lib.grid((0, -Y / 2, 0), (1, 0, 0), (0, 0, 1), X - 0.002, Z - 0.002))
    # corner bumpers, 4 mm past every face they meet
    bumps = [lib.box((sx * (X / 2 - 0.002), 0, sz * (Z / 2 - 0.002)), (0.012, Y + 0.008, 0.012)) for sx in (-1, 1) for sz in (-1, 1)]
    m.add("bumpers", "body", BUMP, lib.merge(bumps))
    # screws along the long rim faces
    scr = []
    for s in (-1, 1):
        n = V(s, 0, 0)
        for z in (-0.11, -0.04, 0.04, 0.11):
            q = V(s * X / 2, 0, z)
            scr.append(lib.frustum(q, q + n * 0.0035, 0.0025, 0.002, 6, caps=False))
            scr.append(lib.disc(q + n * 0.0035, n, 0.002, 6))
    m.add("screws", "body", BUMP, lib.merge(scr))


def fittings(m):
    ze = Z / 2
    # two S4 patch antennas on the +Z end: pink squares on copper sides, three round elements each
    pk, cu, el = [], [], []
    for x in (-0.05, 0.05):
        c = V(x, 0, ze)
        cu.append(lib.box(c + V(0, 0, 0.002), (0.024, 0.022, 0.004), faces="xXyY"))
        pk.append(lib.box(c + V(0, 0, 0.0055), (0.024, 0.022, 0.003), faces="xXyYZ"))
        for dx, dy in ((-0.006, 0.004), (0.006, 0.004), (0.0, -0.005)):
            q = c + V(dx, dy, 0.007)
            el.append(lib.frustum(q, q + V(0, 0, 0.0035), 0.0032, 0.0032, 10, caps=False))
            el.append(lib.disc(q + V(0, 0, 0.0035), (0, 0, 1), 0.0032, 10))
    m.add("patch-sides", "body", COPPER, lib.merge(cu))
    m.add("s4-patch", "body", PINK, lib.merge(pk))
    m.add("patch-elements", "body", COPPER, lib.merge(el))
    # deployment switches on the +Z end, a connector and two burn-wire tabs on the -Z end
    m.add("switches", "body", DARK, lib.merge([lib.box((x, 0, ze + 0.003), (0.008, 0.008, 0.006), faces="xXyYZ") for x in (-0.09, 0.0, 0.09)]))
    m.add("connector", "body", RED, lib.box((0.04, 0, -ze - 0.0035), (0.03, 0.010, 0.007), faces="xXyYz"))
    m.add("switches", "body", DARK, lib.merge([lib.box((x, 0, -ze - 0.004), (0.012, 0.012, 0.008), faces="xXyYz") for x in (-0.06, -0.02)]))
    # the GPS patch on the -Y board: copper sides, white ceramic
    g = V(-0.05, -Y / 2, 0.08)
    m.add("patch-sides", "body", COPPER, lib.box(g + V(0, -0.002, 0), (0.026, 0.004, 0.026), faces="xXzZ"))
    m.add("gps", "body", WHITE, lib.box(g + V(0, -0.0055, 0), (0.026, 0.003, 0.026), faces="xXzZy"))
    m.add("gps-feed", "body", COPPER, lib.merge([lib.frustum(g + V(0, -0.007, 0), g + V(0, -0.0105, 0), 0.003, 0.003, 8, caps=False),
                                                 lib.disc(g + V(0, -0.0105, 0), (0, -1, 0), 0.003, 8)]))


def build():
    m = Model("nsl-thinsat")
    slab(m)
    fittings(m)
    return m
