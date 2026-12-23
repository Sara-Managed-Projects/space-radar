"""pad-builder: Launch Area 94 at the Jiuquan Satellite Launch Center (SLS-2, pad 603), the Long March 2C, 2D and 4 pad, between
launches with no rocket on it (batch layers-21, 2026-12-23).

What is drawn: the pad's apron, the launch table over the flame trench's head and the trench as a dark channel, the fixed service
tower in its three bands (the cream working frame on the rocket's side with its floors and folded swing platforms and the orange
propellant riser, the blue-clad middle, the cream-clad far side), the closed cab on its roof and the blue jib crane, and two low
sheds. NOT drawn: a rocket, the umbilical arms, the floodlight poles, SLS-1 about 680 m west-south-west, no lettering.

PUBLISHED (read 2026-12-23):
  * Wikipedia, 'Jiuquan Satellite Launch Center': 'SLS-2 (LS-43/94): active since 2003, used for Long March 2C, Long March 2D, Long
    March 4B, and Long March 4C launches'; Wikipedia, 'Jiuquan Launch Area 4': 'SLS-2 / 603 (LC-43/94)';
  * Launch Library 2: Long March 2D 41 m, Long March 4B 46 m (the rockets the photographs are scaled by).
OURS, read off Cristobal Alvarado Minic's photograph 'Long March 2D launching off pad with VRSS-1' (29 Sep 2012, Commons, CC BY 2.0)
and the Institute of High Energy Physics' 'HXMT launch' (15 June 2017, Commons, CC BY 4.0), both looked at only, scaled by the
rockets' published lengths, to about twenty per cent: the tower (25 m wide, 15 m deep, 62 m to its cab's roof), its bands, its floors
every 3.4 m, the cab (10 m), the crane (18 m), the table (10 m square, 6 m high), the trench (9 m wide), the sheds.

    python3 tools/pad-builder/jiuquan_la94.py <out.json>     (tools/pad-builder/build.sh jiuquan-la-94)
"""
import numpy as np

from padkit import V, merge, box, frustum, slab_with_hole, tower, building, rods, run, main

APRON = "#C9BFAE"
TRENCH = "#34363B"
TABLE = "#B0ACA3"
CREAM = "#E9DCCB"
BLUE = "#3F7FC8"
STEEL = "#6A9A9A"
ORANGE = "#D9623A"
SWING = "#F0D9B8"
CRANE = "#4F8FC0"
SHED = "#D6D3CC"
ROOF = "#6E7276"


def parts(st):
    st.add("apron", "body", APRON, slab_with_hole(-45.0, 45.0, -60.0, 40.0, 0.0, 0.4, -4.5, 4.5, -60.0, 5.0))
    st.add("trench", "body", TRENCH, box((0.0, 0.05, -27.5), (8.98, 0.1, 64.98)))
    st.add("table", "body", TABLE, slab_with_hole(-5.0, 5.0, -5.0, 5.0, 4.0, 6.0, -2.0, 2.0, -2.0, 2.0))
    st.add("table-legs", "body", ROOF, merge([box((sx * 4.0, 2.2, sz * 4.0), (1.5, 3.6, 1.5), faces="xXYzZ") for sx in (-1, 1) for sz in (-1, 1)]))
    # the tower west of the rocket (-x), 25 m along z, 15 m deep along x: the frame band nearest the rocket, then the blue, then cream
    x0, H = -5.0, 52.0
    st.add("frame", "body", CREAM, tower(x0 - 3.0, 0.0, 6.0, 24.0, 0.4, H, 15, 0.4, 0.18))
    ys = list(np.arange(7.0, H - 1.0, 3.4))
    st.add("floors", "body", STEEL, merge([box((x0 - 3.0, y, 0.0), (5.4, 0.3, 23.4)) for y in ys]))
    st.add("swing", "body", SWING, merge([box((x0 + 0.9, y, s * 10.0), (1.6, 2.0, 4.0)) for y in ys[1::2] for s in (-1, 1)]))
    st.add("riser", "body", ORANGE, frustum(V(x0 + 0.4, 0.4, 4.5), V(x0 + 0.4, H, 4.5), 0.45, 0.45, 6, caps=False))
    st.add("blue", "body", BLUE, box((x0 - 9.5, H / 2, 0.0), (7.0, H, 25.0), faces="xXYzZ"))
    st.add("far", "body", CREAM, box((x0 - 16.0, H / 2, 0.0), (6.0, H, 25.0), faces="xXYzZ"))
    # the cab on the roof, on the far side, and the jib crane over the frame
    st.add("roof", "body", ROOF, box((x0 - 9.5, H + 0.4, 0.0), (20.0, 0.8, 25.6)))
    st.add("cab", "body", CREAM, box((x0 - 14.0, H + 0.8 + 4.6, 0.0), (9.0, 9.2, 14.0), faces="xXYzZ"))
    jib = [(V(x0 - 4.0, H + 0.8, -2.0), V(x0 - 4.0, H + 17.0, -2.0)), (V(x0 - 4.0, H + 0.8, 2.0), V(x0 - 4.0, H + 17.0, 2.0)),
           (V(x0 - 4.0, H + 17.0, -2.0), V(x0 + 10.0, H + 15.0, 0.0)), (V(x0 - 4.0, H + 17.0, 2.0), V(x0 + 10.0, H + 15.0, 0.0)),
           (V(x0 - 4.0, H + 9.0, -2.0), V(x0 - 4.0, H + 17.0, 2.0)), (V(x0 - 4.0, H + 9.0, 2.0), V(x0 - 4.0, H + 17.0, -2.0))]
    st.add("crane", "body", CRANE, rods(jib, 0.35, 4))
    b1, r1 = building(25.0, 25.0, 18.0, 9.0, 5.0, 0.4, roof=True)
    b2, r2 = building(-30.0, -30.0, 12.0, 8.0, 4.0, 0.4, roof=True)
    st.add("sheds", "body", SHED, merge([b1, b2]))
    st.add("shed-roofs", "body", ROOF, merge([r1, r2]))


build = run("jiuquan-la-94", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/jiuquan_la94.py")
