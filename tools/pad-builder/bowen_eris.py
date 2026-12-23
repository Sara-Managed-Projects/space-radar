"""pad-builder: Gilmour Space's Eris pad at the Bowen Orbital Spaceport, Queensland, between launches: no rocket on its mount and the
transporter-erector back in the assembly building (batch layers-21, 2026-12-23).

What is drawn: the pad's gravel and concrete, the launch mount, the fixed service tower (a square lattice with its stair landings and
the platforms on its far side), the blast wall beside the pad and the road out towards the assembly building. NOT drawn: a rocket, the
blue transporter-erector, the assembly building 80 to 150 m away, the fence, the bush, no lettering.

PUBLISHED (read 2026-12-23):
  * Queensland Government media statement (4 Apr 2024): the '23-metre, 35-tonne Eris rocket', in the 'Abbot Point State Development
    Area'; Wikipedia, 'Bowen Orbital Spaceport': 'Eris has a height of 25m and a diameter of 2m for the first stage'; 'Eris first went
    vertical on the launchpad on 11 April 2024'.
OURS: no open-licensed photograph of the pad was found. The shape is read off Gilmour Space's photographs of the rocket on its pad (not
open-licensed: looked at only, not cited, nothing of them in the file), scaled by the rocket's published 23 m, to about twenty-five per
cent: the tower (4.5 m square, 25 m), its landings every 5 m, the mount (5.5 m square, 2.5 m high), the wall (20 m long, 3 m high), the
pad (40 by 30 m), the road (6 m wide).

    python3 tools/pad-builder/bowen_eris.py <out.json>     (tools/pad-builder/build.sh bowen-eris)
"""
from padkit import V, merge, box, slab_with_hole, tower, run, main

GRAVEL = "#BDB4A2"
CONCRETE = "#CFCBC3"
MOUNT = "#5F646B"
LATT = "#C8CCD0"
DECK = "#8E9298"
WALL = "#A9A59C"
PIT = "#34363B"


def parts(st):
    st.add("gravel", "body", GRAVEL, box((0.0, 0.1, 0.0), (40.0, 0.2, 30.0), faces="xXYzZ"))
    st.add("pad", "body", CONCRETE, slab_with_hole(-8.0, 8.0, -8.0, 8.0, 0.0, 0.4, -1.2, 1.2, -1.2, 1.2))
    st.add("pit", "body", PIT, box((0.0, 0.27, 0.0), (2.38, 0.1, 2.38)))
    st.add("road", "body", CONCRETE, box((0.0, 0.15, 40.0), (6.0, 0.3, 50.0), faces="xXYzZ"))
    st.add("mount", "body", MOUNT, slab_with_hole(-2.75, 2.75, -2.75, 2.75, 0.4, 2.9, -1.0, 1.0, -1.0, 1.0))
    st.add("tower", "body", LATT, tower(-6.5, 0.0, 4.5, 4.5, 0.4, 25.0, 8, 0.22, 0.1))
    st.add("landings", "body", DECK, merge([box((-6.5, y, 0.0), (4.8, 0.25, 4.8)) for y in (5.0, 10.0, 15.0, 20.0, 25.1)]
                                           + [box((-10.5, y, 0.0), (3.2, 0.25, 3.2)) for y in (8.0, 16.0)]))
    st.add("wall", "body", WALL, box((10.0, 1.5, -6.0), (0.8, 3.0, 20.0), faces="xXYzZ"))


build = run("bowen-eris", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/bowen_eris.py")
