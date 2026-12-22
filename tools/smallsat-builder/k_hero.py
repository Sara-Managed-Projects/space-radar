"""K-HERO (KAIST Hall Effect Rocket Orbiter; smallsat batch 10, brief 6, 22 Dec 2026): KAIST's 3U CubeSat that flew the 150 W-class micro Hall thruster of
Prof. Wonho Choe's team (with the start-up CosmoBee), launched 27 Nov 2025 on Nuri's fourth flight (GCAT 2025-274B 'K-HERO', 'Cubesat 3U', 'Box'), on
the part library of tools/stage-builder/lib.py.

IDENTIFICATION: the catalogue object 66660 is named K-HERO and carries the designator 2025-274L; GCAT (J. McDowell, read 22 Dec 2026) puts K-HERO at
2025-274B (not yet given a number) and Sejong-4 at 2025-274L, both with a '?' on the identification. We build the craft the catalogue NAME gives (K-HERO);
if the identification is later swapped, 66660 is Hancom's Sejong-4 (a 6U with two wings) and this model does not fit it.

WHAT MAKES IT K-HERO (written down before building, read off the photographs):
  1. a plain 3U stick with no wings: every long face a gold printed-circuit board carrying a single row of tall black cells, in pairs with a gold strip between
     the pairs, on a bright aluminium frame;
  2. at one end the Hall thruster: a round face plate with the bright annular discharge channel round a centre pole, and its hollow cathode, a small tube,
     standing beside the channel.
Pictures, looked at only (nothing traced, nothing shipped): KAIST News 'KAIST K-HERO rides Nuri rocket...' (news.kaist.ac.kr, mng_no 55170, read 22 Dec 2026):
the photograph of K-HERO being loaded into Nuri's CubeSat dispenser (credit KARI) and the photograph of the micro Hall thruster firing (KAIST).
All rights reserved.
Sizes: 10 x 10 x 30 cm and 3.9 kg are the KAIST release's; the 3U body is the CubeSat Design Specification rev. 14.1's 100 x 100 x 340.5 mm.
WHAT IS OURS: the thruster's size (a 56 mm face plate, 34 mm channel) and its end (-Z); the cathode's place; the cell count (six along each face, three pairs,
read off the one photographed face and repeated on all four); the UHF antenna (two 0.17 m tapes on the +Z end: no picture shows it; a craft that talks
to the ground must have one, so it is drawn small and named here as a guess).
Metres, the app's axes: the long axis Z, the thruster on -Z, the antenna end +Z (Earth), cell faces +/-X and +/-Y.
FITS: K-HERO (66660 by the catalogue's name). Does NOT fit Sejong-4 (see IDENTIFICATION) nor KAIST's other Nuri CubeSats.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "k-hero"

GOLDPCB = "#C9A752"    # gold boards
CELL = "#14161D"
RAIL = "#C3C7CC"       # bright aluminium frame
PLATE = "#A9AEB5"
DARK = "#2A2C31"
CERAMIC = "#E7E2D6"    # the channel's boron-nitride walls
TAPE = "#D9DBD6"

BX, BY, BZ = 0.100, 0.100, 0.3405
RW = 0.0085


def faces(m):
    """Four long faces, each a gold board cut flush into three pairs of tall cells (u along Z)."""
    for n in (V(1, 0, 0), V(-1, 0, 0), V(0, 1, 0), V(0, -1, 0)):
        t = np.cross(V(0, 0, 1), n)            # so that Z x t ... choose u = Z, v = t with u x v = n
        u, v = V(0, 0, 1), -t if np.dot(np.cross(V(0, 0, 1), -t), n) > 0 else t
        c = n * (BX / 2 - 0.002)
        su, sv = BZ - 0.006, BX - 2 * RW
        # pairs: cells 0.044 long, 0.004 apart, a 0.018 gold strip between pairs
        L = (su - 2 * 0.010 - 3 * 0.004 - 2 * 0.018) / 6
        zs = [-su / 2]
        kinds = []
        z = -su / 2 + 0.010
        zs.append(z); kinds.append(False)
        for p in range(3):
            for q in range(2):
                z += L; zs.append(z); kinds.append(True)
                if q == 0:
                    z += 0.004; zs.append(z); kinds.append(False)
            if p < 2:
                z += 0.018; zs.append(z); kinds.append(False)
        zs.append(su / 2); kinds.append(False)
        cells, rest = [], []
        for i in range(len(kinds)):
            a, b = zs[i], zs[i + 1]
            for (w0, w1, isc) in ((-sv / 2, -sv / 2 + 0.006, False), (-sv / 2 + 0.006, sv / 2 - 0.006, True), (sv / 2 - 0.006, sv / 2, False)):
                q = lib.grid(c + u * ((a + b) / 2) + v * ((w0 + w1) / 2), u, v, b - a, w1 - w0)
                (cells if (kinds[i] and isc) else rest).append(q)
        m.add("cells", "solar-panel", CELL, lib.merge(cells))
        m.add("board", "body", GOLDPCB, lib.merge(rest))


def frame(m):
    m.add("core-ends", "body", PLATE, lib.box((0, 0, 0), (BX - 0.004, BY - 0.004, BZ), faces="zZ"))
    rails = [lib.box((sx * (BX / 2 - RW / 2), sy * (BY / 2 - RW / 2), 0), (RW, RW, BZ + 0.010)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))
    # two cross bars per long face at the unit joints (4 mm proud of the board)
    bars = []
    for n in (V(1, 0, 0), V(-1, 0, 0), V(0, 1, 0), V(0, -1, 0)):
        t = np.abs(np.cross(V(0, 0, 1), n))
        for z in (-BZ / 2 + 0.005, BZ / 2 - 0.005):
            bars.append(lib.box(n * (BX / 2) + V(0, 0, z), t * (BX - 2 * RW) + np.abs(n) * 0.004 + V(0, 0, 0.007)))
    m.add("end-bars", "body", RAIL, lib.merge(bars))


def thruster(m):
    """-Z end: the Hall thruster's face plate, the annular channel round the centre pole, the hollow cathode beside it."""
    z = -BZ / 2
    m.add("thr-body", "body", PLATE, lib.frustum((0, 0, z), (0, 0, z - 0.030), 0.030, 0.030, 24))
    # the face plate: its rim and its front ring, the channel ring and the pole tile one plane (flush, nothing laid on anything)
    m.add("thr-plate", "body", RAIL, lib.merge([lib.frustum((0, 0, z - 0.030), (0, 0, z - 0.036), 0.033, 0.033, 24, caps=False),
                                                 lib.disc((0, 0, z - 0.036), (0, 0, -1), 0.033, 24, r_in=0.020),
                                                 lib.disc((0, 0, z - 0.030), (0, 0, 1), 0.033, 24, r_in=0.030)]))
    m.add("thr-channel", "body", CERAMIC, lib.disc((0, 0, z - 0.036), (0, 0, -1), 0.020, 24, r_in=0.011))
    m.add("thr-pole", "body", DARK, lib.frustum((0, 0, z - 0.033), (0, 0, z - 0.041), 0.011, 0.008, 16))
    bolts = [lib.frustum((0.027 * math.cos(a), 0.027 * math.sin(a), z - 0.036), (0.027 * math.cos(a), 0.027 * math.sin(a), z - 0.040), 0.003, 0.003, 6)
             for a in np.linspace(0, 2 * math.pi, 6, endpoint=False)]
    m.add("thr-bolts", "body", DARK, lib.merge(bolts))
    # the hollow cathode: a short tube beside the channel, pointing aft and a little in
    a = V(0.038, 0.0, z - 0.028)
    d = lib.unit(V(-0.25, 0, -1))
    m.add("cathode-post", "body", PLATE, lib.box((0.036, 0, z - 0.012), (0.010, 0.010, 0.024)))
    m.add("cathode", "body", RAIL, lib.frustum(a, a + d * 0.026, 0.0045, 0.0045, 10))
    m.add("cathode-tip", "body", DARK, lib.frustum(a + d * 0.026, a + d * 0.030, 0.003, 0.003, 10))


def antenna(m):
    """+Z end: two short UHF tapes (ours: see the docstring)."""
    z = BZ / 2
    m.add("ant-box", "body", DARK, lib.box((0, 0, z + 0.004), (0.06, 0.06, 0.008)))
    tapes = []
    for s in (-1, 1):
        p = V(s * 0.03, 0, z + 0.006)
        tapes.append(lib.box(p + V(s * 0.085, 0, 0), (0.17, 0.006, 0.0008)))
    m.add("tapes", "body", TAPE, lib.merge(tapes))


def build():
    m = Model("k-hero")
    faces(m)
    frame(m)
    thruster(m)
    antenna(m)
    return m
