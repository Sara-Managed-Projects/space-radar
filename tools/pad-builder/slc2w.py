"""pad-builder: Space Launch Complex 2W at Vandenberg as Firefly uses it for Alpha: the launch mount on the Delta II pad, the Delta-era
flame duct running downhill, the erector lowered on its rails and the floodlight poles (batch layers-21, 2026-12-23). No rocket.

What is drawn: the pad's concrete deck and its handrail, Firefly's launch mount and pedestal, the open flame duct with its wing walls
and dark chute, the transporter-erector lying lowered on its rails, the rails out towards the integration building, four floodlight
poles. NOT drawn: a rocket, the integration building (the old Delta building), the Delta II towers (removed in 2020), no lettering.

PUBLISHED (read 2026-12-23):
  * FAA, 'Final Environmental Assessment and FONSI for Firefly Alpha at VSFB SLC-2W' (May 2020), 2.1.2: 'the installation of the launch
    pad pedestal, which would include the hydraulic lift system to raise the transport erector launcher to the vertical launch
    position', tied 'into the existing pedestal anchorage system that was used for Delta II launches'; water 'collected in a basin at
    the bottom of the flame trough adjacent to the launch pad'; Alpha 'At 95 feet in length with a diameter of 6 feet';
  * a.i. solutions, 'Delta II and SLC-2: a remarkable era': 'the safe removal of the 128-foot tall FUT and the 166-foot tall MST' (2020);
  * Spaceflight Now (2 Sep 2021): Firefly 'installed a brand new launch mount and transporter-erector at the pad'.
OURS, read off the photographs looked at (Commons: JacobRendon's 'Firefly Alpha 1st Flight', CC BY-SA 4.0; the US Space Force's
'UK Space Command Air Commodore Thompson visits S4S', public domain; NASA's 'Vandenberg SLC2 exhaust chute' (KSC-2014-2097), public
domain) and scaled by Alpha's published 29 m (95 ft), to about twenty per cent: the deck (40 by 34 m, 1.5 m high), the mount (6 m
square, 3.5 m high), the duct (8 m wide, 6 m deep at its mouth, 45 m long), the erector (30 m long, 2.6 m wide), the rails (two, out
50 m), the poles (22 m).

    python3 tools/pad-builder/slc2w.py <out.json>     (tools/pad-builder/build.sh slc-2w)
"""

from padkit import V, merge, box, frustum, rot, slab_with_hole, beam, pole, rods, ramp_block, run, main

CONCRETE = "#C8C3B8"
GROUND = "#B9B3A6"
CHUTE = "#3A3C40"
MOUNT = "#6E7378"
PED = "#9C978D"
ERECTOR = "#5F646A"
RAIL = "#6B6F76"
RAILING = "#E0B32A"
POLE = "#A9ADB2"
DECK = 1.5


def parts(st):
    # the deck over the duct's mouth: a slab with the mouth cut through it
    st.add("deck", "body", CONCRETE, slab_with_hole(-20.0, 20.0, -14.0, 20.0, 0.0, DECK, -4.0, 4.0, -14.0, -3.0))
    # the duct: its chute drawn as a dark channel at the ground running away (-z) between its wing walls (its slope downhill is not drawn)
    st.add("chute", "body", CHUTE, box((0.0, 0.08, -34.0), (7.98, 0.1, 39.98)))
    walls = []
    for s in (-1, 1):
        walls.append(box((s * 4.6, 1.6, -36.0), (1.2, 3.2, 44.0), faces="xXYzZ"))
    st.add("wing-walls", "body", GROUND, merge(walls))
    # the pedestal and the mount over the duct
    st.add("pedestal", "body", PED, merge([box((sx * 3.0, DECK + 1.0, 0.0), (1.6, 2.0, 6.0), faces="xXYzZ") for sx in (-1, 1)]))
    st.add("mount", "body", MOUNT, slab_with_hole(-3.6, 3.6, -3.6, 3.6, DECK + 2.0, DECK + 3.4, -1.4, 1.4, -1.4, 1.4))
    # the handrail round the deck's edge
    y = DECK + 1.1
    pts = [(-19.6, y, 19.6), (19.6, y, 19.6), (19.6, y, -13.6), (4.4, y, -13.6)]
    pts2 = [(-4.4, y, -13.6), (-19.6, y, -13.6), (-19.6, y, 19.6)]
    st.add("railing", "body", RAILING, merge([rods(list(zip(pts[:-1], pts[1:])), 0.05, 3), rods(list(zip(pts2[:-1], pts2[1:])), 0.05, 3)]))
    # the rails from the mount out of the pad (+z) and the erector lowered on them
    rails = [box((x, DECK + 0.12, 19.0 + 25.0), (0.3, 0.24, 50.0)) for x in (-2.2, 2.2)]
    st.add("rails", "body", RAIL, merge(rails))
    st.add("rail-bed", "body", PED, box((0.0, DECK / 2, 44.0), (6.0, DECK, 48.0), faces="xXYzZ"))
    st.add("erector", "body", ERECTOR, merge([beam((0.0, DECK + 3.0, 4.0), (0.0, DECK + 3.0, 34.0), 2.6, 2.2, 10, 0.22, 0.1),
                                              box((0.0, DECK + 1.6, 6.0), (3.4, 2.6, 3.0)), box((0.0, DECK + 1.6, 30.0), (3.4, 2.6, 3.0))]))
    st.add("poles", "body", POLE, merge([pole(sx * 26.0, sz * 22.0, 22.0, 0.25, 2.4) for sx in (-1, 1) for sz in (-1, 1)]))


build = run("slc-2w", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/slc2w.py")
