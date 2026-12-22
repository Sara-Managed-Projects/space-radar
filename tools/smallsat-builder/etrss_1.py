"""ETRSS-1 (smallsat batch, 22 Dec 2026): Ethiopia's first satellite, the Ethiopian Remote Sensing Satellite 1 of ESSTI (the Ethiopian Space Science
and Technology Institute, now the Ethiopian Space Science and Geospatial Institute), a ~65 kg multispectral microsatellite designed and built by
DFH Satellite Co. (CAST) with 21 Ethiopian engineers, launched 20 Dec 2019 as a secondary payload of a Long March 4B from Taiyuan (GCAT 2019-093B,
NORAD 44880), on the part library of tools/stage-builder/lib.py.

ILLUSTRATIVE FORM, NOT PHOTO-MATCHED. No photograph, render or drawing of the craft itself was found that may be looked at: Wikipedia and Commons
carry none; the press photographs found (Space in Africa, Xinhua via phys.org, ITWeb) show the launch, the Entoto ground station and the control
room; the mission paper that is said to carry CAST's 'symbolic model' picture (ResearchGate 340085859) refuses automated reading, and its preprint
host no longer resolves. So this is an honest form from published numbers: GCAT's box with two panels at GCAT's size, in the usual dress of a
CAST microsatellite (gold foil), with the payload and sensors the mission paper names.
NAME (for the label): 'a box-shaped Earth-observation microsatellite with two solar panels'.
Sizes and facts: GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026): 70 kg, length 0.5 m, diameter 0.3 m, span 0.5 m (all three flagged '?'),
'Box + 2 pan', maker DFHZ. The 65 kg, the 628 km orbit, the 13.4-13.75 m ground sampling distance and 80-87 km swath, the momentum wheel, sun
sensors, star sensor, magnetometer and gyroscope: 'On-orbit Performance of the ETRSS-1 Attitude and Orbit Control Subsystem', Int. J. Aeronautics
Science and Aerospace Research 10(1) (SciDoc, CC BY), https://scidoc.org/IJASAR-2470-4415-10-101.php (read 22 Dec 2026). Built by DFH with
ESSTI: Wikipedia 'ETRSS-1' (read 22 Dec 2026).
WHAT IS OURS (all of the shape): the box at 0.30 x 0.30 x 0.46 m (GCAT's length and diameter), the two panels as narrow fixed panels standing
off the +/-X faces so the span is GCAT's 0.5 m, the gold foil, the camera's barrel on the Earth face, the star sensor, sun sensors, S-band
patches and the separation ring, every size and colour.
Metres, the app's axes: the camera (Earth face) +Z, the long axis Z, the panels out of +/-X, their cells facing +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
from skysat_ab import flush_cells, bands  # noqa: E402

FILE = "etrss-1"
KIND = "illustrative"
NAME = "a box-shaped Earth-observation microsatellite with two solar panels"

GOLD = "#C99A3E"        # foil
ALU = "#B9BEC5"         # end decks, rails
CELL = "#1F2C58"
FRAME = "#3A3F48"       # panel substrate
DARK = "#16181D"
WHITE = "#E4E6E8"
GREY = "#7F858E"
RING = "#8C7B43"

BX, BY, BZ = 0.30, 0.30, 0.46


def body(m):
    m.add("foil", "foil", GOLD, lib.box((0, 0, 0), (BX, BY, BZ - 0.024), crinkle=0.004, seed=5, div=0.05, faces="xXyY"))
    # two aluminium end decks (12 mm each) close the box
    for s in (-1, 1):
        m.add("deck", "body", ALU, lib.box((0, 0, s * (BZ / 2 - 0.006)), (BX + 0.01, BY + 0.01, 0.012)))
    rails = [lib.box((sx * BX / 2, sy * BY / 2, 0), (0.014, 0.014, BZ - 0.024)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", ALU, lib.merge(rails))


def earth_face(m):
    """+Z: the multispectral camera's short barrel with a dark lens, an X-band cone, two S-band patches."""
    z = BZ / 2
    c = V(-0.04, 0, z)
    m.add("cam", "body", GREY, lib.frustum(c, c + V(0, 0, 0.06), 0.075, 0.07, 20, caps=False))
    m.add("cam-rim", "body", WHITE, lib.disc(c + V(0, 0, 0.06), (0, 0, 1), 0.07, 20, r_in=0.05))
    m.add("lens", "body", DARK, lib.disc(c + V(0, 0, 0.05), (0, 0, 1), 0.051, 20))
    m.add("x-cone", "body", WHITE, lib.frustum((0.09, 0.08, z), (0.09, 0.08, z + 0.05), 0.026, 0.012, 14))
    m.add("patches", "body", WHITE, lib.merge([lib.box((0.09, -0.08, z + 0.004), (0.05, 0.05, 0.008))]))


def top_face(m):
    """-Z: the separation ring, a GPS patch; the star sensor's baffle on the -Y face, leaning away from the Earth; two sun sensors."""
    z = -BZ / 2
    m.add("ring", "body", RING, lib.merge([lib.frustum((0, 0, z), (0, 0, z - 0.03), 0.1, 0.1, 24, caps=False),
                                            lib.disc((0, 0, z - 0.03), (0, 0, -1), 0.112, 24, r_in=0.085)]))
    m.add("gps", "body", WHITE, lib.box((0.11, 0.11, z - 0.004), (0.045, 0.045, 0.008)))
    a = V(0.06, -BY / 2 - 0.01, -0.1)
    d = lib.unit(V(0, -0.6, -0.8))
    m.add("st-body", "body", GREY, lib.box(a + V(0, 0.015, 0), (0.06, 0.03, 0.06)))
    m.add("st-shade", "body", DARK, lib.frustum(a, a + d * 0.07, 0.026, 0.034, 14, caps=False))
    m.add("sun-sensors", "body", GREY, lib.merge([lib.box((-0.1, -BY / 2 - 0.006, 0.12), (0.03, 0.012, 0.03)),
                                                   lib.box((-0.1, 0.1, z - 0.006), (0.03, 0.03, 0.012))]))


def panels(m):
    """Two fixed panels standing off the +/-X faces on short brackets (span 0.5 m), cells +Y."""
    pw, pl = 0.09, 0.42
    for s in (-1, 1):
        xc = s * (BX / 2 + 0.012 + pw / 2)
        c = V(xc, 0.0, 0.0)
        for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), pl, pw, (9, 2), 0.004, FRAME, cell_col=CELL, thick=0.014,
                                              back_col=FRAME, border=0.006, flush=True):
            m.add("panel", role, col, mesh)
        m.add("brackets", "body", GREY, lib.merge([lib.box((s * (BX / 2 + 0.008), 0, dz), (0.024, 0.03, 0.03)) for dz in (-0.15, 0.15)]))


def build():
    m = Model("etrss-1")
    body(m)
    earth_face(m)
    top_face(m)
    panels(m)
    return m
