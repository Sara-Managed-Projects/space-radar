"""Rocket Lab Electron as it stands at liftoff, for the launch layer (internal #409): one file, built to the 18 m of its
row in registry/rockets.yaml, +Y up the vehicle, the engine exits on y = 0.

  python3 electron.py <outdir>      writes electron-launch.json (vlib.Vehicle.export);
                                    tools/launch-builder/build.sh turns it into site/models/electron-launch.glb

PUBLISHED (rockets.yaml `electron`, Wikipedia "Rocket Lab Electron" and "Rutherford (rocket engine)", reporting the
payload user's guide): 18 m tall, 1.2 m across, a carbon-composite airframe; nine Rutherford engines on the first
stage, "eight engines surrounding a central ninth"; the first stage 12.1 m, the second stage 2.4 m, the fairing
2.5 m long and 1.2 m across.

OURS, read off public pictures (looked at only; none is traced, copied or shipped): the metre between the second
stage and the fairing (the kick stage's ring: 18 - 12.1 - 2.4 - 2.5), the bare-metal bands at the aft skirt, at the
top of the first stage and under the fairing, and their heights; the fairing's 1.3 m of cylinder and its ogive;
the ring of eight engines 0.4 m out and the bells' 0.24 m exits; the black raceway, the umbilical plate and the
pods on the aft band; the gold-coloured edge of the fairing halves. Pictures: Commons 'Electron Rocket Diagram.png'
(CC BY-SA 4.0, proportions), 'RocketLab Electron California Science Center.jpg' (CC0, a flown first stage up
close: the bands, the umbilical, the carbon), NASA's PREFIRE launch photographs (public domain: the base and the
nine engines at ignition, the stack at night) and 'Rocket Lab PREFIRE Integration' (public domain: a fairing half,
black with a gold-coloured edge). No lettering, flag or logo is drawn: those are decals.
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

TOTAL = 18.0
R = 0.6
Y_S1 = 12.1               # published first stage
Y_S2 = Y_S1 + 2.4         # published second stage
Y_FAIR = TOTAL - 2.5      # published fairing length
ENG_H = 0.42              # the bells below the base plate (ours)

CARBON = "#25282C"
CARBON_HI = "#2F3337"
FAIR = "#17181B"
METAL = "#A3A7AC"
METAL_DK = "#7E8388"
GOLD = "#B49A5E"
BELL = "#6F737A"


def first_stage(seg):
    s = Stage("stage1")
    y0 = ENG_H
    # nine Rutherfords: one in the middle, eight on a ring
    for k in range(9):
        if k == 0:
            x = z = 0.0
        else:
            a = math.radians(22.5 + 45 * (k - 1))
            x, z = 0.4 * math.cos(a), 0.4 * math.sin(a)
        s.bell("rutherford", y0, 0.05, 0.12, ENG_H - 0.0048, BELL, x=x, z=z, seg=18, n=8, p=1.7, inner_col="#3A3C40")
        s.body("rutherford-head", "#4E5257", frustum((x, y0 - 0.04, z), (x, y0 + 0.06, z), 0.07, 0.07, 10))
    s.plate_disc("base-plate", y0, R - 0.02, "#8F8A7E", up=False, seg=seg)
    s.ring("base-rim", y0 + 0.04, R, 0.08, METAL_DK, lift=0.01, seg=seg)
    # the aft skirt, carbon, then the bare-metal band with its pods and umbilical plate
    s.barrel("aft-skirt", y0, 2.25, R, CARBON, seg=seg, welds=1, weld_col=CARBON_HI)
    s.barrel("aft-band", 2.25, 2.62, R + 0.004, METAL, seg=seg)
    for a in (40, 220):
        s.pad("aft-pod", 2.0, a, R, (0.12, 0.38, 0.07), METAL_DK)
    s.pad("umbilical-plate", 1.3, 300, R, (0.3, 0.5, 0.03), "#3B3F44")
    # the tanks: carbon in long panels, a seam where the oxygen and kerosene tanks meet
    s.barrel("tanks", 2.62, Y_S1 - 0.42, R, CARBON, seg=seg, welds=2, weld_col=CARBON_HI, weld_w=0.03, panels=4, tint=0.015)
    s.ring("tank-joint", 8.3, R, 0.05, "#1E2124", lift=0.006, seg=seg)
    s.body("raceway", "#1B1D20", rod(V(0, 2.7, 0) + V(math.cos(math.radians(120)), 0, math.sin(math.radians(120))) * (R + 0.03),
                                       V(0, Y_S1 - 0.5, 0) + V(math.cos(math.radians(120)), 0, math.sin(math.radians(120))) * (R + 0.03), 0.035, 6))
    # the interstage band at the top of the first stage
    s.barrel("interstage-band", Y_S1 - 0.42, Y_S1, R + 0.004, METAL, seg=seg)
    s.ring("sep-line", Y_S1, R, 0.02, "#55595E", lift=0.008, seg=seg)
    return s


def second_stage(seg):
    s = Stage("stage2")
    s.barrel("s2-tanks", Y_S1, Y_S2, R, CARBON, seg=seg, welds=1, weld_col=CARBON_HI, panels=2, tint=0.015)
    # the kick stage's ring under the fairing: carbon, then a bare band with three small hatches
    s.barrel("kick-housing", Y_S2, Y_FAIR - 0.36, R, CARBON_HI, seg=seg)
    s.barrel("fairing-base-band", Y_FAIR - 0.36, Y_FAIR, R + 0.004, METAL, seg=seg)
    for a in (0, 120, 240):
        s.pad("band-hatch", Y_FAIR - 0.18, a, R + 0.004, (0.14, 0.12, 0.012), METAL_DK)
    return s


def fairing(seg):
    s = Stage("fairing")
    base, length = Y_FAIR, TOTAL - Y_FAIR
    cyl = 1.3
    L = length - cyl
    rho = (R * R + L * L) / (2 * R)
    pts = [(0.0, R), (cyl, R)]
    for i in range(1, 18):
        d = L * i / 17
        pts.append((cyl + d, max(0.004, math.sqrt(max(0.0, rho * rho - d * d)) + R - rho)))
    s.add("fairing-skin", "body", FAIR, lib.lathe((0, base, 0), (0, 1, 0), pts, seg))
    # the two halves: a gold-coloured edge along each seam
    for side in (90, 270):
        a = math.radians(side)
        nrm = V(math.cos(a), 0, math.sin(a))
        strip = [rod(nrm * (ra + 0.006) + V(0, base + ya, 0), nrm * (rb + 0.006) + V(0, base + yb, 0), 0.012, 4)
                 for (ya, ra), (yb, rb) in zip(pts[:-1], pts[1:]) if rb > 0.03]
        s.body("fairing-seam", GOLD, merge(strip))
    s.ring("fairing-base-edge", base + 0.02, R, 0.03, GOLD, lift=0.006, seg=seg)
    return s


def check_height(veh, want):
    lo, hi = veh.whole().bounds()
    h = hi[1] - lo[1]
    print("  %s: %.2f m tall (row %.2f), %.2f m across, base at %.2f" % (veh.name, h, want, max(hi[0] - lo[0], hi[2] - lo[2]), lo[1]))
    assert abs(h - want) < 0.05, (veh.name, h, want)


def build(seg=40):
    veh = Vehicle("electron-launch")
    veh.add("stage1", first_stage(seg), (0.0, 0.0, 0.0))
    veh.add("stage2", second_stage(seg), (0.0, 0.0, 0.0))
    veh.add("fairing", fairing(seg), (0.0, 0.0, 0.0))
    return veh


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "out")
    os.makedirs(out, exist_ok=True)
    v = build()
    check_height(v, TOTAL)
    v.export(os.path.join(out, "electron-launch.json"))
