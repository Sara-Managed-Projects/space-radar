"""TianQin-1 (TQ-1, with CAMSAT's amateur payload CAS-6, 'TQ-OSCAR 108', call sign BJ1SO; smallsat batch, 22 Dec 2026): Sun Yat-sen
University's technology test satellite for the TianQin space gravitational-wave project, launched 20 Dec 2019 (03:22 UTC) on a Long March 4B
from Taiyuan with CBERS-4A (NORAD 44879, 2019-093A, CelesTrak name 'TIANQIN 1 (CAS-6)'), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT TIANQIN-1 (written down before building, read off CAMSAT's photograph of the flight unit on its stand):
  1. a near-cube with NO wings: every side face is body-mounted cells, black cells with pale interconnect lines in panels edged with orange
     Kapton, set in a bare silver aluminium frame (corner rails, face borders, dividers between the panels);
  2. the panels do not fill the faces: on one face a silver-foil cut-out from which a short silver cylinder (a sensor head) stands out
     sideways, with a little four-cell panel and an orange L beneath it; on the next face a silver-foil patch with a red cap and a small
     orange-framed white window in the upper panel;
  3. a silver top deck, and the bottom (separation) face wrapped in black blanket.
Picture, looked at only (nothing traced or shipped): 'CAS-6 Satellite', CAMSAT photograph published by AMSAT-UK on 19 Dec 2019,
https://amsat-uk.org/wp-content/uploads/2019/12/cas-6_satellite-1.jpg (CAMSAT watermark; no licence stated: all rights reserved).
Sizes and facts: 'The First Round Result from the TianQin-1 Satellite', Luo J. et al., Class. Quantum Grav. 37 (2020) 185013,
arXiv:2008.09534 (read 22 Dec 2026): ~103 kg, a cuboid 670 mm (X, the flight direction) x 670 mm (Y) x 644.5 mm (Z, toward the Earth's centre),
a pair of cold-gas micro-newton thrusters thrusting along the flight direction; CAS-6 is an amateur payload on TianQin-1: ARRL news 'CAMSAT
CAS-6 Amateur Radio Satellite Launched Successfully' (Dec 2019); AMSAT-UK 2019-12-19 (read 22 Dec 2026): three-axis stabilised, a VHF 1/4-wave
monopole and a UHF 1/4-wave monopole on opposite faces. (AMSAT-UK's '35 kg' and GCAT's 35 kg are CAMSAT's figure; we use the paper's size.)
WHAT IS OURS: which photographed face is which axis (the bare silver deck taken as the Earth face +Z, the black-blanketed separation face as -Z,
the face with the sensor cylinder as -Y and the one with the red cap as +X, the flight face, so the red cap reads as the thruster cover); the
two faces the photograph does not show (+Y drawn like -Y without the cut-out, -X like +X with a second window); the cell counts (read off the
photograph, about 50 mm cells); the Earth deck's patches; the monopoles' places (stowed or hidden in the photograph): VHF ~0.5 m on the Earth
deck, UHF ~0.17 m on the blanketed face; the separation ring.
Metres, the app's axes: Earth face +Z, flight direction +X.
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
import cn_kit as K  # noqa: E402

FILE = "tianqin-1"
KIND = "built-from-dimensions"

SIZE = (0.670, 0.670, 0.6445)
CELL = "#15171C"        # black cells
LINE = "#8D939B"        # pale interconnect lines between cells
ORANGE = "#C8701E"      # Kapton edging of each panel
SILVER = "#C3C7CC"      # the bare aluminium frame and the Earth deck
FOIL = "#D5D8DC"        # silver foil cut-outs
BLACK = "#202227"       # black blanket on the separation face
RED = "#B3242A"
WHITE = "#E6E8EA"
DARK = "#2A2D33"

FR = 0.016   # outer silver border
DV = 0.010   # silver divider between panels
OB = 0.010   # orange edge of a panel
PITCH = 0.064


def strip(c, u, v, a0, a1, b0, b1):
    """The rectangle [a0,a1] x [b0,b1] (along u, along v) of the face centred on c."""
    return lib.grid(c + u * ((a0 + a1) / 2) + v * ((b0 + b1) / 2), u, v, a1 - a0, b1 - b0)


def panel(m, c, u, v, a0, a1, b0, b1):
    """A cell panel in [a0,a1] x [b0,b1]: an orange edge ring round a cell grid, all faces of the face's plane."""
    out = [strip(c, u, v, a0, a1, b0, b0 + OB), strip(c, u, v, a0, a1, b1 - OB, b1),
           strip(c, u, v, a0, a0 + OB, b0 + OB, b1 - OB), strip(c, u, v, a1 - OB, a1, b0 + OB, b1 - OB)]
    m.add("panel-edge", "body", ORANGE, lib.merge(out))
    su, sv = a1 - a0 - 2 * OB, b1 - b0 - 2 * OB
    nu, nv = max(1, int(round(su / PITCH))), max(1, int(round(sv / PITCH)))
    cc = c + u * ((a0 + a1) / 2) + v * ((b0 + b1) / 2)
    cm, gm = lib.tiled_face(cc, u, v, su, sv, (nu, nv), 0.003, 0.003)
    m.add("cells", "solar-panel", CELL, cm)
    m.add("cell-lines", "body", LINE, gm)


def side_face(m, key, rows):
    """One side face (u horizontal, v = +Z up): a silver border, rows of regions with silver dividers between them.
    rows: [(height fraction, [(width fraction, kind), ...]), ...] from the bottom; kinds 'cells', 'foil', 'orange', 'white'."""
    c, _, _, _, _ = K.face_frame(SIZE, key)
    n = K.FACES[key][0]
    v = V(0, 0, 1)
    u = np.cross(v, n)
    su, sv = float(np.dot(np.abs(u), SIZE)), SIZE[2]
    silver = [strip(c, u, v, -su / 2, su / 2, -sv / 2, -sv / 2 + FR), strip(c, u, v, -su / 2, su / 2, sv / 2 - FR, sv / 2),
              strip(c, u, v, -su / 2, -su / 2 + FR, -sv / 2 + FR, sv / 2 - FR), strip(c, u, v, su / 2 - FR, su / 2, -sv / 2 + FR, sv / 2 - FR)]
    iu, iv = su - 2 * FR, sv - 2 * FR
    hsum = iv - DV * (len(rows) - 1)
    b = -sv / 2 + FR
    regions = []
    for r, (hf, cols) in enumerate(rows):
        h = hsum * hf
        wsum = iu - DV * (len(cols) - 1)
        a = -su / 2 + FR
        for k, (wf, kind) in enumerate(cols):
            w = wsum * wf
            regions.append((kind, a, a + w, b, b + h))
            a += w
            if k < len(cols) - 1:
                silver.append(strip(c, u, v, a, a + DV, b, b + h))
                a += DV
        b += h
        if r < len(rows) - 1:
            silver.append(strip(c, u, v, -su / 2 + FR, su / 2 - FR, b, b + DV))
            b += DV
    m.add("frame", "body", SILVER, lib.merge(silver))
    for kind, a0, a1, b0, b1 in regions:
        if kind == "cells":
            panel(m, c, u, v, a0, a1, b0, b1)
        elif kind == "foil":
            m.add("foil", "foil", FOIL, lib.grid(c + u * ((a0 + a1) / 2) + v * ((b0 + b1) / 2), u, v, a1 - a0, b1 - b0, 3, 3, crinkle=0.003, seed=int(a0 * 100) % 7))
        elif kind == "orange":
            m.add("panel-edge", "body", ORANGE, strip(c, u, v, a0, a1, b0, b1))
        elif kind == "white":
            m.add("window", "body", WHITE, strip(c, u, v, a0, a1, b0, b1))
    return c, u, v, regions


def region_centre(c, u, v, reg):
    _, a0, a1, b0, b1 = reg
    return c + u * ((a0 + a1) / 2) + v * ((b0 + b1) / 2)


def build():
    m = Model("tianqin-1")
    sx, sy, sz = SIZE
    # -Y: the face with the sensor cylinder (the photograph's left face)
    c, u, v, regs = side_face(m, "y", [(0.20, [(0.26, "cells"), (0.34, "cells"), (0.40, "cells")]),
                                       (0.26, [(0.26, "cells"), (0.30, "foil"), (0.06, "orange"), (0.38, "cells")]),
                                       (0.54, [(1.0, "cells")])])
    n = V(0, -1, 0)
    q = region_centre(c, u, v, regs[4])  # the foil cut-out
    m.add("sensor", "body", SILVER, lib.frustum(q, q + n * 0.09, 0.034, 0.034, 18))
    m.add("sensor-cap", "body", DARK, lib.frustum(q + n * 0.09, q + n * 0.1, 0.03, 0.022, 18))
    # +Y: the same without the cut-out
    side_face(m, "Y", [(0.46, [(0.26, "cells"), (0.34, "cells"), (0.40, "cells")]), (0.54, [(1.0, "cells")])])
    # +X (flight face, the photograph's right face): a foil patch with the red cap, a white window in the upper panel
    rows_x = [(0.46, [(0.30, "cells"), (0.32, "foil"), (0.38, "cells")]),
              (0.14, [(0.66, "cells"), (0.16, "white"), (0.18, "cells")]),
              (0.40, [(1.0, "cells")])]
    c, u, v, regs = side_face(m, "X", rows_x)
    q = region_centre(c, u, v, regs[1])
    m.add("cap", "body", RED, lib.frustum(q, q + V(0.025, 0, 0), 0.024, 0.02, 16))
    m.add("cap-top", "body", RED, lib.dome(q + V(0.025, 0, 0), 0.02, axis=(1, 0, 0), nlat=3, nlon=16, height=0.008))
    # -X: like +X with the window but no cap patch
    side_face(m, "x", [(0.46, [(0.5, "cells"), (0.5, "cells")]), (0.14, [(0.18, "cells"), (0.16, "white"), (0.66, "cells")]), (0.40, [(1.0, "cells")])])
    # Earth deck +Z: bare silver, two patches, the VHF monopole
    m.add("deck", "body", SILVER, lib.box((0, 0, 0), SIZE, faces="Z"))
    K.patch(m, (0.16, 0.14, sz / 2), (0, 0, 1), 0.07, col=WHITE)
    K.patch(m, (-0.18, -0.16, sz / 2), (0, 0, 1), 0.05, col=WHITE)
    m.add("lens", "body", DARK, lib.frustum((0.0, 0.18, sz / 2), (0.0, 0.18, sz / 2 + 0.03), 0.028, 0.028, 16))
    K.whip(m, (-sx / 2 + 0.05, sy / 2 - 0.05, sz / 2), (-0.25, 0.25, 1), 0.5, col=SILVER, base_col=DARK)
    # separation face -Z: black blanket, a ring, the UHF monopole
    m.add("blanket", "foil", BLACK, lib.box((0, 0, 0), (sx - 0.004, sy - 0.004, sz), faces="z", crinkle=0.005, seed=4, div=0.06))
    K.sep_ring(m, -sz / 2 - 0.009, 0.15, h=0.025, col=SILVER)
    K.whip(m, (sx / 2 - 0.06, -sy / 2 + 0.06, -sz / 2 - 0.004), (0.3, -0.3, -1), 0.17, col=SILVER, base_col=DARK)
    # silver corner rails 4 mm past the faces
    K.rails(m, SIZE, 0.018, SILVER)
    return m
