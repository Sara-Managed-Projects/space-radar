"""Falcon 9 Block 5 and Falcon Heavy as they stand at liftoff, for the launch layer (internal #409 item 1): one file each,
built to the height of its row in registry/rockets.yaml, +Y up the vehicle, the engine exits on y = 0.

  python3 falcon.py <outdir>      writes falcon9-launch.json and falcon-heavy-launch.json (vlib.Vehicle.export);
                                  tools/launch-builder/build.sh turns them into site/models/*.glb

WHY NOT THE MOMENT'S FILES. falcon9-stage1.glb and falcon9-upper.glb (tools/falcon9-builder/falcon9.py) are the Full Thrust
of December 2015: a white interstage, aluminium grid fins, a 4.4 m interstage, and a second stage with its whole Merlin
Vacuum that the interstage hides at liftoff. What flies now is Block 5 (every Falcon 9 since May 2018), so this file keeps
that build's measured tanks, octaweb and engines and changes what Block 5 changed, and draws only what can be seen from
outside: the second stage is its white barrel between the interstage and the fairing, not 16 000 triangles of hidden
engine.

WHAT IS PUBLISHED (rockets.yaml `falcon-9`, SpaceX Falcon User's Guide rev. 8 and Wikipedia): 70.0 m, 3.66 m, the
fairing 5.2 m across and 13.2 m long, the first stage 41.2 m, nine Merlin 1D as eight round one ('octaweb'), four
landing legs and four grid fins; Block 5's 'black thermal protection layer on the landing legs, raceway, and
interstage'; Falcon Heavy 12.2 m across its three cores, side boosters with a nose cone in place of the interstage.

OURS, read off public photographs (looked at only; none is traced, copied or shipped): the 6.5 m interstage and the
9.2 m of second stage between it and the fairing (the CC0 SpaceX photographs of Bangabandhu-1 and Demo-2 on
Wikimedia Commons, scaled by the published 70 m), the titanium fin's diamond lattice and chevron top (the CC0 SpaceX
photograph 'Second-generation titanium grid fins, Iridium-2'), the 9 m legs, the Falcon Heavy nose cones and the
attach struts (NASA's Psyche liftoff photograph and the CC0 SpaceX Falcon Heavy Demo photographs). No lettering, flag
or soot is drawn: decals change from flight to flight, and the rockets.yaml row says so.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
sys.path.insert(0, os.path.join(HERE, "..", "vostok-builder"))
from vlib import Vehicle  # noqa: E402
import lib  # noqa: E402
from lib import V, box, frustum, rod, merge  # noqa: E402
from stagelib import Stage, shade  # noqa: E402

R = 1.83                      # 3.66 m
WHITE = "#EEF0F1"
WELD = "#CDD0D3"
CARBON = "#1E2023"            # the bare carbon composite: interstage, legs, raceway cover
CARBON_HI = "#2C2F33"
TITANIUM = "#73767B"          # the cast titanium grid fins, unpainted
TI_DARK = "#4E5156"
METAL = "#8A8F96"
OCTA = "#2A2C30"
BELL = "#8D9299"

Y_TANK0, Y_LOX, Y_TOP = 3.4, 17.6, 41.2      # the first stage as tools/falcon9-builder measured it
Y_INTER = 47.7                                # Block 5: 6.5 m of black interstage (photographs, see above)
Y_S2_TOP = 56.8                               # the second stage's white barrel up to the fairing's base
FAIRING_LEN = 13.2
TOTAL = 70.0


def ring_xz(r, deg):
    a = math.radians(deg)
    return r * math.cos(a), r * math.sin(a)


def frame_at(deg):
    """Radial, tangent and up at azimuth `deg`, and the rotation that takes a box's x/y/z to tangent/up/radial."""
    a = math.radians(deg)
    rh = V(math.cos(a), 0, math.sin(a))
    th = V(-math.sin(a), 0, math.cos(a))
    up = V(0, 1, 0)
    return rh, th, up, np.column_stack([th, up, rh])


def engines(s, seg):
    """The octaweb under its black heat shield and nine Merlin 1D bells (eight round one), from the Moment's build."""
    s.barrel("skirt", 0.9, Y_TANK0, R, OCTA, seg=seg, welds=1, weld_col="#1A1B1E")
    s.plate_disc("octaweb-plate", 1.0, R - 0.06, "#3A3D42", up=False, seg=seg)
    s.ring("skirt-lip", 0.9, R, 0.08, "#4A4D52", lift=0.02, seg=seg)
    spots = [(0.0, 0.0)] + [ring_xz(1.05, 45 * k + 22.5) for k in range(8)]
    bseg = max(16, seg // 2 - 4)
    for k, (x, z) in enumerate(spots):
        s.bell("merlin-%d" % k, 1.5, 0.12, 0.46, 1.5, BELL, x=x, z=z, seg=bseg, n=10, p=1.8, ribs=2, inner_col="#3A3C41")
        s.body("merlin-head", "#5E6268", frustum((x, 1.5, z), (x, 1.95, z), 0.20, 0.17, 12))


def tanks(s, seg, raceway_at=100.0, top=Y_TOP):
    """The white RP-1 and LOX tanks, welded in rings, with Block 5's black-covered raceway and a lighter LOX line."""
    s.barrel("rp1", Y_TANK0, Y_LOX, R, WHITE, seg=seg, welds=4, weld_col=WELD, panels=4, tint=0.012, weld_w=0.05)
    s.ring("common-dome", Y_LOX, R, 0.08, "#D3D6D9", lift=0.02, seg=seg)
    s.barrel("lox", Y_LOX, top, R, WHITE, seg=seg, welds=8, weld_col=WELD, panels=8, tint=0.012, weld_w=0.05)
    h = top - Y_TANK0 - 0.6
    s.pad("raceway", Y_TANK0 + 0.3 + h / 2, raceway_at, R, (0.30, h, 0.12), CARBON)
    for k in range(int(h // 2.1)):
        s.pad("raceway-bracket", Y_TANK0 + 1.2 + k * 2.1, raceway_at, R, (0.38, 0.1, 0.14), "#3B3E43")
    s.pad("lox-line", Y_TANK0 + 0.3 + h / 2, raceway_at + 180, R, (0.14, h, 0.06), "#D6D9DC")


def leg_hinges(s):
    for k in range(4):
        a = 45 + 90 * k
        x, z = ring_xz(R + 0.06, a)
        s.body("leg-hinge", METAL, box(V(x, 1.6, z), (0.32, 0.3, 0.3), lib.rot("y", -a)))


LEG_HINGE_Y, LEG_LEN = 1.0, 10.0


def leg(k, a0=45.0):
    """A Block 5 landing leg, stowed: a black carbon A-frame folded up the side from its hinge at the skirt, the
    telescoping piston behind it, the foot at the top (it swings down and out to land). 9 m (photographs)."""
    a = a0 + 90 * k
    rh, th, up, Rm = frame_at(a)
    hinge = rh * (R + 0.04) + up * LEG_HINGE_Y
    top = hinge + up * LEG_LEN
    s = Stage("leg-%s" % "abcd"[k])
    # the leg is a tapering carbon trough lying on the tank: 1.4 m wide at the hinge, 0.5 m at the foot
    def outline(w0, w1, off):
        return [hinge + rh * off - th * w0 / 2, hinge + rh * off + th * w0 / 2,
                top + rh * off + th * w1 / 2 - up * 0.1, top + rh * off - th * w1 / 2 - up * 0.1]
    s.body("leg-skin", CARBON, lib.plate(outline(1.4, 0.5, 0.2), 0.1, rh))
    for sgn in (-1, 1):
        a0 = hinge + th * sgn * 0.66 + rh * 0.08
        a1 = top + th * sgn * 0.22 + rh * 0.08 - up * 0.1
        s.body("leg-wall", CARBON_HI, rod(a0, a1, 0.08, 6))
    s.body("leg-centre-rib", CARBON_HI, rod(hinge + rh * 0.27 + up * 0.4, top + rh * 0.27 - up * 0.5, 0.05, 4))
    s.body("leg-hinge-fitting", METAL, box(hinge + rh * 0.05, (0.9, 0.42, 0.38), Rm))
    s.body("leg-foot", "#3E4146", box(top + rh * 0.26 - up * 0.2, (0.56, 0.24, 0.24), Rm))
    s.body("leg-piston", METAL, rod(hinge + rh * 0.08 + up * 1.8, hinge + rh * 0.08 + up * (LEG_LEN - 1.2), 0.07, 8))
    return s


def fin(k, y, a0=0.0):
    """A Block 5 grid fin, stowed against the interstage: one cast titanium piece, a diamond lattice in a frame about
    1.25 m wide and 1.6 m tall with a chevron top, its hinge fitting above it (the Iridium-2 photograph)."""
    a = a0 + 90 * k
    rh, th, up, Rm = frame_at(a)
    c = rh * (R + 0.24) + up * y
    s = Stage("fin-%s" % "abcd"[k])
    W, H, D = 1.25, 1.25, 0.26
    # frame: two sides, a bottom bar and the chevron's two slanted bars
    for dt in (-W / 2, W / 2):
        s.body("fin-frame", TI_DARK, box(c + th * dt, (0.07, H, D), Rm))
    s.body("fin-frame", TI_DARK, box(c - up * H / 2, (W + 0.07, 0.07, D), Rm))
    apex = c + up * (H / 2 + 0.42)
    for dt in (-W / 2, W / 2):
        p0 = c + th * dt + up * H / 2
        s.body("fin-chevron", TI_DARK, rod(p0, apex, 0.05, 6))
    # the diamond lattice: bars at +-45 degrees, clipped to the frame
    bars = []
    for i in range(-5, 6):
        off = i * 0.25
        for sgn in (-1, 1):
            # a line t = sgn * (u - off) in the frame's (t, u) plane, u from -H/2 to H/2 + chevron
            pts = []
            for u in np.linspace(-H / 2, H / 2, 2):
                t = sgn * (u - off)
                pts.append((t, u))
            (t0, u0), (t1, u1) = pts
            # clip to |t| <= W/2
            if max(t0, t1) < -W / 2 or min(t0, t1) > W / 2:
                continue
            def clip(ta, ua, tb, ub):
                if abs(ta) <= W / 2:
                    return ta, ua
                tt = math.copysign(W / 2, ta)
                f = (tt - ta) / (tb - ta)
                return tt, ua + f * (ub - ua)
            ta, ua = clip(t0, u0, t1, u1)
            tb, ub = clip(t1, u1, t0, u0)
            if math.hypot(tb - ta, ub - ua) < 0.1:
                continue
            bars.append(rod(c + th * ta + up * ua, c + th * tb + up * ub, 0.022, 4))
    s.body("fin-lattice", TITANIUM, merge(bars))
    s.body("fin-web", shade(TITANIUM, 0.55), box(c - rh * 0.06, (W - 0.05, H - 0.05, 0.02), Rm))
    s.body("fin-hinge", METAL, box(apex + up * 0.18 - rh * 0.1, (0.34, 0.42, 0.32), Rm))
    s.body("fin-actuator-cover", TI_DARK, box(c - up * (H / 2 + 0.15) - rh * 0.1, (0.28, 0.22, 0.24), Rm))
    return s


def interstage(s, seg, y0=Y_TOP, y1=Y_INTER, col=CARBON):
    s.barrel("interstage", y0, y1, R, col, seg=seg, welds=2, weld_col=shade(col, 0.75))
    s.ring("sep-ring-lo", y0, R, 0.1, "#3A3D42", lift=0.03, seg=seg)
    s.ring("sep-ring-hi", y1, R, 0.1, "#4A4D53", lift=0.03, seg=seg)
    for k in range(12):
        s.pad("inter-panel", y1 - 2.4, 30 * k + 15, R, (0.7, 1.3, 0.05), CARBON_HI if col == CARBON else shade(col, 0.93))
    for k in range(4):
        x, z = ring_xz(R + 0.05, 90 * k + 45)
        s.body("pusher-fairing", "#33363A", box(V(x, y1 - 0.6, z), (0.3, 0.6, 0.3), lib.rot("y", -(90 * k + 45))))


def second_stage(s, seg, y0, y1):
    """What shows of the second stage at liftoff: its white barrel from the interstage to the fairing's base."""
    s.barrel("s2-tank", y0, y1, R, WHITE, seg=seg, welds=3, weld_col=WELD, panels=3, tint=0.01, weld_w=0.05)
    s.pad("s2-raceway", (y0 + y1) / 2, 95, R, (0.22, y1 - y0 - 0.4, 0.07), "#DADDE0")
    s.pad("s2-conduit", (y0 + y1) / 2, 275, R, (0.10, y1 - y0 - 0.4, 0.05), "#D4D7DA")
    for a in (20, 200):
        s.thruster_pod("gn2", y1 - 1.0, a, R, "#2C2D31", "#101114", n=2, size=(0.34, 0.2, 0.12))


def fairing(s, base, seg, length=FAIRING_LEN, dia=5.2):
    """The fairing: 5.2 m across and 13.2 m long, white, the boat-tail flare down to the stage's 3.66 m, a tangent ogive to a
    small round nose, and the seam where the two halves meet (vertical, both sides) and the ring at its base."""
    rf = dia / 2
    # SpaceX's payload-envelope drawing (Falcon User's Guide): 6.68 m of cylinder and 4.82 m of ogive (radius 6.82 m inside)
    # over the boat-tail; the outer skin is drawn as a tangent ogive of radius 7.0 m to a blunt 1.5 m round nose.
    cyl, rho, d_end, r_end, cap_h = 6.68, 7.0, 4.74, 0.75, 0.2
    flare = length - cyl - d_end - cap_h
    pts = [(0.0, R + 0.02), (0.3, R + 0.06), (flare, rf), (flare + cyl, rf)]
    for i in range(1, 15):
        d = d_end * i / 14
        pts.append((flare + cyl + d, math.sqrt(rho * rho - d * d) + rf - rho))
    rc = (r_end ** 2 + cap_h ** 2) / (2 * cap_h)
    th0 = math.asin(r_end / rc)
    for i in range(1, 5):
        t = th0 * (1 - i / 4)
        pts.append((length - rc + rc * math.cos(t), rc * math.sin(t) + (1e-3 if i == 4 else 0.0)))
    s.add("fairing-skin", "body", "#F3F4F4", lib.lathe((0, base, 0), (0, 1, 0), pts, seg))
    # the seam: a thin dark line down both sides of the split plane, following the profile
    for side in (0, 180):
        strip = []
        a = math.radians(side + 90)
        nrm = V(math.cos(a), 0, math.sin(a))
        for (ya, ra), (yb, rb) in zip(pts[:-1], pts[1:]):
            pa = nrm * (ra + 0.012) + V(0, base + ya, 0)
            pb = nrm * (rb + 0.012) + V(0, base + yb, 0)
            strip.append(rod(pa, pb, 0.022, 4))
        s.body("fairing-seam", "#9EA2A7", merge(strip))
    s.ring("fairing-base-ring", base + 0.15, R + 0.02, 0.12, "#C9CCD0", lift=0.03, seg=seg)
    s.ring("fairing-shoulder", base + flare, rf, 0.06, "#E1E3E5", lift=0.012, seg=seg)


def core(name, seg, with_top=True, fins_y=None, inter_col=CARBON):
    """A Block 5 first stage (and, on a core, its second stage and fairing) as one tree of parts."""
    veh_parts = []
    b = Stage(name)
    engines(b, seg)
    tanks(b, seg)
    leg_hinges(b)
    interstage(b, seg, col=inter_col)
    veh_parts.append(("booster", b, (0.0, 20.0, 0.0)))
    for k in range(4):
        veh_parts.append(("leg-%s" % "abcd"[k], leg(k), (0.0, 6.0, 0.0)))
    fy = fins_y if fins_y is not None else Y_INTER - 1.5
    for k in range(4):
        veh_parts.append(("fin-%s" % "abcd"[k], fin(k, fy), (0.0, fy, 0.0)))
    if with_top:
        s2 = Stage("stage2")
        second_stage(s2, seg, Y_INTER, Y_S2_TOP)
        veh_parts.append(("stage2", s2, (0.0, (Y_INTER + Y_S2_TOP) / 2, 0.0)))
        f = Stage("fairing")
        fairing(f, Y_S2_TOP, seg)
        veh_parts.append(("fairing", f, (0.0, Y_S2_TOP + 5.0, 0.0)))
    return veh_parts


def build_falcon9(seg=64):
    veh = Vehicle("falcon9-launch")
    for name, st, o in core("falcon9-booster", seg):
        veh.add(name, st, o)
    return veh


# ---------------------------------------------------------------------------------------------------- Falcon Heavy
SIDE_X = 4.27                 # (12.2 m - 3.66 m) / 2: the published span across the three cores
NOSE_LEN = 4.4                # the side booster's blunt nose cone, straight on the tank (Psyche and Demo photographs: about
                              # 1.2 diameters long, its tip 1.7 m short of the centre core's interstage top)


def side_booster(sgn, seg):
    """A Falcon Heavy side booster: a Falcon 9 first stage whose interstage is replaced by an aerodynamic nose cone
    (white composite), its grid fins under the cone, its legs and engines as on Falcon 9, a thrust beam to the core."""
    st = Stage("side-%s" % ("plus" if sgn > 0 else "minus"))
    engines(st, seg)
    tanks(st, seg, raceway_at=90 + 90 * sgn)
    leg_hinges(st)
    # the nose cone sits on the tank's forward ring: a blunt white composite bullet
    st.ring("nose-ring", Y_TOP + 0.05, R, 0.12, "#B9BDC2", lift=0.03, seg=seg)
    pts = []
    n = 14
    for i in range(n + 1):
        u = i / n
        pts.append((NOSE_LEN * u, R * max(0.0, 1 - u ** 2.3) ** 0.5 + (1e-3 if i == n else 0.0)))
    st.add("nose-cone", "body", "#F1F2F3", lib.lathe((0, Y_TOP + 0.1, 0), (0, 1, 0), pts, seg))
    for k in range(6):
        st.pad("nose-vent", Y_TOP + 0.6, 60 * k + 30, R - 0.06, (0.22, 0.3, 0.06), "#9CA0A5")
    return st


def struts(sgn, seg):
    """The attach hardware between a side booster and the core: the forward thrust beam at the top of the core's first
    stage and the aft struts above the engine skirt (Falcon Heavy photographs)."""
    s = Stage("attach-%s" % ("plus" if sgn > 0 else "minus"))
    xc = sgn * (SIDE_X - R)       # the side booster's skin facing the core
    xk = sgn * R                  # the core's skin
    for y in (Y_TOP - 0.9,):
        s.body("fwd-beam", "#3B3E43", box(V((xc + xk) / 2, y, 0), (abs(xc - xk) + 0.2, 0.55, 0.9)))
        s.body("fwd-fitting", METAL, box(V(xk + sgn * 0.08, y, 0), (0.2, 0.9, 1.2)))
        s.body("fwd-fitting", METAL, box(V(xc - sgn * 0.08, y, 0), (0.2, 0.9, 1.2)))
    for dz in (-0.7, 0.7):
        s.body("aft-strut", "#55595F", rod(V(xk, 5.6, dz), V(xc, 4.6, dz * 1.4), 0.09, 8))
        s.body("aft-strut", "#55595F", rod(V(xk, 4.2, dz), V(xc, 5.4, dz * 1.4), 0.09, 8))
    return s


def build_falcon_heavy(seg=40):
    veh = Vehicle("falcon-heavy-launch")
    # the centre core's interstage is white in every Falcon Heavy photograph read (Demo 2018, Psyche 2023)
    for name, st, o in core("fh-core", seg, inter_col="#E9EBED"):
        veh.add("core-" + name if name not in ("stage2", "fairing") else name, st, o)
    for sgn in (1, -1):
        tag = "plus" if sgn > 0 else "minus"
        sb = side_booster(sgn, seg)
        sb.m.transform(t=(sgn * SIDE_X, 0, 0))
        veh.add("side-%s" % tag, sb, (sgn * SIDE_X, 20.0, 0.0))
        for k in range(4):
            lg = leg(k)
            lg.m.transform(t=(sgn * SIDE_X, 0, 0))
            veh.add("side-%s-leg-%s" % (tag, "abcd"[k]), lg, (sgn * SIDE_X, 6.0, 0.0))
        fy = Y_TOP + 0.75
        for k in range(4):
            f = fin(k, fy)
            f.m.transform(t=(sgn * SIDE_X, 0, 0))
            veh.add("side-%s-fin-%s" % (tag, "abcd"[k]), f, (sgn * SIDE_X, fy, 0.0))
        veh.add("attach-%s" % tag, struts(sgn, seg), (sgn * SIDE_X / 2, 20.0, 0.0))
    return veh


def check_height(veh, want):
    lo, hi = veh.whole().bounds()
    h = hi[1] - lo[1]
    print("  %s: %.2f m tall (row %.2f), %.2f m across" % (veh.name, h, want, max(hi[0] - lo[0], hi[2] - lo[2])))
    assert abs(h - want) < 0.35, (veh.name, h, want)


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "out")
    os.makedirs(out, exist_ok=True)
    which = sys.argv[2:] or ["falcon9", "falcon-heavy"]
    if "falcon9" in which:
        v = build_falcon9()
        check_height(v, TOTAL)
        v.export(os.path.join(out, "falcon9-launch.json"))
    if "falcon-heavy" in which:
        v = build_falcon_heavy()
        check_height(v, TOTAL)
        v.export(os.path.join(out, "falcon-heavy-launch.json"))
