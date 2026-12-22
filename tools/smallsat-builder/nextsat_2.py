"""NEXTSat-2 (smallsat batch, 22 Dec 2026): KAIST SaTReC's X-band SAR demonstration satellite (GCAT 2023-072A, NORAD 56743, the main
payload of the third Nuri (KSLV-II) flight, 25 May 2023, Naro), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT NEXTSAT-2 (written down before building, read off the SAR paper's spacecraft drawing and the operator's render):
  1. a long flat SAR antenna, 5.2 m x 0.55 m, of five panels (a fixed middle one on the bus and two folding panels each side),
     its face a row of fourteen grey micro-strip sub-array tiles with darker seams and dark hinge blocks between the panels, its
     back in copper-gold foil;
  2. a box bus sitting behind the middle of the antenna, wrapped in gold foil, its long axis along the antenna;
  3. one big body-fixed solar panel of dark-blue cells on standoff posts over the bus face square to the antenna (no wings);
  4. thin stay rods from a point on the bus's far side out to the antenna's folding panels, and on that far side a white dome antenna.
Pictures, looked at only (nothing traced, nothing shipped): Fig. 1(c) 'SAR system antenna and the entire antenna configuration mounted on
the NEXTSat-2 spacecraft' in Shin et al., 'Development and Vehicle-Mounted Test of the NEXTSat-2 Synthetic Aperture Radar Antenna',
J. Space Technol. Appl. 1(1), 33-40 (2021), doi:10.52912/jsta.2021.1.1.33 (CC BY-NC 4.0); the satellite render on the operations-room
screen behind the team in Money Today's 25 May 2023 article (mt.co.kr, photo from KAIST); KAIST News 25 May 2025 (the SAR
observation concept drawing).
Sizes: the antenna's 5,197.567 x 552.000 mm, 13.7 kg and 14 sub-arrays of 0.37 x 0.552 m in panels of 2 or 3 (Shin et al. 2021, Table 2
and section 3); 'five panel-antennas; one is fixed to spacecraft body and four are mechanically deployable', 180 kg wet, 1.3 x 1.0 x 0.7 m
stowed (Jang et al., IAC-24-B4.4.13 abstract, iafastro.directory); 974 x 1340 x 820 mm and 179.9 kg (Money Today, 25 May 2023, from
KARI/KAIST); GCAT (planet4589.org, read 22 Dec 2026): 180 kg, 0.970 x 1.340 m, span 5.2 m; 256 W from the solar panel (KAIST News,
26 May 2023).
WHAT IS OURS: the split of panels (2 sub-arrays in the fixed middle panel, 3 in each folding one, which is the only split that gives 14
in five panels of 2 or 3 and fits the drawing), the bus's 1.0 x 0.6 x 0.62 m inside the stowed envelope, the solar panel's 1.12 x
0.86 m and the cell count, the stays' count and anchor points (the render shows them only from one end), the dome's size, the foil's
colour on the bus (the drawing's yellow, read as gold foil), and every small part.
Metres, the app's axes: the antenna's radiating face +Z (Earth), the antenna's length along X, the solar panel's cells +Y.
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "nextsat-2"

GOLD = "#C99A3E"        # bus foil
COPPER = "#B5733F"      # antenna backs
SAR = "#6C7076"         # the sub-array tiles
SEAM = "#3A3E45"        # tile seams, hinges, stays' ends
FRAME = "#B8BCC1"       # bus rails, panel frame, posts
CELL = "#1C2C5E"        # dark-blue cells
WHITE = "#E3E5E7"       # dome, radiator
DARK = "#202329"        # star tracker
ROD = "#C3C7CC"         # stays

BX, BY, BZ = 1.00, 0.60, 0.62     # bus: along the antenna, toward the solar panel, toward the antenna
SUB, AW, AT = 0.37, 0.552, 0.03   # one sub-array's length, the antenna's width and thickness
GAP = 0.006                       # between panels
ZA = BZ / 2 + 0.035 + AT / 2      # antenna centre plane (35 mm stand-off from the bus face)


def antenna(m):
    """Five panels along X: 3 + 3 + 2 (fixed) + 3 + 3 sub-arrays; face +Z cut into tiles (tiled_face), back copper, dark hinges."""
    counts = (3, 3, 2, 3, 3)
    total = SUB * 14 + GAP * 4
    x = -total / 2
    tiles, seams, sides, hinges = [], [], [], []
    for k, n in enumerate(counts):
        L = SUB * n
        xc = x + L / 2
        R = np.eye(3)
        sides.append(lib.box((xc, 0, ZA), (L, AW, AT), faces="xXyYz"))
        t, s = lib.tiled_face((xc, 0, ZA + AT / 2), V(1, 0, 0), V(0, 1, 0), L, AW, (n, 1), 0.008, border=0.01)
        tiles.append(t); seams.append(s)
        if k < 4:
            xh = x + L + GAP / 2
            for yh in (-AW * 0.38, AW * 0.38):
                hinges.append(lib.box((xh, yh, ZA), (GAP + 0.03, 0.06, AT + 0.012)))
        x += L + GAP
    m.add("sar-back", "foil", COPPER, lib.merge(sides))
    m.add("sar-tiles", "body", SAR, lib.merge(tiles))
    m.add("sar-seams", "body", SEAM, lib.merge(seams))
    m.add("hinges", "body", SEAM, lib.merge(hinges))
    # the stand-off brackets between bus and the fixed panel
    br = [lib.box((sx * 0.3, sy * 0.2, BZ / 2 + 0.0175), (0.06, 0.06, 0.035)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("sar-brackets", "body", FRAME, lib.merge(br))


def bus(m):
    """A gold-foil box with grey corner rails; a white radiator on -Y, a star tracker on -X."""
    m.add("bus-foil", "foil", GOLD, lib.box((0, 0, 0), (BX - 0.002, BY - 0.002, BZ - 0.002), crinkle=0.005, seed=4, div=0.08))
    rails = []
    for a in (-1, 1):
        for b in (-1, 1):
            # 24 mm rails: their faces stand 7 mm clear of the crinkled foil (14 mm ones fought it)
            rails.append(lib.box((0, a * BY / 2, b * BZ / 2), (BX + 0.012, 0.024, 0.024)))
            rails.append(lib.box((a * BX / 2, 0, b * BZ / 2), (0.024, BY - 0.03, 0.024)))
            rails.append(lib.box((a * BX / 2, b * BY / 2, 0), (0.024, 0.024, BZ - 0.03)))
    m.add("rails", "body", FRAME, lib.merge(rails))
    m.add("radiator", "body", WHITE, lib.box((0, -BY / 2 - 0.006, -0.05), (BX * 0.7, 0.012, BZ * 0.6)))
    st = V(-BX / 2 - 0.05, 0.12, -0.12)
    m.add("st-box", "body", DARK, lib.box(st, (0.1, 0.09, 0.09)))
    d = lib.unit(V(-1, 0.3, -0.5))
    m.add("st-shade", "body", WHITE, lib.frustum(st + V(-0.05, 0, 0), st + V(-0.05, 0, 0) + d * 0.07, 0.035, 0.05, 14, caps=False))


def solar(m):
    """The body-fixed panel on four posts over the +Y face, a little larger than it; cells +Y."""
    yp = BY / 2 + 0.09
    pw, pd = 1.12, 0.86
    for role, col, mesh in lib.cell_panel((0, yp, 0.0), (0, 0, 1), (1, 0, 0), pd, pw, (10, 14), 0.006, FRAME, cell_col=CELL, thick=0.025,
                                          back_col=FRAME, border=0.016, flush=True):
        m.add("solar", role, col, mesh)
    posts = [lib.rod((sx * 0.4, BY / 2, sz * 0.24), (sx * 0.4, yp - 0.0125, sz * 0.24), 0.014, 8) for sx in (-1, 1) for sz in (-1, 1)]
    m.add("posts", "body", FRAME, lib.merge(posts))


def far_side(m):
    """-Z (away from the antenna): the white dome antenna, and the stays from a fitting there out to the folding panels' backs."""
    z = -BZ / 2
    m.add("dome-base", "body", FRAME, lib.frustum((0.25, 0.12, z), (0.25, 0.12, z - 0.03), 0.07, 0.07, 16))
    m.add("dome", "body", WHITE, lib.dome((0.25, 0.12, z - 0.03), 0.075, axis=(0, 0, -1), nlat=4, nlon=16))
    fit = V(0, BY / 2 - 0.08, z - 0.04)
    m.add("fitting", "body", SEAM, lib.box(fit, (0.08, 0.06, 0.08)))
    stays = []
    zb = ZA - AT / 2 - 0.004
    for sx in (-1, 1):
        for xa in (1.45, 2.45):
            stays.append(lib.rod(fit, V(sx * xa, AW * 0.3, zb), 0.005, 5))
    m.add("stays", "body", ROD, lib.merge(stays))
    ends = [lib.box(V(sx * xa, AW * 0.3, zb - 0.008), (0.04, 0.04, 0.016)) for sx in (-1, 1) for xa in (1.45, 2.45)]
    m.add("stay-ends", "body", SEAM, lib.merge(ends))


def build():
    m = Model("nextsat-2")
    bus(m)
    antenna(m)
    solar(m)
    far_side(m)
    return m
