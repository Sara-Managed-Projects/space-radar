"""pad-builder: Launch Complex 39A at the Kennedy Space Center as it stands today, between launches (batch layers-12, 2026-12-22).

What is drawn: the raised concrete hardstand and the slopes of its mound, the flame trench through it and the inverted-V deflector in
it, SpaceX's launch mount over the trench, the fixed service structure (its clad tower, the open lattice beside it, the wider top
level where the crew access arm hung, and the fibreglass lightning mast on top) with the lightning cable from an anchor on one side
over the mast to an anchor on the other, and the sound-suppression water tower. NOT drawn: a rocket; the transporter-erector (it
waits in the hangar at the foot of the ramp between launches); the crew access arm, which SpaceX took off the tower on 11 February
2026; the ramp down to the hangar, the hangar, the propellant spheres and the Starship tower beside the pad (Launch Library's
separate 'Launch Complex 39A Starship Pad'); no lettering.

PUBLISHED (read 2026-12-22):
  * NASA, 'Launch Complex 39-A & 39-B' fact sheet (KSC, 2004, www3.nasa.gov/centers/kennedy/pdf/146677main_LC39-2004a.pdf): the
    hardstand '390 feet by 325 feet' (118.9 by 99.1 m) and '48 feet' above sea level; the FSS 'standing 347 feet from ground level to
    the tip of the lightning mast' (105.8 m) and 'The 80-foot tall fiberglass mast' (24.4 m) carrying 'a one-inch stainless steel
    cable that starts from an anchor south of the FSS, angles up and over the mast, and then extends back down to a second anchor to
    the north'; '12 floors on the FSS, positioned at 20-foot intervals' (6.1 m); the flame trench '490 feet long, 58 feet wide and 42
    feet deep' (149.4, 17.7 and 12.8 m) with 'an inverted, V-shaped steel structure'; the water 'stored in a 290-foot-high,
    300,000-gallon tank' (88.4 m, 1 136 cubic metres);
  * collectSPACE, 'SpaceX's crew access arm' (2018): the arm at the tower's '256-foot level' (78.0 m), drawn as the wide top level;
  * Development Today, 12 February 2026, and Spaceflight Now, 6 February 2026: the crew access arm removed from the FSS in February
    2026, the tower left standing (so no arm is drawn).
OURS, read off public photographs to about fifteen per cent: the hardstand 11 m above the ground round the mound (48 ft above sea
level less the land's few metres), the mound's slopes, the trench's floor at the ground, the deflector's height, the launch mount
(22 by 14 m, 6 m high), the FSS's plan (12.2 m square, the Shuttle-era tower's), the cladding, the open lattice beside it (6 m by
12 m, to 36 m), the top level (16 m square, 75 to 81 m), where the tower, the mast's anchors (110 m out) and the water tower stand,
the water tower's six legs and its tank's shape. Photographs: NASA's 'Axiom-3 Launch (KSC-20240118-PH-CMS01_0022)' (public domain)
and 'Launch Complex 39A, Kennedy Space Center' (Commons, early 2026, the empty pad with no arm), looked at only.

    python3 tools/pad-builder/lc39a.py <out.json>     (tools/pad-builder/build.sh lc-39a)
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from padlib import V, merge, box, frustum, rot, bar, lattice, square_tower, slab_with_hole, loft, wire  # noqa: E402
from vlib import Stage, Vehicle, lathe_y  # noqa: E402

CONCRETE = "#BDB9B0"
SLOPE = "#A6A39A"
TRENCH = "#3A3B3F"
DEFLECT = "#5F6268"
MOUNT = "#4A4E56"
TOWER = "#2E3136"       # the clad FSS, near black in the photographs
LATTICE = "#8E949C"     # the open lattice beside it
TOP = "#5B6068"
MAST = "#D4D7DA"
WIRE = "#55595F"
WATER = "#E2E4E6"       # the water tower, white

H = 11.0                 # the hardstand's top over the ground round the mound (OURS)
HX, HZ = 49.55, 59.45    # the hardstand, 325 by 390 ft (published), x across the trench, z along it
TW = 8.85                # the trench's half width (58 ft)
TL = 74.7                # its half length (490 ft): the mound's ends are where it comes out
BX = 92.0                # the mound's foot across the trench (OURS)


def mound(st):
    """The hardstand and its mound in two halves either side of the trench: the slopes from the foot to 0.6 m under the top, and
    the hardstand a slab on them (edge to edge, so no two faces lie on one plane)."""
    for s in (-1, 1):
        x_in, x_top, x_foot = s * TW, s * HX, s * BX
        top = [(x_in, H - 0.6, -HZ), (x_top - s * 8.0, H - 0.6, -HZ), (x_top, H - 0.6, -HZ + 8.0), (x_top, H - 0.6, HZ - 8.0), (x_top - s * 8.0, H - 0.6, HZ), (x_in, H - 0.6, HZ)]
        foot = [(x_in, 0.0, -TL), (x_foot - s * 30.0, 0.0, -TL), (x_foot, 0.0, -TL + 30.0), (x_foot, 0.0, TL - 30.0), (x_foot - s * 30.0, 0.0, TL), (x_in, 0.0, TL)]
        st.add("mound", "body", SLOPE, loft(foot, top, caps=False))
        # its top: a slab 0.9 m thick standing on the slopes' upper edge, its sides vertical (the mound's inner face, vertical, is
        # the trench's wall below it)
        st.add("hardstand", "body", CONCRETE, loft(top, [(p[0], H + 0.3, p[2]) for p in top]))
    st.add("trench-floor", "body", TRENCH, box((0.0, 0.03, 0.0), (2 * TW - 0.02, 0.06, 2 * TL)))
    # the deflector: an inverted V across the trench under the mount, its ridge 8 m up
    plates = []
    for e in (-1, 1):
        a, b = V(0.0, 8.0, 0.0), V(0.0, 0.35, e * 13.0)
        c = (a + b) / 2
        L = float(np.linalg.norm(b - a))
        ang = math.degrees(math.atan2(b[1] - a[1], b[2] - a[2]))
        plates.append(box(tuple(c), (2 * TW - 0.6, 0.5, L), rot("x", -ang)))
    st.add("deflector", "body", DEFLECT, merge(plates))


def launch_mount(st):
    y0 = H + 0.3
    cols = [box((sx * 10.0, y0 + 2.6, sz * 6.0), (1.6, 5.2, 1.6)) for sx in (-1, 1) for sz in (-1, 1)]
    st.add("mount-columns", "body", MOUNT, merge(cols))
    st.add("mount-table", "body", MOUNT, slab_with_hole(-11.0, 11.0, -7.0, 7.0, y0 + 5.2, y0 + 6.4, -6.5, 6.5, -3.0, 3.0))
    # the hold-downs round the opening, the three cores' places of a Falcon Heavy
    clamps = [box((x + dx, y0 + 6.8, dz), (0.7, 0.8, 0.7)) for x in (-4.6, 0.0, 4.6) for dx, dz in ((-1.4, -1.4), (1.4, -1.4), (1.4, 1.4), (-1.4, 1.4))]
    st.add("mount-clamps", "body", LATTICE, merge(clamps))


def fss(st):
    cx, cz, w = -21.0, 0.0, 12.2
    y0 = H + 0.3
    top0, top1 = H + 75.3, H + 81.4
    # the clad tower: a dark closed core inside its lattice frame (12 floors, 6.1 m apart, published)
    st.add("fss-cladding", "body", TOWER, box((cx, (y0 + top0) / 2, cz), (w - 1.4, top0 - y0, w - 1.4)))
    st.add("fss-frame", "body", TOWER, square_tower(cx, cz, w, w, y0, top0, 12, 0.42, 0.22))
    # the open lattice on the trench side, lighter steel, to 36 m
    ax = cx + w / 2 + 2.9
    lo = [(ax - 3.0, y0, cz - 6.0), (ax + 3.0, y0, cz - 6.0), (ax + 3.0, y0, cz + 6.0), (ax - 3.0, y0, cz + 6.0)]
    hi = [(p[0], H + 36.0, p[2]) for p in lo]
    st.add("fss-annex", "body", LATTICE, lattice(lo, hi, 6, 0.3, 0.16, x_brace=True))
    # the wide top level, where the crew access arm hung (256 ft), and its roof
    st.add("fss-top", "body", TOP, box((cx, (top0 + top1) / 2, cz), (16.0, top1 - top0, 16.0)))
    st.add("fss-roof", "body", LATTICE, box((cx, top1 + 0.4, cz), (9.0, 0.8, 9.0)))
    # the fibreglass lightning mast, 80 ft, to 347 ft
    tip = H + 105.8
    st.add("lightning-mast", "body", MAST, frustum(V(cx, top1 + 0.8, cz), V(cx, tip, cz), 0.9, 0.35, 10, caps=True))
    # the cable from an anchor on one side, over the mast's tip, down to an anchor on the other
    a1, a2 = V(cx, 0.6, -110.0), V(cx, 0.6, 110.0)
    t = V(cx, tip - 0.3, cz)
    st.add("lightning-cable", "body", WIRE, merge([wire(a1, t, 2.0, 0.08, 12), wire(t, a2, 2.0, 0.08, 12)]))
    st.add("cable-anchors", "body", SLOPE, merge([box(tuple(a + V(0, 0, 0)), (2.4, 1.2, 2.4)) for a in (a1, a2)]))


def water_tower(st):
    """The 290 ft, 300,000 gallon tank: a cylinder 12 m across and 10 m high with domed ends, on six legs and a riser."""
    cx, cz = -40.0, 30.0
    y0 = H + 0.3
    top = H + 88.4
    tb = top - 14.0           # the tank's lower dome starts here
    st.add("tank", "body", WATER, lathe_y(tb, [(tb, 0.0), (tb + 1.2, 3.6), (tb + 2.6, 5.6), (tb + 3.0, 6.0), (tb + 11.0, 6.0), (tb + 12.2, 4.8), (top, 0.0)], seg=24))
    legs, braces = [], []
    feet = [(cx + 9.0 * math.cos(math.radians(a)), cz + 9.0 * math.sin(math.radians(a))) for a in range(0, 360, 60)]
    heads = [(cx + 5.6 * math.cos(math.radians(a)), cz + 5.6 * math.sin(math.radians(a))) for a in range(0, 360, 60)]
    for (fx, fz), (hx, hz) in zip(feet, heads):
        legs.append(bar((fx, y0, fz), (hx, tb + 2.0, hz), 0.55, 6))
    for k in range(6):
        for j in range(5):
            t0, t1 = j / 5, (j + 1) / 5
            p = lambda i, t: (feet[i][0] + (heads[i][0] - feet[i][0]) * t, y0 + (tb + 2.0 - y0) * t, feet[i][1] + (heads[i][1] - feet[i][1]) * t)
            n = (k + 1) % 6
            braces.append(bar(p(k, t0), p(n, t1), 0.12))
            braces.append(bar(p(n, t0), p(k, t1), 0.12))
            braces.append(bar(p(k, t1), p(n, t1), 0.14))
    st.add("water-legs", "body", WATER, merge(legs))
    st.add("water-braces", "body", MAST, merge(braces))
    st.add("water-riser", "body", WATER, frustum(V(cx, y0, cz), V(cx, tb + 0.6, cz), 1.1, 1.1, 10, caps=False))
    st.add("water-footings", "body", CONCRETE, merge([box((fx, y0 + 0.4, fz), (2.0, 0.8, 2.0)) for fx, fz in feet]))


def build():
    st = Stage("lc-39a")
    mound(st)
    launch_mount(st)
    fss(st)
    water_tower(st)
    veh = Vehicle("lc-39a")
    veh.add("lc-39a", st, (0.0, 0.0, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] in ("-h", "--help"):
        print("usage: python3 tools/pad-builder/lc39a.py <out.json>")
        sys.exit(0 if len(sys.argv) == 2 else 2)
    os.makedirs(os.path.dirname(sys.argv[1]) or ".", exist_ok=True)
    build().export(sys.argv[1], limit=14)
