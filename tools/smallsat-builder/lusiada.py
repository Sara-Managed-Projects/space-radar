"""Lusíada (smallsat batch 10, brief 6, 22 Dec 2026): LusoSpace's Portuguese VDES / AIS constellation of 8U CubeSats on AAC Clyde Space's EPIC 8U platform,
named after Portuguese writers (Camões, Pessoa, Saramago, Agustina, Cesário, Torga ...); the first four launched 30 Mar 2026 (Transporter-16), more on
7 Jul 2026 (Transporter-17), twelve planned (GCAT owner 'LUSO', 'Cubesat 8U', 'Box'), on the part library of tools/stage-builder/lib.py.

IDENTIFICATION: TORGA (100802, 2026-156CF) is GCAT's 'Torga', payload name 'Lusiada-7' (LusoSpace, Portugal, 8U, 15 kg?), launched 7 Jul 2026 with its
sister 'Cesario' (Lusiada-5, 2026-156CE) -- named for the poet Miguel Torga, as the constellation's other craft are for Portuguese writers.

WHAT MAKES IT LUSÍADA (written down before building, read off LusoSpace's clean-room photographs):
  1. a tall 2 x 4 unit box (two units wide, one deep, four long), no wings: every long face tiled edge to edge with small near-square black cells, a fine
     bright grid between them and tiny orange tabs at their corners;
  2. black corner rails, bright aluminium end brackets, a pale machined end plate with a red remove-before-flight tag on top;
  3. in orbit, the Instituto de Telecomunicações deployable AIS/VDES antenna (6 dBi, dual circular polarisation, stowed in under half a unit).
Pictures, looked at only (nothing traced, nothing shipped): nanosats.eu 'Lusiada (LusoSpace)' page photographs 'Lusiada_LusoSpace.jfif' (four flight units on
stands in LusoSpace's clean room), '_2' (two units with the team) and '_3' (two black structures), from LusoSpace; RTP Notícias 30 Mar 2026 (the same
picture in a news graphic). All rights reserved.
Sizes: 8U on AAC Clyde Space's platform (nanosats.eu, LusoSpace / AAC Clyde Space releases); GCAT (J. McDowell, read 22 Dec 2026): 15 kg?, 0.4 m long,
0.2 m across; the antenna's 156-162 MHz band, 6 dBi, dual circular polarisation and 'smaller than half a CubeSat unit' stowed are Wireless Design Online's
item of 30 Mar 2026 on the Instituto de Telecomunicações antenna. The body is cube.py's '8u', 226.3 x 100 x 454 mm (two 6U widths by four 1U pitches, ours).
WHAT IS OURS: the antenna's form. No picture of it deployed is public; a 6 dBi circularly polarised VHF antenna that stows in half a unit is most likely a
spring helix, so we draw a modest four-wire helix 0.6 m long, 0.1 m across, on the +Z end, and name it a guess. Also ours: the cell count (four across the
broad faces, one across the narrow, eight along: read off the photograph to the nearest cell), the end-plate details.
Metres, the app's axes: the long axis Z, the antenna end +Z (Earth), the broad faces +/-Y (cells), the narrow faces +/-X.
FITS: TORGA (100802) and every Lusíada 8U (Lusiada-1 to -12 as they are catalogued, e.g. Cesario 100642). Does NOT fit LusoSpace's earlier 3U.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "lusiada"

CELL = "#16151A"
GRID = "#6F6A66"       # the bright grid between cells
RAIL = "#1A1B1F"
ALU = "#C6CACF"
PLATE = "#D9D6CF"
TAB = "#C8702F"
RED = "#B8312C"
WIRE = "#C9CCD0"
DARK = "#2A2C31"

BX, BY, BZ = 0.2263, 0.100, 0.454
RW = 0.0085
END = 0.020


def faces(m):
    for n in (V(1, 0, 0), V(-1, 0, 0), V(0, 1, 0), V(0, -1, 0)):
        t = np.cross(V(0, 0, 1), n)
        u, v = V(0, 0, 1), (t if np.dot(np.cross(V(0, 0, 1), t), n) > 0 else -t)
        half = BX / 2 if abs(n[0]) > 0.5 else BY / 2
        width = (BY if abs(n[0]) > 0.5 else BX) - 2 * RW
        c = n * (half - 0.002)
        ncol = 1 if abs(n[0]) > 0.5 else 4
        cm, gm = lib.tiled_face(c, u, v, BZ - 2 * END, width, (8, ncol), 0.003, border=0.003)
        m.add("cells", "solar-panel", CELL, cm)
        m.add("grid", "body", GRID, gm)
        # orange tabs at the joints between cell rows, 4 mm proud
        pitch = (BZ - 2 * END) / 8
        tabs = [lib.box(c + n * 0.002 + u * (-((BZ - 2 * END) / 2) + pitch * i) + v * (width * (j / ncol - 0.5)), (0.004, 0.004, 0.004))
                for i in range(1, 8, 2) for j in (range(1, ncol) if ncol > 1 else [ncol / 2])]
        m.add("tabs", "body", TAB, lib.merge(tabs))


def frame(m):
    for s in (-1, 1):
        m.add("bracket", "body", ALU, lib.box((0, 0, s * (BZ / 2 - END / 2)), (BX - 0.004, BY - 0.004, END)))
    rails = [lib.box((sx * (BX / 2 - RW / 2), sy * (BY / 2 - RW / 2), 0), (RW, RW, BZ + 0.010)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))
    z = BZ / 2
    m.add("top-plate", "body", PLATE, lib.box((0.04, 0, z + 0.003), (0.10, 0.07, 0.006)))
    m.add("rbf", "body", RED, lib.box((-0.07, 0.02, z + 0.015), (0.006, 0.018, 0.030)))
    m.add("top-parts", "body", DARK, lib.merge([lib.box((-0.04, -0.02, z + 0.004), (0.03, 0.03, 0.008)), lib.box((0.04, 0, z + 0.010), (0.03, 0.03, 0.008))]))


def helix(m):
    """The VDES antenna (ours): four wires, one and a half turns over 0.6 m, on a short mast from the top plate's middle."""
    z0 = BZ / 2 + 0.014
    L, r = 0.60, 0.05
    m.add("helix-base", "body", DARK, lib.frustum((0.04, 0, BZ / 2 + 0.006), (0.04, 0, z0), 0.03, 0.026, 16))
    for s in range(4):
        pts = []
        for i in range(25):
            t = i / 24
            a = 2 * math.pi * (s / 4 + 1.5 * t)
            pts.append(V(0.04 + r * math.cos(a), r * math.sin(a), z0 + L * t))
        m.add("helix-wire", "body", WIRE, lib.merge([lib.rod(pts[i], pts[i + 1], 0.0022, 4) for i in range(24)]))
    m.add("helix-tip", "body", DARK, lib.torus((0.04, 0, z0 + L), (0, 0, 1), r, 0.004, 20, 5))


def build():
    m = Model("lusiada")
    faces(m)
    frame(m)
    helix(m)
    return m
