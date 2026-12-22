"""Vulcan Centaur as it stands at liftoff, for the launch layer (internal #409): VC2S (two GEM 63XL), VC4S (four) and VC4L
(four, the long fairing), one builder, three files, each built to the height of its row in registry/rockets.yaml, +Y up the vehicle, the
BE-4 exits on y = 0.

  python3 vulcan.py <outdir> [vulcan-vc2s|vulcan-vc4s|vulcan-vc4l|vulcan-vc6l]   writes <variant>-launch.json

PUBLISHED (rockets.yaml `vulcan-vc2s`/`vulcan-vc4s`; Wikipedia "Vulcan Centaur", read 2026-12-21, citing ULA's poster and the
Northrop Grumman propulsion catalogue): 61.6 m with the standard fairing and 67.3 m with the long one, whose length is 21.3 m
(so the standard fairing is 15.6 m: DERIVED, 21.3 - (67.3 - 61.6)); 5.4 m across the first stage, the Centaur V and the
fairing; the first stage 33.3 m with two BE-4; the Centaur V (CV-HE) 12.6 m with two RL10; the GEM 63XL 21.98 m (865.3 in)
long and 1.62 m (63.7 in) across.

OURS, read off NASA and U.S. Space Force photographs on Wikimedia Commons (public domain, looked at only): "CLPS PM-1
Astrobotic-ULA Rollout for Launch (KSC-20240105-PH-CSH01 0040)" and "(0011) Cropped", "Centaur V (CLPS PM-1 ... Rollout) (cropped)",
"Vulcan Cert 2 Launch (cropped)", "Vulcan Launches First Amazon Leo Mission ... (10134871)": the stations of the dark aft band,
the dark ring at the top of the first stage, the ribbed interstage and forward skirt, the Centaur's foam texture and the boxes
across it, the fairing's 6.5 m of cylinder and 9.1 m ogive, the row of vents near its base, the boosters' 3.4 m noses, their
place 3.7 m from the core's axis, the pairs of the VC4S at 35 degrees either side, the struts, the BE-4 nozzles' visible size.
WHITE, NOT ORANGE: no orange foam is visible on any of the photographs. The first stage reads light grey beside the white
Centaur and fairing, and carries a large red and dark-grey painted design, drawn here as colour regions of the tank's own surface on its photographed
side only (see painted_tank; internal #409, third batch). The same design is drawn on the VC4S and VC4L: the photographs
read here are of VC2S flights.
VC4L: the long fairing, 21.3 m, the stack 67.3 m (both published); its cylinder is 5.7 m longer than the standard one's.
No logo, flag or lettering is drawn.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
sys.path.insert(0, os.path.join(HERE, "..", "vostok-builder"))
sys.path.insert(0, HERE)
from vlib import Vehicle  # noqa: E402
import lib  # noqa: E402
from lib import V, box, frustum, rod, merge  # noqa: E402
from stagelib import Stage, shade  # noqa: E402
from ariane6 import blunt_ogive, frame_at, check_height  # noqa: E402

TOTAL = 61.6             # with the standard fairing (15.6 m)
TOTAL_LONG = 67.3        # with the long fairing (21.3 m), published
RC = 2.7
RB = 0.81                # GEM 63XL, 1.62 m
B_LEN = 21.98
B_DIST = RC + RB + 0.18  # ours
B_BOTTOM = 0.55          # the booster nozzle's exit (ours)
B_NOSE = 3.4             # ours
Y_STAGE1 = 33.3          # the first stage's top
Y_FAIRING = TOTAL - 15.6  # 46.0: the fairing's base (derived, see above); the same with the long fairing, which only adds length
OGIVE_LEN = 9.1          # ours: the same ogive on both fairings, the long one has 5.7 m more cylinder
VARIANTS = {             # boosters' azimuths, total height
    "vulcan-vc2s": ((0, 180), TOTAL),
    "vulcan-vc4s": ((35, 145, 215, 325), TOTAL),
    "vulcan-vc4l": ((35, 145, 215, 325), TOTAL_LONG),
    "vulcan-vc6l": ((325, 0, 35, 145, 180, 215), TOTAL_LONG),   # six GEM 63XL, three each side of the raceways (ours)
}

WHITE = "#EDEEF0"
STAGE1 = "#D7DADE"       # the first stage reads light grey beside the white Centaur and fairing in every daylight photograph
RED = "#C1272D"          # the painted design on the first stage (see painted_tank)
GREY = "#5D6168"
MIDGREY = "#A4A8AE"      # the intertank band
FOAM = "#E8E9EA"
RIB = "#D3D6D9"
DARK = "#2C2E32"
AFT = "#4A4D52"
NOZ = "#3B3E43"
METAL = "#8E939A"
GOLD = "#B09A6A"


# THE PAINTED DESIGN on the first stage, as colour regions of the tank's own faces (painted_tank): no lettering, flag or logo.
# Read off two public-domain photographs (looked at only): NASA's "CLPS PM-1 Astrobotic-ULA Rollout for Launch
# (KSC-20240105-PH-CSH01 0040)", the side facing its camera in daylight, and the U.S. Space Force's "ULA's Vulcan VC2S rocket
# launch (8192438)", a later flight showing the same red shape. Coordinates: v from 0 at the top of the aft band to 1 at the
# dark forward ring; azimuth in degrees from DESIGN_AZ, the middle of the side the rollout photograph sees (the first booster
# 40 degrees to its right). ALL OURS. Only that side is drawn: no public-domain photograph read here shows the far side
# clearly, so the far side stays the stage's grey rather than a guess. The red reaches past the left edge of the photographed
# side (the Space Force hangar photograph shows red wrapping further round) and is cut at -120 degrees.
DESIGN_AZ = -80.0
RED_FLAME = [  # v, left edge, right edge
    (0.86, -46, -42), (0.82, -70, -20), (0.78, -100, -4), (0.74, -120, 8), (0.70, -120, 13), (0.64, -120, 17),
    (0.58, -120, 13), (0.52, -120, 2), (0.46, -120, -14), (0.40, -120, -30), (0.36, -120, -52), (0.33, -120, -100)]
GREY_BAND = [  # v, centre; 20 degrees wide
    (0.56, 30), (0.50, 0), (0.44, -26), (0.38, -40), (0.32, -40), (0.26, -26), (0.20, -2), (0.13, 26), (0.06, 50), (0.0, 60)]
RED_TONGUE = [  # v, left edge, right edge: the second red shape, right of the grey band
    (0.44, 52, 58), (0.40, 38, 72), (0.34, 26, 84), (0.28, 22, 88), (0.22, 34, 88), (0.17, 56, 88), (0.14, 80, 88)]


def _interp(table, v):
    rows = sorted(table)
    if v <= rows[0][0]:
        return rows[0][1:]
    for a, b in zip(rows[:-1], rows[1:]):
        if a[0] <= v <= b[0]:
            t = (v - a[0]) / (b[0] - a[0])
            return tuple(x + (y - x) * t for x, y in zip(a[1:], b[1:]))
    return rows[-1][1:]


RED_DARK = "#8F1F26"     # the red where it crosses the intertank band (the rollout photograph)
BAND = (16.9, 18.3)      # the intertank band, mid grey (ours)


def _table_az(table_val, az0):
    return az0 - table_val      # the tables' azimuths grow to the photograph's right, the model's the other way


def painted_tank(s, y0, y1, r, az0, seg=40, rows=30):
    """The first stage's tank as one surface, its faces split along the painted design's outline and each coloured red,
    dark grey, mid grey (the intertank band) or the stage's light grey: no second layer for the depth buffer to fight.
    Each row of faces runs between two heights; across it, every edge of the design (a curve of azimuth against height)
    cuts the row, the pieces between neighbouring edges are faces, each coloured by what lies at its middle; pieces wider
    than 360/seg degrees are split again so the tank stays round."""
    def v_of(y):
        return (y - y0) / (y1 - y0)

    SHAPES = (("red", RED_FLAME, 0.33, 0.86), ("grey", GREY_BAND, 0.0, 0.56), ("red2", RED_TONGUE, 0.14, 0.44))

    def edges(name, table, v):
        if name == "grey":
            c = _interp(GREY_BAND, v)[0]
            return [c - 10, c + 10]
        return list(_interp(table, v))

    def colour(v, t, y):
        # t: the design's azimuth (degrees, -180..180), v: 0..1 up the tank, y: metres
        band = BAND[0] <= y <= BAND[1]
        if 0.0 <= v <= 0.56:
            c = _interp(GREY_BAND, v)[0]
            if abs(t - c) <= 10:
                return GREY
        for table, lo, hi in ((RED_FLAME, 0.33, 0.86), (RED_TONGUE, 0.14, 0.44)):
            if lo <= v <= hi:
                l, rr = _interp(table, v)
                if l <= t <= rr:
                    return RED_DARK if band else RED
        return MIDGREY if band else STAGE1

    # row heights: `rows` even rows up to the design's top (v 0.86), one row above it; the band's edges and the design's
    # tips are row edges too
    ytop = y0 + (y1 - y0) * 0.86
    ys = set(y0 + (ytop - y0) * i / rows for i in range(rows + 1)) | {y1}
    ys |= set(BAND) | {y0 + (y1 - y0) * v for v in (0.14, 0.33, 0.44, 0.56, 0.86)}
    ys = sorted(ys)
    step = 360.0 / seg
    faces = {}
    for ya, yb in zip(ys[:-1], ys[1:]):
        va, vb, vm = v_of(ya), v_of(yb), v_of((ya + yb) / 2)
        ea, eb = [], []
        for name, table, lo, hi in SHAPES:
            if not (lo < vm < hi):
                continue
            # a shape whose tip falls inside this row keeps the middle's edges at both ends (a short vertical cut)
            a_ = edges(name, table, va) if lo <= va <= hi else edges(name, table, vm)
            b_ = edges(name, table, vb) if lo <= vb <= hi else edges(name, table, vm)
            ea += a_; eb += b_
        # model azimuths, sorted the same at both ends, plus the seam
        # (measured from the azimuth opposite the design, so no edge crosses the seam: the design spans 92..300 degrees here)
        seam = az0 + 180.0
        A = sorted((_table_az(t, az0) - seam) % 360 for t in ea)
        B = sorted((_table_az(t, az0) - seam) % 360 for t in eb)
        A, B = [0.0] + A + [360.0], [0.0] + B + [360.0]
        for (a0, a1), (b0, b1) in zip(zip(A[:-1], A[1:]), zip(B[:-1], B[1:])):
            n = max(1, int(math.ceil(max(a1 - a0, b1 - b0) / step - 1e-9)))
            for k in range(n):
                p0, p1 = a0 + (a1 - a0) * k / n, a0 + (a1 - a0) * (k + 1) / n
                q0, q1 = b0 + (b1 - b0) * k / n, b0 + (b1 - b0) * (k + 1) / n
                p0, p1, q0, q1 = p0 + seam, p1 + seam, q0 + seam, q1 + seam
                mid = (p0 + p1 + q0 + q1) / 4
                t = ((az0 - mid) + 180) % 360 - 180
                col = colour(vm, t, (ya + yb) / 2)
                Vs, Fs = faces.setdefault(col, ([], []))
                base = len(Vs)
                for ang, y in ((p0, ya), (p1, ya), (q1, yb), (q0, yb)):
                    a = math.radians(ang)
                    Vs.append((r * math.cos(a), y, r * math.sin(a)))
                Fs += [[base, base + 3, base + 2], [base, base + 2, base + 1]]
    for col, (Vs, Fs) in faces.items():
        s.add("tank", "body", col, (np.array(Vs, dtype=float), np.array(Fs, dtype=np.int64)))


def first_stage(seg, raceway_az):
    s = Stage("first-stage")
    # two BE-4, their nozzles below the aft heat shield
    for x in (-1.15, 1.15):
        s.bell("be4", 2.0, 0.32, 0.92, 2.0, NOZ, x=x, z=0.0, seg=24, n=8, p=1.7, ribs=3, inner_col="#26282C")
    s.plate_disc("heat-shield", 1.75, RC - 0.05, DARK, up=False, seg=seg)
    s.barrel("aft-band", 1.75, 3.3, RC, AFT, seg=seg, welds=1, weld_col="#3C3F44")
    s.ring("aft-ring", 3.3, RC, 0.1, "#B8BCC1", lift=0.015, seg=seg)
    painted_tank(s, 3.3, 31.4, RC, DESIGN_AZ)
    s.barrel("fwd-dark", 31.4, 32.3, RC, DARK, seg=seg)
    s.barrel("fwd-skirt", 32.3, Y_STAGE1, RC, RIB, seg=seg, stringers=48, stringer_col="#C4C8CC", stringer_h=0.03, stringer_w=0.06)
    rh, th, up, Rm = frame_at(raceway_az)
    s.body("raceway", "#DCDFE2", box(rh * (RC + 0.06) + up * 17.4, (0.3, 27.6, 0.12), Rm))
    for y in (6.0, 29.0):
        for a in (raceway_az + 180,):
            s.pad("umbilical-plate", y, a, RC, (0.8, 0.8, 0.06), "#D4D7DA")
    return s


def centaur(seg):
    s = Stage("centaur")
    y0 = Y_STAGE1
    s.barrel("interstage", y0, y0 + 1.8, RC, RIB, seg=seg, stringers=48, stringer_col="#C4C8CC", stringer_h=0.03, stringer_w=0.06)
    s.ring("interstage-ring", y0 + 1.85, RC, 0.12, GOLD, lift=0.02, seg=seg)
    s.barrel("centaur-tank", y0 + 1.9, Y_FAIRING - 1.4, RC, FOAM, seg=seg, welds=3, weld_col="#DFE0E2", panels=3, tint=0.01)
    # the boxes and the line across the tank (the photograph of the rollout shows them low on the stage)
    s.ring("centaur-line", y0 + 2.6, RC, 0.25, "#E6E7E9", lift=0.05, seg=seg)
    for a in (20, 110, 250):
        s.pad("centaur-box", y0 + 2.7, a, RC + 0.05, (0.7, 0.55, 0.12), "#E1E3E5")
    s.pad("centaur-dome-cover", y0 + 3.4, 70, RC + 0.05, (0.35, 0.55, 0.25), "#E3E5E7")
    s.ring("fwd-ring", Y_FAIRING - 1.35, RC, 0.1, GOLD, lift=0.02, seg=seg)
    s.barrel("fwd-skirt", Y_FAIRING - 1.29, Y_FAIRING - 0.01, RC, RIB, seg=seg, stringers=48, stringer_col="#C4C8CC", stringer_h=0.03, stringer_w=0.06)
    return s


def fairing(seg, total):
    s = Stage("fairing")
    base, length = Y_FAIRING, total - Y_FAIRING
    cyl = length - OGIVE_LEN
    pts = [(0.0, RC + 0.03), (cyl, RC + 0.03)] + blunt_ogive(RC + 0.03, length - cyl, 0.7, cyl)
    s.add("fairing-skin", "body", "#F4F5F6", lib.lathe((0, base, 0), (0, 1, 0), pts, seg))
    for side in (0, 180):
        a = math.radians(side)
        nrm = V(math.cos(a), 0, math.sin(a))
        strip = [rod(nrm * (ra + 0.01) + V(0, base + ya, 0), nrm * (rb + 0.01) + V(0, base + yb, 0), 0.018, 4)
                 for (ya, ra), (yb, rb) in zip(pts[:-1], pts[1:])]
        s.body("fairing-seam", "#B6BABF", merge(strip))
    s.ring("fairing-base-ring", base + 0.11, RC + 0.03, 0.2, GOLD, lift=0.01, seg=seg)   # 1 cm clear of the skirt's stringers (coplanar.py)
    for a in range(0, 360, 20):
        s.pad("fairing-vent", base + 0.9, a + 10, RC + 0.03, (0.08, 0.2, 0.03), "#4F5359")
    return s


def booster(az, seg):
    s = Stage("gem63xl")
    rh, th, up, Rm = frame_at(az)
    c = rh * B_DIST
    t = (c[0], 0, c[2])
    y_case0 = B_BOTTOM + 1.25
    y_nose = B_BOTTOM + B_LEN - B_NOSE
    s.bell("gem-nozzle", y_case0, 0.22, 0.6, 1.25, NOZ, x=c[0], z=c[2], seg=20, n=8, p=1.5, inner_col="#222428")
    s.add("aft-skirt", "body", "#D6D9DC", lib.xf(frustum((0, y_case0 - 0.2, 0), (0, y_case0 + 0.6, 0), RB + 0.08, RB, seg), t=t))
    s.add("case", "body", WHITE, lib.xf(frustum((0, y_case0 + 0.6, 0), (0, y_nose, 0), RB, RB, seg, caps=False), t=t))
    for y in (y_case0 + 4.5, y_case0 + 9.0, y_case0 + 13.5):
        s.add("case-joint", "body", "#D2D5D8", lib.xf(frustum((0, y - 0.04, 0), (0, y + 0.04, 0), RB + 0.01, RB + 0.01, seg, caps=False), t=t))
    prof = [(0.0, RB)] + blunt_ogive(RB, B_NOSE, 0.08, 0.0, n=10, ncap=3)
    s.add("nose", "body", "#F2F3F4", lib.lathe((c[0], y_nose, c[2]), (0, 1, 0), prof, seg))
    p0 = c + rh * (RB + 0.04)
    s.body("b-raceway", "#D9DCDF", rod(p0 + up * (y_case0 + 0.8), p0 + up * (y_nose - 0.2), 0.05, 5))
    # aft struts and the forward thrust fitting
    for k in (-1, 1):
        s.body("aft-strut", METAL, rod(rh * (RC + 0.03) + th * 0.35 * k + up * 3.2, c - rh * (RB - 0.03) + th * 0.25 * k + up * 2.6, 0.06, 6))
    s.body("fwd-strut", METAL, rod(rh * (RC + 0.03) + up * (y_nose - 1.0), c - rh * (RB - 0.03) + up * (y_nose - 1.0), 0.1, 6))
    s.body("fwd-fitting", "#BBBFC4", box(rh * (RC + 0.08) + up * (y_nose - 1.0), (0.45, 0.7, 0.16), Rm))
    return s


def build(variant, seg=48):
    azs, total = VARIANTS[variant]
    if len(azs) == 6:            # six boosters: the Centaur and fairing at 32 sides keeps the file under the 20000-triangle cap
        seg = min(seg, 32)
    veh = Vehicle(variant + "-launch")
    veh.add("first-stage", first_stage(seg, 90), (0.0, 16.0, 0.0))
    veh.add("centaur", centaur(seg), (0.0, 40.0, 0.0))
    veh.add("fairing", fairing(seg, total), (0.0, Y_FAIRING + 6.0, 0.0))
    for k, az in enumerate(azs):
        rh = V(math.cos(math.radians(az)), 0, math.sin(math.radians(az)))
        veh.add("booster-%s" % "abcdef"[k], booster(az, 24 if len(azs) == 2 else 16 if len(azs) == 4 else 14), tuple((rh * B_DIST + V(0, 11.0, 0)).tolist()))
    return veh


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "out")
    os.makedirs(out, exist_ok=True)
    for v in (sys.argv[2:] or list(VARIANTS)):
        veh = build(v)
        check_height(veh, VARIANTS[v][1])
        veh.export(os.path.join(out, v + "-launch.json"))
