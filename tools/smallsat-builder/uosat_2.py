"""UoSAT-2 / UoSAT-OSCAR 11 (smallsat batch, 22 Dec 2026): the University of Surrey's second amateur-radio and science microsatellite, built in five
months and launched 1 Mar 1984 on a Delta 3920 from Vandenberg with Landsat 5 (GCAT 1984-021B, NORAD 14781); its VHF beacon was still heard in the
2020s. On the part library of tools/stage-builder/lib.py.

WHAT MAKES IT UOSAT-2 (written down before building, read off the photographs and the 1984 mission card):
  1. a tall square box (about 1.4 times as tall as wide) on an open aluminium frame of corner angles, its four sides covered by body-mounted panels of
     dark-blue silicon cells laid in vertical strings; no wings;
  2. a base plate a little wider than the box at the Earth end, carrying the VHF/UHF whips canted out and down from its corners, a white quadrifilar helix,
     the S-band helix and the CCD camera's lens;
  3. on the top deck the gravity-gradient boom's black drums and a grey instrument box, and in orbit the thin boom standing six metres up from it with a
     small tip mass (deployed 27 Jul 1984, which captured the craft Earth-pointing).
Photographs, looked at only (nothing traced or shipped), all AMSAT-UK, 'UoSAT-2 / OSCAR-11' page (amsat-uk.org/satellites/telemetry/uosat-2-oscar-11/,
no licence stated): the integration photographs 'UoSAT-2 / OSCAR-11 with Dave Brock UoS kneeling, Christine Sweeting G6APF and Neville Bean G8NOB' and
'... Martin Sweeting G3YJO and Dave Bocks UoS standing' (1984: the frame, side plates, top-deck drums, the base's white helix); the flight unit with its
cell panels on the Delta (small photograph 'uosat-2_oscar-11.jpg'); and the 1984 'UoSAT-OSCAR-11' mission card drawing (box of vertical cell strings on
the Delta adapter, whips from the base corners).
Sizes: GCAT (J. McDowell, planet4589.org, read 22 Dec 2026): 60 kg, 0.6 m long, 0.4 m across, span 6.5 m, 'Box + Ant'. Mass 60 kg also English
Wikipedia 'UoSAT-2'. The boom's deployment date and its gravity-gradient capture: the 1984 AMSAT bulletin quoted on net.ham-radio (utzoo archive).
WHAT IS OURS: the box's 0.36 x 0.36 x 0.52 m (GCAT's 0.6 x 0.4 with the deck gear; the ratio from the photographs), the cell strings' count, the
boom's length (6.0 m, from GCAT's span) and tip mass size, the whips' count (four) and length (0.5 m, a VHF quarter wave), the camera and S-band
helix positions, the drums' sizes.
Metres, the app's axes: the long axis is Z, the Earth end (base plate, whips, helix, camera) on +Z, the boom up along -Z; sides +/-X and +/-Y (cells
face all four ways: a body-mounted craft has no wings).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "uosat-2"

ALU = "#BFC4C9"         # the frame and plates
ALU_D = "#8A9098"       # base plate edge, brackets
BOARD = "#2A2E37"       # panel substrate between the strings
CELL = "#25397A"        # blue silicon cells
LINE = "#6B7280"        # the grey interconnects between the cells
BLACK = "#18191C"       # the boom drums, camera lens
GREY = "#9EA3A8"        # instrument box
WHITE = "#E6E6E0"       # the quadrifilar helix
ROD = "#CDD1D5"         # whips and boom (bright steel / BeCu)

W, HT = 0.36, 0.52      # the box
Z0, Z1 = -HT / 2, HT / 2  # top deck (-Z), base (+Z)
PT = 0.008              # panels stand this far proud of the sides
BOOM = 6.0


def box(m):
    m.add("box", "body", ALU, lib.box((0, 0, 0), (W, W, HT)))
    rails = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            rails.append(lib.box((sx * (W / 2 + 0.003), sy * (W / 2 + 0.003), 0), (0.02, 0.02, HT + 0.008)))
    for z in (Z0 + 0.008, Z1 - 0.008):
        rails.append(lib.box((0, 0, z), (W + 0.018, W + 0.018, 0.016), faces="xXyY"))
    m.add("frame", "body", ALU, lib.merge(rails))
    # the four side panels: vertical strings of cells (6 columns x 8 rows of long cells), flush on their boards
    for k in range(4):
        a = k * math.pi / 2
        n = V(math.cos(a), math.sin(a), 0)
        u = V(-math.sin(a), math.cos(a), 0)
        v = np.cross(n, u)
        c = n * (W / 2 + PT / 2)
        for role, col, mesh in lib.cell_panel(c, u, v, W - 0.03, HT - 0.05, (6, 8), 0.005, LINE, cell_col=CELL, thick=PT, back_col=BOARD, border=0.008, flush=True):
            m.add("side-panel", role, col, mesh)


def base(m):
    """The Earth end (+Z): a plate a little wider than the box, four whips canted out and down from its corners, the white quadrifilar helix,
    a short S-band helix and the camera."""
    zb = Z1 + 0.006
    m.add("base-plate", "body", ALU_D, lib.box((0, 0, zb), (W + 0.06, W + 0.06, 0.012)))
    z = zb + 0.006
    # quadrifilar helix: four white strips round a thin core, on a short stand
    q = V(-0.08, 0.06, z)
    hel = [lib.frustum(q - V(0, 0, 0.002), q + V(0, 0, 0.02), 0.03, 0.03, 12)]
    for arm in range(4):
        pts = [q + V(0.035 * math.cos(arm * math.pi / 2 + t * math.pi), 0.035 * math.sin(arm * math.pi / 2 + t * math.pi), 0.02 + 0.13 * t)
               for t in np.linspace(0, 1, 7)]
        hel += [lib.rod(p, r, 0.003, 4) for p, r in zip(pts, pts[1:])]
    hel.append(lib.rod(q + V(0, 0, 0.02), q + V(0, 0, 0.15), 0.005, 6))
    m.add("qfh", "body", WHITE, lib.merge(hel))
    # S-band helix: a short coil on a small ground plane
    s = V(0.09, 0.08, z)
    sb = [lib.box(s + V(0, 0, 0.003), (0.07, 0.07, 0.006))]
    pts = [s + V(0.014 * math.cos(t), 0.014 * math.sin(t), 0.006 + 0.012 * t) for t in np.linspace(0, 6 * math.pi, 19)]
    coil = [lib.rod(p, r, 0.0018, 3) for p, r in zip(pts, pts[1:])]
    m.add("sband-plate", "body", ALU, lib.merge(sb))
    m.add("sband-coil", "body", ROD, lib.merge(coil))
    # the CCD camera: a small box with a black lens looking down at the Earth
    cam = V(0.06, -0.09, z)
    m.add("camera", "body", GREY, lib.box(cam + V(0, 0, 0.025), (0.08, 0.06, 0.05)))
    m.add("lens", "body", BLACK, lib.frustum(cam + V(0, 0, 0.048), cam + V(0, 0, 0.07), 0.018, 0.016, 14))
    # four whips from the plate's corners, out along the diagonals and 30 degrees down past the base
    whips, roots = [], []
    for sx in (-1, 1):
        for sy in (-1, 1):
            d = lib.unit(V(sx, sy, 0))
            p0 = V(sx * (W / 2 + 0.022), sy * (W / 2 + 0.022), z + 0.004)
            dd = d * math.cos(math.radians(30)) + V(0, 0, math.sin(math.radians(30)))
            roots.append(lib.box(p0 + V(0, 0, 0.006), (0.024, 0.024, 0.014)))
            whips.append(lib.rod(p0 + V(0, 0, 0.008), p0 + V(0, 0, 0.008) + dd * 0.5, 0.0025, 5))
    m.add("whips", "body", ROD, lib.merge(whips))
    m.add("whip-roots", "body", BLACK, lib.merge(roots))


def deck(m):
    """The top deck (-Z): two black drums (the boom's stowage and its damper), a grey instrument box set at a slant, and the deployed boom with its tip mass."""
    z = Z0
    drums = [lib.frustum(V(-0.06, -0.05, z + 0.002), V(-0.06, -0.05, z - 0.05), 0.065, 0.065, 20),
             lib.frustum(V(0.09, 0.07, z + 0.002), V(0.09, 0.07, z - 0.04), 0.05, 0.05, 18)]
    m.add("drums", "body", BLACK, lib.merge(drums))
    R = lib.rot((1, 1, 0), 25)
    m.add("inst-box", "body", GREY, lib.box(V(0.08, -0.08, z - 0.05), (0.11, 0.07, 0.06), R))
    m.add("brackets", "body", ALU_D, lib.merge([lib.box(V(0.08, -0.08, z - 0.012), (0.06, 0.05, 0.024)),
                                                lib.box(V(-0.12, 0.11, z - 0.01), (0.05, 0.03, 0.02))]))
    top = V(-0.06, -0.05, z - 0.05)
    m.add("boom", "body", ROD, lib.rod(top + V(0, 0, 0.004), top + V(0, 0, -BOOM), 0.0065, 8))
    m.add("tip-mass", "body", ALU_D, lib.frustum(top + V(0, 0, -BOOM + 0.02), top + V(0, 0, -BOOM - 0.06), 0.035, 0.035, 14))


def build():
    m = Model("uosat-2")
    box(m)
    base(m)
    deck(m)
    return m
