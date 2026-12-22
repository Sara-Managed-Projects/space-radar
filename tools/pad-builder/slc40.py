"""pad-builder: Space Launch Complex 40, Cape Canaveral, as it stands between Falcon 9 launches (batch layers-9, 2026-12-22).

What is drawn: the concrete pad with the flame trench running out of it, the deflector, the launch mount over the trench, the
transporter-erector LOWERED on its rails (no rocket on it), the crew access tower with its access arm swung back, and four lightning
towers round the pad, each a lattice with a mast on top, with the catenary wires between their tops and out to the ground. No hangar, no water tower, no tanks, no lettering.

PUBLISHED (read 2026-12-22):
  * the crew access tower 'approximately 300 feet tall' (FAA, written re-evaluation of the SpaceX Falcon SLC-40 environmental
    assessment, quoted on the FAA's SLC-40 EA page): drawn 88 m to its roof's foot and 91.4 m (300 ft) to the top of the roof;
  * the tower built from 2023 and 'similar in design' to LC-39A's, with a crew access arm (the same FAA text; Wikipedia, 'Cape
    Canaveral Space Launch Complex 40', the caption 'the crew access arm retracted for flight');
  * the transporter-erector carries a Falcon 9 lying down, which is 70 m long (Wikipedia, 'Falcon 9', the infobox: 'Height 70 m'):
    the erector is drawn 70 m long.
OURS, read off public photographs, to about fifteen per cent: everything else. Chiefly NASA's picture of the Crew-9 launch from
SLC-40 ('NASA's SpaceX Crew-9 Launch (NHQ202409280009)', NASA/Keegan Barber, Commons, public domain), scaled by the published
300 ft of the tower, and SpaceX's aerial view of the pad ('Space Launch Complex 40 at Cape Canaveral (aerial)', Commons, CC0). From
them: the pad's size (115 by 80 m), the trench (10 m wide, 40 m out of the pad), the mount (10 by 13 m, 8 m high, straddling the
trench), the erector's section (4 m by 3 m) and its height lying down, the tower's plan (10 m square), its near-black steel and
where it stands, the arm's height (73 m) and length (21 m), the four lightning towers (a lattice to 82 m and a white mast on it to
112 m, at the pad's corners), and the catenary wires between their tops and out to anchors on the ground (where the anchors are
and how much the wires sag are ours).

    python3 tools/pad-builder/slc40.py <out.json>     (tools/pad-builder/build.sh slc-40)
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from padlib import V, merge, box, frustum, rot, bar, lattice, square_tower, tri_tower, slab_with_hole  # noqa: E402
from vlib import Stage, Vehicle  # noqa: E402

CONCRETE = "#B9B5AC"
TRENCH = "#34363B"
DEFLECT = "#5F6268"
MOUNT = "#4A4E56"
STEEL = "#8E949C"
TOWER = "#33363C"       # the crew access tower's steel, near black in NASA's photographs
WHITE = "#D9DCDF"
ARM = "#C9CDD2"
ROOM = "#E8EAEC"
RAIL = "#6B6F76"
MAST = "#A7ACB3"
WIRE = "#55595F"

PAD_TOP = 0.5


def pad(st):
    # the pad, a hole for the trench from under the mount out to 34 m (it then runs on as a channel to the pad's edge)
    st.add("pad", "body", CONCRETE, slab_with_hole(-40.0, 75.0, -40.0, 40.0, 0.0, PAD_TOP, -34.0, 6.0, -5.0, 5.0))
    st.add("trench-floor", "body", TRENCH, box((-14.0, 0.025, 0.0), (39.98, 0.05, 9.98)))
    # the deflector under the mount: a wedge of two sloping plates, its ridge across the trench
    ridge = V(1.5, 4.0, 0.0)
    plates = []
    for e, foot in ((-1, V(-7.0, 0.06, 0.0)), (1, V(5.9, 0.06, 0.0))):
        a, b = ridge, foot
        c = (a + b) / 2
        L = float(np.linalg.norm(b - a))
        ang = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
        plates.append(box(tuple(c), (L, 0.4, 9.6), rot("z", ang)))
    st.add("deflector", "body", DEFLECT, merge(plates))


def mount(st):
    cols = [box((sx * 4.0, PAD_TOP + 3.25, sz * 5.8), (1.2, 6.5, 1.2)) for sx in (-1, 1) for sz in (-1, 1)]
    st.add("mount-columns", "body", MOUNT, merge(cols))
    # the table: a square frame round a 4 m opening, on the columns
    st.add("mount-table", "body", MOUNT, slab_with_hole(-5.0, 5.0, -6.5, 6.5, PAD_TOP + 6.5, PAD_TOP + 7.7, -2.0, 2.0, -2.0, 2.0))
    clamps = [box((sx * 1.6, PAD_TOP + 8.1, sz * 1.6), (0.7, 0.8, 0.7)) for sx in (-1, 1) for sz in (-1, 1)]
    st.add("mount-clamps", "body", STEEL, merge(clamps))


def erector(st):
    """The transporter-erector lowered on its rails, its foot hinged by the mount, 70 m long."""
    y0, y1 = 3.0, 6.0          # its lower and upper chords, lying down
    x0, x1 = 6.5, 76.5
    lo = [(x0, y0, -2.0), (x0, y0, 2.0), (x0, y1, 2.0), (x0, y1, -2.0)]
    hi = [(x1, y0, -2.0), (x1, y0, 2.0), (x1, y1, 2.0), (x1, y1, -2.0)]
    # a lattice beam along x: the corners go round a section, so `lattice` makes its legs the four chords
    st.add("erector", "body", WHITE, lattice(lo, hi, 14, 0.30, 0.16, x_brace=False))
    # the clamp arms over the beam, open (the rocket's places), and the umbilical plates at its head
    arms = []
    for x in (20.0, 45.0, 66.0):
        for s in (-1, 1):
            arms.append(bar((x, y1 + 0.3, s * 2.0), (x, y1 + 2.4, s * 3.4), 0.22))
    st.add("erector-arms", "body", STEEL, merge(arms))
    st.add("erector-head", "body", STEEL, box((x1 - 1.0, y1 + 0.9, 0.0), (2.0, 1.8, 3.2)))
    # its hinge by the mount and the wheel bogies on the rails
    st.add("erector-hinge", "body", MOUNT, box((x0 - 0.3, PAD_TOP + 2.5, 0.0), (1.6, 4.0, 4.6)))
    bogies = [box((x, PAD_TOP + 1.45, s * 3.0), (3.0, 2.1, 1.0)) for x in (30.0, 60.0) for s in (-1, 1)]
    posts = [bar((x, PAD_TOP + 2.5, s * 2.9), (x, y0, s * 2.0), 0.25) for x in (30.0, 60.0) for s in (-1, 1)]
    st.add("erector-bogies", "body", MOUNT, merge(bogies + posts))
    rails = [box(((8.0 + 74.0) / 2, PAD_TOP + 0.2, s * 3.0), (66.0, 0.4, 0.5)) for s in (-1, 1)]
    st.add("rails", "body", RAIL, merge(rails))


def crew_tower(st):
    cx, cz, w = -3.0, -19.0, 10.0
    st.add("tower", "body", TOWER, square_tower(cx, cz, w, w, PAD_TOP, 88.0, 22, 0.45, 0.22))
    # the lift and stair core inside it, a closed shaft
    st.add("tower-core", "body", ARM, box((cx, (PAD_TOP + 88.0) / 2, cz), (3.6, 88.0 - PAD_TOP, 3.6)))
    # the roof, a flat-topped hood over the top bay
    st.add("tower-roof", "body", STEEL, frustum(V(cx, 88.0, cz), V(cx, 91.4, cz), w * 0.72, w * 0.45, 4, caps=True))
    # decks every 8 m: thin floors inside the frame, 10 cm under each ring of horizontals
    decks = [box((cx, y - 0.25, cz), (w - 1.2, 0.12, w - 1.2)) for y in np.arange(PAD_TOP + 8.0, 86.0, 8.0)]
    st.add("tower-decks", "body", MOUNT, merge(decks))
    # the crew access arm at 73 m, swung back along the tower's side, and the white room at its end
    ya = 73.0
    arm_lo = [(cx - w / 2, ya - 1.5, cz + 3.0), (cx - w / 2, ya - 1.5, cz + 5.5), (cx - w / 2, ya + 1.5, cz + 5.5), (cx - w / 2, ya + 1.5, cz + 3.0)]
    arm_hi = [(cx - w / 2 - 21.0, p[1], p[2]) for p in arm_lo]
    st.add("access-arm", "body", WHITE, lattice(arm_lo, arm_hi, 7, 0.18, 0.10, x_brace=False))
    st.add("white-room", "body", ROOM, box((cx - w / 2 - 22.6, ya, cz + 4.25), (3.2, 3.4, 3.4)))


def lightning(st):
    """Four lightning towers at the corners: a square lattice to 82 m and a white mast on it to 112 m; catenary wires from each
    mast's top to the next and from each out and down to an anchor on the ground."""
    tops = []
    masts, poles, anchors = [], [], []
    for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
        x, z = 17.5 + sx * 52.0, sz * 46.0
        masts.append(square_tower(x, z, 5.0, 2.0, 0.0, 82.0, 16, 0.24, 0.11))
        poles.append(frustum(V(x, 82.0, z), V(x, 112.0, z), 0.45, 0.25, 8, caps=True))
        tops.append(np.array([x, 111.0, z]))
        anchors.append(box((x + sx * 70.0, 0.6, z + sz * 40.0), (2.0, 1.2, 2.0)))
    st.add("lightning-towers", "body", MAST, merge(masts))
    st.add("lightning-masts", "body", WHITE, merge(poles))
    st.add("anchors", "body", CONCRETE, merge(anchors))
    wires = []

    def span(a, b, sag, n=10):
        pts = [a + (b - a) * t - np.array([0, sag * 4 * t * (1 - t), 0]) for t in np.linspace(0, 1, n + 1)]
        return [bar(pts[i], pts[i + 1], 0.06, 3) for i in range(n)]
    for k, (sx, sz) in enumerate(((-1, -1), (1, -1), (1, 1), (-1, 1))):
        a, b = tops[k], tops[(k + 1) % 4]
        wires += span(a, b, 0.04 * float(np.linalg.norm(b - a)))
        g = tops[k] + np.array([sx * 70.0, -109.8, sz * 40.0])
        wires += span(tops[k], g, 3.0)
    st.add("catenary", "body", WIRE, merge(wires))


def build():
    st = Stage("slc-40")
    pad(st)
    mount(st)
    erector(st)
    crew_tower(st)
    lightning(st)
    veh = Vehicle("slc-40")
    veh.add("slc-40", st, (0.0, 0.0, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] in ("-h", "--help"):
        print("usage: python3 tools/pad-builder/slc40.py <out.json>")
        sys.exit(0 if len(sys.argv) == 2 else 2)
    os.makedirs(os.path.dirname(sys.argv[1]) or ".", exist_ok=True)
    build().export(sys.argv[1], limit=14)
