"""pad-builder: the Second Launch Pad at the Satish Dhawan Space Centre, Sriharikota (GSLV and LVM3, also PSLV), between launches: no
rocket and no mobile launch pedestal on it (batch layers-21, 2026-12-23).

What is drawn: the pad's concrete with the bearings the mobile launch pedestal stands on, the jet deflector's trench as a dark channel
with its side wall and the red water main along it, the umbilical tower (clad grey-green, its red and blue stair and lift shaft, three
grey lattice swing platforms folded back along its face, the yellow jib crane on its roof), the four lightning towers (grey lattice, red
at the top) and the wires between their tops, and the rails coming in on their causeway. NOT drawn: a rocket, the mobile launch
pedestal (in the Vehicle Assembly Building or the Second Vehicle Assembly Building, a kilometre away), those buildings, the water tank,
the rails' full kilometre, no lettering.

PUBLISHED (read 2026-12-23):
  * ISRO's description of the pad (an archived copy marked as ISRO's text, oocities.org/hari_ghk/slp.htm, undated): 'The 70 m tall, 10 x
    10 m UT weighs about 980 tonne', 'It has three platforms, which can be swung and also positioned/moved vertically', 'UT has an
    elevator and a 10 tonne tower crane at the top'; 'four lightening protection towers of 120 m height around UT, which are
    interconnected through cables'; 'The 19.5 x 19.5 m MLP ... located at a distance of 1 km', 'With a height of 8.6 m';
  * ISRO, 'Launch services': the vehicle is 'assembled on a Mobile Launch Pedestal in the Vehicle Assembly Building(VAB)'; Wikipedia,
    'Satish Dhawan Space Centre': the 'Second Vehicle Assembly Building (SVAB) ... currently serves Second Launch Pad'.
OURS, read off ISRO's photographs 'A view of the Umbilical Tower of the Second Launch Pad with GSLV-F08 in the background' (2018), 'GSLV Mk
III M1 ... vehicle at the Second Launch Pad' (2018) and 'PSLV C47 Cartosat-3 being transferred to Second Launch Pad' (2019, all Commons,
GODL-India), looked at only, scaled by the tower's published 70 m, to about fifteen per cent: the tower's place (the rocket 13 m from
its face), the platforms (16 m long, at 25, 38 and 48 m), the jib (15 m), the lightning towers' plan (11 m at the foot, 2 m at the top)
and places (a 120 by 110 m rectangle round the tower and the rocket), the trench (14 m wide), the bearings, the rails (drawn 100 m).

    python3 tools/pad-builder/sdsc_slp.py <out.json>     (tools/pad-builder/build.sh sdsc-slp)
"""
from padkit import V, merge, box, frustum, slab_with_hole, mast, light_lattice, sq, beam, catenary, rods, run, main

CONCRETE = "#C6C3BB"
TRENCH = "#34363B"
WALL = "#A8A59E"
SAGE = "#8E9A8C"
SHAFT_R = "#B3392F"
SHAFT_B = "#2F5E9E"
PLAT = "#7C8086"
YELLOW = "#E0A020"
GREY = "#B4B7B4"
RED = "#B03A2E"
WIRE = "#55595F"
RAIL = "#6B6F76"
PIPE = "#C8302A"


def parts(st):
    st.add("pad", "body", CONCRETE, slab_with_hole(-60.0, 60.0, -55.0, 55.0, 0.0, 0.4, -7.0, 7.0, -55.0, 6.0))
    st.add("trench", "body", TRENCH, box((0.0, 0.05, -24.5), (13.98, 0.1, 60.98)))
    st.add("trench-wall", "body", WALL, box((-8.5, 1.5, -30.0), (2.0, 3.0, 50.0), faces="xXYzZ"))
    st.add("water-main", "body", PIPE, frustum(V(9.0, 1.2, -54.0), V(9.0, 1.2, 4.0), 0.75, 0.75, 8, caps=True))
    st.add("bearings", "body", WALL, merge([box((sx * 8.5, 0.9, sz * 8.5), (2.5, 1.0, 2.5), faces="xXYzZ") for sx in (-1, 1) for sz in (-1, 1)]))
    # the umbilical tower west (-x): its face 13 m from the rocket
    tx = -18.0
    st.add("ut", "body", SAGE, box((tx, 35.0, 0.0), (10.0, 70.0, 10.0), faces="xXYzZ"))
    st.add("ut-shaft", "body", SHAFT_R, box((tx - 6.2, 34.0, -2.0), (2.4, 68.0, 3.0), faces="xXYzZ"))
    st.add("ut-shaft-b", "body", SHAFT_B, box((tx - 6.2, 34.0, 1.6), (2.4, 68.0, 4.2), faces="xXYzZ"))
    st.add("platforms", "body", PLAT, merge([beam((tx + 5.0, y, 6.4), (tx + 5.0 + 16.0, y, 6.4), 3.6, 2.0, 5, 0.2, 0.1) for y in (25.0, 38.0, 48.0)]))
    st.add("jib", "body", YELLOW, merge([light_lattice(sq(tx, 0.0, 2.0, 70.0), sq(tx, 0.0, 2.0, 78.0), 3, 0.18, 0.09),
                                         beam((tx - 3.0, 78.0, 0.0), (tx + 15.0, 78.0, 0.0), 1.6, 1.6, 6, 0.14, 0.07)]))
    tops = []
    ms = []
    reds = []
    for x, z in ((-60.0, -55.0), (60.0, -55.0), (60.0, 55.0), (-60.0, 55.0)):
        ms.append(mast(x, z, 11.0, 4.0, 88.0, 16, 0.32, 0.14, 2))
        reds.append(light_lattice(sq(x, z, 4.0, 88.0), sq(x, z, 2.0, 120.0), 6, 0.25, 0.11))
        tops.append((x, 119.5, z))
    st.add("towers", "body", GREY, merge(ms))
    st.add("tower-tops", "body", RED, merge(reds))
    st.add("wires", "body", WIRE, catenary(tops))
    st.add("rails", "body", RAIL, merge([box((x, 1.55, 60.0), (0.3, 0.3, 100.0)) for x in (-5.0, -3.6, 3.6, 5.0)]))
    st.add("causeway", "body", WALL, box((0.0, 0.7, 62.5), (13.0, 1.4, 95.0), faces="xXYzZ"))


build = run("sdsc-slp", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/sdsc_slp.py")
