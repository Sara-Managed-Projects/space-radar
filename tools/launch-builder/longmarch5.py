"""Long March 5 (CZ-5) as it stands at liftoff, for the launch layer (internal #127, #409): one file, built to the 56.97 m of
its row in registry/rockets.yaml, +Y up the vehicle, the engine exits on y = 0.

  python3 longmarch5.py <outdir>      writes long-march-5-launch.json (vlib.Vehicle.export);
                                      tools/launch-builder/build.sh turns it into site/models/long-march-5-launch.glb

WHAT IS PUBLISHED (rockets.yaml `long-march-5`, Wikipedia Long March 5): 56.97 m, a 5 m core, four 3.35 m x 27.6 m liquid
boosters, two YF-77 on the core and two YF-100 on each booster, the core stage 33.16 m, the second stage 11.54 m, the
5.2 m fairing. The standard fairing's 12.27 m length is from memory and was NOT found in a source this build read
(2026-12-21; Wikipedia gives only the 56.97 m and 63.2 m heights of the standard and extended stacks): it is ours until cited.

OURS, read off public pictures (looked at only; none is traced, copied or shipped): the conical booster noses (about
4.6 m), the flared booster skirts with one fin each on the outboard side, the grey band low on each booster and the red
roll-pattern checker up its outboard face, the orange-brown thermal cover over the core's engine bay, the ribbed second
stage and core top, the cable tunnels, the attach struts and the fairing's cylinder-and-ogive shape. Pictures: the
rollout and Tianjin factory video stills on Wikimedia Commons ('Long March 5 rollout 01', 'rollout 03', 'Y5 rollout',
'Tianjin Launch Vehicle Base Long March 5 01', CC BY 3.0) and the 'CZ-5 rendering' (CC BY-SA 4.0). No flag, lettering
or logo is drawn: those are decals.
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

TOTAL = 56.97
RC = 2.5                 # the 5 m core
RB = 1.675               # the 3.35 m boosters
BOOSTER_LEN = 27.6
NOSE_LEN = 4.6
Y_CORE_TOP = 33.16       # the core stage, engine exits up
Y_S2_TOP = TOTAL - 12.27  # the second stage under the fairing's base (11.54 m stage; the fairing covers its top)
FAIRING_DIA = 5.2
B_DIST = RC + RB + 0.22  # booster axis from the core axis

WHITE = "#EEF0F1"
WELD = "#D0D3D6"
RIB = "#DADDE0"
GREY = "#8E9399"
RED = "#C8342E"
BROWN = "#8C4F2E"        # the orange-brown thermal cover of the core's engine bay
BELL = "#8D9299"
METAL = "#9A9FA6"
DARK = "#2E3034"


def polar(r, deg, y=0.0):
    a = math.radians(deg)
    return V(r * math.cos(a), y, r * math.sin(a))


def frame_at(deg):
    a = math.radians(deg)
    rh = V(math.cos(a), 0, math.sin(a))
    th = V(-math.sin(a), 0, math.cos(a))
    up = V(0, 1, 0)
    return rh, th, up, np.column_stack([th, up, rh])


def core(seg):
    s = Stage("core")
    # two YF-77 under the orange-brown thermal cover of the engine bay
    for x in (-1.05, 1.05):
        s.bell("yf77", 2.6, 0.2, 0.72, 2.6, BELL, x=x, z=0.0, seg=28, n=10, p=1.8, ribs=2, inner_col="#3A3C41")
        s.body("yf77-head", "#5E6268", frustum((x, 2.6, 0), (x, 3.2, 0), 0.38, 0.32, 12))
    s.plate_disc("aft-plate", 3.0, RC - 0.05, DARK, up=False, seg=seg)
    s.barrel("aft-cover", 3.0, 5.4, RC, BROWN, seg=seg, welds=1, weld_col=shade(BROWN, 0.8))
    s.ring("aft-ring", 5.4, RC, 0.12, "#B9BDC2", lift=0.03, seg=seg)
    # the hydrogen tank below, the oxygen tank above, white, welded in rings
    s.barrel("lh2", 5.4, 22.0, RC, WHITE, seg=seg, welds=5, weld_col=WELD, panels=5, tint=0.01, weld_w=0.06)
    s.ring("intertank", 22.0, RC, 0.25, "#E1E3E5", lift=0.02, seg=seg)
    s.barrel("lox", 22.0, 30.6, RC, WHITE, seg=seg, welds=2, weld_col=WELD, panels=3, tint=0.01, weld_w=0.06)
    # the ribbed forward skirt and interstage
    s.barrel("fwd-skirt", 30.6, Y_CORE_TOP, RC, RIB, seg=seg, stringers=60, stringer_col="#C6C9CD", stringer_h=0.03, stringer_w=0.06)
    s.ring("sep-ring", Y_CORE_TOP, RC, 0.14, "#B0B4B9", lift=0.03, seg=seg)
    # cable tunnels between the boosters
    for a in (45, 225):
        for dz in (-0.12, 0.12):
            rh, th, up, Rm = frame_at(a)
            p0 = rh * (RC + 0.1) + th * dz
            s.body("cable-tunnel", "#C8CBCF", rod(p0 + up * 5.6, p0 + up * 30.4, 0.09, 6))
        for k in range(12):
            s.pad("tunnel-bracket", 6.5 + k * 2.0, a, RC, (0.45, 0.1, 0.2), "#B5B9BE")
    # forward attach fittings on the core
    for a in (0, 90, 180, 270):
        s.pad("fwd-attach-pad", 24.0, a, RC, (0.9, 0.7, 0.18), METAL)
        s.pad("aft-attach-pad", 5.0, a, RC, (1.0, 0.6, 0.18), METAL)
    return s


def second_stage(seg):
    s = Stage("stage2")
    y0, y1 = Y_CORE_TOP, Y_S2_TOP
    s.barrel("s2-interstage", y0, y0 + 2.4, RC, RIB, seg=seg, stringers=60, stringer_col="#C6C9CD", stringer_h=0.03, stringer_w=0.06)
    s.ring("s2-ring-lo", y0 + 2.4, RC, 0.1, "#C2C5C9", lift=0.02, seg=seg)
    s.barrel("s2-tank", y0 + 2.4, y1 - 1.4, RC, WHITE, seg=seg, welds=2, weld_col=WELD, stringers=60, stringer_col="#E1E3E5",
             stringer_h=0.015, stringer_w=0.05)
    s.barrel("s2-fwd", y1 - 1.4, y1, RC, RIB, seg=seg, stringers=60, stringer_col="#C6C9CD", stringer_h=0.03, stringer_w=0.06)
    s.ring("s2-gold-line", y1 - 1.6, RC, 0.05, "#B8A060", lift=0.02, seg=seg)
    s.pad("s2-conduit", (y0 + y1) / 2, 45, RC, (0.22, y1 - y0 - 1.0, 0.1), "#D2D5D8")
    for a in (100, 280):
        s.pad("s2-fairing-box", y0 + 3.2, a, RC, (0.4, 1.1, 0.25), "#E3E5E7")
    return s


def fairing(seg):
    s = Stage("fairing")
    base = Y_S2_TOP
    length = TOTAL - base
    rf = FAIRING_DIA / 2
    cyl = 5.9
    rho_r, d_end, r_end, cap_h = rf, 5.6, 0.45, 0.15
    L = 6.1
    rho = (rho_r * rho_r + L * L) / (2 * rho_r)
    flare = length - cyl - d_end - cap_h
    pts = [(0.0, RC + 0.02), (flare, rf), (flare + cyl, rf)]
    for i in range(1, 15):
        d = d_end * i / 14
        pts.append((flare + cyl + d, math.sqrt(max(0.0, rho * rho - d * d)) + rf - rho))
    rc = (r_end ** 2 + cap_h ** 2) / (2 * cap_h)
    th0 = math.asin(min(1.0, r_end / rc))
    for i in range(1, 5):
        t = th0 * (1 - i / 4)
        pts.append((length - rc + rc * math.cos(t), rc * math.sin(t) + (1e-3 if i == 4 else 0.0)))
    s.add("fairing-skin", "body", "#F4F5F5", lib.lathe((0, base, 0), (0, 1, 0), pts, seg))
    for side in (0, 180):
        a = math.radians(side + 90)
        nrm = V(math.cos(a), 0, math.sin(a))
        strip = [rod(nrm * (ra + 0.012) + V(0, base + ya, 0), nrm * (rb + 0.012) + V(0, base + yb, 0), 0.02, 4)
                 for (ya, ra), (yb, rb) in zip(pts[:-1], pts[1:])]
        s.body("fairing-seam", "#A5A9AE", merge(strip))
    s.ring("fairing-base-band", base + flare + 0.5, rf, 0.9, "#E4E6E8", lift=0.01, seg=seg)
    s.ring("fairing-sep-line", base + flare + 1.0, rf, 0.04, "#8C9096", lift=0.02, seg=seg)
    for a in (30, 210):
        s.pad("fairing-vent", base + flare + 2.0, a, rf, (0.3, 0.3, 0.05), "#B9BDC2")
    return s


def booster(az, seg):
    """One 3.35 m booster at azimuth `az`: two YF-100, the flared skirt with its one outboard fin, the white tanks with a
    grey band low down and the red roll-pattern checker up the outboard face, the straight conical nose."""
    rh, th, up, Rm = frame_at(az)
    c = rh * B_DIST
    s = Stage("booster-%d" % az)

    def at(p):
        return c + p

    for k in (-1, 1):
        x, z = (c + th * 0.55 * k)[0], (c + th * 0.55 * k)[2]
        s.bell("yf100", 1.9, 0.14, 0.5, 1.9, BELL, x=x, z=z, seg=20, n=9, p=1.8, ribs=2, inner_col="#3A3C41")
        s.body("yf100-head", "#5E6268", frustum((x, 1.9, z), (x, 2.4, z), 0.28, 0.24, 10))
    # the flared skirt: 2.05 m radius at the bottom to the tank's 1.675 m
    s.add("skirt", "body", "#E6E8EA", lib.xf(frustum((0, 1.9, 0), (0, 4.6, 0), RB + 0.38, RB, seg), t=(c[0], 0, c[2])))
    s.add("skirt-base", "body", DARK, lib.xf(lib.disc((0, 1.9, 0), V(0, -1, 0), RB + 0.38, seg), t=(c[0], 0, c[2])))
    # the fin on the outboard side
    root0, root1 = at(rh * (RB + 0.35) + up * 2.0), at(rh * (RB + 0.02) + up * 6.2)
    tip = at(rh * (RB + 1.55) + up * 2.0)
    s.body("fin", "#E9EBED", lib.plate([root0, tip, root1], 0.12, th))
    s.body("fin-edge", "#C9CCD0", rod(tip, root1, 0.05, 4))
    y_top = BOOSTER_LEN - NOSE_LEN
    tank = []
    s.add("tank", "body", WHITE, lib.xf(frustum((0, 4.6, 0), (0, y_top, 0), RB, RB, seg, caps=False), t=(c[0], 0, c[2])))
    for y in (9.0, 13.0, 17.5, 21.5):
        s.add("weld", "body", WELD, lib.xf(frustum((0, y - 0.03, 0), (0, y + 0.03, 0), RB + 0.012, RB + 0.012, seg, caps=False), t=(c[0], 0, c[2])))
    s.add("grey-band", "body", GREY, lib.xf(frustum((0, 5.4, 0), (0, 6.6, 0), RB + 0.01, RB + 0.01, seg, caps=False), t=(c[0], 0, c[2])))
    # the red roll-pattern checker: two staggered columns of 0.3 m squares on the outboard face, in two runs
    reds = []
    sq = 0.3
    for ya, yb in ((7.4, 12.2), (14.0, 21.6)):
        n = int((yb - ya) / sq)
        for i in range(n):
            for col in (0, 1):
                if (i + col) % 2:
                    continue
                y = ya + sq * (i + 0.5)
                off = (col - 0.5) * sq
                p = c + rh * (RB + 0.012) + th * off + up * y
                reds.append(box(p, (sq, sq, 0.01), Rm))
    s.body("checker", RED, merge(reds))
    # the conical nose
    s.add("nose", "body", "#F1F2F3", lib.xf(frustum((0, y_top, 0), (0, BOOSTER_LEN - 0.12, 0), RB, 0.16, seg, caps=False), t=(c[0], 0, c[2])))
    s.add("nose-tip", "body", "#D6D9DC", lib.xf(lib.sphere((0, BOOSTER_LEN - 0.16, 0), 0.17, 4, 10), t=(c[0], 0, c[2])))
    s.add("nose-ring", "body", "#C6C9CD", lib.xf(frustum((0, y_top - 0.08, 0), (0, y_top + 0.08, 0), RB + 0.03, RB + 0.03, seg, caps=False), t=(c[0], 0, c[2])))
    for a in (90, 270):
        rr, tt, uu, RR = frame_at(az + a)
        s.body("nose-box", "#E0E2E4", box(c + rr * (RB - 0.2) + uu * (y_top + 1.0), (0.35, 0.8, 0.25), RR))
    # the inboard cable tunnel
    p0 = c - rh * (RB + 0.06) + th * 0.5
    s.body("b-tunnel", "#C8CBCF", rod(p0 + up * 4.8, p0 + up * (y_top - 0.3), 0.08, 6))
    # attach struts to the core: a forward thrust fitting and two aft struts
    s.body("fwd-strut", METAL, box(rh * (RC + (B_DIST - RB - RC) / 2 + 0.05) + up * 24.0, (0.5, 0.5, 0.5), Rm))
    s.body("fwd-strut-beam", "#7E838A", rod(rh * (RC + 0.1) + up * 24.0, c - rh * (RB - 0.1) + up * 24.0, 0.18, 8))
    for k in (-1, 1):
        s.body("aft-strut", "#7E838A", rod(rh * (RC + 0.1) + th * 0.5 * k + up * 5.0, c - rh * (RB - 0.05) + th * 0.6 * k + up * 5.3, 0.08, 6))
    return s


def build(seg=48):
    veh = Vehicle("long-march-5-launch")
    veh.add("core", core(seg), (0.0, 16.0, 0.0))
    veh.add("stage2", second_stage(seg), (0.0, (Y_CORE_TOP + Y_S2_TOP) / 2, 0.0))
    veh.add("fairing", fairing(seg), (0.0, Y_S2_TOP + 6.0, 0.0))
    for k, az in enumerate((0, 90, 180, 270)):
        rh = V(math.cos(math.radians(az)), 0, math.sin(math.radians(az)))
        veh.add("booster-%s" % "abcd"[k], booster(az, 36), tuple((rh * B_DIST + V(0, 13.0, 0)).tolist()))
    return veh


def check_height(veh, want):
    lo, hi = veh.whole().bounds()
    h = hi[1] - lo[1]
    print("  %s: %.2f m tall (row %.2f), %.2f m across, base at %.2f" % (veh.name, h, want, max(hi[0] - lo[0], hi[2] - lo[2]), lo[1]))
    assert abs(h - want) < 0.35, (veh.name, h, want)


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "out")
    os.makedirs(out, exist_ok=True)
    v = build()
    check_height(v, TOTAL)
    v.export(os.path.join(out, "long-march-5-launch.json"))
