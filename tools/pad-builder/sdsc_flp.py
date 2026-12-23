"""pad-builder: the First Launch Pad at the Satish Dhawan Space Centre, Sriharikota (PSLV and SSLV), between launches: no rocket on its
pedestal, the mobile service tower rolled back to its parking place (batch layers-21, 2026-12-23).

What is drawn: the pad's concrete, the launch pedestal with its service cavity and the flame duct's opening and channel in front of
it, the green lattice umbilical tower beside the pedestal with its platforms, the mobile service tower (a blue clad box with navy
bands, the open bay on its pad side, its roof frame and its green bogie frames) on its rails at its parking place, three lightning
masts (grey lattice, red and white at the top) and the service building behind the pedestal. NOT drawn: a rocket, the PSLV
Integration Facility about a kilometre away, the beach, no lettering or emblem.

PUBLISHED (read 2026-12-23):
  * Wikipedia, 'Satish Dhawan Space Centre': 'a 3,450 tonne, 76.5 m high Mobile Service Tower (MST) which provides the SP-3 payload
    clean room'; ISRO, 'Launch services': 'a 3200ton Mobile Service Tower (MST), moves backward to it's parking place'; 'FLP was built in
    the early 1990's following the concept of Integrate on the Pad';
  * Launch Library 2: PSLV 44 m (the rocket the photographs are scaled by).
OURS, read off ISRO's photographs 'PSLV C42 First Launch Pad Panorama' (2018), 'PSLV-C52 ... Mobile Service Tower (MST) being retreated
for launch rehearsal' (2022) and 'SDSC panoroma before PSLVC61' (2025, all Commons, GODL-India), looked at only, scaled by the tower's
published 76.5 m, to about fifteen per cent: the pedestal (12 m square, 9 m high), the duct (9 m wide), the umbilical tower (6 m
square, 52 m, 10 m from the rocket), the MST's plan (30 by 25 m) and its parking place (80 m from the pedestal; a report of 100 m of
rails is not confirmed), the masts (95 m, about 70 m from the pedestal), the building (40 by 20 by 10 m).

    python3 tools/pad-builder/sdsc_flp.py <out.json>     (tools/pad-builder/build.sh sdsc-flp)
"""
import numpy as np

from padkit import V, merge, box, slab_with_hole, tower, mast, building, run, main

CONCRETE = "#C6C3BB"
DUCT = "#34363B"
PED = "#9A9893"
GREEN = "#5E8C4A"
BLUE = "#2F6DB5"
NAVY = "#1E3A6E"
GREY = "#A7A9A6"
RED = "#B8392E"
WHITE = "#ECECEA"
RAIL = "#6B6F76"
BUILD = "#D8E4EC"
ROOF = "#8E9296"


def parts(st):
    st.add("pad", "body", CONCRETE, slab_with_hole(-50.0, 130.0, -55.0, 55.0, 0.0, 0.4, -4.5, 4.5, -55.0, -6.0))
    st.add("duct", "body", DUCT, box((0.0, 0.05, -30.5), (8.98, 0.1, 48.98)))
    st.add("pedestal", "body", PED, merge([box((sx * 4.5, 4.5, 0.0), (3.0, 9.0, 12.0), faces="xXYzZ") for sx in (-1, 1)]
                                          + [slab_with_hole(-6.0, 6.0, -6.0, 6.0, 9.0, 10.0, -2.0, 2.0, -2.0, 2.0)]
                                          + [box((0.0, 4.5, 4.5), (6.0, 9.0, 3.0), faces="xXYzZ")]))
    st.add("umbilical-tower", "body", GREEN, merge([tower(-12.0, 0.0, 6.0, 6.0, 0.4, 52.0, 13, 0.3, 0.14),
                                                    merge([box((-8.0, y, 0.0), (3.0, 0.4, 3.0)) for y in (16.0, 28.0, 40.0, 50.0)])]))
    # the MST at its parking place east (+x) on its rails: three clad sides, the bay open to the pedestal
    mx, W, D, H = 80.0, 30.0, 25.0, 76.5
    y0 = 3.0
    st.add("mst", "body", BLUE, merge([box((mx + W / 2 - 1.0, y0 + (H - y0) / 2, 0.0), (2.0, H - y0, D), faces="xXYzZ"),
                                       box((mx, y0 + (H - y0) / 2, -D / 2 + 1.0), (W - 4.0, H - y0, 2.0), faces="xXYzZ"),
                                       box((mx, y0 + (H - y0) / 2, D / 2 - 1.0), (W - 4.0, H - y0, 2.0), faces="xXYzZ")]))
    st.add("mst-bands", "body", NAVY, merge([box((mx, y, 0.0), (W + 0.3, 2.5, D + 0.3)) for y in (18.0, 36.0, 54.0, 70.0)]
                                            + [box((mx, H + 0.4, 0.0), (W + 0.6, 0.8, D + 0.6))]
                                            + [box((mx + 1.0, y, 0.0), (W - 6.0, 0.5, D - 5.0)) for y in np.arange(12.0, H - 4.0, 8.0)]))
    st.add("mst-frames", "body", GREEN, merge([tower(mx + sx * 10.0, sz * 10.0, 4.0, 4.0, 0.4, y0, 1, 0.25, 0.12) for sx in (-1, 1) for sz in (-1, 1)]
                                              + [tower(mx, 0.0, 12.0, 8.0, H + 0.8, H + 8.0, 2, 0.25, 0.12)]))
    st.add("rails", "body", RAIL, merge([box((45.0, 0.55, z), (100.0, 0.3, 0.5)) for z in (-10.0, 10.0)]))
    ms = []
    tops_red = []
    for x, z in ((-40.0, -50.0), (-40.0, 55.0), (55.0, 62.0)):
        ms.append(mast(x, z, 7.0, 1.2, 64.0, 12, 0.3, 0.13, 2))
        tops_red.append((x, z))
    st.add("masts", "body", GREY, merge(ms))
    # the top third of each mast, banded red and white
    reds, whites = [], []
    for x, z in tops_red:
        for k, (a, b) in enumerate(((64.0, 72.0), (72.0, 80.0), (80.0, 88.0), (88.0, 95.0))):
            wa, wb = 1.2 - 0.6 * (a - 64.0) / 31.0, 1.2 - 0.6 * (b - 64.0) / 31.0
            f = 1.0 if k % 2 == 0 else 0.94
            seg = _taper(x, z, wa * f, wb * f, a, b)
            (reds if k % 2 == 0 else whites).append(seg)
    st.add("mast-red", "body", RED, merge(reds))
    st.add("mast-white", "body", WHITE, merge(whites))
    b, r = building(-35.0, 0.0, 20.0, 40.0, 10.0, 0.4, roof=True)
    st.add("building", "body", BUILD, b)
    st.add("building-roof", "body", ROOF, r)


def _taper(x, z, wa, wb, a, b):
    from padkit import light_lattice, sq
    return light_lattice(sq(x, z, wa, a), sq(x, z, wb, b), 2, 0.22, 0.1)


build = run("sdsc-flp", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/sdsc_flp.py")
