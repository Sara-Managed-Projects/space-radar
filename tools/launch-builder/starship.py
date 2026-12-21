"""Starship V3 on the pad: Super Heavy V3 with its integrated hot-staging ring, and the V3 ship, for the launch layer (internal
#127, #409): one file, built to the height of the `starship` row of registry/rockets.yaml (124.4 m), +Y up, the booster's
engine exits on y = 0.

  python3 starship.py <outdir>      writes starship-launch.json (vlib.Vehicle.export); build.sh makes site/models/starship-launch.glb

WHAT IS PUBLISHED (rockets.yaml `starship`, Wikipedia SpaceX Starship read 2026-12-12): 124.4 m for V3, 9 m across both stages,
bare stainless steel, 33 Raptors on the booster as 3 in the centre, 10 in an inner ring and 20 in an outer ring; six on the
ship, three of them vacuum Raptors; the booster's hot-staging ring built into it from V3; three grid fins on the V3 booster in
place of four.

OURS, read off public pictures (looked at only; none is traced, copied or shipped): the split of the height between the
booster (72.3 m with its ring) and the ship (52.1 m); the ring's open lattice of triangles, the two flat chines at the
booster's base, the raceway down one side, the size and place of the three fins and the bare Raptor 3 engines under a
thrust ring (NASA's public-domain photographs of the 1.2 % SpaceX Super Heavy V3 wind-tunnel model at Ames, ACD25-0156);
the ship's black heat-shield tiles over its windward half and nose, its two aft and two smaller forward flaps (photographs
of flights 5 and 11 on Wikimedia Commons, CC BY 2.0 and CC BY-SA 4.0). The tiles are drawn as one black field: the
hexagons are 30 cm across and no single one reads at any distance the map draws a rocket at. No lettering, flag or frost.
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

R = 4.5
STEEL = "#B7BBC0"           # bare 30X stainless, in daylight
STEEL_D = "#8F9399"
STEEL_DD = "#5E6267"
WELD = "#A3A7AC"
TILE = "#1D1E21"            # the black hexagonal heat-shield tiles
TILE_EDGE = "#2C2D31"
RING = "#3E4146"            # the hot-staging ring's lattice
RAPTOR = "#9A9EA4"
RAPTOR_IN = "#3A3C40"

BOOSTER_TOP = 72.3          # the top of the integrated hot-staging ring
RING_H = 2.3
BODY_TOP = BOOSTER_TOP - RING_H
SHIP_LEN = 52.1
TOTAL = 124.4
SEG = 64
WINDWARD = 180.0            # the ship's tiled side faces -X


def ring_xz(r, deg):
    a = math.radians(deg)
    return r * math.cos(a), r * math.sin(a)


def frame_at(deg):
    a = math.radians(deg)
    rh = V(math.cos(a), 0, math.sin(a))
    th = V(-math.sin(a), 0, math.cos(a))
    up = V(0, 1, 0)
    return rh, th, up, np.column_stack([th, up, rh])


def partial_lathe(y0, profile, a0, a1, seg, lift=0.0):
    """A surface of revolution over the azimuths a0..a1 (degrees) only: `profile` is [(y, r)], each r raised by `lift`."""
    n = max(2, int(round(seg * (a1 - a0) / 360.0)))
    P, F = [], []
    rows = len(profile)
    for i in range(n + 1):
        a = math.radians(a0 + (a1 - a0) * i / n)
        c, s = math.cos(a), math.sin(a)
        for (y, r) in profile:
            rr = r + lift if r > 1e-3 else 0.0
            P.append([rr * c, y0 + y, rr * s])
    for i in range(n):
        for j in range(rows - 1):
            a, b = i * rows + j, (i + 1) * rows + j
            F.append([a, a + 1, b + 1])
            F.append([a, b + 1, b])
    return np.array(P, dtype=float), np.array(F, dtype=np.int64)


# ------------------------------------------------------------------------------------------------- Super Heavy V3
def raptor(s, x, z, top, length, re, rt=0.22, seg=12, label="raptor"):
    """A Raptor 3 as the wind-tunnel model shows it: a bare bell under a short powerhead, nothing shielding it."""
    s.bell(label, top, rt, re, length, RAPTOR, x=x, z=z, seg=seg, n=4, p=1.7, ribs=0, inner_col=RAPTOR_IN)
    s.body(label + "-head", STEEL_DD, frustum((x, top, z), (x, top + 0.75, z), 0.36, 0.30, 8))


def booster():
    s = Stage("super-heavy")
    # 33 Raptors: 3 + 10 + 20, the outer twenty fixed under the thrust ring
    top = 1.75
    for k in range(3):
        x, z = ring_xz(0.85, 120 * k + 30)
        raptor(s, x, z, top, 1.75, 0.64)
    for k in range(10):
        x, z = ring_xz(2.35, 36 * k + 18)
        raptor(s, x, z, top, 1.75, 0.64)
    for k in range(20):
        x, z = ring_xz(3.75, 18 * k)
        raptor(s, x, z, top + 0.2, 1.95, 0.64)
    s.plate_disc("thrust-dome", 2.4, 3.2, "#4A4D52", up=False, seg=SEG)
    # the thrust ring: the dark castellated band the outer engines hang from
    s.barrel("thrust-ring", 2.2, 3.4, R, "#55595E", seg=SEG, welds=1, weld_col="#3E4146")
    s.ring("thrust-ring-lip", 2.2, R, 0.12, "#6B6F75", lift=0.05, seg=SEG)
    s.plate_disc("aft-plate", 2.2, R + 0.05, "#2F3236", up=False, seg=SEG, r_in=3.3)
    for k in range(40):
        s.pad("castellation", 2.75, 9 * k, R, (0.35, 0.5, 0.1), "#4A4E53")
    # the steel body in its rings, every other weld drawn
    s.barrel("body", 3.4, BODY_TOP, R, STEEL, seg=SEG, welds=18, weld_col=WELD, panels=6, tint=0.015, weld_w=0.08)
    # the raceway down one side, and its brackets
    h = BODY_TOP - 4.2
    s.pad("raceway", 3.8 + h / 2, 0.0, R, (0.6, h, 0.35), STEEL_D)
    for k in range(int(h // 3.0)):
        s.pad("raceway-clamp", 5.0 + 3.0 * k, 0.0, R, (0.8, 0.18, 0.42), STEEL_DD)
    # two flat chines at the base, opposite each other, tapering to a point at the top
    for a in (90.0, 270.0):
        rh, th, up, Rm = frame_at(a)
        y0, y1, out = 3.4, 17.0, 1.05
        pts = [rh * R + up * y0, rh * (R + out) + up * y0, rh * (R + out) + up * (y1 - 4.0), rh * R + up * y1]
        s.body("chine", STEEL_D, lib.plate(pts, 0.3, th))
        s.body("chine-edge", STEEL_DD, rod(pts[1], pts[2], 0.16, 6))
    # quick-disconnect plate and the chill vents at the base
    s.pad("qd-plate", 5.0, 180.0, R, (2.2, 2.4, 0.25), STEEL_D)
    for a in (45, 135, 225, 315):
        s.pad("vent", 4.2, a, R, (0.6, 0.4, 0.15), STEEL_DD)
    # the forward dome inside the ring, seen through its openings
    s.dome("fwd-dome", BODY_TOP, R - 0.1, 1.3, "#7F848A", up=True, seg=48, n=6)
    return s


def hot_stage_ring():
    """The integrated hot-staging ring: two steel rings and between them an open lattice of triangles."""
    s = Stage("hot-stage-ring")
    y0, y1 = BODY_TOP, BOOSTER_TOP
    s.ring("ring-lo", y0 + 0.12, R - 0.05, 0.24, RING, lift=0.08, seg=SEG)
    s.ring("ring-hi", y1 - 0.12, R - 0.05, 0.24, RING, lift=0.08, seg=SEG)
    n = 24
    bars = []
    for k in range(n):
        a0 = math.radians(360 * k / n)
        a1 = math.radians(360 * (k + 0.5) / n)
        a2 = math.radians(360 * (k + 1) / n)
        p0 = V(R * math.cos(a0), y0 + 0.24, R * math.sin(a0))
        p1 = V(R * math.cos(a1), y1 - 0.24, R * math.sin(a1))
        p2 = V(R * math.cos(a2), y0 + 0.24, R * math.sin(a2))
        bars.append(rod(p0, p1, 0.13, 4))
        bars.append(rod(p1, p2, 0.13, 4))
    s.body("lattice", RING, merge(bars))
    return s


def grid_fin(k):
    """A V3 grid fin: one of three, larger than V2's four, always out (the tower catches the booster by them): a square-celled
    lattice in a thick frame standing straight out from the body just under the ring."""
    a = 90.0 + 120.0 * k
    rh, th, up, Rm = frame_at(a)
    s = Stage("grid-fin-%s" % "abc"[k])
    y = BODY_TOP - 2.6
    L, W, T = 3.1, 3.7, 0.9           # out from the skin, across, thick
    c = rh * (R + L / 2 + 0.25) + up * y
    for dt in (-W / 2, W / 2):
        s.body("fin-frame", STEEL_DD, box(c + th * dt, (0.16, T, L), Rm))
    s.body("fin-frame", STEEL_DD, box(c + rh * (L / 2), (W + 0.16, T, 0.16), Rm))
    s.body("fin-frame", STEEL_DD, box(c - rh * (L / 2), (W + 0.16, T, 0.16), Rm))
    bars = []
    for i in range(1, 8):
        bars.append(box(c + th * (-W / 2 + W * i / 8), (0.05, T * 0.92, L - 0.1), Rm))
    for j in range(1, 7):
        bars.append(box(c + rh * (-L / 2 + L * j / 7), (W - 0.1, T * 0.92, 0.05), Rm))
    s.body("fin-lattice", "#6E7277", merge(bars))
    s.body("fin-root", STEEL_D, box(rh * (R + 0.15) + up * y, (1.6, 1.6, 0.4), Rm))
    s.body("fin-actuator", STEEL_DD, box(rh * (R + 0.2) + up * (y - 1.4), (0.9, 1.1, 0.5), Rm))
    # the catch pin above it
    s.body("catch-pin", STEEL_D, box(rh * (R + 0.45) + up * (y + 1.4) + th * 1.2, (0.5, 0.5, 0.9), Rm))
    return s


# ------------------------------------------------------------------------------------------------- the ship
BARREL = 33.4               # the tanks; above it the 18.7 m nose


def ship_profile():
    pts = [(0.0, R), (BARREL, R)]
    L = SHIP_LEN - BARREL - 0.35
    rho = (R * R + L * L) / (2 * R)
    for i in range(1, 17):
        d = L * i / 16
        pts.append((BARREL + d, max(0.9, math.sqrt(rho * rho - d * d) + R - rho)))
    # the blunt tip: a cap over the last 0.9 m radius
    for i in range(1, 4):
        t = math.radians(90 * i / 3)
        pts.append((SHIP_LEN - 0.35 + 0.35 * math.sin(t), 0.9 * math.cos(t) + (1e-3 if i == 3 else 0.0)))
    return pts


def ship(y0):
    s = Stage("ship")
    prof = ship_profile()
    # the steel skin all round, and over its windward half the tiles, standing 4 cm proud
    s.add("ship-skin", "body", STEEL, lib.lathe((0, y0, 0), (0, 1, 0), prof, SEG))
    tiled = [(y, r) for (y, r) in prof if y >= 0.6]
    s.add("tiles", "body", TILE, partial_lathe(y0, [(0.6, R)] + tiled[1:], WINDWARD - 92, WINDWARD + 92, SEG, lift=0.04))
    # the tile field's edge, a slightly lighter line down both sides
    for side in (-92, 92):
        a = math.radians(WINDWARD + side)
        nrm = V(math.cos(a), 0, math.sin(a))
        strip = [rod(nrm * (ra + 0.07) + V(0, y0 + ya, 0), nrm * (rb + 0.07) + V(0, y0 + yb, 0), 0.06, 4)
                 for (ya, ra), (yb, rb) in zip(tiled[:-1], tiled[1:]) if ra > 1.0 and rb > 1.0]
        s.body("tile-edge", TILE_EDGE, merge(strip))
    # welds of the barrel, on the leeward (steel) side only
    for k in range(1, 18):
        y = y0 + BARREL * k / 18
        s.add("weld", "body", WELD, partial_lathe(y - 0.04, [(0, R), (0.08, R)], WINDWARD + 92, WINDWARD + 268, SEG, lift=0.012))
    # the aft skirt's base: the heat-shield plate and six engines (three vacuum bells round three sea-level ones)
    s.plate_disc("aft-plate", y0, R, "#2A2C30", up=False, seg=SEG)
    for k in range(3):
        x, z = ring_xz(2.75, 120 * k + 60)
        s.bell("rvac-%d" % k, y0 + 0.2, 0.3, 1.15, 2.6, RAPTOR, x=x, z=z, seg=16, n=5, p=1.8, ribs=0, inner_col=RAPTOR_IN)
    for k in range(3):
        x, z = ring_xz(1.0, 120 * k)
        s.bell("rsl-%d" % k, y0 + 0.2, 0.22, 0.64, 1.7, RAPTOR, x=x, z=z, seg=12, n=4, p=1.7, ribs=0, inner_col=RAPTOR_IN)
    # the leeward raceway and the forward shroud for the flap actuators
    s.pad("ship-raceway", y0 + 17.0, WINDWARD + 180, R, (0.45, 28.0, 0.25), STEEL_D)
    return s


def flap(name, y0, yb, yt, root_out, tip_out, az, nose=False):
    """One flap: a plate standing out from the side at azimuth `az`, from height yb to yt, `root_out` at the bottom and
    `tip_out` at the top. Tiled black on its windward face, steel on the other."""
    rh, th, up, Rm = frame_at(az)
    s = Stage(name)
    prof = ship_profile()

    def r_at(y):
        for (ya, ra), (yb_, rb) in zip(prof[:-1], prof[1:]):
            if ya <= y <= yb_:
                return ra + (rb - ra) * (y - ya) / max(1e-6, yb_ - ya)
        return R
    rb_, rt_ = r_at(yb), r_at(yt)
    pts = [rh * rb_ + up * (y0 + yb), rh * (rb_ + root_out) + up * (y0 + yb + 0.8),
           rh * (rt_ + tip_out) + up * (y0 + yt - 0.4), rh * rt_ + up * (y0 + yt)]
    wv = V(math.cos(math.radians(WINDWARD)), 0, math.sin(math.radians(WINDWARD)))
    side = th if float(np.dot(th, wv)) > 0 else -th
    s.body(name + "-steel", STEEL_D, lib.plate([p - side * 0.12 for p in pts], 0.22, side))
    s.body(name + "-tiles", TILE, lib.plate([p + side * 0.1 for p in pts], 0.18, side))
    s.body(name + "-hinge", STEEL_DD, rod(pts[0] + rh * 0.1, pts[3] + rh * 0.1, 0.25, 6))
    s.body(name + "-shroud", STEEL_D if not nose else TILE, box(rh * (rb_ + 0.2) + up * (y0 + yb + 0.6), (1.3, 1.6, 0.6), Rm))
    return s


def build():
    veh = Vehicle("starship-launch")
    veh.add("super-heavy", booster(), (0.0, 36.0, 0.0))
    veh.add("hot-stage-ring", hot_stage_ring(), (0.0, BODY_TOP + RING_H / 2, 0.0))
    for k in range(3):
        veh.add("grid-fin-%s" % "abc"[k], grid_fin(k), (0.0, BODY_TOP - 2.6, 0.0))
    y0 = BOOSTER_TOP
    veh.add("ship", ship(y0), (0.0, y0 + 20.0, 0.0))
    # aft flaps on the sides, a little to windward; the V3 forward flaps smaller and moved to leeward
    for tag, sgn in (("a", 1), ("b", -1)):
        veh.add("aft-flap-" + tag, flap("aft-flap-" + tag, y0, 0.6, 11.4, 3.4, 2.4, WINDWARD + sgn * 84), (0.0, y0 + 6.0, 0.0))
        veh.add("fwd-flap-" + tag, flap("fwd-flap-" + tag, y0, 37.0, 44.6, 2.4, 1.3, WINDWARD + sgn * 100, nose=True), (0.0, y0 + 41.0, 0.0))
    return veh


def check_height(veh, want):
    lo, hi = veh.whole().bounds()
    h = hi[1] - lo[1]
    print("  %s: %.2f m tall (row %.2f), %.2f m across, base at y = %.2f" % (veh.name, h, want, max(hi[0] - lo[0], hi[2] - lo[2]), lo[1]))
    assert abs(h - want) < 0.35 and abs(lo[1]) < 0.05, (veh.name, h, want, lo[1])


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "out")
    os.makedirs(out, exist_ok=True)
    v = build()
    check_height(v, TOTAL)
    v.export(os.path.join(out, "starship-launch.json"))
