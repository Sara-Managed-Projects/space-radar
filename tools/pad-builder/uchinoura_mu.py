"""pad-builder: the Mu Center at the Uchinoura Space Center, the Epsilon pad, between launches: the launcher swung back inside the M
Assembly Tower and its doors shut, no rocket outside (batch layers-21, 2026-12-23).

What is drawn: the pad's concrete plateau, the M Assembly Tower (a clad tower in a grid of white panels, the red steel frame of its
doorway on the launch side, the blue and white strip beside it, its roof with the crane house), the launch point where the launcher
swings out, with the flame duct's opening and the duct as a dark channel towards the plateau's edge, the rails to the M Assembly
Building and that low building. NOT drawn: a rocket, the launcher and its boom (inside the tower), the control centre, the bunkers,
the hill and the sea, no lettering.

PUBLISHED (read 2026-12-23):
  * Japanese Wikipedia, 内之浦宇宙空間観測所: the site 標高210メートル、面積2万5000平方メートル (210 m up, 25,000 m2); the renovated tower
    総重量700トン (700 t), fixed, from which a launcher of over 260 t 旋回半径12メートル以上 (turning on a radius of 12 m or more) swings out;
    for Epsilon 旋回させた後の位置が固定されるため、煙道が設けられている (the position after the swing is fixed, so a flame duct was built);
  * JAXA, Epsilon User's Manual, Appendix D, Figure D1-1 'Height of each floor in M Assembly Tower': 8F at GL 29,500 mm, 9F at 32,500 mm,
    10F at 35,500 mm, with 11F, 11UF and the roof above; a 100 t crane in the tower.
OURS, read off Poconeco's photographs 'イプシロン4号機打ち上げ' (2019) and 'イプシロン3号機' (2018, both Commons, CC BY-SA 4.0) and
Ippukucho's 'UchinouraSpaceCenterFromHoshigaoka' (2015, Commons, CC BY 3.0), all looked at only, scaled by the published floor heights,
to about fifteen per cent: the tower's roof (44 m) and plan (16 by 15 m), the crane house (6 m), the doorway (8 m wide, 38 m), the
launch point (14 m from the tower's axis), the duct's opening (6 m square) and channel (5 m wide, 30 m), the plateau drawn (110 by 137 m
of its 25,000 m2), the rails, the assembly building (40 by 20 by 14 m, 50 m away).

    python3 tools/pad-builder/uchinoura_mu.py <out.json>     (tools/pad-builder/build.sh uchinoura-mu)
"""
from padkit import V, merge, box, slab_with_hole, light_lattice, sq, building, run, main

PLATEAU = "#C3C0B8"
DUCT = "#34363B"
CLAD = "#E6E6E2"
GRID = "#B9BAB6"
RED = "#C8452E"
BLUE = "#3A6FB0"
ROOF = "#7A7E83"
RAIL = "#6B6F76"
BUILD = "#EDEDEA"


def parts(st):
    # the launch point at the origin; the tower's axis 14 m north (+z); the duct south
    st.add("plateau", "body", PLATEAU, slab_with_hole(-55.0, 55.0, -45.0, 92.0, 0.0, 0.4, -3.0, 3.0, -33.0, 3.0))
    st.add("duct", "body", DUCT, box((0.0, 0.05, -15.0), (5.98, 0.1, 35.98)))
    tz, W, D, H = 14.0, 16.0, 15.0, 44.0
    st.add("tower", "body", CLAD, box((0.0, H / 2, tz), (W, H, D), faces="xXYzZ"))
    # panel joints: thin bands proud of the cladding on the three closed sides
    bands = [box((0.0, y, tz + 0.25), (W + 0.3, 0.35, D + 0.3)) for y in (6.0, 12.0, 18.0, 24.0, 29.5, 35.5, 40.0)]
    st.add("bands", "body", GRID, merge(bands))
    st.add("door-frame", "body", RED, light_lattice(sq(0.0, tz - D / 2 - 0.9, 9.0, 0.4, 1.6), sq(0.0, tz - D / 2 - 0.9, 9.0, 38.0, 1.6), 9, 0.3, 0.14))
    st.add("strip", "body", BLUE, box((6.4, 19.2, tz - D / 2 - 0.25), (2.4, 37.6, 0.6)))
    st.add("roof", "body", ROOF, merge([box((0.0, H + 0.4, tz), (W + 0.8, 0.8, D + 0.8)), box((0.0, H + 0.8 + 3.0, tz + 1.0), (8.0, 6.0, 8.0), faces="xXYzZ")]))
    st.add("rails", "body", RAIL, merge([box((x, 0.55, tz + 7.5 + 22.0), (0.3, 0.3, 44.0)) for x in (-2.0, 2.0)]))
    b, r = building(0.0, tz + 7.5 + 44.0 + 10.0, 40.0, 20.0, 14.0, 0.4, roof=True)
    st.add("assembly", "body", BUILD, b)
    st.add("assembly-roof", "body", ROOF, r)


build = run("uchinoura-mu", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/uchinoura_mu.py")
