"""Long March 2C and 2D as they stand at liftoff, for the launch layer (internal #409): two files from one builder,
+Y up the vehicle, the engine exits on y = 0.

  python3 longmarch2.py <outdir> [2c|2d]   writes long-march-2c-launch.json and/or long-march-2d-launch.json
                                           (vlib.Vehicle.export); tools/launch-builder/build.sh makes the glbs

PUBLISHED (Wikipedia "Long March 2C" and "Long March 2D", read 2026-12-21): both 3.35 m across, two stages, the first
stage on four YF-21C chambers... as one YF-21C unit of four YF-20 chambers, the second stage on one main engine and
four verniers. 2C: 42 m tall (CGWIC), the first stage 25.72 m, the second 7.757 m, flown with a 3.35 m or a 4.2 m
fairing. 2D: 41.056 m tall, the first stage 27.91 m, the second 10.9 m.

OURS, read off public pictures (looked at only; none is traced, copied or shipped): where each stage, band, truss and
fairing begins and ends along the stack (the published stage lengths count tanks, skirts and interstages in ways the
article does not say, so the stations are measured off the pictures and scaled by the published heights); the
1.2 m open truss between the stages with the second stage's dark engine dome inside it; the flared aft skirt and its
four fins; the navy bands; the two rows of red roll marks on the 2D's first stage; the fairing's 3.35 m (the 2C file
draws the 3.35 m fairing, one of the two the article names; the 2D's fairing is drawn flush, as every 2D photographed
here flies) and its cylinder-and-ogive split; the bells' sizes. Pictures: 'Long March 2D launching off pad with VRSS-1'
and 'Long March 2D launching VRSS-1' (CC BY 2.0), 'CZ-2D rendering' and 'CZ-2C rendering' (CC BY-SA 4.0, for
proportions only), 'Maquette Longue Marche 2D' (CC BY-SA 4.0) and 'CZ-2C launch vehicle model' (CC BY-SA 3.0).
No flag, lettering or logo is drawn: those are decals. The grid fins some 2C flights carry since 2019 are not drawn:
no picture read here shows where they sit.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
sys.path.insert(0, os.path.join(HERE, "..", "vostok-builder"))
from vlib import Vehicle  # noqa: E402
import lib  # noqa: E402
from lib import V, frustum, rod, merge  # noqa: E402
from stagelib import Stage, shade  # noqa: E402

R = 1.675
WHITE = "#EEF0F1"
WELD = "#D3D6D9"
RIB = "#DFE2E5"
NAVY = "#1E2A55"
RED = "#C8342E"
BELL = "#8D9299"
DARK = "#3A3C41"
DOME = "#5A4A3E"
METAL = "#9A9FA6"

# stations along the stack, read off the pictures and scaled by the published heights (ours)
VARIANTS = {
    "2d": dict(id="long-march-2d-launch", total=41.056, skirt=0.9, fins=2.9, s1_top=22.9, truss=1.25, s2_top=33.9,
               fair_cyl=4.0, bands=(3.0,), red_marks=True),
    "2c": dict(id="long-march-2c-launch", total=42.0, skirt=0.9, fins=3.2, s1_top=21.6, truss=1.15, s2_top=33.75,
               fair_cyl=4.8, bands=(3.3, 13.1), red_marks=False),
}


def frame_at(deg):
    a = math.radians(deg)
    return V(math.cos(a), 0, math.sin(a)), V(-math.sin(a), 0, math.cos(a)), V(0, 1, 0)


def first_stage(v, seg):
    s = Stage("stage1")
    y0 = v["skirt"]
    # four YF-20 chambers of the YF-21C, gimballed in a square
    for k in range(4):
        a = math.radians(45 + 90 * k)
        x, z = 0.62 * math.cos(a), 0.62 * math.sin(a)
        s.bell("yf20", y0, 0.17, 0.42, y0 - 0.0048, BELL, x=x, z=z, seg=20, n=8, p=1.7, ribs=1, inner_col=DARK)  # the exits on y = 0
        s.body("yf20-head", "#5E6268", frustum((x, y0 - 0.02, z), (x, y0 + 0.35, z), 0.26, 0.22, 10))
    s.plate_disc("aft-plate", y0, R + 0.25, DARK, up=False, seg=seg)
    # the flared aft skirt and its four fins
    s.cone("aft-flare", y0, y0 + 1.6, R + 0.25, R, WHITE, seg=seg)
    s.barrel("aft-skirt", y0 + 1.6, v["fins"] + 0.4, R, RIB, seg=seg, stringers=48, stringer_col="#CFD2D6", stringer_h=0.02, stringer_w=0.05)
    for a in (0, 90, 180, 270):
        rh, th, up = frame_at(a)
        root0, root1 = rh * (R + 0.15) + up * y0, rh * R + up * v["fins"]
        tip0, tip1 = rh * (R + 1.25) + up * y0, rh * (R + 1.25) + up * (y0 + 1.0)
        s.body("fin", "#E9EBED", lib.plate([root0, tip0, tip1, root1], 0.1, th))
    for b in v["bands"]:
        s.ring("navy-band", b, R, 0.28, NAVY, lift=0.012, seg=seg)
    # the tanks, welded in rings, with the intertank's ribbed band
    s.barrel("fuel-tank", v["fins"] + 0.4, v["s1_top"] * 0.47, R, WHITE, seg=seg, welds=3, weld_col=WELD, panels=3, tint=0.01)
    s.barrel("intertank", v["s1_top"] * 0.47, v["s1_top"] * 0.47 + 0.9, R, RIB, seg=seg, stringers=48, stringer_col="#CFD2D6",
             stringer_h=0.02, stringer_w=0.05)
    s.barrel("ox-tank", v["s1_top"] * 0.47 + 0.9, v["s1_top"], R, WHITE, seg=seg, welds=3, weld_col=WELD, panels=3, tint=0.01)
    s.ring("s1-top-ring", v["s1_top"] - 0.1, R, 0.2, RIB, lift=0.01, seg=seg)
    # a cable tunnel up one side
    rh, th, up = frame_at(200)
    s.body("cable-tunnel", "#D9DCDF", rod(rh * (R + 0.07) + up * (v["fins"] + 0.5), rh * (R + 0.07) + up * (v["s1_top"] - 0.3), 0.08, 6))
    if v["red_marks"]:
        for a in (75, 255):
            y = v["fins"] + 1.0
            while y < v["s1_top"] - 1.0:
                s.pad("roll-mark", y, a, R, (0.24, 0.6, 0.012), RED)
                y += 1.05
    return s


def second_stage(v, seg):
    s = Stage("stage2")
    y0 = v["s1_top"]
    y1 = y0 + v["truss"]
    # the open truss, the second stage's dark engine dome seen through it
    s.dome("s2-aft-dome", y1, R - 0.2, 0.7, DOME, up=False, seg=seg)
    s.body("s2-engine", BELL, frustum((0, y0 + 0.1, 0), (0, y1 - 0.4, 0), 0.4, 0.18, 16))
    s.truss_band("interstage-truss", y0, y1, R - 0.05, R - 0.05, "#E4E6E8", n=8, tube=0.05)
    s.ring("truss-ring-lo", y0 + 0.05, R, 0.1, RIB, lift=0.01, seg=seg)
    s.ring("truss-ring-hi", y1 - 0.05, R, 0.1, RIB, lift=0.01, seg=seg)
    s.ring("navy-band", y1 + 0.15, R, 0.22, NAVY, lift=0.012, seg=seg)
    s.barrel("s2-tanks", y1, v["s2_top"], R, WHITE, seg=seg, welds=2, weld_col=WELD, panels=2, tint=0.01)
    s.barrel("s2-ribbed", v["s2_top"] - 1.9, v["s2_top"] - 1.2, R + 0.004, RIB, seg=seg, stringers=48, stringer_col="#CFD2D6",
             stringer_h=0.02, stringer_w=0.05)
    for a in (110, 290):
        s.pad("s2-box", v["s2_top"] - 4.0, a, R, (0.35, 0.8, 0.18), "#E3E5E7")
    s.ring("navy-band-top", v["s2_top"] - 0.15, R, 0.22, NAVY, lift=0.012, seg=seg)
    return s


def fairing(v, seg):
    s = Stage("fairing")
    base = v["s2_top"]
    length = v["total"] - base
    cyl = v["fair_cyl"]
    L = length - cyl
    r_end, cap_h = 0.42, 0.25
    d_end = L - cap_h
    # a tangent ogive from R down to r_end at d_end, then a round cap
    rho = ((R - r_end) ** 2 + d_end ** 2) / (2 * (R - r_end))
    pts = [(0.0, R), (cyl, R)]
    for i in range(1, 16):
        d = d_end * i / 15
        pts.append((cyl + d, math.sqrt(max(0.0, rho * rho - d * d)) + R - rho))
    pts[-1] = (cyl + d_end, r_end)
    rc = (r_end ** 2 + cap_h ** 2) / (2 * cap_h)
    th0 = math.asin(min(1.0, r_end / rc))
    for i in range(1, 6):
        t = th0 * (1 - i / 5)
        pts.append((length - rc + rc * math.cos(t), rc * math.sin(t) + (1e-3 if i == 5 else 0.0)))
    s.add("fairing-skin", "body", "#F3F4F5", lib.lathe((0, base, 0), (0, 1, 0), pts, seg))
    for side in (90, 270):
        a = math.radians(side)
        nrm = V(math.cos(a), 0, math.sin(a))
        strip = [rod(nrm * (ra + 0.01) + V(0, base + ya, 0), nrm * (rb + 0.01) + V(0, base + yb, 0), 0.018, 4)
                 for (ya, ra), (yb, rb) in zip(pts[:-1], pts[1:]) if rb > 0.05]
        s.body("fairing-seam", "#A9ADB2", merge(strip))
    s.ring("fairing-sep-line", base + 0.4, R, 0.04, "#8C9096", lift=0.012, seg=seg)
    for a in (20, 200):
        s.pad("fairing-vent", base + cyl - 0.8, a, R, (0.22, 0.22, 0.05), "#B9BDC2")
    return s


def check_height(veh, want):
    lo, hi = veh.whole().bounds()
    h = hi[1] - lo[1]
    print("  %s: %.2f m tall (published %.3f), %.2f m across, base at %.2f" % (veh.name, h, want, max(hi[0] - lo[0], hi[2] - lo[2]), lo[1]))
    assert abs(h - want) < 0.05 and abs(lo[1]) < 0.02, (veh.name, h, want, lo[1])


def build(key, seg=48):
    v = VARIANTS[key]
    veh = Vehicle(v["id"])
    veh.add("stage1", first_stage(v, seg), (0.0, 0.0, 0.0))
    veh.add("stage2", second_stage(v, seg), (0.0, 0.0, 0.0))
    veh.add("fairing", fairing(v, seg), (0.0, 0.0, 0.0))
    return veh, v


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "out")
    os.makedirs(out, exist_ok=True)
    keys = [sys.argv[2].replace("long-march-", "")] if len(sys.argv) > 2 else ["2c", "2d"]
    for k in keys:
        veh, v = build(k)
        check_height(veh, v["total"])
        veh.export(os.path.join(out, v["id"] + ".json"))
