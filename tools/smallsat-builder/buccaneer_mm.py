"""Buccaneer Main Mission (BMM; smallsat batch 10, brief 6, 22 Dec 2026): the 6U CubeSat of Australia's Defence Science and Technology Group (DSTG), with
UNSW Canberra, that calibrates the Jindalee over-the-horizon radar network from orbit; launched 15 Mar 2025 (GCAT 2025-052AM 'Buccaneer-MM', 'Cubesat 6U',
'Box+2 ant', span 3.5 m), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT BUCCANEER (written down before building, read off the paper's figure):
  1. a 6U box with gold-anodised walls covered in dark body-mounted cells (a 3 x 6 field on the broad face, four tall cells on each long side), two dark
     slots in the broad face and a round optical port on one side;
  2. the HF antenna: a huge cross of two spring-steel tape-measure dipoles through a dark hub on one end, the tips 1.7 m out, ten times the craft's length;
  3. on the other end MANTIS: a scissor arm unfolding 0.23-0.3 m out with a grey housing and the rotating two-sided mirror at its tip, so the craft can
     photograph itself; and thin gold UHF wires.
Pictures, looked at only (nothing traced, nothing shipped): 'Deployable optics for the Buccaneer Main Mission (BMM)' (Agenbag et al., The Aeronautical
Journal 128 (2024), doi 10.1017/aer.2023.94, open access CC BY-NC-ND 4.0): Figure 1 (the CAD of BMM with UHF antenna (gold), part of the HF antenna (green)
and MANTIS (grey) deployed) and Figures 3-5 (MANTIS deployed). The figure's colours are false (CAD); we draw the flight colours we can source.
Sizes: 6U is the paper's; the body is the CubeSat Design Specification rev. 14.1's 226.3 x 100 x 366 mm; the HF antenna '3.4 m long' is the paper's, and
'each section 1.73 m from body to tip, 3.46 m tip to tip' and DSTG's '3.2 m cross-shaped antenna' are the defence.gov.au news items of 24 Mar and
8 Oct 2025 (quoted by search, the pages refused our fetch); MANTIS: 'full extension of 230 mm' and 'approximately 30 cm', mirrors 60 x 70 mm elliptical,
2 mm thick (the paper); GCAT (J. McDowell, read 22 Dec 2026): 10 kg?, span 3.5 m.
WHAT IS OURS: the tapes' colour (bare spring steel, pale yellow-grey: commercial tape measure, not the figure's green) and width (25 mm), the cross lying in
the plane of the end face at 45 degrees, the cell layout to a cell, the slot and port sizes, the UHF wires' count (two) and length (0.17 m), the scissor
arm's link count and the housing's shape (read off the figure's small grey shape).
Metres, the app's axes: the long axis Z, the HF hub and cross on +Z, MANTIS and the UHF wires on -Z, the broad cell face +Y.
FITS: BUCCANEER MM (63245). Does NOT fit the 3U Buccaneer Risk Mitigation Mission (BRMM, 2017).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "buccaneer-mm"

GOLDAN = "#C98F3A"     # gold anodised walls and frame
CELL = "#211B36"       # dark purple-black cells
DARK = "#1A1A1E"
TAPE = "#CFC892"       # spring-steel tape
HUB = "#2B2D33"
GREY = "#9EA4AB"       # MANTIS
MIRROR = "#C9D2DA"
WIRE = "#D3A645"       # gold UHF wires
GLASS = "#22304A"
RAIL = "#A8742E"

BX, BY, BZ = 0.2263, 0.100, 0.366
ARM = 1.73             # HF: body to tip


def walls(m):
    # +Y and -Y: 6 along Z, 3 across X
    for s in (1, -1):
        u, v = (V(0, 0, 1), V(1, 0, 0)) if s > 0 else (V(1, 0, 0), V(0, 0, 1))
        su, sv, n = (BZ - 0.016, BX - 0.016, (6, 3)) if s > 0 else (BX - 0.016, BZ - 0.016, (3, 6))
        cm, gm = lib.tiled_face(V(0, s * BY / 2, 0), u, v, su, sv, n, 0.005, border=0.008)
        m.add("cells", "solar-panel", CELL, cm)
        m.add("board", "body", GOLDAN, gm)
    # +/-X: 4 tall cells along Z
    for s in (1, -1):
        u, v = (V(0, 1, 0), V(0, 0, 1)) if s > 0 else (V(0, 0, 1), V(0, 1, 0))
        su, sv, n = (BY - 0.016, BZ - 0.016, (1, 4)) if s > 0 else (BZ - 0.016, BY - 0.016, (4, 1))
        cm, gm = lib.tiled_face(V(s * BX / 2, 0, 0), u, v, su, sv, n, 0.010, border=0.014)
        m.add("cells", "solar-panel", CELL, cm)
        m.add("board", "body", GOLDAN, gm)
    m.add("ends", "body", GOLDAN, lib.box((0, 0, 0), (BX - 0.016, BY - 0.016, BZ), faces="zZ"))
    rails = [lib.box((sx * (BX / 2 - 0.002), sy * (BY / 2 - 0.002), 0), (0.012, 0.012, BZ + 0.008)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))
    # end frames: the ends' rims (8 mm wide) between the rails
    rims = []
    for sz in (-1, 1):
        z = sz * (BZ / 2 - 0.004)
        rims += [lib.box((0, sy * (BY / 2 - 0.004), z), (BX - 0.024, 0.008, 0.008)) for sy in (-1, 1)]
        rims += [lib.box((sx * (BX / 2 - 0.004), 0, z), (0.008, BY - 0.024, 0.008)) for sx in (-1, 1)]
    m.add("end-rims", "body", RAIL, lib.merge(rims))
    # two dark slots in the top face (5 mm proud), the optical port on +X near +Z
    m.add("slots", "body", DARK, lib.merge([lib.box((x, BY / 2 + 0.0025, 0.035), (0.040, 0.005, 0.016)) for x in (-0.025, 0.030)]))
    m.add("port-ring", "body", GREY, lib.frustum((BX / 2, 0, 0.11), (BX / 2 + 0.010, 0, 0.11), 0.026, 0.024, 20))
    m.add("port-glass", "body", GLASS, lib.frustum((BX / 2 + 0.006, 0, 0.11), (BX / 2 + 0.014, 0, 0.11), 0.016, 0.016, 20))


def hf_cross(m):
    """+Z: the hub, then two tape dipoles crossing in the plane of the end face, at 45 degrees (four arms 1.73 m from the body)."""
    z = BZ / 2
    m.add("hub", "body", HUB, lib.frustum((0, 0, z), (0, 0, z + 0.035), 0.040, 0.040, 20))
    m.add("hub-cap", "body", GREY, lib.frustum((0, 0, z + 0.035), (0, 0, z + 0.041), 0.026, 0.022, 16))
    tapes = []
    for k in range(4):
        a = math.radians(45 + 90 * k)
        d = V(math.cos(a), math.sin(a), 0)
        side = V(-math.sin(a), math.cos(a), 0)
        zc = z + 0.012 + (0.010 if k % 2 else 0.0)        # the two dipoles 10 mm apart along Z
        p0 = d * 0.040
        L = ARM - 0.040 + math.hypot(BX, BY) / 2 * 0.0
        R = np.column_stack([d, V(0, 0, 1), np.cross(d, V(0, 0, 1))])
        # a curved tape: drawn as a 25 mm wide strip 4 mm deep (its curl), broad face along Z, so it reads from every side
        tapes.append(lib.box(p0 + d * (L / 2) + V(0, 0, zc), (L, 0.025, 0.004), R))
    m.add("hf-tapes", "body", TAPE, lib.merge(tapes))


def mantis(m):
    """-Z: a scissor arm out along -Z (slightly off the axis) to the grey housing with the elliptical mirror."""
    z = -BZ / 2
    x0, y0 = -0.06, 0.0
    L, n = 0.26, 5
    links = []
    for i in range(n):
        za, zb = z - L * i / n, z - L * (i + 1) / n
        w = 0.022
        links.append(lib.rod(V(x0 - w, y0, za), V(x0 + w, y0, zb), 0.0025, 4))
        links.append(lib.rod(V(x0 + w, y0, za), V(x0 - w, y0, zb), 0.0025, 4))
    m.add("scissor", "body", GREY, lib.merge(links))
    m.add("arm-base", "body", DARK, lib.box((x0, y0, z - 0.006), (0.060, 0.030, 0.012)))
    zt = z - L
    m.add("housing", "body", GREY, lib.box((x0, y0, zt - 0.025), (0.070, 0.060, 0.050)))
    # the mirror: an elliptical disc tilted to face back toward the craft (convex side), 70 x 60 mm
    c = V(x0, y0 + 0.045, zt - 0.025)
    ell = lib.disc((0, 0, 0), (0, 0, 1), 0.035, 24)
    Vv, F = ell
    Vv = Vv * np.array([1.0, 60 / 70, 1.0])
    Rm = lib.rot((1, 0, 0), -60)
    Vv = Vv @ Rm.T + c
    back = (Vv.copy(), F[:, ::-1].copy())
    m.add("mirror", "body", MIRROR, (Vv, F))
    m.add("mirror-back", "body", DARK, back)
    m.add("mirror-post", "body", GREY, lib.rod(V(x0, y0 + 0.030, zt - 0.025), c, 0.004, 6))


def uhf(m):
    z = -BZ / 2
    w = [lib.rod(V(0.08, 0.03, z - 0.002), V(0.08 + 0.12, 0.03 + 0.02, z - 0.12), 0.0010, 4),
         lib.rod(V(0.08, -0.03, z - 0.002), V(0.08 + 0.02, -0.03 - 0.16, z - 0.05), 0.0010, 4)]
    m.add("uhf-wires", "body", WIRE, lib.merge(w))


def build():
    m = Model("buccaneer-mm")
    walls(m)
    hf_cross(m)
    mantis(m)
    uhf(m)
    return m
