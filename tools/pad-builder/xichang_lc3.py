"""pad-builder: Launch Complex 3 at the Xichang Satellite Launch Center (Launch Library's 'LC-3/LA-1'), the Long March 2C and 3 pad,
between launches with no rocket on it (batch layers-21, 2026-12-23).

What is drawn: the pad's apron, the launch table over the flame trench's head and the trench running downhill as a dark channel, the
fixed service tower (clad dark grey on its back and sides, an open red and white lattice face to the rocket with its working
platforms, the swing platforms folded back to its sides, its roof), the two lightning masts and the two-storey building beside the
tower. NOT drawn: a rocket, the umbilical arms and pipes, Launch Complex 2 about 290 m south-west, the valley's slopes, no lettering.

PUBLISHED (read 2026-12-23):
  * Wikipedia, 'Xichang Satellite Launch Center': 'Launch Complex 3 (LC-3 or LA-3), also known as LA-1, and located at 28.2470N
    102.0291E ... Demolished and rebuilt between 2005 and 2006 ... Demolished and rebuilt again between 2013 and 2015';
  * Launch Library 2: Long March 2D 41 m, Long March 3B 56 m (the rockets the photographs are scaled by).
OURS, read off China News Service's photograph of the Yaogan-36 launch from this pad (27 Nov 2022, Commons 'Yaogan-36 satellite
launch.png', CC BY 4.0, looked at only), scaled by the Long March 2D's 41 m, to about twenty per cent: the tower (14 by 14 m, 77 m
to its roof, which matches the 76.81 m a review of China's launch-site engineering gives for the pad's earlier fixed tower), its
platforms every 5 m, the swing platforms (12 m), the table (10 m square, 6 m high), the trench (10 m wide), the masts (100 m, 36 m
either side of the rocket), the building (17 by 10 by 9 m).

    python3 tools/pad-builder/xichang_lc3.py <out.json>     (tools/pad-builder/build.sh xichang-lc-3)
"""
import numpy as np

from padkit import V, merge, box, slab_with_hole, tower, mast, building, floors, run, main

APRON = "#C2BEB4"
TRENCH = "#34363B"
TABLE = "#B0ACA3"
CLAD = "#3A3D42"
FRAME = "#E6E6E6"
RED = "#C8352B"
DECK = "#8E9196"
ROOF = "#2C2F33"
LATT = "#9A9DA0"
WHITE = "#D8D8D8"
GLASS = "#4A5866"


def parts(st):
    st.add("apron", "body", APRON, slab_with_hole(-45.0, 45.0, -55.0, 40.0, 0.0, 0.4, -5.0, 5.0, -55.0, 5.0))
    st.add("trench", "body", TRENCH, box((0.0, 0.05, -25.0), (9.98, 0.1, 59.98)))
    st.add("table", "body", TABLE, slab_with_hole(-5.0, 5.0, -5.0, 5.0, 4.0, 6.4, -2.2, 2.2, -2.2, 2.2))
    st.add("table-legs", "body", DECK, merge([box((sx * 4.0, 2.2, sz * 4.0), (1.6, 3.6, 1.6), faces="xXYzZ") for sx in (-1, 1) for sz in (-1, 1)]))
    # the tower north of the rocket (+z): its clad back and sides, the open face (z = tz - 7) a red and white lattice
    tz, W, H = 15.0, 14.0, 77.0
    st.add("tower-clad", "body", CLAD, merge([box((0.0, H / 2, tz + 4.0), (W, H, 6.0), faces="xXYzZ"),
                                              box((-W / 2 + 0.6, H / 2, tz - 3.0), (1.2, H, 8.0), faces="xXYzZ"),
                                              box((W / 2 - 0.6, H / 2, tz - 3.0), (1.2, H, 8.0), faces="xXYzZ")]))
    st.add("tower-frame", "body", FRAME, tower(0.0, tz - 4.5, W - 2.6, 5.0, 0.4, H - 1.0, 15, 0.35, 0.16))
    ys = list(np.arange(10.0, H - 3.0, 5.0))
    st.add("platforms", "body", DECK, merge([box((0.0, y, tz - 4.5), (W - 3.4, 0.4, 4.4)) for y in ys]))
    # the swing platforms, folded back against the face either side
    sw = [box((s * (W / 2 + 0.9), y, tz - 9.0), (1.4, 2.6, 10.0)) for s in (-1, 1) for y in ys[2::2]]
    st.add("swing-platforms", "body", RED, merge(sw))
    st.add("tower-roof", "body", ROOF, box((0.0, H + 0.6, tz), (W + 1.0, 1.2, 15.0)))
    st.add("masts", "body", LATT, merge([mast(s * 36.0, 2.0, 7.0, 1.0, 100.0, 18, 0.3, 0.13, 2) for s in (-1, 1)]))
    b, r = building(30.0, 26.0, 17.0, 10.0, 9.0, 0.4, roof=True)
    st.add("building", "body", WHITE, b)
    st.add("building-roof", "body", ROOF, r)
    st.add("windows", "body", GLASS, merge([box((30.0, y, 26.0 - 5.06), (14.0, 1.2, 0.1)) for y in (3.5, 7.0)]))


build = run("xichang-lc-3", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/xichang_lc3.py")
