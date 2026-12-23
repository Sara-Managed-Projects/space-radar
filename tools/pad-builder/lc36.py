"""pad-builder: Launch Complex 36 at Cape Canaveral, Blue Origin's New Glenn pad, as it stood after the explosion of May 2026: the
raised pad and its mount, the one lightning tower left standing, the water tower and a row of propellant tanks (batch layers-21,
2026-12-23). No rocket.

What is drawn: the raised hardstand with its retaining wall, the launch mount and the flame trench's opening, the north lightning
tower (a square steel lattice with its fibreglass candlestick on top), the water tower (a column and four lattice legs under a domed
tank), six horizontal tanks and the start of the ramp up from the integration facility. NOT drawn: a rocket, the transporter-erector
and the second lightning tower (destroyed in May 2026), the rebuilt pad's vertical access tower, the integration facility, the
ramp's full 450 m, no lettering.

PUBLISHED (read 2026-12-23):
  * Dixie Contractor (ACP, Sept 2024), 'S&R Enterprises erects two 633-foot-tall steel towers and massive hydraulic pit at Blue Origin's
    Launch Complex 36': 'two 633-foot-tall, steel towers', 'both towers were topped off with a 100-foot-tall, fiberglass candlestick';
  * FAA, 'Draft Environmental Assessment, Blue Origin New Glenn at SLC-36' (Sept 2026), 2.1: New Glenn 'approximately 320 feet tall
    and 23 feet in diameter'; after the May 2026 anomaly 'some elements of the pad infrastructure (e.g., transporter-erector, towers,
    etc.) were damaged or destroyed'; Spaceflight Now (29 May 2026): the explosion 'appeared to destroy at least one of the lightning
    protection towers'.
OURS, read off NASA's photograph 'LC-36 after anomaly' (NHQ20260529_admin_0004, Commons, public domain) and SpaceFrom.Space's satellite
image 'Cape Canaveral Launch Pads - 2023-10-29' (Commons, CC BY 2.0), both looked at only, scaled by the tower's published 193 m (633
ft) and the satellite image's 0.5 m pixels, to about fifteen per cent: the hardstand (150 by 110 m, 8 m high), the mount (22 m square,
7 m high), the trench's opening, the tower's plan (16 m at its foot, 5 m at 163 m) and place (55 m north of the mount), the water tower
(90 m, its tank 16 m across, 130 m east-south-east), the tanks, the ramp (50 m wide, drawn 120 m long).

    python3 tools/pad-builder/lc36.py <out.json>     (tools/pad-builder/build.sh lc-36)
"""
import math

import numpy as np

from padkit import V, merge, box, frustum, lathe_y, slab_with_hole, mast, rods, tank_h, ramp_block, run, main

CONCRETE = "#C4C0B6"
WALL = "#A8A49B"
TRENCH = "#34363B"
MOUNT = "#4E5358"
TOWER = "#3C4045"
CANDLE = "#E6E6E2"
WATER = "#5E6660"
WATER_L = "#7C847E"
TANK = "#EDEDED"
H = 8.0


def parts(st):
    st.add("hardstand", "body", WALL, box((0.0, (H - 0.5) / 2, 0.0), (150.0, H - 0.5, 110.0), faces="xXzZ"))
    st.add("hardstand-top", "body", CONCRETE, slab_with_hole(-75.0, 75.0, -55.0, 55.0, H - 0.5, H + 0.0, -7.0, 7.0, -40.0, 7.0))
    st.add("trench", "body", TRENCH, box((0.0, H - 0.45, -16.5), (13.98, 0.1, 46.98)))
    st.add("mount", "body", MOUNT, slab_with_hole(-11.0, 11.0, -11.0, 11.0, H, H + 7.0, -4.5, 4.5, -4.5, 4.5))
    # the north tower: a lattice to 163 m, the candlestick to 193 m
    tz = 55.0
    st.add("tower", "body", TOWER, mast(0.0, tz, 16.0, 5.0, 163.0, 24, 0.55, 0.22, 2))
    st.add("candlestick", "body", CANDLE, frustum(V(0.0, 163.0, tz), V(0.0, 193.0, tz), 1.1, 0.3, 8, caps=False))
    # the water tower
    wx, wz = 112.0, -66.0
    legs = [(V(wx + sx * 14.0, 0.6, wz + sz * 14.0), V(wx + sx * 6.0, 74.0, wz + sz * 6.0)) for sx in (-1, 1) for sz in (-1, 1)]
    braces = []
    for y0 in (18.0, 37.0, 56.0):
        f = y0 / 74.0
        c = [V(wx + sx * (14.0 - 8.0 * f), y0, wz + sz * (14.0 - 8.0 * f)) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        braces += [(c[k], c[(k + 1) % 4]) for k in range(4)]
    st.add("water-legs", "body", WATER_L, merge([rods(legs, 0.6, 4), rods(braces, 0.3, 3)]))
    st.add("water-column", "body", WATER, merge([frustum(V(wx, 0.0, wz), V(wx, 74.5, wz), 2.4, 2.4, 10, caps=False),
                                                 lathe_y(74.0, [(74.0, 0.0), (74.0, 8.0), (86.0, 8.0), (89.0, 5.5), (90.5, 0.0)], seg=18, x=wx, z=wz)]))
    # tanks north-west of the pad, and the ramp down towards the integration facility (south-west)
    st.add("tanks", "body", TANK, merge([tank_h(-60.0 + 8.0 * k, 90.0, 2.6, 20.0, "z") for k in range(6)]))
    st.add("ramp", "body", WALL, ramp_block(-195.0, -75.0, -40.0, 10.0, 0.6, H - 0.05))


build = run("lc-36", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/lc36.py")
