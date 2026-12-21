"""Ariane 6 as it stands at liftoff, for the launch layer (internal #409): Ariane 62 (two P120C boosters) and Ariane 64 (four),
one builder, two files, each built to the 63.0 m of its row in registry/rockets.yaml, +Y up the vehicle, the main engine's exit
on y = 0.

  python3 ariane6.py <outdir> [ariane-62|ariane-64|ariane-62-block-2|ariane-64-block-2]   writes <variant>-launch.json
                                                      (vlib.Vehicle.export); write-glb-parts.mjs turns each into a .glb

PUBLISHED (rockets.yaml `ariane-62`/`ariane-64`, ESA's Ariane 6 overview, Wikipedia "Ariane 6" and "P120", read 2026-12-21):
63 m tall, a 5.4 m core and upper stage, one Vulcain 2.1 on the core and one Vinci on the upper stage, two or four P120C
solid boosters 3.4 m across whose motor is 13.5 m long, the 5.4 m fairing (14 m or 20 m by flight; the 63 m is the long one).
White is functional (ArianeGroup, as the row cites it).

OURS, read off a side-view drawing of A62 and A64 on Wikimedia Commons ("Ariane 62 and 64.svg", CC BY 3.0, looked at only)
scaled by the published 63 m, and off ESA's photographs ("Ariane 6 on pad", "Ariane 6 ESA-CC", "Ariane 6 with P160C Boosters",
CC BY-SA 3.0 IGO, looked at only): every station below -- where the core's bands are, the fairing's 20.5 m (ogive 9.3 m), the
boosters' overall 22.6 m with a 7.6 m oblique nose whose point leans to the core, their 4.8 m from the core's axis, the dark
band at the top of each booster's case, the attach struts, the visible length and width of the Vulcain 2.1 and P120C nozzles.
BLOCK 2 (internal #409, third batch): the P160C is 1 m longer than the P120C (Wikipedia "Ariane 6", read 2026-12-21, citing
Arianespace); the vehicle's 63 m is the fairing's, so it does not change. Where the extra metre goes is ours (see booster()).
No logo, flag or lettering is drawn: those are decals.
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

TOTAL = 63.0
RC = 2.7                 # the 5.4 m core, upper stage and fairing
RB = 1.7                 # the 3.4 m P120C
B_DIST = 4.8             # booster axis from the core axis (ours, off the drawing)
B_TIP = 23.1             # the booster nose's point (ours)
B_CASE_TOP = 15.5        # the top of the booster's cylinder, where the nose starts (ours)
B_CASE_BOT = 1.54
Y_SKIRT = 1.69           # the core's aft skirt, the Vulcain's exit below it
Y_FAIRING = 42.5         # the fairing's base (ours)
Y_OGIVE = 53.7           # where the fairing's cylinder turns into its ogive (ours)

WHITE = "#EEF0F1"
GREYW = "#D9DCDF"        # the insulated tank sections, a shade greyer than the white
RIB = "#C9CDD1"
BAND = "#A8916A"         # the thin muted-gold lines between sections
DARK = "#2B2D31"
NOZ = "#3E4146"
METAL = "#8E939A"


def frame_at(deg):
    a = math.radians(deg)
    rh = V(math.cos(a), 0, math.sin(a))
    th = V(-math.sin(a), 0, math.cos(a))
    up = V(0, 1, 0)
    return rh, th, up, np.column_stack([th, up, rh])


def core(seg, raceway_az):
    s = Stage("core")
    # the Vulcain 2.1: a dark tube-wall nozzle, 1.7 m of it below the skirt
    s.bell("vulcain", Y_SKIRT + 1.2, 0.34, 1.07, Y_SKIRT + 1.2, NOZ, seg=32, n=12, p=1.6, ribs=6, inner_col="#24262A")
    s.plate_disc("aft-plate", Y_SKIRT + 0.05, RC - 0.05, DARK, up=False, seg=seg)
    s.barrel("aft-skirt", Y_SKIRT, 7.54, RC, WHITE, seg=seg, welds=1, weld_col="#D3D6D9")
    for a in (60, 120, 240, 300):
        s.pad("skirt-hatch", 3.4, a, RC, (0.5, 0.5, 0.04), "#DCDFE2")
    s.ring("band-lh2-lo", 7.6, RC, 0.08, BAND, lift=0.015, seg=seg)
    # the hydrogen tank, insulated: a greyer section with faint ribs, then the oxygen tank
    s.barrel("lh2", 7.85, 20.9, RC, GREYW, seg=seg, welds=4, weld_col="#C5C9CD", stringers=48, stringer_col="#CDD1D5",
             stringer_h=0.012, stringer_w=0.07)
    s.barrel("lox", 20.9, 25.0, RC, WHITE, seg=seg, welds=1, weld_col="#D3D6D9")
    s.ring("band-is-lo", 25.0, RC, 0.12, BAND, lift=0.015, seg=seg)
    # the ribbed interstage between the two stages
    s.barrel("interstage", 25.0, 28.8, RC, GREYW, seg=seg, stringers=72, stringer_col=RIB, stringer_h=0.03, stringer_w=0.06)
    s.ring("band-is-hi", 28.8, RC, 0.12, BAND, lift=0.015, seg=seg)
    # the cable raceway down the core, between the boosters
    rh, th, up, Rm = frame_at(raceway_az)
    s.body("raceway", "#DADDE0", box(rh * (RC + 0.07) + up * 15.0, (0.32, 26.0, 0.14), Rm))
    return s


def upper(seg):
    s = Stage("upper")
    s.barrel("ulpm-aft", 28.8, 30.3, RC, WHITE, seg=seg)
    s.ring("band-ulpm", 30.3, RC, 0.05, BAND, lift=0.012, seg=seg)
    s.barrel("ulpm-tank", 30.3, 35.9, RC, WHITE, seg=seg, welds=1, weld_col="#D3D6D9")
    # the upper stage's flange with its tabs
    s.ring("ulpm-flange", 36.05, RC, 0.3, BAND, lift=0.04, seg=seg)
    for a in range(0, 360, 30):
        s.pad("flange-tab", 36.05, a, RC + 0.04, (0.18, 0.36, 0.08), "#B7BBC0")
    s.barrel("ulpm-fwd", 36.2, 39.8, RC, WHITE, seg=seg)
    s.ring("band-fwd", 39.8, RC, 0.08, BAND, lift=0.012, seg=seg)
    s.barrel("vehicle-equipment-bay", 39.8, 41.5, RC, GREYW, seg=seg, stringers=72, stringer_col=RIB, stringer_h=0.025, stringer_w=0.06)
    s.ring("band-veb", 41.65, RC, 0.3, BAND, lift=0.015, seg=seg)
    s.barrel("adapter", 41.8, Y_FAIRING, RC, WHITE, seg=seg)
    s.ring("band-sep", Y_FAIRING - 0.05, RC, 0.1, BAND, lift=0.02, seg=seg)
    # the box over the lines to the upper stage, on one side
    s.pad("ulpm-box", 40.6, 30, RC, (0.35, 2.4, 0.22), "#E3E5E7")
    s.pad("ulpm-box", 33.0, 30, RC, (0.25, 4.0, 0.14), "#E3E5E7")
    return s


def blunt_ogive(r0, length, r_end, s0=0.0, n=20, ncap=6):
    """A tangent ogive of base radius r0 cut where its radius is r_end and closed by a round cap, `length` long in all:
    (s, r) points from s0. The sharp ogive's length is found so the cut ogive and the cap together are `length`."""
    def parts(Ls):
        rho = (r0 * r0 + Ls * Ls) / (2 * r0)
        r_at = lambda d: math.sqrt(max(0.0, rho * rho - d * d)) + r0 - rho
        lo, hi = 0.0, Ls
        for _ in range(60):
            mid = (lo + hi) / 2
            if r_at(mid) > r_end:
                lo = mid
            else:
                hi = mid
        dt = lo
        slope = abs((r_at(dt + 1e-4) - r_at(dt)) / 1e-4)
        # a cap tangent to the ogive at the cut: a circle of radius rc centred on the axis
        rc = r_end * math.sqrt(1 + slope * slope) / 1.0
        hc = rc - math.sqrt(max(0.0, rc * rc - r_end * r_end)) if slope < 1e3 else r_end
        hc = rc - math.sqrt(rc * rc - r_end * r_end)
        cap_h = rc - (rc - hc) if False else None
        return rho, r_at, dt, rc
    lo, hi = length * 0.8, length * 2.0
    for _ in range(60):
        Ls = (lo + hi) / 2
        rho, r_at, dt, rc = parts(Ls)
        zc = dt - math.sqrt(rc * rc - r_end * r_end)  # the cap circle's centre along the axis
        total = zc + rc
        if total > length:
            hi = Ls
        else:
            lo = Ls
    rho, r_at, dt, rc = parts(Ls)
    zc = dt - math.sqrt(rc * rc - r_end * r_end)
    out = [(s0 + dt * i / n, r_at(dt * i / n)) for i in range(1, n + 1)]
    th0 = math.asin(min(1.0, r_end / rc))
    for i in range(1, ncap + 1):
        t = th0 * (1 - i / ncap)
        out.append((s0 + zc + rc * math.cos(t), max(rc * math.sin(t), 1e-3)))
    return out


def fairing(seg):
    s = Stage("fairing")
    base, length = Y_FAIRING, TOTAL - Y_FAIRING
    cyl = Y_OGIVE - base
    pts = [(0.0, RC + 0.02)] + blunt_ogive(RC + 0.02, length - cyl, 0.95, cyl)
    s.add("fairing-skin", "body", "#F3F4F5", lib.lathe((0, base, 0), (0, 1, 0), pts, seg))
    for side in (90, 270):
        a = math.radians(side)
        nrm = V(math.cos(a), 0, math.sin(a))
        strip = [rod(nrm * (ra + 0.01) + V(0, base + ya, 0), nrm * (rb + 0.01) + V(0, base + yb, 0), 0.018, 4)
                 for (ya, ra), (yb, rb) in zip(pts[:-1], pts[1:])]
        s.body("fairing-seam", "#B4B8BD", merge(strip))
    # the row of small vents a third of the way up the cylinder
    for a in range(0, 360, 30):
        s.pad("fairing-vent", 48.7, a + 15, RC + 0.02, (0.12, 0.2, 0.03), "#5A5E64")
    s.ring("fairing-base", base + 0.25, RC + 0.02, 0.3, "#E4E6E8", lift=0.01, seg=seg)
    return s


def oblique_nose(c, toward, y0, y1, r, lean, seg, n=10):
    """A cone on the circle (c, r) at y0 whose point stands at y1, leaned `lean` x r toward `toward` (a unit vector)."""
    apex = c + toward * (lean * r) + V(0, y1, 0)
    P, F = [], []
    for k in range(n + 1):
        t = k / n
        for i in range(seg):
            a = 2 * math.pi * i / seg
            b = c + V(math.cos(a) * r, y0, math.sin(a) * r)
            P.append(b * (1 - t) + apex * t if k < n else apex)
    for k in range(n):
        for i in range(seg):
            j = (i + 1) % seg
            p0, p1, p2, p3 = k * seg + i, k * seg + j, (k + 1) * seg + j, (k + 1) * seg + i
            F += [[p0, p2, p1], [p0, p3, p2]]
    return np.array(P), np.array(F, dtype=np.int64)


def booster(az, seg, ext=0.0):
    """ext: the extra case length of the P160C (Block 2), published as 1 m; where it goes is ours: into the case's cylinder, so
    everything from the upper case ring up (the dark band, the nose, the forward attach) rides 1 m higher."""
    B_CASE_TOP, B_TIP = globals()["B_CASE_TOP"] + ext, globals()["B_TIP"] + ext
    s = Stage("booster")
    rh, th, up, Rm = frame_at(az)
    c = rh * B_DIST
    t = (c[0], 0, c[2])
    # the nozzle under its skirt
    s.add("p120-nozzle", "body", NOZ, lib.xf(frustum((0, 0.46, 0), (0, 1.14, 0), 1.1, 0.75, seg, caps=False), t=t))
    s.add("p120-nozzle-in", "body", "#1E2023", lib.xf(lib.disc((0, 0.47, 0), V(0, -1, 0), 1.08, seg), t=t))
    s.add("aft-skirt", "body", "#D8DBDE", lib.xf(frustum((0, 1.14, 0), (0, B_CASE_BOT, 0), RB - 0.08, RB, seg), t=t))
    s.add("case", "body", WHITE, lib.xf(frustum((0, B_CASE_BOT, 0), (0, B_CASE_TOP - 0.3, 0), RB, RB, seg, caps=False), t=t))
    for y in (2.2, 14.6 + ext):
        s.add("case-ring", "body", "#D0D3D6", lib.xf(frustum((0, y - 0.05, 0), (0, y + 0.05, 0), RB + 0.012, RB + 0.012, seg, caps=False), t=t))
    # the dark band at the top of the case, under the nose
    s.add("top-band", "body", DARK, lib.xf(frustum((0, B_CASE_TOP - 0.3, 0), (0, B_CASE_TOP + 0.25, 0), RB + 0.005, RB + 0.005, seg, caps=False), t=t))
    s.add("nose", "body", "#F1F2F3", oblique_nose(c, -rh, B_CASE_TOP + 0.25, B_TIP, RB, 0.7, seg))
    # a seam across the nose
    tseam = (20.5 + ext - B_CASE_TOP - 0.25) / (B_TIP - B_CASE_TOP - 0.25)
    rr = RB * (1 - tseam)
    cc = c + (-rh) * (0.7 * RB * tseam)
    s.add("nose-seam", "body", "#C9CCD0", lib.xf(frustum((0, 20.5 + ext - 0.04, 0), (0, 20.5 + ext + 0.04, 0), rr + 0.02, rr + 0.02, seg, caps=False), t=(cc[0], 0, cc[2])))
    # the raceway down the outboard face
    p0 = c + rh * (RB + 0.06)
    s.body("b-raceway", "#D9DCDF", rod(p0 + up * 2.0, p0 + up * (14.8 + ext), 0.08, 6))
    # aft attach: two struts from the booster to the core; forward: a thrust beam near the nose
    for k in (-1, 1):
        a0 = rh * (RC + 0.05) + th * 0.45 * k + up * 1.85
        a1 = c - rh * (RB - 0.05) + th * 0.6 * k + up * 1.9
        s.body("aft-strut", METAL, rod(a0, a1, 0.09, 6))
    s.body("fwd-beam", METAL, rod(rh * (RC + 0.02) + up * (21.6 + ext), c - rh * (RB * 0.55) + up * (21.6 + ext), 0.16, 8))
    s.body("fwd-fitting", "#B6BABF", box(rh * (RC + 0.12) + up * (22.0 + ext), (0.6, 1.3, 0.25), Rm))
    return s


def build(variant, seg=48):
    n = 2 if variant.startswith("ariane-62") else 4
    ext = 1.0 if variant.endswith("block-2") else 0.0
    azs = (0, 180) if n == 2 else (0, 90, 180, 270)
    veh = Vehicle(variant + "-launch")
    veh.add("core", core(seg, 90 if n == 2 else 45), (0.0, 14.0, 0.0))
    veh.add("upper", upper(seg), (0.0, 35.0, 0.0))
    veh.add("fairing", fairing(seg), (0.0, Y_FAIRING + 8.0, 0.0))
    for k, az in enumerate(azs):
        rh = V(math.cos(math.radians(az)), 0, math.sin(math.radians(az)))
        veh.add("booster-%s" % "abcd"[k], booster(az, 32, ext), tuple((rh * B_DIST + V(0, 11.0, 0)).tolist()))
    return veh


def check_height(veh, want):
    lo, hi = veh.whole().bounds()
    h = hi[1] - lo[1]
    print("  %s: %.2f m tall (row %.2f), %.2f m across, base at %.2f" % (veh.name, h, want, max(hi[0] - lo[0], hi[2] - lo[2]), lo[1]))
    assert abs(h - want) < 0.05, (veh.name, h, want)


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "out")
    os.makedirs(out, exist_ok=True)
    for v in (sys.argv[2:] or ["ariane-62", "ariane-64", "ariane-62-block-2", "ariane-64-block-2"]):
        veh = build(v)
        check_height(veh, TOTAL)
        veh.export(os.path.join(out, v + "-launch.json"))
