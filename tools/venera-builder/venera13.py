"""venera-builder: the later landers of the Venera 9 design, as they stood on Venus (batch layers-4, 2026-12-21).

Two files from the parts of tools/venera-builder/venera.py (the Venera 9 and 10 lander), drawn at 48 segments a turn so each
stays under its 20 000-triangle cap:

  venera-13  Venera 13 and 14 (1982; 'identical spacecraft', Wikipedia 'Venera 13' and 'Venera 14', read 2026-12-21): the
             Venera 9 lander's ball, drag plate and antenna on a landing ring with a row of TEETH round its rim (the
             panoramas from the ground show them), the screw drill and sampler on the ring, the spring arm of the dynamic
             penetrometer laid out on the ground with its disc, the colour chart on the ring and a camera's lens cover
             lying where it fell. Wikipedia: 'a camera system, an x-ray fluorescence spectrometer, a screw drill and surface
             sampler, a dynamic penetrometer'; 'the quartz camera windows were protected by lens covers that popped off'.
  vega       The VEGA 1 and 2 landers (1985; 'identical to that of Vega 2 as well as six previous Venera missions',
             Wikipedia 'Vega 1'): the same lander with the drill and sampler, landed on the night side with no cameras,
             so no camera heads, no lens covers and no chart; the ring without teeth, as the replica in Zhytomyr and the
             cut-away of the descent sphere show it.

WHAT IS PUBLISHED AND WHAT IS OURS: the sizes are venera.py's (its docstring cites them). The tooth count and size, the drill's
column, the arm's length and its disc, the chart and the cover are OURS, read off the Venera 13 panorama and the photographs of
the replica and the cut-away to about twenty per cent. NO LETTERING, flag or badge is drawn.

    python3 tools/venera-builder/venera13.py venera-13|vega <out.json>
"""
import math
import os
import sys

import numpy as np

os.environ.setdefault("VENERA_SEG", "48")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import venera as V9  # noqa: E402
from venera import (az, out, frame_at, box, frustum, rod, merge, V, unit, lib, Stage, Vehicle,  # noqa: E402,F401
                    STEEL, STEEL_D, STEEL_L, CREAM, CREAM_D, CREAM_L, BLACK, CABLE, BRASS)

# Under the 20 000-triangle cap: half venera.py's rivets in every row, and its spiral band at 20 steps a turn, not 32.
_rivet_row, _helix = V9.rivet_row, V9.helix
V9.rivet_row = lambda st, label, y, r, count, a0=0.0, col=BRASS, skip=None: _rivet_row(st, label, y, r, max(8, count // 2), a0, col, skip)
V9.helix = lambda r, y0, y1, turns, width, thick=0.012, n_per_turn=32: _helix(r, y0, y1, turns, width, thick, 20)

RED = "#A8483C"       # the chart's red square
BLUE = "#3D5E8C"      # the chart's blue square


def teeth(st):
    """The row of teeth on the ring's rim: small steel triangles standing out and up from the rolled lip (Venera 13's panorama)."""
    parts = []
    n = 44
    for k in range(n):
        a = 360.0 * k / n + 4.0
        o, t = out(a), V(-math.sin(math.radians(a)), 0, math.cos(math.radians(a)))
        base = az(a, 0.885, 0.125)
        up = unit(o * 0.55 + V(0, 1, 0))
        tip = base + up * 0.085
        w = t * 0.042
        # a thin triangular plate (two faces, so it reads from both sides)
        P = [base - w, base + w, tip, base - w + o * 0.008, base + w + o * 0.008, tip + o * 0.008]
        F = [[0, 1, 2], [3, 5, 4], [0, 3, 4], [0, 4, 1], [1, 4, 5], [1, 5, 2], [2, 5, 3], [2, 3, 0]]
        parts.append((np.array(P), np.array(F, dtype=np.int64)))
    st.add("ring-teeth", "body", STEEL_L, merge(parts))


def drill(st, a=242.0):
    """The screw drill and sampler on the ring: a cream column with its motor drum, the drill tube down into the ground beside the
    ring, and the sample pipe climbing to the ball (the cut-away shows the unit on the ring at the foot of the ball)."""
    o = out(a)
    base = az(a, 0.74, 0.153)
    st.add("drill-foot", "body", CREAM_D, box(tuple(base + V(0, 0.03, 0)), (0.16, 0.06, 0.14), frame_at(a)))
    st.add("drill-column", "body", CREAM, box(tuple(base + V(0, 0.19, 0) + o * 0.02), (0.10, 0.26, 0.10), frame_at(a)))
    st.add("drill-motor", "body", STEEL, frustum(base + V(0, 0.33, 0) + o * 0.02, base + V(0, 0.42, 0) + o * 0.02, 0.055, 0.055, 14, caps=True))
    st.add("drill-cap", "body", STEEL_D, frustum(base + V(0, 0.42, 0) + o * 0.02, base + V(0, 0.44, 0) + o * 0.02, 0.045, 0.03, 14, caps=True))
    # the drill tube: from the column out past the ring's rim and down into the ground
    p0 = base + V(0, 0.05, 0) + o * 0.07
    p1 = az(a, 0.97, 0.08)
    p2 = az(a, 0.99, 0.045)
    st.add("drill-tube", "body", STEEL_L, V9.tube([p0, p1, p2], 0.022, 10))
    st.add("drill-bit", "body", STEEL_D, frustum(p2, p2 + V(0, -0.045, 0), 0.026, 0.012, 10, caps=True))
    # the sample pipe up the column to the ball
    q0 = base + V(0, 0.40, 0) - o * 0.03
    q1 = az(a, 0.60, 0.52)
    q2 = az(a, V9.r_low(0.6) + 0.01, 0.60)
    st.add("drill-pipe", "body", STEEL, V9.tube([q0, q1, q2], 0.016, 8))


def penetrometer(st, a=318.0):
    """The dynamic penetrometer's spring arm, laid out from the ring onto the ground: two rails with rungs (a ladder, as the panorama
    shows it), a hinge box on the ring and the round stamp at its end."""
    o, t = out(a), V(-math.sin(math.radians(a)), 0, math.cos(math.radians(a)))
    hinge = az(a, 0.86, 0.17)
    end = az(a, 1.55, 0.03)
    st.add("arm-hinge", "body", CREAM_D, box(tuple(hinge + V(0, 0.02, 0) - o * 0.03), (0.16, 0.08, 0.10), frame_at(a)))
    rails, rungs = [], []
    for s in (-1, 1):
        rails.append(rod(hinge + t * 0.05 * s, end + t * 0.05 * s + V(0, 0.03, 0), 0.010, 6))
    for k in range(1, 9):
        f = k / 9.0
        p = hinge + (end + V(0, 0.03, 0) - hinge) * f
        rungs.append(rod(p - t * 0.05, p + t * 0.05, 0.007, 5))
    st.add("arm-rails", "body", STEEL_L, merge(rails))
    st.add("arm-rungs", "body", STEEL, merge(rungs))
    st.add("arm-stamp", "body", STEEL_D, frustum(end + V(0, -0.01, 0), end + V(0, 0.04, 0), 0.075, 0.075, 18, caps=True))
    st.add("arm-stamp-face", "body", CREAM_L, frustum(end + V(0, 0.04, 0), end + V(0, 0.046, 0), 0.06, 0.06, 18, caps=True))
    st.add("arm-block", "body", CREAM, box(tuple(end + V(0, 0.065, 0) - o * 0.09), (0.09, 0.06, 0.12), frame_at(a)))  # its foot 5 mm into the stamp


def chart(st, a=12.0):
    """The colour chart on the ring, in the cameras' view: a cream board with a strip of grey, red and blue squares on a post."""
    o = out(a)
    base = az(a, 0.80, 0.153)
    st.add("chart-post", "body", STEEL, rod(base, base + V(0, 0.15, 0), 0.008, 6))  # into the board
    c = base + V(0, 0.19, 0)
    R = frame_at(a)
    st.add("chart-board", "body", CREAM_L, box(tuple(c), (0.16, 0.10, 0.008), R))
    t = V(-math.sin(math.radians(a)), 0, math.cos(math.radians(a)))
    for k, col in enumerate((BLACK, STEEL_D, RED, BLUE)):
        p = c + o * 0.006 + t * (-0.054 + 0.036 * k) + V(0, -0.02, 0)
        st.add("chart-square", "body", col, box(tuple(p), (0.03, 0.03, 0.008), R))  # 6 mm proud of the board: no face on its plane


def lens_cover(st, a=30.0, r=1.12):
    """A camera's lens cover lying on the ground where it fell (Venera 13 photographed its own; Venera 14's fell under the arm)."""
    p = az(a, r, 0.0)
    st.add("cover", "body", BLACK, frustum(p, p + V(0, 0.03, 0), 0.07, 0.055, 16, caps=True))
    st.add("cover-rim", "body", STEEL_D, V9.torus(p + V(0, 0.005, 0), V(0, 1, 0), 0.07, 0.007, 16, 4))


def fittings(st):
    """What stands on the ring beside the legs: the two ball sensors on arms, the probes along the flange, the cable and spring
    (venera.py's, without the Venera 9 replica's three lamps)."""
    for a in (10, 24):
        base = az(a, 0.76, 0.153)
        top = base + V(0, 0.15, 0) + out(a) * 0.05
        st.add("ball-arm", "body", STEEL_D, rod(base, top, 0.011, 6))
        st.add("ball", "body", CREAM_L, lib.sphere(top + V(0, 0.04, 0), 0.052, 5, 12))
    for a, ln in ((338, 0.30), (352, 0.26)):
        p = az(a, 0.76, 0.19)
        t = V(-math.sin(math.radians(a)), 0, math.cos(math.radians(a)))
        st.add("probe", "body", STEEL, frustum(p - t * ln / 2, p + t * ln / 2, 0.034, 0.034, 10, caps=True))
        st.add("probe-end", "body", BLACK, frustum(p + t * ln / 2, p + t * (ln / 2 + 0.012), 0.022, 0.022, 8, caps=True))
    st.add("cable", "body", CABLE, V9.tube([az(20, 0.55, 0.9), az(20, 0.62, 0.7), az(18, 0.72, 0.4), az(16, 0.78, 0.17)], 0.0075, 5))
    for a, sz in ((150, (0.14, 0.08, 0.10)), (200, (0.18, 0.10, 0.12)), (95, (0.12, 0.07, 0.10))):
        st.add("ring-box", "body", CREAM_D, box(tuple(az(a, 0.76, 0.140 + sz[1] / 2)), sz, frame_at(a)))  # sunk 13 mm into the ring


def unfight(st):
    """No coplanar faces (the 'No coplanar layers' rule, 21 Dec): two of venera.py's parts lie on another part's surface, so
    here they are drawn standing proud of it instead (venera-9.glb, built by venera.py, is left as it is):
      * the cream face of the drag plate, a disc laid on the plate's top: now a ring 6 mm proud, with its own edges;
      * the copper-brown ribs of the cylinder, whose outer faces lay against the spiral band: set 2.5 cm in, under it;
      * the plate's cream boxes, the legs' bolts, the cameras' glass and the gauge eyes' centres, which ended on a face of the
        part they stand on: each now reaches 5 mm or more into or past it."""
    # and the small parts that ended on a face of another: drawn again, each reaching 5 mm or more past that face
    eyes = [p for p in st.m.parts if p[0] == "eye-centre"]
    keep = [p for p in st.m.parts if p[0] not in ("disc-face", "cyl-ribs", "face-box", "leg-bolts", "cam-glass", "eye-centre")]
    st.m.parts = keep
    n40 = out(40)
    for e in eyes:
        p = np.asarray(e[3][0]).mean(axis=0) - n40 * 0.012
        st.add("eye-centre", "body", BLACK, frustum(p + n40 * 0.011, p + n40 * 0.018, 0.013, 0.013, 12, caps=True))
    for a in (172, 352):
        n = out(a)
        base = az(a, 0.93, V9.Y_DISC + 0.04)
        st.add("cam-glass", "body", BLACK, frustum(base + V(0, 0.07, 0) + n * 0.100, base + V(0, 0.07, 0) + n * 0.111, 0.026, 0.026, 12, caps=True))
    for a, r in ((60, 0.58), (238, 0.60), (300, 0.56)):
        st.add("face-box", "body", CREAM_D, box(tuple(az(a, r, V9.Y_DISC + 0.065)), (0.11, 0.07, 0.09), frame_at(a)))
    bolts = []
    for k in range(18):
        foot = az(20.0 * k + 10.0, 0.775, 0.156)
        bolts.append(frustum(foot + V(0, 0.020, 0), foot + V(0, 0.040, 0), 0.016, 0.014, 8, caps=True))
    st.add("leg-bolts", "body", BRASS, merge(bolts))
    y0, y1 = V9.Y_DISC + 0.040, V9.Y_DISC + 0.046
    st.add("disc-face", "body", CREAM_L, lib.lathe((0, 0, 0), (0, 1, 0), [(y0, 0.43), (y1, 0.43), (y1, 0.72), (y0, 0.72)], V9.SEG))  # (y, r) pairs
    parts = []
    for k in range(10):
        a = 36.0 * k + 8
        c = az(a, V9.R_CYL - 0.035, (V9.Y_CYL0 + V9.Y_CYL1) / 2)
        parts.append(box(tuple(c), (0.075, V9.Y_CYL1 - V9.Y_CYL0 - 0.05, 0.045), frame_at(a)))
    st.add("cyl-ribs", "body", V9.BROWN, merge(parts))


def strip_cameras(st):
    """VEGA landed at night with no cameras: take venera.py's two camera heads off the plate's rim."""
    st.m.parts = [p for p in st.m.parts if not p[0].startswith("cam-")]


def build(which):
    st = Stage(which)
    V9.build_ring(st)
    brackets = V9.build_shell(st)
    V9.build_legs(st, brackets)
    V9.build_neck(st)
    V9.build_disc(st)
    V9.build_cylinder(st)
    unfight(st)
    fittings(st)
    drill(st)
    if which == "venera-13":
        teeth(st)
        penetrometer(st)
        chart(st)
        lens_cover(st)
    else:
        strip_cameras(st)
    veh = Vehicle(which)
    veh.add(which, st, (0.0, 0.85, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] not in ("venera-13", "vega"):
        print("usage: python3 tools/venera-builder/venera13.py venera-13|vega <out.json>   (tools/venera-builder/build.sh writes the .glb)")
        sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 2)
    os.makedirs(os.path.dirname(sys.argv[2]) or ".", exist_ok=True)
    build(sys.argv[1]).export(sys.argv[2], limit=14)
