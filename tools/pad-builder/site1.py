"""pad-builder: Baikonur Site 1, Gagarin's Start, the R-7 and Soyuz launch pad, as it stands with no rocket on it (batch layers-9,
2026-12-22).

What is drawn: the pit the flame goes into, its concrete walls and the deflector at its head; the concrete block the launch
system stands on, at the pit's head; the launch system's ring over the opening, with its four support arms swung back and open
(each holds the rocket at the tops of its strap-on boosters and falls back at liftoff); the two service towers lowered, lying level
across the pit's head; the cable mast and the four floodlight masts round the pad. No rocket, no buildings round the pad, no lettering.

THE PIT IS DRAWN SHALLOW, and the card says so. Published (ICOMOS and IAU, 'Heritage Sites of Astronomy and Archaeoastronomy',
Thematic Study 2, case study 13, 'Baikonur', read 2026-12-22): 'The launch complex measures 250 x 100 m with a depth of 45 m'. The
map stands a ground model's lowest point on its ground (scene/heroes.js standOnGround), so a pit 45 m deep would lift the pad 45 m
into the air. The pit is drawn 250 m by 100 m at its rim and 4 m deep, inside an embankment that slopes back down to the ground:
its plan is the published one, its depth is not.

PUBLISHED: the pit's 250 m and 100 m (above); the R-7 'was 34 m (112 ft) long' and '10.3 m (34 ft) in diameter' (Wikipedia,
'R-7 Semyorka', read 2026-12-22), which set the ring and how far the arms reach. OURS, read off
public photographs of the pad, to about fifteen per cent: NASA's 'Baikonur Cosmodrome Soyuz launch pad' (Bill Ingalls, 10 October 2008,
Commons, public domain: the empty pad against the sunset, the arms, the lowered towers, the cable mast and the floodlight masts) and
two of Nikolai Bulykin's of 11 April 2026 ('Космодром Байконур, стартовый стол на Гагаринском старте (2)' and '(4)', Commons, CC BY-SA
4.0, LOOKED AT ONLY: the colours, the counterweights, the platform's red band). From them: the block
under the launch system (32 m by 30 m, 3 m thick), the ring (8 m across inside, 14 m outside), the arms (17 m long, 25 degrees open), the
service towers (48 m long, lying level at the platform's height across the pit's head), the cable mast (35 m), the
floodlight masts (52 m) and the colours (the blue-green of the launch system, the yellow counterweights, the red band), the embankment's slope, the deflector,
and where each stands.

    python3 tools/pad-builder/site1.py <out.json>     (tools/pad-builder/build.sh baikonur-site-1)
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from padlib import V, merge, box, frustum, rot, bar, lattice, square_tower, slab_with_hole  # noqa: E402
from vlib import Stage, Vehicle, plate  # noqa: E402

CONCRETE = "#B3AFA6"
CONC_D = "#8C8981"
FLOOR = "#5A5650"
EARTH = "#A89C82"
STEEL = "#7F868F"
STEEL_L = "#A9AEB5"
TEAL = "#3E9C8C"        # the launch system, its arms and the service towers: the blue-green they are painted
TEAL_D = "#2F7A6E"
YELLOW = "#D6BE55"      # the arms' counterweights
RED = "#8A3A2C"         # the band round the platform's edge
MAST = "#9AA0A8"
RUST = "#8C6A55"        # the floodlight masts

D = 4.0                  # the pit drawn this deep (it is 45 m: see above)
PIT_X0, PIT_X1 = -10.0, 240.0   # 250 m; the launch system's axis at x = 0, 10 m out from the head wall
PIT_W = 100.0
BERM = 18.0              # the embankment's width, outward from the rim


def quad(a, b, c, d, want):
    """Two triangles, wound so that their face points along `want`."""
    P = np.array([a, b, c, d], float)
    n = np.cross(P[1] - P[0], P[2] - P[0])
    F = [[0, 1, 2], [0, 2, 3]] if n @ np.asarray(want, float) > 0 else [[0, 2, 1], [0, 3, 2]]
    return P, np.array(F, np.int64)


def pit(st):
    """The pit's floor (y 0 to 0.05), its walls, the rim's top (y = D) and the embankment down to the ground outside."""
    x0, x1, h = PIT_X0, PIT_X1, PIT_W / 2
    st.add("pit-floor", "body", FLOOR, box(((x0 + x1) / 2, 0.025, 0.0), (x1 - x0 - 0.02, 0.05, PIT_W - 0.02)))
    walls, tops, slopes = [], [], []
    # the long walls (facing into the pit) and the far end left open: the flame runs out that way down the duct
    walls.append(quad((x0, 0.0, h), (x1, 0.0, h), (x1, D, h), (x0, D, h), (0, 0, -1)))            # faces -z (into the pit) ...
    walls.append(quad((x1, 0.0, -h), (x0, 0.0, -h), (x0, D, -h), (x1, D, -h), (0, 0, 1)))        # ... and +z
    walls.append(quad((x0, 0.0, -h), (x0, 0.0, h), (x0, D, h), (x0, D, -h), (1, 0, 0)))           # the head wall, faces +x
    # the rim's top: a band BERM/3 wide round the three closed sides, then the embankment sloping to the ground
    r = BERM / 3
    tops.append(quad((x0, D, h), (x1, D, h), (x1, D, h + r), (x0 - r, D, h + r), (0, 1, 0)))
    tops.append(quad((x1, D, -h), (x0, D, -h), (x0 - r, D, -h - r), (x1, D, -h - r), (0, 1, 0)))
    tops.append(quad((x0, D, -h), (x0 - r, D, -h - r), (x0 - r, D, h + r), (x0, D, h), (0, 1, 0)))
    o = BERM
    slopes.append(quad((x0 - r, D, h + r), (x1, D, h + r), (x1, 0.0, h + o), (x0 - o, 0.0, h + o), (0, 1, 1)))
    slopes.append(quad((x1, D, -h - r), (x0 - r, D, -h - r), (x0 - o, 0.0, -h - o), (x1, 0.0, -h - o), (0, 1, -1)))
    slopes.append(quad((x0 - r, D, -h - r), (x0 - o, 0.0, -h - o), (x0 - o, 0.0, h + o), (x0 - r, D, h + r), (-1, 1, 0)))
    # the open end: the embankment's ends, square to the duct
    slopes.append(quad((x1, D, h), (x1, 0.0, h), (x1, 0.0, h + o), (x1, D, h + r), (1, 0, 0)))
    slopes.append(quad((x1, 0.0, -h), (x1, D, -h), (x1, D, -h - r), (x1, 0.0, -h - o), (1, 0, 0)))
    fix = []
    for P, F in walls + tops + slopes:
        fix.append((P, F))
    st.add("pit-walls", "body", CONCRETE, merge([fix[k] for k in range(len(walls))]))
    st.add("pit-rim", "body", CONC_D, merge([fix[len(walls) + k] for k in range(len(tops))]))
    st.add("embankment", "body", EARTH, merge([fix[len(walls) + len(tops) + k] for k in range(len(slopes))]))
    # the deflector at the head of the pit, under the launch system: a ridge across the pit, sloping down the duct
    a, b = V(PIT_X0 + 0.2, 0.0, 0.0), V(PIT_X0 + 32.0, 0.0, 0.0)
    top = V(PIT_X0 + 0.2, D - 0.5, 0.0)
    P = np.array([a + V(0, 0, -16), a + V(0, 0, 16), top + V(0, 0, 16), top + V(0, 0, -16), b + V(0, 0.06, -16), b + V(0, 0.06, 16)], float)
    F = np.array([[3, 2, 5], [3, 5, 4], [0, 3, 4], [1, 5, 2], [0, 1, 2], [0, 2, 3]], np.int64)
    st.add("deflector", "body", CONC_D, (P, F))


def block(st):
    """The concrete block at the pit's head the launch system stands on: from the rim back over the ground and out over the
    pit, with the launch opening through it over the deflector."""
    y0, y1 = D, D + 3.0
    st.add("block", "body", CONCRETE, slab_with_hole(PIT_X0 - 6.0, PIT_X0 + 26.0, -15.0, 15.0, y0, y1, -7.0, 7.0, -7.0, 7.0))
    # the red band round its edge, 3 cm proud of its faces, the top metre
    band = [box((PIT_X0 + 26.03, y1 - 0.5, 0.0), (0.06, 1.0, 30.12)),
            box((PIT_X0 + 10.0, y1 - 0.5, 15.03), (32.12, 1.0, 0.06)), box((PIT_X0 + 10.0, y1 - 0.5, -15.03), (32.12, 1.0, 0.06))]
    st.add("block-band", "body", RED, merge(band))
    # its legs down to the pit floor where it reaches out over the pit
    legs = [box((PIT_X0 + 22.0, (0.05 + y0) / 2, s * 12.0), (2.0, y0 - 0.05, 2.0)) for s in (-1, 1)]
    st.add("block-legs", "body", CONC_D, merge(legs))


def launch_system(st):
    y = D + 3.0
    # the ring round the opening (the turning launch table), 14 m across, 1.6 m deep
    ring = []
    for k in range(16):
        a0, a1 = 2 * math.pi * k / 16, 2 * math.pi * (k + 1) / 16
        am = (a0 + a1) / 2
        c = V(5.5 * math.cos(am), y + 0.8, 5.5 * math.sin(am))
        L = 2 * 5.5 * math.sin(math.pi / 16) + 0.05
        ring.append(box(tuple(c), (L, 1.6, 3.0), rot("y", -math.degrees(am) + 90.0)))
    st.add("ring", "body", TEAL_D, merge(ring))
    # the four support arms, hinged on the ring and open 25 degrees from upright, outward
    arms = []
    for k in range(4):
        az = math.radians(45.0 + 90.0 * k)
        out = V(math.cos(az), 0.0, math.sin(az))
        side = V(-math.sin(az), 0.0, math.cos(az))
        foot = V(0.0, y + 1.6, 0.0) + out * 4.6
        tilt = math.radians(25.0)
        ax = V(0.0, math.cos(tilt), 0.0) + out * math.sin(tilt)
        tip = foot + ax * 17.0
        lo = [foot + side * 1.1 - out * 0.6, foot + side * 1.1 + out * 1.4, foot - side * 1.1 + out * 1.4, foot - side * 1.1 - out * 0.6]
        hi = [tip + side * 0.5 - out * 0.4, tip + side * 0.5 + out * 0.4, tip - side * 0.5 + out * 0.4, tip - side * 0.5 - out * 0.4]
        arms.append(lattice(lo, hi, 7, 0.16, 0.08, x_brace=False))
        # the arm's head, the shoe that takes the booster's top, turned in toward the axis
        arms.append(box(tuple(tip - out * 0.6 + ax * 0.3), (1.2, 0.8, 1.2)))
    st.add("support-arms", "body", TEAL, merge(arms))
    # each arm's counterweights, two drums across its foot
    cw = []
    for k in range(4):
        az = math.radians(45.0 + 90.0 * k)
        out = V(math.cos(az), 0.0, math.sin(az))
        side = V(-math.sin(az), 0.0, math.cos(az))
        c = V(0.0, y + 2.4, 0.0) + out * 6.6
        cw.append(frustum(c - side * 1.6, c + side * 1.6, 0.55, 0.55, 14, caps=True))
    st.add("counterweights", "body", YELLOW, merge(cw))


def service_towers(st):
    """The two service towers, lowered: each lies level at the platform's height, hinged at the platform's side and reaching out
    sideways across the pit's head, on two rests."""
    towers, rests = [], []
    y0 = D + 3.0
    for s in (-1, 1):
        z0, z1 = s * 15.5, s * 63.0
        x = PIT_X0 - 3.0
        lo = [(x - 3.0, y0, z0), (x + 3.0, y0, z0), (x + 3.0, y0 + 5.0, z0), (x - 3.0, y0 + 5.0, z0)]
        hi = [(x - 1.6, y0 + 0.6, z1), (x + 1.6, y0 + 0.6, z1), (x + 1.6, y0 + 3.0, z1), (x - 1.6, y0 + 3.0, z1)]
        towers.append(lattice(lo, hi, 12, 0.26, 0.12, x_brace=False))
        for zz in (s * 40.0, s * 60.0):
            rests.append(box((x, (y0 + 0.5) / 2, zz), (2.0, y0 + 0.5, 1.5)))
    st.add("service-towers", "body", TEAL, merge(towers))
    st.add("tower-rests", "body", CONC_D, merge(rests))


def floodlights(st):
    """The four floodlight masts round the pad, lattice, each with its lamp platform."""
    masts, lamps = [], []
    for x, z in ((-45.0, -78.0), (-45.0, 78.0), (70.0, -78.0), (70.0, 78.0)):
        masts.append(square_tower(x, z, 5.0, 1.6, 0.0, 52.0, 13, 0.20, 0.09))
        lamps.append(box((x, 54.0, z), (3.6, 4.0, 3.6)))
    st.add("floodlight-masts", "body", RUST, merge(masts))
    st.add("floodlight-lamps", "body", STEEL, merge(lamps))


def cable_mast(st):
    x, z = PIT_X0 - 2.0, -11.0
    st.add("cable-mast", "body", MAST, square_tower(x, z, 3.0, 1.6, D + 3.0, D + 3.0 + 35.0, 14, 0.18, 0.09))
    # its swing arm toward the rocket's place, folded up along the mast
    st.add("cable-arm", "body", STEEL_L, bar((x + 1.2, D + 3.0 + 20.0, z + 1.2), (x + 2.0, D + 3.0 + 33.0, z + 2.0), 0.35))


def build():
    st = Stage("baikonur-site-1")
    pit(st)
    block(st)
    launch_system(st)
    service_towers(st)
    cable_mast(st)
    floodlights(st)
    veh = Vehicle("baikonur-site-1")
    veh.add("baikonur-site-1", st, (0.0, 0.0, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] in ("-h", "--help"):
        print("usage: python3 tools/pad-builder/site1.py <out.json>")
        sys.exit(0 if len(sys.argv) == 2 else 2)
    os.makedirs(os.path.dirname(sys.argv[1]) or ".", exist_ok=True)
    build().export(sys.argv[1], limit=14)
