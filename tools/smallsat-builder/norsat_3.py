"""NorSat-3 (smallsat batch, 22 Dec 2026): Norway's AIS and navigation-radar-detector microsatellite, built by the UTIAS Space Flight
Laboratory (SFL) on its NEMO bus for the Norwegian Space Agency and the Norwegian Coastal Administration, NORAD 48272 (GCAT 2021-034E),
launched 29 April 2021 on Vega VV18 from Kourou; the navigation radar detector (NRD) by FFI and Kongsberg Seatex. On the part library of
tools/stage-builder/lib.py and the NEMO parts of norsat_1.py.

WHAT MAKES IT NorSat-3 (written down before building, and read off the agency's render and SFL's 2017 layout drawing):
  1. a bare aluminium NEMO box lying on its long side ON a big flat dark plate (the NRD antenna face, 56 x 62 cm) that reaches well past
     it on every side, the box held above the plate on two long rails with small blue clamps;
  2. a row of eight tall dark cells high on the long side face; dark end faces with screw heads;
  3. on the top deck a gold-foil module at one end carrying two pale boxes, a white star-tracker hood on a two-legged bracket and a black
     ring-shaped baffle beside it;
  4. a long upright AIS whip from the gold module, a second rod canted out from its end.
Pictures, looked at only (nothing traced, nothing shipped): the Norwegian Space Agency's render 'NorSat-3 in orbit' (romsenter.no,
'Norway's new satellite detects radar signals from ships', 2021, and the agency's NorSat-3 card, files norsat_3_7.jpg and norsat_3_8;
'Illustration: Norwegian Space Agency', all rights reserved); SFL's draft layout drawing of October 2017 and the cover render in FFI's
fact sheet 'NorSat-3: Skipsovervaaking med navigasjonsradardetektor' (FFI Fakta, April 2021, ffi.no/dokumenter/FAKTA_NorSat-3_NO_LowRes_
april2021.pdf; 'Grafikk: UTIAS/SFL'), whose plate shows dark cells on its upper side.
Sizes: 'Kroppen har maalene 20x30x40 cm. Ytre maalene av antenneflaten er 56x62 cm. Satellitten veier mindre enn 20 kg' (the body
20 x 30 x 40 cm, the antenna face 56 x 62 cm outside, under 20 kg) is the FFI fact sheet's caption to SFL's 2017 drawing (read 22 Dec
2026); '23x29x44 cm. 16 kg' is the agency's NorSat-3 card on romsenter.no; GCAT: NEMO, 15 kg, 0.4 x 0.2 m, 'Box'.
WHAT IS OURS: the body's 42 x 21 x 28 cm (between the fact sheet's and the card's numbers), the plate's thickness and its 34 mm stand-off,
which of 56/62 runs along the body (62, as the render reads), the plate's cell grid (the final render shows it dark with fine lines; the
2017 drawing shows cells), the Earth side of the plate plain dark (the NRD's elements are not shown anywhere), the deck parts' sizes and
places, the whip's 0.5 m and the second rod's 0.3 m.
Metres, the app's axes: the plate (the NRD's face) toward the Earth on +Z, the long axis X, the cells on the +Y face; the top deck -Z.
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
from norsat_1 import (AL, RAIL, CELL, BLACK, WHITE, GOLD, WIRE, face_frame, cells, nemo_box, rails)  # noqa: E402

FILE = "norsat-3"

DARK = "#2C3036"        # the dark end panels
PLATE = "#3A3F48"       # the plate's frame and grid lines
UNDER = "#202328"       # the plate's Earth side
PALE = "#D6D8DA"        # the pale boxes on the gold module
BLUE = "#3D6FB6"        # the rail clamps


class P:
    BX, BY, BZ = 0.42, 0.21, 0.28
    GAP = 0.034                 # body's +Z face to the plate's top
    PX, PY, PT = 0.62, 0.56, 0.014
    WHIP_L, ROD_L = 0.50, 0.30


def body(m, p):
    bx, by, bz = p.BX, p.BY, p.BZ
    spec = {}
    # the long faces (+/-Y; u = Z, v = X): eight tall cells high up (toward -Z), a little left of the middle
    for key in ("Y", "y"):
        _, u, v, eu, ev = face_frame(key, (bx, by, bz))
        spec[key] = cells(-0.06 * u[2], -0.03 - 3.5 * 0.038, 1, 8, 0.095, 0.035)
    spec["X"] = [(-1, 1, -1, 1, "dark")]
    spec["x"] = [(-1, 1, -1, 1, "dark")]
    nemo_box(m, (bx, by, bz), spec, colours={"dark": ("body", DARK)})
    parts = rails(m, (bx, by, bz), axis=0)
    # screw heads round the end panels (3.5 mm proud)
    heads = []
    for sx in (-1, 1):
        for yy in (-0.08, 0.0, 0.08):
            for zz in (-0.12, 0.12):
                heads.append(lib.box(V(sx * (bx / 2 + 0.0015), yy, zz), (0.004, 0.007, 0.007)))
        for zz in (-0.06, 0.0, 0.06):
            for yy in (-0.09, 0.09):
                heads.append(lib.box(V(sx * (bx / 2 + 0.0015), yy, zz), (0.004, 0.007, 0.007)))
    return parts, heads


def plate(m, p):
    """The NRD plate under the body: its upper face (toward the body, -Z) cut flush into a grid of dark cells, its Earth face plain dark."""
    zc = p.BZ / 2 + p.GAP + p.PT / 2
    c = V(0, 0, zc)
    # u = Y, v = X: u x v = -Z (the upper face)
    for role, col, mesh in lib.cell_panel(c, (0, 1, 0), (1, 0, 0), p.PY, p.PX, (4, 8), 0.008, PLATE, cell_col=CELL, thick=p.PT, back_col=UNDER, border=0.014, flush=True):
        m.add("nrd-plate", role, col, mesh)
    # two long rails between body and plate, running past the body's ends, with blue clamps
    rl, clamps = [], []
    z = p.BZ / 2 + p.GAP / 2
    for sy in (-1, 1):
        rl.append(lib.box(V(0, sy * 0.075, z), (0.52, 0.022, p.GAP + 0.004)))
        for sx in (-1, 1):
            clamps.append(lib.box(V(sx * 0.235, sy * 0.075, z - 0.004), (0.022, 0.03, 0.022)))
            clamps.append(lib.box(V(sx * 0.12, sy * 0.085, z), (0.018, 0.012, 0.02)))
    m.add("clamps", "body", BLUE, lib.merge(clamps))
    return rl


def deck(m, p):
    """The -Z deck: the gold module with two pale boxes, the white star-tracker hood on its bracket, the black ring baffle, the whip and the rod."""
    z = -p.BZ / 2
    x0, x1 = -p.BX / 2, -p.BX / 2 + 0.14
    gc = V((x0 + x1) / 2, 0, z - 0.045)
    for faces, seed in (("xXyY", 3), ("z", 7)):
        m.add("gold-module", "foil", GOLD, lib.box(gc, (x1 - x0, p.BY - 0.004, 0.09), crinkle=0.004, seed=seed, div=0.04, faces=faces))
    top = z - 0.09
    pale = [lib.box(V(gc[0] + dx, dy, top - 0.022), (0.055, 0.075, 0.044)) for dx, dy in ((-0.03, 0.05), (0.035, -0.045))]
    m.add("pale-boxes", "body", PALE, lib.merge(pale))
    misc = []
    # the star tracker: two legs from the deck, a block, a white hood looking out toward +Y and up
    st = V(0.03, 0.03, z - 0.085)
    for dx in (-0.03, 0.03):
        misc.append(lib.rod(V(st[0] + dx, st[1], z - 0.002), V(st[0] + dx, st[1], st[2] + 0.02), 0.005, 6))
    misc.append(lib.box(st + V(0, 0, 0.012), (0.08, 0.05, 0.016)))
    d = lib.unit(V(0.1, 1, -0.5))
    m.add("st-hood", "body", WHITE, lib.merge([lib.box(st + V(0, 0, -0.012), (0.05, 0.04, 0.03)),
                                                lib.frustum(st + d * 0.03, st + d * 0.08, 0.03, 0.036, 16, caps=False)]))
    m.add("st-eye", "body", BLACK, lib.disc(st + d * 0.032, d, 0.028, 14))
    # the black ring baffle on a short post, toward +X, its axis out along +X and up
    rc = V(0.14, -0.01, z - 0.10)
    a = lib.unit(V(1, 0.4, -0.6))
    misc.append(lib.rod(V(0.12, -0.01, z - 0.002), rc - a * 0.03, 0.007, 6))
    ring = [lib.torus(rc + a * 0.012, a, 0.038, 0.014, 20, 6), lib.frustum(rc - a * 0.03, rc + a * 0.01, 0.026, 0.03, 16)]
    m.add("ring-baffle", "body", BLACK, lib.merge(ring))
    # the AIS whip straight up from the gold module, a second rod canted out from its -X end
    wp = V(x0 + 0.04, -0.06, top)
    misc.append(lib.frustum(wp, wp + V(0, 0, -0.02), 0.012, 0.009, 8))
    whip = [lib.rod(wp + V(0, 0, -0.015), wp + V(0, 0, -p.WHIP_L), 0.0045, 6)]
    rp = V(x0 - 0.006, 0.04, z - 0.06)
    misc.append(lib.box(rp + V(0.0, 0, 0), (0.016, 0.03, 0.03)))
    rd = lib.unit(V(-1, 0.15, -0.45))
    whip.append(lib.rod(rp + rd * 0.008, rp + rd * p.ROD_L, 0.003, 6))
    m.add("whips", "body", WIRE, lib.merge(whip))
    return misc


def build():
    p = P
    m = Model("norsat-3")
    parts, heads = body(m, p)
    rl = plate(m, p)
    misc = deck(m, p)
    m.add("rails", "body", RAIL, lib.merge(parts + heads + rl + misc))
    return m
