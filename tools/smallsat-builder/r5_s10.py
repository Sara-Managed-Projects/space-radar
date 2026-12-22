"""R5-S10 (NASA JSC R5 project, Spacecraft 10; smallsat batch 10, brief 6, 22 Dec 2026): the 6U 'XL' inspection CubeSat of NASA Johnson Space Center's
Realizing Rapid, Reduced-cost high-Risk Research (R5) project, launched 30 Mar 2026 on Transporter-16 to fly beside and image Momentus' Vigoride-7
(GCAT 2026-067DA, 'Cubesat 6U', 'Box'), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT R5 (written down before building, read off NASA's photograph of the flight unit):
  1. a flat 6U box with no wings, its walls bare gold chromate-conversion (Alodine) aluminium, thin black rails along the long edges and amber corner
     blocks;
  2. on the broad top face a patchwork of separate body-mounted cells (a 2 x 2 block, a long cell, one more), a big black round antenna radome with three
     screws, a cream 3D-printed cover and a small white GNSS patch;
  3. on one long side two big cells; on the leading end the inspection face: two small round camera lenses and a third, the black square of a Taoglas
     Wi-Fi patch, and a big rectangular LiDAR window.
Pictures, looked at only (nothing traced, nothing shipped): 'R5 Year in Review: Spacecraft 7, Spacecraft 10, & Spacecraft 9' (S. Pedrotty, NASA JSC, Small
Satellite Conference, Aug 2026; NTRS 20260008063) slide 10 'R5-S10: Overview' (the flight unit, three-quarter view) and slide 12 (its open interior,
labelled: Taoglas WDMP.2458.A Wi-Fi antenna, Ximea MC023 camera, IDS event camera, Voltaic P123/P124 solar panels); the paper SSC26-RAII-05 (NTRS
20260005643) Figure 5 'R5-S10 front 3/4 view'; NASA's 'What is R5?' page (nasa.gov/smallspacecraft/what-is-r5, read 22 Dec 2026): photographs of
R5-S7, R5-S9 and R5-S2/S4 (same bus family). NASA photographs, public domain (NASA media guidelines), could be shown in the PR.
Sizes: '6U XL CubeSat' is slide 10's; we draw the CubeSat Design Specification rev. 14.1's 6U, 226.3 x 100 x 366 mm (the 'XL' adds length inside the
dispenser's tolerance that no source quantifies); GCAT (J. McDowell, read 22 Dec 2026): 10 kg?, 0.3 m long, 0.1 m across.
WHAT IS OURS: the placing of every top-face part to a centimetre (read off one three-quarter photograph), the hidden bottom face and far side (drawn with two
cells each, as the R5-S7 photographs show its sister's faces), the amber blocks read as the cold-gas thruster pods at the eight corners (the paper's
four pods of three valves), the lens and window sizes.
Metres, the app's axes: the long axis Z, the inspection face (cameras, LiDAR window) on +Z, the broad cell face +Y, the long sides +/-X.
FITS: R5-S10 (100801). Does NOT fit R5-S7 / R5-S9 (same bus, but other faces: S9 adds an optical terminal) nor R5-S2/S4 (6U, ELROI); each would need its
own top face.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "r5-s10"

ALOD = "#CBB57D"       # gold Alodine aluminium
CELL = "#26292E"       # grey-black cells
RAIL = "#1C1D21"
AMBER = "#C98A2E"      # Kapton-taped corner blocks
CREAM = "#E8DFC6"
BLACK = "#151618"
WHITE = "#E7E6E1"
SILVER = "#AEB3B9"
GLASS = "#223047"
SCREW = "#8E949B"

BX, BY, BZ = 0.2263, 0.100, 0.366


def patch_face(m, c, u, v, su, sv, rects, label):
    """One wall: the rectangle (u x v = outward normal) cut flush along the edges of each cell rectangle (cu, cv, wu, wv in the face's own u, v),
    so the cells and the Alodine between them are separate faces of one plane."""
    us = sorted({-su / 2, su / 2} | {r[0] - r[2] / 2 for r in rects} | {r[0] + r[2] / 2 for r in rects})
    vs = sorted({-sv / 2, sv / 2} | {r[1] - r[3] / 2 for r in rects} | {r[1] + r[3] / 2 for r in rects})
    cells, rest = [], []
    for i in range(len(us) - 1):
        for j in range(len(vs) - 1):
            a, b = (us[i] + us[i + 1]) / 2, (vs[j] + vs[j + 1]) / 2
            q = lib.grid(c + u * a + v * b, u, v, us[i + 1] - us[i], vs[j + 1] - vs[j])
            inside = any(abs(a - r[0]) < r[2] / 2 and abs(b - r[1]) < r[3] / 2 for r in rects)
            (cells if inside else rest).append(q)
    if cells:
        m.add(label + "-cells", "solar-panel", CELL, lib.merge(cells))
    m.add(label, "body", ALOD, lib.merge(rest))


def body(m):
    # +Y top (u = Z, v = X: Z x X = +Y). Cells: the 2 x 2 block toward -Z on the -X side, a long cell beside it, one more behind the radome.
    top = [(-0.125, -0.055, 0.060, 0.050), (-0.125, 0.0, 0.060, 0.050), (-0.060, -0.055, 0.060, 0.050), (-0.060, 0.0, 0.060, 0.050),
           (-0.090, 0.068, 0.120, 0.062), (0.030, 0.072, 0.080, 0.060)]
    patch_face(m, V(0, BY / 2, 0), V(0, 0, 1), V(1, 0, 0), BZ - 0.004, BX - 0.004, top, "top")
    # -Y bottom (u = X, v = Z): two cells (ours)
    patch_face(m, V(0, -BY / 2, 0), V(1, 0, 0), V(0, 0, 1), BX - 0.004, BZ - 0.004, [(-0.05, 0.0, 0.08, 0.10), (0.05, 0.0, 0.08, 0.10)], "bottom")
    # +X side (u = Y, v = Z: Y x Z = +X): two big cells toward +Z; -X side (u = Z, v = Y: Z x Y = -X): two cells (ours)
    patch_face(m, V(BX / 2, 0, 0), V(0, 1, 0), V(0, 0, 1), BY - 0.004, BZ - 0.004, [(0.0, 0.005, 0.078, 0.080), (0.0, 0.090, 0.078, 0.080)], "side-px")
    patch_face(m, V(-BX / 2, 0, 0), V(0, 0, 1), V(0, 1, 0), BZ - 0.004, BY - 0.004, [(0.005, 0.0, 0.080, 0.078), (0.090, 0.0, 0.080, 0.078)], "side-nx")
    # the ends: Alodine
    m.add("ends", "body", ALOD, lib.box((0, 0, 0), (BX - 0.004, BY - 0.004, BZ), faces="zZ"))
    # black rails along the four long edges, standing 4 mm past each face
    rails = [lib.box((sx * (BX / 2 - 0.002), sy * (BY / 2 - 0.002), 0), (0.012, 0.012, BZ + 0.008)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))
    # amber corner blocks (the thruster pods, as we read them) at the eight corners, standing proud
    pods = [lib.box((sx * (BX / 2 - 0.007), sy * (BY / 2 - 0.0025), sz * (BZ / 2 + 0.005)), (0.030, 0.023, 0.010)) for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]
    m.add("pods", "body", AMBER, lib.merge(pods))


def top_parts(m):
    y = BY / 2
    # the radome: a black disc 95 mm across, 6 mm proud, three screws
    m.add("radome", "body", BLACK, lib.frustum((-0.025, y, 0.050), (-0.025, y + 0.006, 0.050), 0.048, 0.047, 28))
    sc = [lib.frustum((-0.025 + 0.03 * math.cos(a), y + 0.006, 0.050 + 0.03 * math.sin(a)), (-0.025 + 0.03 * math.cos(a), y + 0.010, 0.050 + 0.03 * math.sin(a)), 0.004, 0.004, 8)
          for a in (math.radians(90), math.radians(210), math.radians(330))]
    m.add("radome-screws", "body", SCREW, lib.merge(sc))
    # the cream printed cover toward +Z on the +X side
    m.add("cover", "body", CREAM, lib.box((0.060, y + 0.008, 0.125), (0.065, 0.016, 0.110)))
    # the small white GNSS patch near the radome, toward +Z
    m.add("gnss", "body", WHITE, lib.box((-0.03, y + 0.003, 0.125), (0.022, 0.006, 0.022)))
    # screw rows along the top's edges
    sc = [lib.frustum((sx * (BX / 2 - 0.016), y, z), (sx * (BX / 2 - 0.016), y + 0.004, z), 0.0028, 0.0028, 6) for sx in (-1, 1) for z in np.linspace(-0.16, 0.16, 7)]
    m.add("screws", "body", SCREW, lib.merge(sc))


def inspection_face(m):
    """+Z: two small lenses low on the -X side, the Taoglas square, a third lens, the LiDAR window."""
    z = BZ / 2
    for x, y, r in ((-0.085, 0.018, 0.012), (-0.072, -0.020, 0.013), (-0.008, 0.012, 0.014)):
        m.add("lens-barrel", "body", SILVER if r < 0.014 else BLACK, lib.frustum((x, y, z), (x, y, z + 0.014), r + 0.004, r + 0.003, 18))
        m.add("lens-glass", "body", GLASS, lib.frustum((x, y, z + 0.010), (x, y, z + 0.018), r * 0.8, r * 0.8, 18))
    m.add("wifi", "body", BLACK, lib.box((-0.035, -0.010, z + 0.003), (0.040, 0.046, 0.006)))
    # the LiDAR window: a recessed dark rectangle in a frame (frame 8 mm proud, the glass 4 mm proud's face)
    frame = [lib.box((0.065 + dx, 0.0, z + 0.004), (0.006, 0.066, 0.008)) for dx in (-0.050, 0.050)]
    frame += [lib.box((0.065, dy, z + 0.004), (0.106, 0.006, 0.008)) for dy in (-0.033, 0.033)]
    m.add("window-frame", "body", SILVER, lib.merge(frame))
    m.add("window", "body", BLACK, lib.box((0.065, 0.0, z + 0.002), (0.090, 0.056, 0.004)))


def build():
    m = Model("r5-s10")
    body(m)
    top_parts(m)
    inspection_face(m)
    return m
