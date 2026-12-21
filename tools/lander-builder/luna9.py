"""lander-builder: the E-6 landing capsules (the 'automatic lunar station') of Luna 9 and Luna 13, as they stood on the Moon
(batch layers-4, 2026-12-21).

Two files, one tree of one NAMED PART each, on the part-aware builder of release 1.5.0 (tools/vostok-builder/vlib.py, on the
part library of tools/stage-builder). Metres, +Y up, the origin on the ground under the middle of the ball.

  luna-9   Luna 9 (February 1966): the ball, its four petals opened out onto the ground, the four long whip antennas and four short
           rod antennas sprung up, the single camera turret on top.
  luna-13  Luna 13 (December 1966, the E-6M): the same ball and petals under a quilted blanket, TWO camera turrets (stereo, one
           failed), and the two spring-loaded booms laid out on the ground, one with the penetrometer and one with the
           densitometer.

WHAT IS PUBLISHED AND WHAT IS OURS.
  * Published (Wikipedia, 'Luna 9', read 2026-12-21): 'The lander had a mass of 99 kilograms' and was 'a spheroid Automatic Lunar
    Station (ALS) capsule measuring 58 centimetres'; 'four petals that covered the top half of the spacecraft opened outward for
    increased stability'. ('Luna 13', read the same day): 113 kg; 'antennas were erected'; 'A pair of spring-loaded booms were also
    deployed. One of these booms carried a penetrometer ... The other boom carried a backscatter densitometer'; 'One of the two
    cameras (intended to return stereo images) failed'.
  * OURS, read off the photographs of the replicas in Kaluga, the Memorial Museum of Cosmonautics and the Cosmos Pavilion in
    Moscow against the cited 58 cm ball, to about fifteen per cent: the petals (0.50 m long, 0.40 m wide at the hinge), how far
    they open (the ball's middle 0.30 m above the ground), the long antennas (0.80 m) and the short ones (0.22 m), the turret
    (0.11 m across), the booms (1.3 m) and their heads. Luna 13's blanket and its two turrets are read off the photograph of the
    flight-type lander ('Luna13 lander vs', Commons).
  * NO LETTERING, flag or badge is drawn.

    python3 tools/lander-builder/luna9.py luna-9|luna-13 <out.json>   (tools/lander-builder/build.sh writes the .glb)
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "vostok-builder"))
from vlib import *  # noqa: F401,F403,E402
import lib  # noqa: E402

SILVER = "#C9CED4"       # the upper hemisphere's polished, dimpled skin
SILVER_D = "#9AA1A9"
STEEL_L = "#E1E4E7"
BLANKET = "#E6E3DA"      # the quilted white blanket of the lower hemisphere (all of Luna 13's ball)
BLANKET_D = "#C9C5B9"
PETAL = "#2B2D31"        # the petals' dark faces
PETAL_IN = "#6E737B"     # their ribbed backs
RIM = "#8C4A2D"          # the petals' red-brown edging, and the long antennas' brown
ROD = "#4A3027"          # the long whip antennas
BRASS = "#A6884C"        # the camera turret's band (Luna 13)
GLASS = "#1E2226"
CREAM = "#E9E4D3"

SEG = 48
R = 0.29                 # the ball: 58 cm (cited)
YC = 0.30                # its middle above the ground: OURS, so that the opened petals stand on the ground


def sweep(points, r, seg=4):
    """A round rod swept through a poly-line as one surface (rings at each point, no spheres at the corners)."""
    pts = [V(*p) for p in points]
    P, F = [], []
    for i, p in enumerate(pts):
        d = unit(pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)])
        u, v = lib.frame(d)
        for k in range(seg):
            t = 2 * math.pi * k / seg
            P.append(p + r * (math.cos(t) * u + math.sin(t) * v))
    for i in range(len(pts) - 1):
        for k in range(seg):
            a, b = i * seg + k, i * seg + (k + 1) % seg
            F += [[a, b, b + seg], [a, b + seg, a + seg]]
    return np.array(P), np.array(F, dtype=np.int64)


def at(a_deg, r, y):
    a = math.radians(a_deg)
    return V(r * math.cos(a), y, r * math.sin(a))


def out(a_deg):
    a = math.radians(a_deg)
    return V(math.cos(a), 0.0, math.sin(a))


def tang(a_deg):
    a = math.radians(a_deg)
    return V(-math.sin(a), 0.0, math.cos(a))


def ball(st, quilted_top):
    """The ball: a polished upper hemisphere (Luna 9) or a quilted one (Luna 13), a quilted lower hemisphere, a steel band round the middle."""
    up = [(YC + R * math.sin(math.radians(a)), R * math.cos(math.radians(a))) for a in range(0, 91, 6)]
    low = [(YC - R * math.sin(math.radians(a)), R * math.cos(math.radians(a))) for a in range(90, -1, -6)]
    # the quilt: alternating shades in a patchwork, as faces of the hemisphere itself
    st.add("ball-low", "body", BLANKET, lib.lathe((0, 0, 0), (0, 1, 0), [(y, r) for y, r in low], SEG))
    if quilted_top:
        st.add("ball-up", "body", BLANKET, lib.lathe((0, 0, 0), (0, 1, 0), [(y, r) for y, r in up], SEG))
    else:
        st.add("ball-up", "body", SILVER, lib.lathe((0, 0, 0), (0, 1, 0), [(y, r) for y, r in up], SEG))
    # quilting seams on the blanket: raised thin ribs in a grid
    parts = []
    lats = (-70, -50, -30, -12) + ((12, 30, 50, 70) if quilted_top else ())
    for la in lats:
        y = YC + R * math.sin(math.radians(la))
        rr = R * math.cos(math.radians(la)) + 0.002
        parts.append(sweep([at(a, rr, y) for a in range(0, 361, 10)], 0.004, 3))
    for k in range(16):
        a = 22.5 * k + 5
        lo, hi = (-84, 84) if quilted_top else (-84, -4)
        pts = [at(a, (R + 0.003) * math.cos(math.radians(la)), YC + (R + 0.003) * math.sin(math.radians(la))) for la in range(lo, hi + 1, 12)]
        parts.append(sweep(pts, 0.004, 3))
    st.add("quilt-seams", "body", BLANKET_D, merge(parts))
    # the equator: a steel flange band and a narrower dark gap above it
    st.add("band", "body", STEEL_L, frustum((0, YC - 0.03, 0), (0, YC + 0.012, 0), R + 0.012, R + 0.012, SEG, caps=True))
    st.add("band-lip", "body", SILVER_D, frustum((0, YC + 0.012, 0), (0, YC + 0.02, 0), R + 0.006, R + 0.002, SEG, caps=False))
    # the dimples of the polished skin (Luna 9): small shallow lenses in rings over the upper hemisphere
    if not quilted_top:
        parts = []
        for la, n in ((22, 22), (40, 18), (58, 12)):
            for k in range(n):
                a = 360.0 * k / n + la
                c = at(a, R * math.cos(math.radians(la)), YC + R * math.sin(math.radians(la)))
                nrm = unit(c - V(0, YC, 0))
                parts.append(frustum(c - nrm * 0.004, c + nrm * 0.002, 0.016, 0.012, 8, caps=True))
        st.add("dimples", "body", SILVER_D, merge(parts))


def turret(st, c):
    """A camera turret: a steel collar plate, a drum with a dark window band round its head, a cap."""
    st.add("turret-plate", "body", STEEL_L, frustum(c - V(0, 0.01, 0), c + V(0, 0.008, 0), 0.085, 0.08, 24, caps=True))
    st.add("turret-drum", "body", SILVER_D, frustum(c, c + V(0, 0.07, 0), 0.052, 0.052, 20, caps=False))
    st.add("turret-band", "body", BRASS, frustum(c + V(0, 0.07, 0), c + V(0, 0.095, 0), 0.054, 0.054, 20, caps=False))
    st.add("turret-window", "body", GLASS, frustum(c + V(0, 0.095, 0), c + V(0, 0.12, 0), 0.05, 0.05, 20, caps=False))
    st.add("turret-cap", "body", CREAM, frustum(c + V(0, 0.12, 0), c + V(0, 0.145, 0), 0.056, 0.05, 20, caps=True))


def petal_mesh(a_deg, open_deg):
    """One petal: a curved shield (part of a sphere a little larger than the ball), hinged at the equator at azimuth a, turned
    `open_deg` outward from closed (0 = lying on the upper hemisphere). Returns (face, back, rim) meshes."""
    Rp = R + 0.02
    nu, nv = 8, 9
    hinge = at(a_deg, Rp, YC)
    axis = tang(a_deg)
    Rm = lib.rot_axis(axis, -open_deg) if hasattr(lib, "rot_axis") else _rot_axis(axis, -open_deg)
    face, back = [], []

    def pt(u, v, rr):
        # u across (-1..1), v from the hinge (0) to the tip (1); the closed petal covers 80 degrees of azimuth and 88 of latitude
        lat = 88.0 * v
        w = 1.0 - 0.55 * v ** 2              # the shield narrows to a rounded point
        az_ = a_deg + 40.0 * u * w
        p = at(az_, rr * math.cos(math.radians(lat)), YC + rr * math.sin(math.radians(lat)))
        return Rm @ (p - hinge) + hinge

    P1 = np.array([pt(-1 + 2 * i / nu, j / nv, Rp) for j in range(nv + 1) for i in range(nu + 1)])
    P2 = np.array([pt(-1 + 2 * i / nu, j / nv, Rp + 0.012) for j in range(nv + 1) for i in range(nu + 1)])
    F = []
    for j in range(nv):
        for i in range(nu):
            a0 = j * (nu + 1) + i
            F += [[a0, a0 + nu + 1, a0 + 1], [a0 + 1, a0 + nu + 1, a0 + nu + 2]]
    F = np.array(F, dtype=np.int64)
    inner = (P1, F)                  # the concave side, which looks up once the petal is open
    outer = (P2, F[:, ::-1])
    # the edging: a strip round the three free sides
    edge = [(i, 0) for i in range(nu + 1)][::-1][:1] + [(0, j) for j in range(nv + 1)] + [(i, nv) for i in range(1, nu + 1)] + [(nu, j) for j in range(nv - 1, -1, -1)]
    ring_pts = [((P1[j * (nu + 1) + i] + P2[j * (nu + 1) + i]) / 2) for i, j in edge]
    rim = sweep(ring_pts, 0.011, 5)
    return inner, outer, rim, hinge


def _rot_axis(axis, deg):
    a = math.radians(deg)
    x, y, z = unit(axis)
    c, s = math.cos(a), math.sin(a)
    return np.array([[c + x * x * (1 - c), x * y * (1 - c) - z * s, x * z * (1 - c) + y * s],
                     [y * x * (1 - c) + z * s, c + y * y * (1 - c), y * z * (1 - c) - x * s],
                     [z * x * (1 - c) - y * s, z * y * (1 - c) + x * s, c + z * z * (1 - c)]])


def petals(st, face_col, back_col):
    """The four petals, opened out until their tips rest on the ground (OURS: 128 degrees from closed)."""
    faces, backs, rims, hinges = [], [], [], []
    for k in range(4):
        a = 90.0 * k
        inner, outer, rim, hinge = petal_mesh(a, 128.0)
        faces.append(inner)
        backs.append(outer)
        rims.append(rim)
        # the hinge: a block on the band with two springs
        hinges.append(box(tuple(hinge - out(a) * 0.012 + V(0, -0.012, 0)), (0.12, 0.04, 0.04), _frame(a)))
        for s in (-1, 1):
            p = hinge + tang(a) * 0.08 * s - out(a) * 0.02
            hinges.append(frustum(p - tang(a) * 0.025, p + tang(a) * 0.025, 0.012, 0.012, 8, caps=True))
        # the ribs on the petal's face: a spine and a cross-rib
    st.add("petal-face", "body", face_col, merge(faces))
    st.add("petal-back", "body", back_col, merge(backs))
    st.add("petal-rim", "body", RIM, merge(rims))
    st.add("petal-hinges", "body", SILVER_D, merge(hinges))


def _frame(a):
    return np.column_stack([tang(a), V(0, 1, 0), out(a)])


def antennas(st):
    """Four long whip antennas sprung up and out from mounts just above the band between the petals, and four short rod antennas
    beside them (the replicas' brown whips and white rods)."""
    whips, mounts, rods, tips = [], [], [], []
    for k in range(4):
        a = 90.0 * k + 45.0
        base = at(a, R * math.cos(math.radians(25)) + 0.01, YC + R * math.sin(math.radians(25)))
        d = unit(out(a) * math.sin(math.radians(26)) + V(0, math.cos(math.radians(26)), 0))
        whips.append(frustum(base + d * 0.06, base + d * 0.80, 0.011, 0.008, 6, caps=True))
        mounts.append(box(tuple(base), (0.05, 0.06, 0.04), _frame(a)))
        mounts.append(frustum(base, base + d * 0.07, 0.016, 0.014, 8, caps=True))
        # the short rod: upright, a little round the ball
        b2 = at(a + 18.0, R * math.cos(math.radians(30)) + 0.006, YC + R * math.sin(math.radians(30)))
        d2 = unit(out(a + 18.0) * 0.12 + V(0, 1, 0))
        rods.append(frustum(b2, b2 + d2 * 0.22, 0.008, 0.008, 6, caps=True))
        tips.append(box(tuple(b2 + d2 * 0.20), (0.03, 0.05, 0.012), _frame(a + 18.0)))
    st.add("whips", "body", ROD, merge(whips))
    st.add("whip-mounts", "body", STEEL_L, merge(mounts))
    st.add("rods", "body", STEEL_L, merge(rods))
    st.add("rod-tips", "body", RIM, merge(tips))


def knobs(st):
    """The small sensor heads and window ports on the upper hemisphere."""
    parts, ports = [], []
    for a, la in ((20, 48), (110, 55), (200, 42), (290, 52), (155, 30), (335, 30)):
        c = at(a, R * math.cos(math.radians(la)), YC + R * math.sin(math.radians(la)))
        n = unit(c - V(0, YC, 0))
        parts.append(frustum(c, c + n * 0.02, 0.014, 0.012, 8, caps=True))
    for a, la in ((65, 38), (245, 35)):
        c = at(a, R * math.cos(math.radians(la)), YC + R * math.sin(math.radians(la)))
        n = unit(c - V(0, YC, 0))
        ports.append(frustum(c - n * 0.004, c + n * 0.006, 0.02, 0.02, 10, caps=True))
    st.add("knobs", "body", RIM, merge(parts))
    st.add("ports", "body", GLASS, merge(ports))


def boom(st, a, head):
    """A spring-loaded boom laid out from the band onto the ground: a hinged tube and its instrument head."""
    base = at(a, R + 0.02, YC - 0.01)
    end = at(a, R + 1.30, 0.05)
    st.add("boom", "body", STEEL_L, rod(base, end, 0.012, 6))
    st.add("boom-hinge", "body", SILVER_D, box(tuple(base), (0.07, 0.05, 0.05), _frame(a)))
    # a brace halfway
    mid = base + (end - base) * 0.5
    st.add("boom-brace", "body", SILVER_D, frustum(mid - unit(end - base) * 0.03, mid + unit(end - base) * 0.03, 0.018, 0.018, 8, caps=True))
    if head == "penetrometer":
        # a small cylinder with the cone pointing down into the ground, and its charge housing
        st.add("pen-body", "body", SILVER, frustum(end + V(0, -0.01, 0), end + V(0, 0.09, 0), 0.035, 0.035, 14, caps=True))
        st.add("pen-cone", "body", SILVER_D, frustum(end + V(0, -0.01, 0), end + V(0, -0.05, 0), 0.02, 0.004, 10, caps=True))
        st.add("pen-cap", "body", RIM, frustum(end + V(0, 0.09, 0), end + V(0, 0.11, 0), 0.03, 0.02, 14, caps=True))
    else:
        # the densitometer: a flat box with its source and counter tubes
        st.add("dens-box", "body", CREAM, box(tuple(end + V(0, 0.04, 0)), (0.18, 0.08, 0.10), _frame(a)))
        for s in (-1, 1):
            p = end + V(0, 0.09, 0) + tang(a) * 0.05 * s
            st.add("dens-tube", "body", SILVER_D, frustum(p - out(a) * 0.05, p + out(a) * 0.05, 0.015, 0.015, 8, caps=True))


def build(which):
    st = Stage(which)
    l13 = which == "luna-13"
    ball(st, quilted_top=l13)
    if l13:
        for dx in (-0.075, 0.075):
            turret(st, V(dx, YC + R * math.cos(math.asin(min(0.99, abs(dx) / R))) - 0.01, 0.0))
    else:
        turret(st, V(0, YC + R - 0.006, 0))
    petals(st, PETAL, PETAL_IN)
    antennas(st)
    knobs(st)
    if l13:
        boom(st, 0.0 + 45.0 + 90.0 + 25.0, "penetrometer")
        boom(st, 45.0 + 270.0 + 25.0, "densitometer")
    veh = Vehicle(which)
    veh.add(which, st, (0.0, YC, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] not in ("luna-9", "luna-13"):
        print("usage: python3 tools/lander-builder/luna9.py luna-9|luna-13 <out.json>   (tools/lander-builder/build.sh writes the .glb)")
        sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 2)
    os.makedirs(os.path.dirname(sys.argv[2]) or ".", exist_ok=True)
    build(sys.argv[1]).export(sys.argv[2], limit=14)
