"""pad-builder: Space Launch Complex 41 at Cape Canaveral, ULA's Atlas V and Vulcan pad, as it stands between launches (batch
layers-12, 2026-12-22).

SLC-41 is a 'clean pad': the rocket is stacked on its mobile launch platform in the Vertical Integration Facility, about 1,800 feet
(550 m) away, and rolled out on rails the day before launch. So between launches the pad is the hardstand, the exhaust duct under
the platform's place and the pedestals it stands on, the rails coming in, the crew access tower beside it and four lightning towers.
What is drawn is that. NOT drawn: a rocket or the platform (they are in the VIF, off the pad), the VIF, the propellant spheres and
tanks round the pad, the water tower, no lettering.

PUBLISHED (read 2026-12-22):
  * Space.com, 'Boeing, ULA Break Ground on New Astronaut Access Tower for Atlas Launches' (2015) and collectSPACE (2015): the crew
    access tower '200-foot-tall (61-meter)', a modular steel lattice built off the pad and stacked; the pad a 'clean pad' design
    with 'only a reinforced concrete hard stand and four lightning towers'; the VIF about 1,800 feet (550 m) to the south;
  * NASA, 'Crew Access Tower Topped' and 'Crew Access Tower Tier Stacking' (2015, nasa.gov image articles): the tower's tiers stacked
    and the roof put on.
OURS, read off NASA's aerial photograph 'NASA's Boeing Crew Flight Test SLC-41 (NHQ202405050002)' (Commons, public domain, looked
at only) and scaled by the tower's published 61 m, to about fifteen per cent: the hardstand (110 by 90 m), the duct (9 m wide, out
40 m), the four pedestals, the rails (two tracks, out 120 m), the tower's plan (9 m square) and where it stands, its decks, the crew
access arm (at 52 m, 14 m long, swung back along the tower) and the white room, the lightning towers (a lattice to 72 m and a white
mast on it to 100 m, at the corners of a 130 by 110 m rectangle) and the wires between their tops and out to the ground.

    python3 tools/pad-builder/slc41.py <out.json>     (tools/pad-builder/build.sh slc-41)
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from padlib import V, merge, box, frustum, bar, lattice, square_tower, slab_with_hole, wire  # noqa: E402
from vlib import Stage, Vehicle  # noqa: E402

CONCRETE = "#BAB6AD"
TRENCH = "#36383D"
PED = "#9C9890"
TOWER = "#5A6069"        # the crew access tower's grey steel
ARM = "#C9CDD2"
ROOM = "#E8EAEC"
RAIL = "#6B6F76"
MAST = "#A7ACB3"
WHITE = "#D9DCDF"
WIRE = "#55595F"
ROOF = "#3E4248"

PAD_TOP = 0.5


def pad(st):
    # the hardstand, its duct opening under the platform's place running out to 40 m and on as an open channel
    st.add("pad", "body", CONCRETE, slab_with_hole(-55.0, 55.0, -45.0, 45.0, 0.0, PAD_TOP, -4.5, 4.5, -6.0, 40.0))
    st.add("duct-floor", "body", TRENCH, box((0.0, 0.025, 17.0), (8.98, 0.05, 45.98)))
    # the four pedestals the platform stands on, either side of the duct
    peds = [box((sx * 9.0, PAD_TOP + 1.5, sz * 9.0), (3.0, 3.0, 3.0)) for sx in (-1, 1) for sz in (-1, 1)]
    st.add("pedestals", "body", PED, merge(peds))
    # the rails the platform comes in on: two tracks, from the pedestals out to the pad's edge and beyond
    rails = []
    for x in (-7.0, -5.6, 5.6, 7.0):
        rails.append(box((x, PAD_TOP + 0.15, -60.0), (0.3, 0.3, 102.0)))
    st.add("rails", "body", RAIL, merge(rails))
    st.add("rail-bed", "body", PED, merge([box((sx * 6.3, 0.35, -79.0), (3.6, 0.7, 68.0)) for sx in (-1, 1)]))


def crew_tower(st):
    cx, cz, w = -17.0, 6.0, 9.0
    top = 61.0
    st.add("tower", "body", TOWER, square_tower(cx, cz, w, w, PAD_TOP, top - 2.5, 12, 0.42, 0.22, x_brace=True))
    st.add("tower-core", "body", ARM, box((cx, (PAD_TOP + top - 2.5) / 2, cz), (3.4, top - 2.5 - PAD_TOP, 3.4)))
    decks = [box((cx, y - 0.25, cz), (w - 1.2, 0.12, w - 1.2)) for y in np.arange(PAD_TOP + 9.8, top - 3.0, 9.75)]
    st.add("tower-decks", "body", ROOF, merge(decks))
    # the roof: a closed hood on the top tier
    st.add("tower-roof", "body", ROOF, box((cx, top - 1.25, cz), (w + 0.6, 2.5, w + 0.6)))
    # the crew access arm at 52 m, swung back along the tower's side (the pad side is +x), the white room at its end
    ya = 52.0
    x0 = cx + w / 2
    lo = [(x0, ya - 1.4, cz - w / 2 - 0.4), (x0, ya - 1.4, cz - w / 2 - 2.8), (x0, ya + 1.4, cz - w / 2 - 2.8), (x0, ya + 1.4, cz - w / 2 - 0.4)]
    hi = [(p[0] - 14.0, p[1], p[2]) for p in lo]
    st.add("access-arm", "body", ARM, lattice(lo, hi, 5, 0.18, 0.10, x_brace=False))
    st.add("white-room", "body", ROOM, box((x0 - 15.6, ya, cz - w / 2 - 1.6), (3.2, 3.4, 3.2)))


def lightning(st):
    tops, masts, poles, anchors = [], [], [], []
    corners = ((-1, -1), (1, -1), (1, 1), (-1, 1))
    for sx, sz in corners:
        x, z = sx * 65.0, sz * 55.0
        masts.append(square_tower(x, z, 5.0, 2.0, 0.0, 72.0, 14, 0.24, 0.11))
        poles.append(frustum(V(x, 72.0, z), V(x, 100.0, z), 0.45, 0.25, 8, caps=True))
        tops.append(np.array([x, 99.0, z]))
        anchors.append(box((x + sx * 60.0, 0.6, z + sz * 40.0), (2.0, 1.2, 2.0)))
    st.add("lightning-towers", "body", MAST, merge(masts))
    st.add("lightning-masts", "body", WHITE, merge(poles))
    st.add("anchors", "body", CONCRETE, merge(anchors))
    wires = []
    for k, (sx, sz) in enumerate(corners):
        a, b = tops[k], tops[(k + 1) % 4]
        wires.append(wire(a, b, 0.04 * float(np.linalg.norm(b - a))))
        wires.append(wire(tops[k], tops[k] + np.array([sx * 60.0, -97.8, sz * 40.0]), 3.0))
    st.add("catenary", "body", WIRE, merge(wires))


def build():
    st = Stage("slc-41")
    pad(st)
    crew_tower(st)
    lightning(st)
    veh = Vehicle("slc-41")
    veh.add("slc-41", st, (0.0, 0.0, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] in ("-h", "--help"):
        print("usage: python3 tools/pad-builder/slc41.py <out.json>")
        sys.exit(0 if len(sys.argv) == 2 else 2)
    os.makedirs(os.path.dirname(sys.argv[1]) or ".", exist_ok=True)
    build().export(sys.argv[1], limit=14)
