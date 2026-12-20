"""New Glenn as it stands at liftoff, for the launch layer (internal #127, #409): one file, built to the 98 m of its row in
registry/rockets.yaml, +Y up the vehicle, the engine exits on y = 0.

  python3 newglenn.py <outdir>      writes new-glenn-launch.json (vlib.Vehicle.export);
                                    tools/launch-builder/build.sh turns it into site/models/new-glenn-launch.glb

WHAT IS PUBLISHED (rockets.yaml `new-glenn`, Wikipedia New Glenn): 98 m tall, 7 m across both stages, a 7 m fairing, seven
BE-4 on the first stage.

FROM MEMORY, NOT CHECKED AGAINST A SOURCE THIS BUILD READ (2026-12-21): the fairing's 21.9 m, the first stage's 57.5 m with
its interstage, the second stage's 23.4 m, the six legs, the two aft strakes and the four forward fins. The photographs
agree with the counts and the proportions; a reviewer should treat the lengths as ours until a source is cited.

OURS, read off public photographs (looked at only; none is traced, copied or shipped): the black aft section with the
legs folded on it, the two long dark strakes low on opposite sides, the dark raceway in two runs, the 8.5 m black
interstage with its four fins, the white second stage and its row of small ports under the fairing, the fairing's
cylinder-and-ogive proportions, the pale grey-white of the booster's tanks; the seven engines are drawn as one in the
centre and six round it. Photographs: the US Space Force / public-domain pictures on Wikimedia Commons 'New Glenn -
BlueBird 7 Launch (9628276)', '(9628277) (cropped)', '(9628270)', 'Blue Origin New Glenn Rocket Successful Launch
(9387521) (cropped)' and 'Blue Origin Booster on Display'. No lettering or logo is drawn: those are decals.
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

TOTAL = 98.0
R = 3.5
Y_AFT = 9.5              # the black aft section, engine exits up
Y_GS1_TANK = 49.0        # top of the first stage's tanks
Y_INTER = 57.5           # GS1 with its interstage (published)
FAIRING_LEN = 21.9
Y_GS2_TOP = TOTAL - FAIRING_LEN   # 76.1: the second stage's white barrel up to the fairing's base

TANK = "#E3E6E9"
WELD = "#C9CDD1"
BLACK = "#1C1E21"
BLACK_HI = "#2B2E32"
WHITE = "#F1F2F3"
BELL = "#8A8F96"
METAL = "#8D9298"


def frame_at(deg):
    a = math.radians(deg)
    rh = V(math.cos(a), 0, math.sin(a))
    th = V(-math.sin(a), 0, math.cos(a))
    up = V(0, 1, 0)
    return rh, th, up, np.column_stack([th, up, rh])


def booster(seg):
    s = Stage("booster")
    # seven BE-4: one in the centre, six round it
    spots = [(0.0, 0.0)] + [(2.25 * math.cos(math.radians(60 * k + 30)), 2.25 * math.sin(math.radians(60 * k + 30))) for k in range(6)]
    for x, z in spots:
        s.bell("be4", 2.3, 0.3, 0.82, 2.3, BELL, x=x, z=z, seg=24, n=10, p=1.8, ribs=2, inner_col="#3A3C41")
        s.body("be4-head", "#55595F", frustum((x, 2.3, z), (x, 3.0, z), 0.48, 0.42, 12))
    s.plate_disc("aft-plate", 2.6, R - 0.05, "#26282C", up=False, seg=seg)
    s.barrel("aft", 2.6, Y_AFT, R, BLACK, seg=seg, welds=2, weld_col="#141518")
    s.ring("aft-lip", 2.6, R, 0.12, "#3A3D42", lift=0.03, seg=seg)
    s.ring("aft-top", Y_AFT, R, 0.12, "#3A3D42", lift=0.03, seg=seg)
    s.barrel("tanks", Y_AFT, Y_GS1_TANK, R, TANK, seg=seg, welds=9, weld_col=WELD, panels=6, tint=0.01, weld_w=0.06)
    s.ring("common-dome", 30.0, R, 0.12, "#D2D5D8", lift=0.02, seg=seg)
    # the dark raceway, in two runs, on one side
    for y0, y1 in ((12.0, 30.5), (31.5, 48.4)):
        s.pad("raceway", (y0 + y1) / 2, 100, R, (0.5, y1 - y0, 0.16), BLACK)
    s.pad("feedline", 29.0, 280, R, (0.22, 38.0, 0.1), "#D6D9DC")
    # the black interstage, its forward ring and the four forward fins
    s.ring("sep-ring-lo", Y_GS1_TANK, R, 0.14, "#3A3D42", lift=0.03, seg=seg)
    s.barrel("interstage", Y_GS1_TANK, Y_INTER, R, BLACK, seg=seg, welds=2, weld_col="#141518")
    s.ring("sep-ring-hi", Y_INTER, R, 0.14, "#45484E", lift=0.03, seg=seg)
    for k in range(4):
        a = 90 * k + 45
        rh, th, up, Rm = frame_at(a)
        root0, root1 = rh * (R - 0.02) + up * 51.0, rh * (R - 0.02) + up * 55.6
        tip0, tip1 = rh * (R + 1.15) + up * 51.6, rh * (R + 1.15) + up * 54.9
        s.body("fwd-fin", BLACK_HI, lib.plate([root0, tip0, tip1, root1], 0.16, th))
        s.body("fwd-fin-hinge", METAL, box(rh * (R + 0.15) + up * 53.3, (0.5, 0.9, 0.3), Rm))
    return s


LEG_LEN = 8.6


def leg(k):
    """One of six landing legs, folded up the black aft section (dark, a little proud of it)."""
    a = 60 * k + 30
    rh, th, up, Rm = frame_at(a)
    s = Stage("leg-%d" % (k + 1))
    base = rh * (R + 0.12) + up * 1.6
    top = base + up * LEG_LEN
    s.body("leg-skin", BLACK_HI, lib.plate([base - th * 0.6, base + th * 0.6, top + th * 0.25, top - th * 0.25], 0.14, rh))
    s.body("leg-hinge", METAL, box(base + rh * 0.08, (1.0, 0.4, 0.3), Rm))
    s.body("leg-foot", "#3E4146", box(top + rh * 0.12, (0.6, 0.35, 0.3), Rm))
    return s


def strake(sgn):
    """An aft strake: a long dark fin low on the tank, pointed at its forward end (photographs: about 17 m, out about 1.2 m)."""
    a = 0 if sgn > 0 else 180
    rh, th, up, Rm = frame_at(a)
    s = Stage("strake-%s" % ("a" if sgn > 0 else "b"))
    p = [rh * (R - 0.02) + up * 7.0, rh * (R + 1.2) + up * 8.5, rh * (R + 1.2) + up * 14.5, rh * (R - 0.02) + up * 25.0]
    s.body("strake", BLACK_HI, lib.plate(p, 0.22, th))
    s.body("strake-edge", "#45484E", rod(p[1], p[2], 0.07, 4))
    s.body("strake-edge", "#45484E", rod(p[2], p[3], 0.07, 4))
    return s


def second_stage(seg):
    s = Stage("stage2")
    y0, y1 = Y_INTER, Y_GS2_TOP
    s.barrel("gs2-tank", y0, y1, R, WHITE, seg=seg, welds=4, weld_col="#D3D6D9", panels=4, tint=0.008, weld_w=0.06)
    s.pad("gs2-conduit", (y0 + y1) / 2, 100, R, (0.3, y1 - y0 - 0.6, 0.1), "#D6D9DC")
    for k in range(16):
        s.pad("gs2-port", y1 - 1.2, 22.5 * k + 5, R, (0.32, 0.32, 0.04), "#2A2C30")
    for a in (60, 240):
        s.pad("gs2-pod", y0 + 3.0, a, R, (0.5, 1.4, 0.35), "#E2E4E6")
    return s


def fairing(seg):
    s = Stage("fairing")
    base = Y_GS2_TOP
    length = FAIRING_LEN
    cyl, L, d_end, r_end, cap_h = 12.4, 9.4, 9.0, 0.6, 0.2
    rho = (R * R + L * L) / (2 * R)
    pts = [(0.0, R + 0.02), (0.15, R + 0.03), (length - d_end - cap_h, R + 0.03)]
    for i in range(1, 16):
        d = d_end * i / 15
        pts.append((length - d_end - cap_h + d, max(r_end, math.sqrt(max(0.0, rho * rho - d * d)) + R + 0.03 - rho)))
    rc = (r_end ** 2 + cap_h ** 2) / (2 * cap_h)
    th0 = math.asin(min(1.0, r_end / rc))
    for i in range(1, 5):
        t = th0 * (1 - i / 4)
        pts.append((length - rc + rc * math.cos(t), rc * math.sin(t) + (1e-3 if i == 4 else 0.0)))
    s.add("fairing-skin", "body", "#F4F5F5", lib.lathe((0, base, 0), (0, 1, 0), pts, seg))
    for side in (0, 180):
        a = math.radians(side + 90)
        nrm = V(math.cos(a), 0, math.sin(a))
        strip = [rod(nrm * (ra + 0.012) + V(0, base + ya, 0), nrm * (rb + 0.012) + V(0, base + yb, 0), 0.03, 4)
                 for (ya, ra), (yb, rb) in zip(pts[:-1], pts[1:])]
        s.body("fairing-seam", "#A5A9AE", merge(strip))
    s.ring("fairing-base-ring", base + 0.2, R + 0.03, 0.2, "#C9CCD0", lift=0.02, seg=seg)
    return s


def build(seg=56):
    veh = Vehicle("new-glenn-launch")
    veh.add("booster", booster(seg), (0.0, 28.0, 0.0))
    for k in range(6):
        veh.add("leg-%d" % (k + 1), leg(k), (0.0, 6.0, 0.0))
    for sgn in (1, -1):
        veh.add("strake-%s" % ("a" if sgn > 0 else "b"), strake(sgn), (0.0, 16.0, 0.0))
    veh.add("stage2", second_stage(seg), (0.0, (Y_INTER + Y_GS2_TOP) / 2, 0.0))
    veh.add("fairing", fairing(seg), (0.0, Y_GS2_TOP + 9.0, 0.0))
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
    v.export(os.path.join(out, "new-glenn-launch.json"))
