"""pad-builder: Launch Pad 2 of the Yoshinobu Launch Complex at the Tanegashima Space Center (H-IIB, now H3), between launches with its
mobile launcher back in the assembly building: no rocket and no launcher on the pad (batch layers-21, 2026-12-23).

What is drawn: the pad's deck with the flame duct's covered opening where the launcher stands, the duct's outlet towards the sea, the
two lightning towers (red steel legs splayed wide at their feet round a white lattice core, on their plinths), the pad's service
building with its row of tanks, and the small white portal building beside the deck. NOT drawn: a rocket, the mobile launcher and its
dolly (in the Vehicle Assembly Building, about 500 m away), the assembly building, Launch Pad 1 165 m east, no lettering.

PUBLISHED (read 2026-12-23):
  * Japanese Wikipedia, 種子島宇宙センター: two lightning towers at each pad (多目的避雷塔が各射点に2本ずつ), with the two rods on the
    mobile launcher's umbilical mast four in all; 最下部は約5 mの正方形だが上部はロケット側にせり上がる偏心塔 (about 5 m square at the
    foot of the core, the upper part leaning out towards the rocket); Pad 2's towers 高さ74.5 mから75.5 mに伸ばされている (raised from 74.5
    to 75.5 m); the mobile launchers 高さ65.5 m、幅22 m、奥行き21 m (ML1) and 奥行き25.4 m (ML3);
  * Wikipedia, 'Yoshinobu Launch Complex': the block house 'approximately 500 metres (1,600 ft) from the launch pads'.
OURS, read off NARITA Masahiro's photograph 'JAXA TNSC Yoshinobu LP2' (24 Apr 2005, Commons, CC BY-SA 3.0) and Shinntarou's 'H-IIBロケット
8号機' (10 Sep 2019, Commons, CC BY-SA 4.0), both looked at only, scaled by the towers' published 75.5 m and the launcher's 22 m, to
about fifteen per cent: the towers' splayed feet (14 m), their tops (1.5 m), their places (35 m apart, 26 m from the launch point), the
plinths (16 by 16 by 1.5 m), the deck (80 by 60 m), the duct's opening (22 by 18 m, where the launcher stands), the service building
(30 by 20 by 11 m), the tanks (3 m across, 11 m), the portal building (15 by 10 by 15 m).

    python3 tools/pad-builder/tanegashima_lp2.py <out.json>     (tools/pad-builder/build.sh tanegashima-lp-2)
"""
from padkit import V, merge, box, slab_with_hole, light_lattice, sq, building, tank_v, run, main

DECK = "#BDBDB8"
PLINTH = "#A6A49E"
DUCT = "#3A3C40"
RED = "#C9452C"
WHITE = "#EEEEEE"
BUILD = "#D9DADB"
ROOF = "#8E9296"
TANK = "#C9CDD1"
PORTAL = "#F0F0EE"


def parts(st):
    st.add("deck", "body", DECK, slab_with_hole(-40.0, 40.0, -30.0, 30.0, 0.0, 0.6, -11.0, 11.0, -9.0, 9.0))
    st.add("duct-cover", "body", DUCT, box((0.0, 0.1, 0.0), (21.98, 0.2, 17.98)))
    st.add("outlet", "body", DUCT, box((0.0, 2.0, -31.5), (14.0, 4.0, 3.0), faces="xXYzZ"))
    plinths, reds, cores = [], [], []
    for x in (-17.5, 17.5):
        z = 20.0
        plinths.append(box((x, 0.75 + 0.6, z), (16.0, 1.5, 16.0), faces="xXYzZ"))
        reds.append(_lift(light_lattice(sq(x, z, 14.0, 0.0), sq(x, z - 7.0, 1.5, 73.4), 16, 0.35, 0.16, 2), 2.1))
        cores.append(_lift(light_lattice(sq(x, z, 3.0, 0.0), sq(x, z - 5.9, 3.0, 62.0), 14, 0.18, 0.09), 2.1))
    st.add("plinths", "body", PLINTH, merge(plinths))
    st.add("towers", "body", RED, merge(reds))
    st.add("tower-cores", "body", WHITE, merge(cores))
    b, r = building(-6.0, -46.0, 30.0, 20.0, 11.0, 0.0, roof=True)
    st.add("service", "body", BUILD, b)
    st.add("roofs", "body", ROOF, r)
    st.add("tanks", "body", TANK, merge([tank_v(14.0 + 4.0 * k, -46.0, 1.5, 11.0, 0.0, 10) for k in range(8)]))
    st.add("portal", "body", PORTAL, merge([box((-52.0, 7.5, 8.0), (15.0, 15.0, 2.0), faces="xXYzZ"), box((-52.0, 7.5, -0.5), (15.0, 15.0, 3.0), faces="xXYzZ"),
                                            box((-52.0, 14.0, 4.0), (15.0, 2.0, 6.0), faces="xXyYzZ")]))


def _lift(m, dy):
    import numpy as np
    P, F = m
    return P + np.array([0.0, dy, 0.0]), F


build = run("tanegashima-lp-2", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/tanegashima_lp2.py")
