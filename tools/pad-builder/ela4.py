"""pad-builder: ELA-4, the Ariane 6 launch zone at Europe's Spaceport in Kourou, with the mobile gantry rolled back and no rocket on
the pad (batch layers-12, 2026-12-22).

What is drawn: the pad's concrete, the launch table with its two steel deflector cages, the two flame trenches out of either side, the
mast beside the table with its two yellow propellant arms folded down, the mobile gantry rolled back along its rails, the four
lightning protection masts and the water tower. NOT drawn: a rocket, the assembly building and the roads, the tanks, no lettering.

PUBLISHED (read 2026-12-22):
  * ESA, 'Ariane 6: the launch zone' (esa.int): the mobile gantry 'a huge 90-metre-high building on rails' that 'rolls 120 m away
    from the launch pad'; the propellant arms '13 m long'; 'two concrete flame trenches'; 'water from a 92-m tall tower nearby is
    sprayed on steel flame deflectors';
  * ESA, 'Ariane 6 infographic: launch pad' (2024): four lightning protection masts and a water tower for the deluge are part of the
    pad; ESA, 'Bogie under Ariane 6 mobile gantry' (2019): the gantry on 16 bogies.
OURS, read off ESA's photographs to about fifteen per cent: 'Ariane 6' (ESA-CC, ELA-4 in 2023 with a test model of the rocket on the
table, Commons, CC BY-SA 3.0 IGO, looked at only) and ESA's 'Ariane 6 launch complex at Europe's Spaceport' (esa.int), scaled by the
published 90 m and 92 m. From them: the pad (190 by 120 m), the table (24 by 18 m, 9 m high), the cages, the trenches (12 m wide, out
40 m either side, drawn as dark channels: they are 28.5 m deep below the rocket, and the map stands a model's lowest point on its
ground, so their depth is not drawn), the mast (12 by 9 m, 64 m, its upper part narrower), the arms' place, the gantry's plan (36 by
30 m) and its colours, the rails, the lightning masts (a square lattice tapering to 96 m, at the corners of a 130 by 110 m rectangle)
and where the water tower stands (a concrete shaft 7 m across, a tank 14 m across at its top).

    python3 tools/pad-builder/ela4.py <out.json>     (tools/pad-builder/build.sh ela-4)
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from padlib import V, merge, box, frustum, rot, bar, lattice, square_tower, slab_with_hole, wire  # noqa: E402
from vlib import Stage, Vehicle, lathe_y  # noqa: E402

CONCRETE = "#B7B3AA"
TRENCH = "#36383D"
TABLE = "#D8D2C2"       # the table's light concrete
CAGE = "#9AA0A8"
MAST = "#9FA4AA"        # the mast's grey cladding
MAST_D = "#6C7178"
YELLOW = "#D9B23A"      # the propellant arms
GANTRY = "#C9CCCF"
GANTRY_D = "#5E636A"
RAIL = "#6B6F76"
LATT = "#A7ACB3"
WATER = "#BFBDB6"

PAD_TOP = 0.5


def pad(st):
    # the pad with a hole under the table, the two trenches' mouths running out either side (z) to 40 m and on as open channels
    st.add("pad", "body", CONCRETE, slab_with_hole(-70.0, 160.0, -60.0, 60.0, 0.0, PAD_TOP, -6.0, 6.0, -52.0, 52.0))
    st.add("trench-floor", "body", TRENCH, box((0.0, 0.025, 0.0), (11.98, 0.05, 103.98)))
    # steel deflectors in the trenches, a ridge across under the table
    plates = []
    for e in (-1, 1):
        a, b = V(0.0, 6.0, e * 1.0), V(0.0, 0.35, e * 14.0)
        c = (a + b) / 2
        L = float(np.linalg.norm(b - a))
        ang = math.degrees(math.atan2(b[1] - a[1], b[2] - a[2]))
        plates.append(box(tuple(c), (11.4, 0.5, L), rot("x", -ang)))
    st.add("deflectors", "body", CAGE, merge(plates))


def table(st):
    """The launch table across the trenches' head: two blocks either side of the hole, a deck over them with the opening, and the
    steel deflector cages either side of the deck."""
    y0 = PAD_TOP
    blocks = [box((sx * 9.0, y0 + 3.5, 0.0), (6.0, 7.0, 18.0)) for sx in (-1, 1)]
    st.add("table-blocks", "body", TABLE, merge(blocks))
    st.add("table-deck", "body", TABLE, slab_with_hole(-12.0, 12.0, -9.0, 9.0, y0 + 7.0, y0 + 9.0, -3.5, 3.5, -5.5, 5.5))
    cages = []
    for sz in (-1, 1):
        z0 = sz * 9.0
        lo = [(-5.5, y0 + 7.0, z0), (5.5, y0 + 7.0, z0), (5.5, y0 + 7.0, z0 + sz * 6.0), (-5.5, y0 + 7.0, z0 + sz * 6.0)]
        hi = [(p[0], y0 + 13.5, p[2]) for p in lo]
        cages.append(lattice(lo, hi, 3, 0.25, 0.12, x_brace=True))
    st.add("cages", "body", CAGE, merge(cages))
    st.add("cage-floor", "body", MAST_D, merge([box((0.0, y0 + 7.25, sz * 12.0), (11.0, 0.5, 6.0)) for sz in (-1, 1)]))


def mast(st):
    """The mast beside the table: a clad block to 40 m, a narrower one to 64 m, the two propellant arms folded down its face."""
    cx = -20.0
    y0 = PAD_TOP
    st.add("mast-lower", "body", MAST, box((cx, y0 + 20.0, 0.0), (12.0, 40.0, 9.0)))
    st.add("mast-upper", "body", MAST, box((cx - 1.5, y0 + 52.0, 0.0), (9.0, 24.0, 7.0)))
    st.add("mast-roof", "body", MAST_D, box((cx - 1.5, y0 + 64.6, 0.0), (7.0, 1.2, 5.0)))
    ledges = [box((cx, y, 0.0), (12.6, 0.4, 9.6)) for y in (y0 + 10.0, y0 + 20.0, y0 + 30.0)]
    ledges += [box((cx - 1.5, y, 0.0), (9.6, 0.4, 7.6)) for y in (y0 + 46.0, y0 + 56.0)]
    st.add("mast-ledges", "body", MAST_D, merge(ledges))
    # the two arms, 13 m (published), folded down along the mast's pad side, at the upper stage's height
    arms = []
    for z in (-2.0, 2.0):
        arms.append(box((cx + 3.0 + 0.9, y0 + 52.0 - 6.5 + 0.5, z), (1.6, 13.0, 1.4)))
        arms.append(box((cx + 3.0 + 1.6, y0 + 51.6, z), (1.4, 2.0, 2.0)))
    st.add("arms", "body", YELLOW, merge(arms))
    # an umbilical walkway from the mast towards the table, low
    st.add("walkway", "body", MAST_D, lattice([(cx + 6.0, y0 + 12.0, -1.2), (cx + 6.0, y0 + 12.0, 1.2), (cx + 6.0, y0 + 14.0, 1.2), (cx + 6.0, y0 + 14.0, -1.2)],
                                              [(-12.0, y0 + 12.0, -1.2), (-12.0, y0 + 12.0, 1.2), (-12.0, y0 + 14.0, 1.2), (-12.0, y0 + 14.0, -1.2)], 3, 0.15, 0.08))


def gantry(st):
    """The mobile gantry rolled back 120 m along x: a clad building 36 by 30 m and 90 m high, open on its pad side (two doors drawn
    open), on bogie beams over the rails."""
    gx = 120.0
    y0 = PAD_TOP + 2.5
    W, D, H = 36.0, 30.0, 90.0
    # the walls: back and two sides closed, the front (towards the pad, -x) a frame with the doors folded open to the sides
    st.add("gantry-back", "body", GANTRY, box((gx + D / 2 - 1.0, y0 + H / 2, 0.0), (2.0, H, W)))
    st.add("gantry-sides", "body", GANTRY, merge([box((gx, y0 + H / 2, s * (W / 2 - 1.0)), (D - 4.0, H, 2.0)) for s in (-1, 1)]))
    st.add("gantry-front", "body", GANTRY_D, merge([box((gx - D / 2 + 1.0, y0 + H / 2, s * (W / 2 - 3.0)), (2.0, H, 6.0)) for s in (-1, 1)]
                                                    + [box((gx - D / 2 + 1.0, y0 + H - 6.0, 0.0), (2.0, 12.0, W - 12.0))]))
    st.add("gantry-roof", "body", GANTRY_D, box((gx, y0 + H + 0.6, 0.0), (D, 1.2, W)))
    # floors seen through the open front
    st.add("gantry-floors", "body", GANTRY_D, merge([box((gx + 1.0, y, 0.0), (D - 6.0, 0.5, W - 6.0)) for y in np.arange(y0 + 10.0, y0 + H - 12.0, 9.0)]))
    # the doors, folded open against the front corners
    st.add("gantry-doors", "body", GANTRY, merge([box((gx - D / 2 - 5.0, y0 + (H - 12.0) / 2, s * (W / 2 - 0.6)), (10.0, H - 12.0, 1.2)) for s in (-1, 1)]))
    # the bogie beams under it
    st.add("gantry-bogies", "body", GANTRY_D, merge([box((gx, PAD_TOP + 1.4, s * 15.0), (D + 2.0, 2.2, 3.0)) for s in (-1, 1)]))
    rails = [box((40.0 + (gx + 20.0 - 40.0) / 2, PAD_TOP + 0.15, z), (gx + 20.0 - 40.0, 0.3, 0.4)) for z in (-16.0, -14.0, 14.0, 16.0)]
    rails += [box((26.0, PAD_TOP + 0.15, z), (28.0, 0.3, 0.4)) for z in (-16.0, -14.0, 14.0, 16.0)]
    st.add("rails", "body", RAIL, merge(rails))


def lightning(st):
    masts = []
    tops = []
    for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
        x, z = 20.0 + sx * 65.0, sz * 55.0
        masts.append(square_tower(x, z, 9.0, 0.6, 0.15, 96.0, 16, 0.3, 0.13))
        tops.append(np.array([x, 95.5, z]))
    st.add("lightning-masts", "body", LATT, merge(masts))
    wires = [wire(tops[k], tops[(k + 1) % 4], 0.05 * float(np.linalg.norm(tops[(k + 1) % 4] - tops[k])), 0.06) for k in range(4)]
    st.add("lightning-wires", "body", MAST_D, merge(wires))


def water_tower(st):
    cx, cz = -55.0, -48.0
    st.add("water-shaft", "body", WATER, frustum(V(cx, 0.0, cz), V(cx, 80.0, cz), 3.5, 3.5, 20, caps=False))
    st.add("water-tank", "body", WATER, lathe_y(78.0, [(78.0, 3.5), (82.0, 7.0), (90.0, 7.0), (91.4, 5.0), (92.0, 0.0)], seg=24))


def build():
    st = Stage("ela-4")
    pad(st)
    table(st)
    mast(st)
    gantry(st)
    lightning(st)
    water_tower(st)
    veh = Vehicle("ela-4")
    veh.add("ela-4", st, (0.0, 0.0, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] in ("-h", "--help"):
        print("usage: python3 tools/pad-builder/ela4.py <out.json>")
        sys.exit(0 if len(sys.argv) == 2 else 2)
    os.makedirs(os.path.dirname(sys.argv[1]) or ".", exist_ok=True)
    build().export(sys.argv[1], limit=14)
