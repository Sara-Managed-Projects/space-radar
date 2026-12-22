"""pad-builder: Space Launch Complex 4 East at Vandenberg, SpaceX's Falcon 9 pad on the coast of California, as it stands between
launches (batch layers-12, 2026-12-22).

What is drawn: the concrete deck on the old Titan pad, the flame duct's opening under the launch mount and its channel out to the
deck's edge, the launch mount, the transporter-erector LOWERED on its rails (no rocket on it) with its A-frame foot at the mount, the
floodlight masts and the two earth banks either side of the deck. NOT drawn: a rocket, the hangar at the end of the rails, the
tanks and buildings round the deck, no lettering. SLC-4E has no crew tower and no lightning towers round the pad (NASA's
photographs of 2025 show none).

PUBLISHED (read 2026-12-22):
  * the transporter-erector carries a Falcon 9 lying down, which is 70 m long (Wikipedia, 'Falcon 9', the infobox: 'Height 70 m'):
    the erector is drawn 70 m long;
  * Wikipedia, 'Vandenberg Space Launch Complex 4': 'Demolition began on the pad's fixed and mobile service towers in summer 2011'
    (so no Titan towers are drawn).
OURS, read off NASA's photographs to about fifteen per cent: 'KSC-20250308-PH-SPX02_0009' (SPHEREx and PUNCH on the pad, March 2025)
and 'SPHEREx-PUNCH Rocket Vertical (AFRC2025-0036-16)' (both NASA, public domain, looked at only), scaled by the rocket's published
70 m: the deck (100 by 70 m), the duct's opening (6.6 m wide) and channel, the mount (10 by 13 m, 8 m high), the erector's lattice
section (4 by 3 m) and its rust-brown steel, its A-frame foot (16 m high), its bogies and rails, the four floodlight masts (30 m) and
the banks (6 m high).

    python3 tools/pad-builder/slc4e.py <out.json>     (tools/pad-builder/build.sh slc-4e)
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from padlib import V, merge, box, frustum, bar, lattice, slab_with_hole, loft  # noqa: E402
from vlib import Stage, Vehicle  # noqa: E402

CONCRETE = "#BBB7AE"
TRENCH = "#34363B"
MOUNT = "#4A4E56"
STEEL = "#8E949C"
TE = "#7A5E4C"           # the erector's rust-brown steel
TE_D = "#5C4639"
RAIL = "#6B6F76"
EARTH = "#9C8F74"
POLE = "#A7ACB3"
LAMP = "#E8EAEC"

PAD_TOP = 0.5


def deck(st):
    st.add("deck", "body", CONCRETE, slab_with_hole(-35.0, 65.0, -35.0, 35.0, 0.0, PAD_TOP, -3.3, 3.3, -7.0, 35.0))
    st.add("duct-floor", "body", TRENCH, box((0.0, 0.025, 14.0), (6.58, 0.05, 41.98)))
    # the two earth banks either side of the deck, along x
    for s in (-1, 1):
        foot = [(-45.0, 0.0, s * 36.0), (75.0, 0.0, s * 36.0), (75.0, 0.0, s * 66.0), (-45.0, 0.0, s * 66.0)]
        top = [(-38.0, 6.0, s * 44.0), (68.0, 6.0, s * 44.0), (68.0, 6.0, s * 56.0), (-38.0, 6.0, s * 56.0)]
        st.add("banks", "body", EARTH, loft(foot, top))


def mount(st):
    cols = [box((sx * 4.0, PAD_TOP + 3.25, sz * 5.8), (1.2, 6.5, 1.2)) for sx in (-1, 1) for sz in (-1, 1)]
    st.add("mount-columns", "body", MOUNT, merge(cols))
    st.add("mount-table", "body", MOUNT, slab_with_hole(-5.0, 5.0, -6.5, 6.5, PAD_TOP + 6.5, PAD_TOP + 7.7, -2.0, 2.0, -2.0, 2.0))
    clamps = [box((sx * 1.6, PAD_TOP + 8.1, sz * 1.6), (0.7, 0.8, 0.7)) for sx in (-1, 1) for sz in (-1, 1)]
    st.add("mount-clamps", "body", STEEL, merge(clamps))


def erector(st):
    """The erector lowered on its rails, 70 m, its A-frame foot standing by the mount."""
    y0, y1 = 3.0, 6.0
    x0, x1 = 7.0, 77.0
    lo = [(x0, y0, -2.0), (x0, y0, 2.0), (x0, y1, 2.0), (x0, y1, -2.0)]
    hi = [(x1, y0, -2.0), (x1, y0, 2.0), (x1, y1, 2.0), (x1, y1, -2.0)]
    st.add("erector", "body", TE, lattice(lo, hi, 14, 0.30, 0.16, x_brace=False))
    arms = []
    for x in (22.0, 46.0, 67.0):
        for s in (-1, 1):
            arms.append(bar((x, y1 + 0.3, s * 2.0), (x, y1 + 2.4, s * 3.4), 0.22))
    st.add("erector-arms", "body", TE_D, merge(arms))
    st.add("erector-head", "body", TE_D, box((x1 - 1.0, y1 + 0.9, 0.0), (2.0, 1.8, 3.2)))
    # the A-frame foot: two triangles of lattice legs standing either side of the erector's hinge, 16 m high
    legs = []
    for s in (-1, 1):
        apex = (x0 + 1.0, PAD_TOP + 16.0, s * 3.0)
        for fx in (x0 - 2.5, x0 + 9.0):
            legs.append(bar((fx, PAD_TOP, s * 6.0), apex, 0.45, 6))
        legs.append(bar((x0 - 1.8, PAD_TOP + 2.0, s * 5.6), (x0 + 8.0, PAD_TOP + 2.0, s * 5.6), 0.3, 6))
        legs.append(bar((x0 - 2.0, PAD_TOP + 8.0, s * 4.5), (x0 + 5.0, PAD_TOP + 8.0, s * 4.5), 0.28, 6))
    st.add("a-frame", "body", TE, merge(legs))
    st.add("erector-hinge", "body", TE_D, box((x0 - 0.3, PAD_TOP + 2.5, 0.0), (1.6, 4.0, 4.6)))
    bogies = [box((x, PAD_TOP + 1.45, s * 3.0), (3.0, 2.1, 1.0)) for x in (32.0, 62.0) for s in (-1, 1)]
    posts = [bar((x, PAD_TOP + 2.5, s * 2.9), (x, y0, s * 2.0), 0.25) for x in (32.0, 62.0) for s in (-1, 1)]
    st.add("erector-bogies", "body", TE_D, merge(bogies + posts))
    rails = [box(((9.0 + 65.0) / 2, PAD_TOP + 0.2, s * 3.0), (56.0, 0.4, 0.5)) for s in (-1, 1)]
    st.add("rails", "body", RAIL, merge(rails))


def floodlights(st):
    poles, lamps = [], []
    for x, z in ((-28.0, -28.0), (-28.0, 28.0), (55.0, -28.0), (55.0, 28.0)):
        poles.append(frustum(V(x, PAD_TOP, z), V(x, 30.0, z), 0.4, 0.25, 8, caps=False))
        lamps.append(box((x, 30.6, z), (2.4, 1.2, 1.0)))
    st.add("floodlight-masts", "body", POLE, merge(poles))
    st.add("floodlights", "body", LAMP, merge(lamps))


def build():
    st = Stage("slc-4e")
    deck(st)
    mount(st)
    erector(st)
    floodlights(st)
    veh = Vehicle("slc-4e")
    veh.add("slc-4e", st, (0.0, 0.0, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] in ("-h", "--help"):
        print("usage: python3 tools/pad-builder/slc4e.py <out.json>")
        sys.exit(0 if len(sys.argv) == 2 else 2)
    os.makedirs(os.path.dirname(sys.argv[1]) or ".", exist_ok=True)
    build().export(sys.argv[1], limit=14)
