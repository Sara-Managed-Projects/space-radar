"""Long March 3B/E (CZ-3B/G2) as it stands at liftoff, for the launch layer (internal #409): one file, built to the 56.3 m
of the 3B/E, +Y up the vehicle, the engine exits on y = 0.

  python3 longmarch3b.py <outdir>   writes long-march-3b-launch.json (vlib.Vehicle.export);
                                    tools/launch-builder/build.sh turns it into site/models/long-march-3b-launch.glb

PUBLISHED (Wikipedia "Long March 3B", infobox and stage boxes, read 2026-12-21, citing CGWIC and Encyclopedia
Astronautica): the 3B/E is 56.3 m tall and 3.35 m across; its first stage 24.76 m x 3.35 m with four YF-21C; four
boosters 16.1 m x 2.25 m with one YF-25 each; the second stage 12.92 m x 3.35 m (YF-24E: one main engine and four
verniers); the third stage 12.38 m x 3.0 m with two YF-75. The article gives no fairing dimensions.

OURS, read off public pictures (looked at only; none is traced, copied or shipped): the fairing's diameter (about
4.0 m, wider than the 3.0 m third stage) and its split into a ribbed boat-tail cone, 4.3 m of cylinder and a blunt
ogive nose, so its whole length (9.97 m) is the remainder of the published 56.3 m; the 8.65 m of third stage below
the fairing; the 1 m truss between the first and second stages; the ribbed, tapering 3.35 -> 3.0 m section at the
top of the second stage (3.5 m); the boosters' 2.9 m conical noses, their single outboard fins, their 1.3 m flared
skirts and the 0.6 m they stand above the core's engine exits; the dark-blue bands; the red roll-pattern checker on
each booster's outboard face; the engine-bell sizes. Pictures: Commons 'CZ-3B rendering.jpg' (Shujianyang, CC BY-SA
4.0: proportions, the bands, the truss, the ribbed sections), 'The Launch of Long March 3B Rocket.jpg' (public
domain: a 3B/E at liftoff, white, the booster noses), 'CZ-3B launch vehicle model.JPG' (CC BY-SA 3.0: a 1:8 model,
the checker, the fins, the ribbed fairing cone) and 'CZ-3B.svg' (proportions). No flag, lettering or logo is drawn:
those are decals.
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

TOTAL = 56.3
RC = 1.675               # the 3.35 m core
R3 = 1.5                 # the 3.0 m third stage
RB = 1.125               # the 2.25 m boosters
RF = 2.0                 # the fairing (ours, about 4.0 m)
ENG = 1.0                # the core's bells below the aft skirt (ours)
Y1 = 24.76               # first stage top (published length, standing on the engine exits)
Y2 = Y1 + 12.92          # second stage top (published)
Y_FB = Y2 + 8.65         # fairing base (ours)
B_LEN = 16.1             # booster, engine exit to nose tip (published)
B_Y0 = 0.6               # booster engine exits above the core's (ours)
B_NOSE = 2.9
B_DIST = RC + RB + 0.12

WHITE = "#EEF0F1"
WELD = "#D3D6D9"
RIB = "#DDE0E3"
NAVY = "#1F2A57"
RED = "#C8342E"
BELL = "#8D9299"
METAL = "#9A9FA6"
DARK = "#2E3034"


def frame_at(deg):
    a = math.radians(deg)
    rh = V(math.cos(a), 0, math.sin(a))
    th = V(-math.sin(a), 0, math.cos(a))
    up = V(0, 1, 0)
    return rh, th, up, np.column_stack([th, up, rh])


def core(seg):
    s = Stage("core")
    # four YF-21C chambers on a square
    for k in range(4):
        a = math.radians(45 + 90 * k)
        x, z = 0.62 * math.cos(a), 0.62 * math.sin(a)
        s.bell("yf21c", ENG, 0.12, 0.38, ENG, BELL, x=x, z=z, seg=20, n=9, p=1.8, ribs=2, inner_col="#3A3C41")
        s.body("yf21c-head", "#5E6268", frustum((x, ENG, z), (x, ENG + 0.4, z), 0.22, 0.2, 10))
    s.plate_disc("aft-plate", ENG + 0.35, RC - 0.04, DARK, up=False, seg=seg)
    s.barrel("aft-skirt", ENG + 0.35, 3.0, RC, "#E4E6E8", seg=seg, stringers=40, stringer_col="#CDD0D3", stringer_h=0.02, stringer_w=0.05)
    s.ring("aft-band", 1.7, RC, 0.25, NAVY, lift=0.01, seg=seg)
    s.barrel("tanks", 3.0, Y1 - 0.6, RC, WHITE, seg=seg, welds=4, weld_col=WELD, weld_w=0.05, panels=4, tint=0.01)
    s.ring("intertank", 13.5, RC, 0.5, "#E6E8EA", lift=0.01, seg=seg)
    s.barrel("fwd-skirt", Y1 - 0.6, Y1, RC, RIB, seg=seg)
    s.ring("s1-band", Y1 - 0.35, RC, 0.22, NAVY, lift=0.012, seg=seg)
    # a cable tunnel up the side, between two boosters
    rh, th, up, Rm = frame_at(45)
    s.body("cable-tunnel", "#C8CBCF", rod(rh * (RC + 0.07) + up * 3.2, rh * (RC + 0.07) + up * (Y1 - 0.7), 0.07, 6))
    for a in (0, 90, 180, 270):
        s.pad("fwd-attach-pad", 14.6, a, RC, (0.6, 0.6, 0.15), METAL)
        s.pad("aft-attach-pad", 2.4, a, RC, (0.7, 0.5, 0.15), METAL)
    return s


def second_stage(seg):
    s = Stage("stage2")
    # the open truss between the stages, the second stage's engine seen through it
    s.ring("truss-lo", Y1 + 0.04, RC, 0.08, "#C9CCD0", seg=seg)
    s.ring("truss-hi", Y1 + 0.96, RC, 0.08, "#C9CCD0", seg=seg)
    s.truss_band("truss", Y1 + 0.08, Y1 + 0.92, RC - 0.02, RC - 0.02, "#D9DCDF", n=12, tube=0.045, twist=True, rings=False)
    s.bell("yf22e", Y1 + 0.95, 0.12, 0.5, 0.9, "#6E737A", seg=20, n=8, inner_col="#3A3C41")
    s.plate_disc("s2-aft-dome", Y1 + 0.95, RC - 0.1, "#55595F", up=False, seg=seg)
    s.barrel("s2-tank", Y1 + 1.0, Y2 - 3.5, RC, WHITE, seg=seg, welds=2, weld_col=WELD, weld_w=0.05, panels=3, tint=0.01)
    s.ring("s2-band", Y1 + 1.35, RC, 0.2, NAVY, lift=0.012, seg=seg)
    s.ring("s2-band-hi", Y2 - 3.7, RC, 0.16, NAVY, lift=0.012, seg=seg)
    for a in (0, 180):
        s.pad("s2-box", Y2 - 4.4, a, RC, (0.3, 0.7, 0.18), "#E0E2E4")
    # the ribbed interstage, tapering from 3.35 m to the third stage's 3.0 m
    s.cone("s3-interstage", Y2 - 3.5, Y2, RC, R3 + 0.02, RIB, seg=seg)
    ribs = []
    for k in range(36):
        a = math.radians(360.0 * k / 36)
        d = V(math.cos(a), 0, math.sin(a))
        ribs.append(rod(d * (RC + 0.015) + V(0, Y2 - 3.45, 0), d * (R3 + 0.035) + V(0, Y2 - 0.05, 0), 0.025, 3))
    s.body("s3-interstage-ribs", "#C7CACE", merge(ribs))
    return s


def third_stage(seg):
    s = Stage("stage3")
    s.barrel("s3-tank", Y2, Y_FB, R3, WHITE, seg=seg, welds=2, weld_col=WELD, weld_w=0.05, panels=2, tint=0.01)
    s.ring("s3-band", Y_FB - 0.45, R3, 0.18, NAVY, lift=0.012, seg=seg)
    s.pad("s3-conduit", (Y2 + Y_FB) / 2, 120, R3, (0.18, Y_FB - Y2 - 0.8, 0.08), "#D4D7DA")
    return s


def fairing(seg):
    s = Stage("fairing")
    base, length = Y_FB, TOTAL - Y_FB
    cone_h, cyl = 1.6, 4.3
    L = length - cone_h - cyl - 0.25
    cap_r = 0.45
    rho = ((RF - cap_r) ** 2 + L * L) / (2 * (RF - cap_r))
    pts = [(0.0, R3 + 0.03), (cone_h, RF), (cone_h + cyl, RF)]
    for i in range(1, 15):
        d = L * i / 14
        pts.append((cone_h + cyl + d, math.sqrt(max(0.0, rho * rho - d * d)) + RF - rho))
    # a rounded cap of radius cap_r on the ogive's end, 0.25 m tall
    y_c = cone_h + cyl + L
    for i in range(1, 6):
        t = (math.pi / 2) * i / 5
        pts.append((y_c + 0.25 * math.sin(t), max(1e-3, cap_r * math.cos(t))))
    s.add("fairing-skin", "body", "#F3F4F5", lib.lathe((0, base, 0), (0, 1, 0), pts, seg))
    # the boat-tail cone's ribs
    ribs = []
    for k in range(36):
        a = math.radians(360.0 * k / 36)
        d = V(math.cos(a), 0, math.sin(a))
        ribs.append(rod(d * (R3 + 0.06) + V(0, base + 0.05, 0), d * (RF + 0.02) + V(0, base + cone_h - 0.05, 0), 0.025, 3))
    s.body("fairing-cone-ribs", "#CDD0D4", merge(ribs))
    for side in (0, 180):
        a = math.radians(side + 90)
        nrm = V(math.cos(a), 0, math.sin(a))
        strip = [rod(nrm * (ra + 0.01) + V(0, base + ya, 0), nrm * (rb + 0.01) + V(0, base + yb, 0), 0.018, 4)
                 for (ya, ra), (yb, rb) in zip(pts[:-1], pts[1:]) if rb > 0.05]
        s.body("fairing-seam", "#A9ADB2", merge(strip))
    s.ring("fairing-sep-line", base + cone_h + 0.15, RF, 0.04, "#8C9096", lift=0.012, seg=seg)
    for a in (40, 220):
        s.pad("fairing-vent", base + cone_h + 1.2, a, RF, (0.28, 0.28, 0.04), "#C3C6CA")
    return s


def booster(az, seg):
    rh, th, up, Rm = frame_at(az)
    c = rh * B_DIST
    s = Stage("booster-%d" % az)
    t = (c[0], 0, c[2])
    y_skirt, y_body = B_Y0 + 1.0, B_Y0 + 2.3
    y_top = B_Y0 + B_LEN - B_NOSE
    s.bell("yf25", y_skirt, 0.13, 0.42, 1.0, BELL, x=c[0], z=c[2], seg=20, n=9, p=1.8, ribs=2, inner_col="#3A3C41")
    s.add("skirt", "body", "#E6E8EA", lib.xf(frustum((0, y_skirt, 0), (0, y_body, 0), RB + 0.22, RB, seg), t=t))
    s.add("skirt-base", "body", DARK, lib.xf(lib.disc((0, y_skirt, 0), V(0, -1, 0), RB + 0.22, seg), t=t))
    # one fin, outboard
    root0, root1 = c + rh * (RB + 0.2) + up * (y_skirt + 0.05), c + rh * (RB + 0.02) + up * (y_skirt + 2.3)
    tip0, tip1 = c + rh * (RB + 1.4) + up * (y_skirt + 0.05), c + rh * (RB + 1.4) + up * (y_skirt + 0.7)
    s.body("fin", "#E9EBED", lib.plate([root0, tip0, tip1, root1], 0.1, th))
    s.add("tank", "body", WHITE, lib.xf(frustum((0, y_body, 0), (0, y_top, 0), RB, RB, seg, caps=False), t=t))
    for y in (6.0, 9.5):
        s.add("weld", "body", WELD, lib.xf(frustum((0, y - 0.03, 0), (0, y + 0.03, 0), RB + 0.01, RB + 0.01, seg, caps=False), t=t))
    for y in (y_body + 0.5, y_top - 0.3):
        s.add("b-band", "body", NAVY, lib.xf(frustum((0, y - 0.12, 0), (0, y + 0.12, 0), RB + 0.012, RB + 0.012, seg, caps=False), t=t))
    # the red roll-pattern checker on the outboard face
    reds = []
    sq = 0.24
    ya, yb = y_body + 1.0, y_top - 0.8
    for i in range(int((yb - ya) / sq)):
        for col in (0, 1):
            if (i + col) % 2:
                continue
            p = c + rh * (RB + 0.012) + th * ((col - 0.5) * sq) + up * (ya + sq * (i + 0.5))
            reds.append(box(p, (sq, sq, 0.01), Rm))
    s.body("checker", RED, merge(reds))
    # the conical nose
    tip_y = B_Y0 + B_LEN
    s.add("nose", "body", "#F1F2F3", lib.xf(frustum((0, y_top, 0), (0, tip_y - 0.12, 0), RB, 0.14, seg, caps=False), t=t))
    s.add("nose-tip", "body", "#D6D9DC", lib.xf(lib.sphere((0, tip_y - 0.14, 0), 0.15, 4, 10), t=t))
    # attach: a forward beam and two aft struts
    s.body("fwd-beam", "#7E838A", rod(rh * (RC + 0.05) + up * 14.6, c - rh * (RB - 0.05) + up * 14.4, 0.13, 8))
    for k in (-1, 1):
        s.body("aft-strut", "#7E838A", rod(rh * (RC + 0.05) + th * 0.35 * k + up * 2.4, c - rh * (RB - 0.05) + th * 0.45 * k + up * 2.7, 0.06, 6))
    return s


def check_height(veh, want):
    lo, hi = veh.whole().bounds()
    h = hi[1] - lo[1]
    print("  %s: %.2f m tall (want %.2f), %.2f m across, base at %.2f" % (veh.name, h, want, max(hi[0] - lo[0], hi[2] - lo[2]), lo[1]))
    assert abs(h - want) < 0.05, (veh.name, h, want)


def build(seg=36):
    veh = Vehicle("long-march-3b-launch")
    veh.add("core", core(seg), (0.0, 0.0, 0.0))
    veh.add("stage2", second_stage(seg), (0.0, 0.0, 0.0))
    veh.add("stage3", third_stage(seg), (0.0, 0.0, 0.0))
    veh.add("fairing", fairing(seg), (0.0, 0.0, 0.0))
    for k, az in enumerate((0, 90, 180, 270)):
        veh.add("booster-%s" % "abcd"[k], booster(az, 24), (0.0, 0.0, 0.0))
    return veh


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "out")
    os.makedirs(out, exist_ok=True)
    v = build()
    check_height(v, TOTAL)
    v.export(os.path.join(out, "long-march-3b-launch.json"))
