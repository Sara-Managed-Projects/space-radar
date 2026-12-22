"""Sinah-1 (Sina-1; smallsat batch, 22 Dec 2026): Iran's first satellite in orbit, an Earth-observation and store-and-forward
communications microsatellite built for Iran's IROST by PO Polyot (Omsk), reportedly on its Sterkh bus (NORAD 28893, 2005-043D,
launched 27 Oct 2005 on Kosmos-3M from Plesetsk), on the part library of tools/stage-builder/lib.py.

ILLUSTRATIVE FORM, NOT PHOTO-MATCHED. No photograph, render or drawing of the craft was found that may be looked at: Wikipedia (en) has
no picture; Commons search found none; the press reports found (IRNA via GlobalSecurity, JPost, INSS papers) describe a scale model shown
at a press conference the day after launch but carry no picture we could see. So this is an honest form from GCAT's shape and size.
NAME (for the label): 'a box-shaped Earth-observation microsatellite with two solar wings'.
Sizes and facts: GCAT satcat.tsv row S28893 (read 22 Dec 2026): 160 kg, length 1.6 m, diameter 0.8 m, span 1.6 m, shape 'Box + Half Cyl',
maker POL (Polyot), bus 'Sterkh?' (GCAT's own question mark). Wikipedia 'Sina-1' (read 22 Dec 2026): two deployable fixed solar arrays
and batteries; reports of an imaging payload (two cameras) and of a communications payload.
WHAT IS OURS (all of the shape): the body as a 1.6 m box of 0.8 x 0.4 m section with a half cylinder of 0.4 m radius along its top, so
the section is GCAT's 0.8 m D-shape; the two wings (one panel each, 0.36 m out by 0.72 m, so the span is GCAT's 1.6 m);
the two camera ports on the flat Earth face; the UHF whips and S-band patches; the grey-and-white finish and every size.
Metres, the app's axes: the flat face with the cameras is the Earth face (+Z), the long axis is Y, the half cylinder on the anti-Earth
side (-Z); the wings out of +/-X in the X-Z plane, cells +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "sinah-1"
KIND = "illustrative"
NAME = "a box-shaped Earth-observation microsatellite with two solar wings"

GREY = "#B9BCC0"
WHITE = "#DCDDDA"
GOLD = "#C5973B"
DARK = "#24272D"
CELL = "#1C2752"
FRAME = "#3A3F48"
ROD = "#C3C7CC"

L = 1.6
W = 0.8
HB = 0.4      # the box part's height (Earth face to the half cylinder's axis)
R = 0.4       # half cylinder


def body(m):
    # the box: Earth face at +Z (z = HB), the half cylinder above it toward -Z
    m.add("box", "body", GREY, lib.box((0, 0, HB / 2), (W, L, HB), faces="xXyYZ"))
    # the half cylinder: a lathe about Y, the half facing -Z, in foil-like white paint
    seg = 16
    P, F = [], []
    for j, y in enumerate((-L / 2, L / 2)):
        for i in range(seg + 1):
            a = math.pi * i / seg
            P.append(V(R * math.cos(a), y, -R * math.sin(a)))
    n = seg + 1
    for i in range(seg):
        F += [[i, i + 1, n + i + 1], [i, n + i + 1, n + i]]
    P = np.array(P)
    F = np.array(F, dtype=np.int64)
    # wind outward
    c0 = P[F[0]].mean(axis=0)
    nrm = np.cross(P[F[0][1]] - P[F[0][0]], P[F[0][2]] - P[F[0][0]])
    if np.dot(nrm, c0 - V(0, c0[1], 0)) < 0:
        F = F[:, ::-1]
    m.add("half-cyl", "body", WHITE, (P, F))
    # the half discs closing its ends
    ends = []
    for y, s in ((-L / 2, -1), (L / 2, 1)):
        Q = [V(0, y, 0)] + [V(R * math.cos(math.pi * i / seg), y, -R * math.sin(math.pi * i / seg)) for i in range(seg + 1)]
        G = [[0, i + 1, i + 2] for i in range(seg)]
        G = np.array(G, dtype=np.int64)
        if np.dot(np.cross(Q[1] - Q[0], Q[2] - Q[0]), V(0, s, 0)) < 0:
            G = G[:, ::-1]
        ends.append((np.array(Q), G))
    m.add("half-cyl-ends", "body", GREY, lib.merge(ends))
    # gold foil band where the box meets the half cylinder (its own ring 4 mm out)
    m.add("band", "foil", GOLD, lib.box((0, 0, 0.03), (W + 0.008, L + 0.008, 0.06), faces="xXyY", crinkle=0.003, seed=4, div=0.1))


def earth_face(m):
    z = HB
    ports, glass = [], []
    for y in (-0.25, 0.05):
        ports.append(lib.frustum((0.0, y, z), (0.0, y, z + 0.06), 0.085, 0.08, 18, caps=False))
        glass.append(lib.disc((0.0, y, z + 0.04), (0, 0, 1), 0.084, 18))
    m.add("camera-ports", "body", DARK, lib.merge(ports))
    m.add("camera-glass", "body", "#3D5A80", lib.merge(glass))
    m.add("s-patches", "body", WHITE, lib.merge([lib.box((x, 0.55, z + 0.006), (0.1, 0.1, 0.012)) for x in (-0.22, 0.22)]))
    rods = [lib.rod(V(sx * 0.3, sy * 0.7, z), V(sx * 0.3 + sx * 0.2, sy * 0.7 + sy * 0.25, z + 0.45), 0.005, 6) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("whips", "body", ROD, lib.merge(rods))


def wings(m):
    """Two wings, one panel each, hinged to the +/-X faces at mid-length, lying in the X-Z plane with the cells on +Y (the app's
    convention, as head_1.py does); each 0.36 m out (so the span is GCAT's 1.6 m) by 0.72 m along Z."""
    pw, pl = 0.36, 0.72
    zc = (HB - R) / 2
    for s in (-1, 1):
        c = V(s * (W / 2 + 0.04 + pw / 2), 0, zc)
        for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), pl, pw, (10, 5), 0.004, FRAME, cell_col=CELL, thick=0.022,
                                              back_col=FRAME, border=0.014, flush=True):
            m.add("panel", role, col, mesh)
        m.add("hinges", "body", DARK, lib.merge([lib.box(V(s * (W / 2 + 0.02), 0, zc + dz), (0.04, 0.04, 0.05)) for dz in (-0.25, 0.25)]))


def build():
    m = Model("sinah-1")
    body(m)
    earth_face(m)
    wings(m)
    return m
