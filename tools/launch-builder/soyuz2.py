"""Soyuz-2.1b with the Fregat upper stage as it stands at liftoff, for the launch layer: one file built to 46.3 m, +Y up
the vehicle, the engine exits on y = 0.

  python3 soyuz2.py <outdir>      writes soyuz-2-fregat-launch.json (vlib.Vehicle.export);
                                  write-glb-parts.mjs turns it into site/models/soyuz-2-fregat-launch.glb

PUBLISHED (read 2026-12-21):
  - Wikipedia "Soyuz-2" (its infobox, citing Progress RSC and Arianespace's Soyuz user's manual): 46.3 m tall; the
    four boosters 19.6 m long and 2.68 m across; the core (Blok A) 27.1 m long and 2.95 m across; the third stage
    (Blok I) 6.7 m long and 2.66 m across; Fregat 1.875 m long and 3.44 m across (inside the fairing, not drawn).
  - registry/rockets.yaml `soyuz-2`: RD-107A on each booster and RD-108A on the core, four main chambers each; the
    traditional scheme of grey body, white nose and orange tail (collectSPACE, Space Daily on the 2021 livery).

OURS, read off public pictures (looked at only; none is traced, copied or shipped):
  - the fairing's diameter, about 3.7 m: 1.38 times the 2.66 m third stage in the photographs of the GLONASS-K2 launch
    from Plesetsk. That is NOT the 4.11 m ST fairing of the Kourou and OneWeb flights that the rockets.yaml row cites:
    the Russian Fregat flights photographed fly the narrower one. Its length, 11.5 m, is what the published 46.3 m
    leaves above the core, the lattice and the third stage; its split into a 1.3 m base cone, a 7.5 m cylinder and a
    2.7 m nose is ours;
  - the 1.0 m lattice between the core and the third stage (what the published lengths leave, as measured too);
  - the core's narrow tail (about 2.05 m) widening to 2.95 m above the boosters, the boosters' lean onto the core, the
    lengths of their cones and tails, the bands of colour (the orange tails and white bands of the boosters, the white
    band at the top of the core, the orange, grey and white bands of the third stage), the air vanes, the chambers and
    verniers' sizes.
  Pictures: Wikimedia Commons "Soyuz 2.1b GLONASS-K2 13L launch 01" and "... 04" (CC BY 4.0), "Soyuz 2.1b engines"
  (CC BY 4.0), "Expedition 72 Soyuz Rollout (NHQ202409080028)" (NASA, public domain). No flag, lettering, logo or
  sticker is drawn: those are decals and change from flight to flight. Frost is not drawn.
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

TOTAL = 46.3
CORE_LEN = 27.1
LATTICE = 1.0
S3_LEN = 6.7
Y_S3 = CORE_LEN + LATTICE
Y_FAIRING = Y_S3 + S3_LEN
R_CORE = 2.95 / 2
R_TAIL = 2.05 / 2        # ours
R_S3 = 2.66 / 2
R_F = 3.7 / 2            # ours: see the docstring
B_LEN = 19.6
R_B = 2.68 / 2
B_Y0 = 1.25              # ours: the booster base shield, its chamber exits level with the core's
B_D0 = R_TAIL + R_B + 0.06   # booster axis at its base, from the core axis
B_TIP = 0.16

GREY = "#959CA3"
GREY_D = shade(GREY, 0.88)
WHITE = "#EDEFF0"
ORANGE = "#D8742F"
BELL = "#A9AEB4"
BELL_IN = "#B0482E"      # the red-orange inside the chambers in the rollout photographs
METAL = "#9A9FA6"
DARK = "#2E3034"
SHIELD = "#C9C2B0"       # the base heat shields


def frame_at(deg):
    a = math.radians(deg)
    rh = V(math.cos(a), 0, math.sin(a))
    th = V(-math.sin(a), 0, math.cos(a))
    up = V(0, 1, 0)
    return rh, th, up, np.column_stack([th, up, rh])


def chambers(s, label, cx, cz, n_main, spread, y_top, rt, re, length, verniers, rv=0.17, vdist=None, vaz=0.0):
    for k in range(n_main):
        a = math.radians(45 + 90 * k + vaz)
        x, z = cx + spread * math.cos(a), cz + spread * math.sin(a)
        s.bell(label, y_top, rt, re, length, BELL, x=x, z=z, seg=18, n=8, p=1.7, ribs=1, inner_col=BELL_IN)
    vd = vdist if vdist is not None else spread * 2.0
    for k in range(verniers):
        a = math.radians(vaz + (360.0 / verniers) * k)
        x, z = cx + vd * math.cos(a), cz + vd * math.sin(a)
        s.bell(label + "-vernier", y_top - 0.25, rv * 0.35, rv, length * 0.55, BELL, x=x, z=z, seg=12, n=6, p=1.6, inner_col=BELL_IN)
        s.body(label + "-vernier-mount", "#7E838A", frustum((x, y_top - 0.25, z), (x, y_top + 0.15, z), rv * 0.6, rv * 0.6, 8))


def core(seg):
    s = Stage("core")
    # RD-108A: four main chambers and four verniers round them
    chambers(s, "rd108", 0.0, 0.0, 4, 0.4, 1.45, 0.12, 0.37, 1.45, 4, rv=0.18, vdist=0.86, vaz=0.0)
    s.plate_disc("core-shield", 1.45, R_TAIL, SHIELD, up=False, seg=seg)
    # the narrow tail, widening through the boosters to the full 2.95 m above them, the white band and the neck
    prof = [(1.45, R_TAIL), (3.6, R_TAIL), (8.0, 1.12), (13.0, 1.28), (19.2, R_CORE), (24.4, R_CORE)]
    s.add("core-body", "body", GREY, lib.lathe((0, 0, 0), (0, 1, 0), prof, seg))
    s.add("core-tail-band", "body", ORANGE, frustum((0, 1.45, 0), (0, 2.6, 0), R_TAIL + 0.01, R_TAIL + 0.01, seg, caps=False))
    s.barrel("core-upper", 24.4, 25.9, R_CORE, GREY, seg=seg)
    s.barrel("core-white", 25.9, 26.7, R_CORE, WHITE, seg=seg)
    s.cone("core-neck", 26.7, CORE_LEN, R_CORE, R_S3 + 0.02, GREY_D, seg=seg)
    for y in (10.5, 16.8, 21.5):
        r = np.interp(y, [p[0] for p in prof], [p[1] for p in prof])
        s.ring("core-weld", y, float(r), 0.05, GREY_D, lift=0.01, seg=seg)
    # cable tunnels between the boosters
    for a in (45, 225):
        rh, th, up, Rm = frame_at(a)
        s.body("core-tunnel", "#888F96", box(rh * (R_CORE + 0.08) + up * 22.2, (0.26, 4.4, 0.16), Rm))
    return s


def lattice_and_third(seg):
    s = Stage("stage3")
    s.truss_band("lattice", CORE_LEN, Y_S3, R_S3 - 0.05, R_S3 - 0.05, "#3F4246", n=14, tube=0.05)
    s.add("lattice-floor", "body", DARK, lib.disc((0, CORE_LEN + 0.05, 0), V(0, 1, 0), R_S3 - 0.1, seg))
    s.bell("rd0124", Y_S3 + 0.1, 0.12, 0.36, 0.9, BELL, seg=16, n=6, inner_col="#3A3C41")
    y = Y_S3
    for top, col in ((2.4, ORANGE), (1.3, GREY), (2.1, WHITE), (S3_LEN - 5.8, GREY)):
        s.barrel("s3", y, y + top, R_S3, col, seg=seg)
        y += top
    s.ring("s3-aft-ring", Y_S3 + 0.05, R_S3, 0.1, "#55595E", lift=0.02, seg=seg)
    s.ring("s3-mid-ring", Y_S3 + 2.4, R_S3, 0.06, "#7A8087", lift=0.015, seg=seg)
    for a in (0, 180):
        s.pad("s3-tunnel", Y_S3 + 3.4, a, R_S3, (0.22, 5.8, 0.1), "#A6ACB2")
    return s


def fairing(seg):
    s = Stage("fairing")
    base = Y_FAIRING
    length = TOTAL - base
    cone, nose = 1.3, 2.7
    cyl = length - cone - nose
    pts = [(0.0, R_S3 + 0.03), (cone, R_F), (cone + cyl, R_F)]
    # a slightly convex cone to a small rounded tip
    tip_r = 0.16
    for i in range(1, 13):
        t = i / 12
        pts.append((cone + cyl + (nose - tip_r) * t, tip_r + (R_F - tip_r) * (1 - t) ** 0.82))
    for i in range(1, 4):
        a = math.radians(90 * i / 3)
        pts.append((length - tip_r + tip_r * math.sin(a), max(tip_r * math.cos(a), 1e-3)))
    s.add("fairing-skin", "body", WHITE, lib.lathe((0, base, 0), (0, 1, 0), pts, seg))
    for side in (90, 270):
        a = math.radians(side)
        nrm = V(math.cos(a), 0, math.sin(a))
        strip = [rod(nrm * (ra + 0.012) + V(0, base + ya, 0), nrm * (rb + 0.012) + V(0, base + yb, 0), 0.018, 4)
                 for (ya, ra), (yb, rb) in zip(pts[1:-1], pts[2:])]
        s.body("fairing-seam", "#A5A9AE", merge(strip))
    s.ring("fairing-shoulder", base + cone + 0.12, R_F, 0.22, "#D9DCDF", lift=0.01, seg=seg)
    for a in (20, 200):
        s.pad("fairing-vent", base + cone + 1.0, a, R_F, (0.26, 0.26, 0.05), "#B9BDC2")
    return s


def booster(az, seg):
    """One booster (Blok B to G) at azimuth `az`, leaning on the core: four RD-107A chambers and two verniers under the
    base shield, the orange tail with its air vane, the white band, the grey cone to the tip that bears on the core."""
    rh, th, up, Rm = frame_at(az)
    yb, yt = B_Y0, B_Y0 + B_LEN
    tip_d = R_CORE + B_TIP - 0.02
    base_c = rh * B_D0 + up * yb
    tip_c = rh * tip_d + up * yt
    ax = lib.unit(tip_c - base_c)
    L = float(np.linalg.norm(tip_c - base_c))
    s = Stage("booster-%d" % az)

    def band(s0, s1, r0, r1, col, label="b"):
        s.add(label, "body", col, lib.lathe(base_c, ax, [(s0, r0), (s1, r1)], seg))

    # chambers hang straight down from the shield; the two verniers sit on the left and right of the outboard pair
    chambers(s, "rd107", base_c[0] - rh[0] * 0.1, base_c[2] - rh[2] * 0.1, 4, 0.5, yb, 0.13, 0.4, 1.2, 0, vaz=az)
    for k in (-1, 1):
        p = base_c + rh * 0.75 + th * 0.85 * k
        s.bell("rd107-vernier", yb - 0.1, 0.06, 0.17, 0.7, BELL, x=p[0], z=p[2], seg=12, n=6, inner_col=BELL_IN)
    s.add("b-shield", "body", SHIELD, lib.disc(base_c, -ax, R_B, seg))
    # the tail: orange, flaring a little to the base; then the white band; then the long grey cone
    t_end = 3.4
    band(0.0, t_end, R_B + 0.05, R_B, ORANGE, "b-tail")
    band(t_end, t_end + 0.1, R_B + 0.03, R_B + 0.03, "#B85F25", "b-tail-ring")
    band(t_end, 5.9, R_B, R_B, GREY, "b-lower")
    band(5.9, 7.0, R_B, R_B, WHITE, "b-white")
    cone_pts = [(7.0, R_B)]
    for i in range(1, 13):
        t = i / 12
        cone_pts.append((7.0 + (L - 7.0 - 0.3) * t, R_B + (B_TIP - R_B) * t ** 1.08))
    cone_pts.append((L, 0.05))
    s.add("b-cone", "body", GREY, lib.lathe(base_c, ax, cone_pts, seg))
    for sp in (10.5, 14.5):
        r = R_B + (B_TIP - R_B) * ((sp - 7.0) / (L - 7.3)) ** 1.08
        band(sp - 0.03, sp + 0.03, r + 0.01, r + 0.01, GREY_D, "b-weld")
    # the air vane on the outboard face of the tail
    root0 = base_c + rh * (R_B + 0.02) + up * 0.15
    root1 = base_c + rh * (R_B - 0.02) + up * 2.6
    tip = base_c + rh * (R_B + 0.85) + up * 0.15
    s.body("air-vane", ORANGE, lib.plate([root0, tip, root1], 0.1, th))
    s.body("air-vane-edge", "#B85F25", rod(tip, root1, 0.04, 4))
    # the thrust ball at the tip and the aft tie rods to the core
    s.body("b-tip-ball", METAL, lib.sphere(tuple(tip_c - rh * 0.08), 0.16, 5, 10))
    for k in (-1, 1):
        s.body("b-aft-tie", "#7E838A", rod(rh * (R_TAIL + 0.03) + th * 0.35 * k + up * 3.0, base_c - rh * (R_B - 0.1) + th * 0.35 * k + up * 2.5, 0.05, 6))
    return s


def build(seg=44):
    veh = Vehicle("soyuz-2-fregat-launch")
    veh.add("core", core(seg), (0.0, 13.0, 0.0))
    veh.add("stage3", lattice_and_third(seg), (0.0, Y_S3 + 3.0, 0.0))
    veh.add("fairing", fairing(seg), (0.0, Y_FAIRING + 5.0, 0.0))
    for k, az in enumerate((45, 135, 225, 315)):
        rh = V(math.cos(math.radians(az)), 0, math.sin(math.radians(az)))
        veh.add("booster-%s" % "bcdg"[k], booster(az, 28), tuple((rh * (B_D0 - 0.4) + V(0, 9.0, 0)).tolist()))
    return veh


def check_height(veh, want):
    lo, hi = veh.whole().bounds()
    h = hi[1] - lo[1]
    print("  %s: %.2f m tall (want %.2f), %.2f m across, base at %.2f" % (veh.name, h, want, max(hi[0] - lo[0], hi[2] - lo[2]), lo[1]))
    assert abs(h - want) < 0.05, (veh.name, h, want)


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "out")
    os.makedirs(out, exist_ok=True)
    v = build()
    check_height(v, TOTAL)
    v.export(os.path.join(out, "soyuz-2-fregat-launch.json"))
