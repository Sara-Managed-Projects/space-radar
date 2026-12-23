"""pad-builder: Launch Complex 39A's Starship pad at the Kennedy Space Center, as it stood in 2026: SpaceX's integration tower with
its catch arms parked low, the launch mount on its flame diverter, the hardstand and a row of propellant tanks (batch layers-21,
2026-12-23). No rocket on it.

What is drawn: the hardstand with the diverter's trench open on two sides, the mount (concrete columns, a steel deck, the ring the
booster stands in), the integration tower (nine modules of square steel lattice, its lift core, its roof and lightning rod), the two
catch arms and their carriage parked low on the tower, and four horizontal tanks of the tank farm to the west. NOT drawn: a rocket,
the proposed catch tower and landing zone, the deluge pond, the air separation unit, the Falcon pad 300 m west, no lettering.

PUBLISHED (read 2026-12-23):
  * FAA, 'Final Environmental Impact Statement, SpaceX Starship-Super Heavy at LC-39A' (Jan 2026), Vol. I and the Executive
    Summary: the catch tower 'approximately 480 feet (146 meters) tall and be similar in appearance to the existing integration
    tower'; the integration tower's footprint 6,184 sq ft (575 m2); the flame diverter 'a bifurcated diverter where the engines
    would be encased in the launch mount, which sits on top of the diverter. The two opposite sides of the rectangular diverter
    would be open and angled upwards'; the LOX farm about 110 m west of the mount (its Figure ES-11, scaled by its own bar);
  * Spaceflight Now (16 June and 21 July 2022): the tower 'will stand more than 450 feet tall when finished', in nine sections.
OURS, read off Olga Ernst's photograph of the pad (18 Jan 2026, Commons, CC BY-SA 4.0, looked at only) and NASA's photograph of
the tower's base (NHQ20260903, public domain), scaled by the tower's 146 m, to about fifteen per cent: the tower's plan (14 m
square, about the published footprint with its lift core), the lattice's bays, the arms (at 25 m, 26 m long), the mount (a deck 24 m
square on four columns, 16 m high, the ring 9 m across), the hardstand (120 by 100 m), the trench (12 m wide), the tanks.

    python3 tools/pad-builder/lc39a_starship.py <out.json>     (tools/pad-builder/build.sh lc-39a-starship)
"""
from padkit import V, merge, box, frustum, lathe_y, slab_with_hole, tower, light_lattice, sq, beam, tank_h, run, main

CONCRETE = "#BDB9B0"
TRENCH = "#34363B"
COLUMN = "#A9A59C"
STEEL = "#4A4F55"
STEEL_L = "#8C9096"
CORE = "#6B6F73"
MOUNT = "#5C6168"
RING = "#7E838A"
DIVERTER = "#9AA0A8"
TANK = "#E9EAE8"
ROOF = "#3A3E44"
TOP = 0.5


def parts(st):
    st.add("hardstand", "body", CONCRETE, slab_with_hole(-60.0, 60.0, -50.0, 50.0, 0.0, TOP, -6.0, 6.0, -30.0, 30.0))
    st.add("trench-floor", "body", TRENCH, box((0.0, 0.03, 0.0), (11.98, 0.06, 59.98)))
    # the diverter: two steel plates angled up to the two open sides
    st.add("diverter", "body", DIVERTER, merge([box((0.0, 4.2, s * 8.0), (11.0, 0.6, 17.0), _tilt(s)) for s in (-1, 1)]))
    # the mount: four concrete columns, the deck, the ring
    cols = [box((sx * 9.0, TOP + 7.75, sz * 9.0), (4.0, 15.5, 4.0), faces="xXYzZ") for sx in (-1, 1) for sz in (-1, 1)]
    st.add("mount-columns", "body", COLUMN, merge(cols))
    st.add("mount-deck", "body", MOUNT, slab_with_hole(-12.0, 12.0, -12.0, 12.0, TOP + 15.5, TOP + 18.0, -5.0, 5.0, -5.0, 5.0))
    st.add("mount-ring", "body", RING, lathe_y(TOP + 18.0, [(TOP + 18.0, 5.4), (TOP + 21.0, 5.4), (TOP + 21.0, 4.4), (TOP + 18.0, 4.4)], seg=20))
    # the integration tower to the west of the mount: square lattice to 140 m, its core, its roof, a rod to 146 m
    cx = -24.0
    st.add("tower", "body", STEEL, tower(cx, 0.0, 14.0, 14.0, TOP, 140.0, 27, 0.7, 0.3))
    st.add("tower-core", "body", CORE, box((cx - 2.0, (TOP + 139.0) / 2, 0.0), (5.0, 139.0 - TOP, 5.0), faces="xXYzZ"))
    st.add("tower-roof", "body", ROOF, box((cx, 141.0, 0.0), (15.0, 2.0, 15.0)))
    st.add("rod", "body", STEEL_L, frustum(V(cx, 142.0, 0.0), V(cx, 146.0, 0.0), 0.35, 0.12, 6, caps=False))
    # the catch arms parked low: a carriage round the tower and two lattice arms out over the mount
    y = 25.0
    st.add("carriage", "body", STEEL_L, box((cx + 7.6, y + 2.0, 0.0), (1.2, 8.0, 16.0)))
    arms = [beam((cx + 8.2, y, z), (cx + 34.0, y, z), 2.2, 3.0, 6, 0.25, 0.12) for z in (-5.5, 5.5)]
    st.add("arms", "body", STEEL_L, merge(arms))
    # tanks of the farm to the west (the EIS puts the LOX farm about 110 m west)
    tanks = [tank_h(-88.0, z, 2.2, 22.0, "x") for z in (-15.0, -7.0, 1.0, 9.0)]
    st.add("tanks", "body", TANK, merge(tanks))


def _tilt(s):
    from padlib import rot
    return rot("x", s * 25.0)


build = run("lc-39a-starship", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/lc39a_starship.py")
