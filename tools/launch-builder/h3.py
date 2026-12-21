"""H3 as it stands at liftoff, for the launch layer: H3-22S (two LE-9, two SRB-3) and H3-30S (three LE-9, no boosters), each
one file built to 57 m, +Y up the vehicle, the engine exits on y = 0.

  python3 h3.py <outdir> [h3-22|h3-30|h3-24]   writes <kind>-launch.json (vlib.Vehicle.export); the H3-24 with the L fairing, 63 m;
                                          write-glb-parts.mjs turns each into site/models/<id>.glb

PUBLISHED (read 2026-12-21):
  - Wikipedia "H3 (rocket)": 57 m with the S fairing, 63 m with the L or W fairing; 5.27 m across; the first stage 37 m
    and the second stage 12 m (citing JAXA's launch plan for H3 F9, June 2026); SRB-3 15 m long and 2.5 m across (the
    same plan); two or three LE-9 on the first stage; the configuration code (first digit LE-9s, second digit SRB-3s,
    letter the fairing: S, L, W).
  - JAXA, "衛星フェアリング" (rocket.jaxa.jp/rocket/h3/faring.html): the L fairing is about twice as long as the S,
    16.4 m, and both are an ogive ("double contour") shape. The S fairing's 10.4 m here is 16.4 m less the 6 m between
    the 57 m and 63 m stacks: derived from the two published figures, not itself published.
  - registry/rockets.yaml `h3`: the first stage's ORANGE foam insulation (Spaceflight Now on TF-1).

OURS, read off public pictures (looked at only; none is traced, copied or shipped): where the bands of the first stage
fall (the tan foam of the two tanks, the yellow-green intertank and forward skirt, the white ring between), the 2.5 m
yellow-green interstage and the second stage's yellow-green lower and tan upper part below the fairing, the pale ribbed
aft skirt, the two raceways, the LE-9 bells (about 1.8 m across), the SRB-3's blunt nose, its aft step fairing and
brown nozzle, where the boosters attach, and the fairing's split between cylinder (5.0 m) and ogive. Pictures:
Wikimedia Commons "2024.2.17H3ロケットTF2打上げ" (TF2, an H3-22S, CC BY 4.0), "H3rocket TF1 byNVS cropped 20230307" and
"2023.03.07H3ロケットTF1だいち3号打上げ" (TF1, CC BY 4.0), "SRB-3 model" (CC0), "A model of the H3 rocket reveals the
tank structure" (CC BY-SA 4.0), "H3 rocket launch" (public domain). No flag, lettering or logo is drawn: those are decals.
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

TOTAL = 57.0             # with the S fairing (Wikipedia)
R = 5.27 / 2
Y_S1_TOP = 37.0          # the first stage (JAXA's launch plan via Wikipedia)
FAIRING_LEN = 10.4       # 16.4 m L fairing less 6 m (derived)
FAIRING_LEN_L = 16.4     # the L fairing (JAXA)
TOTAL_L = 63.0           # with the L or W fairing (Wikipedia)
Y_FAIRING = TOTAL - FAIRING_LEN
Y_INTER_TOP = 39.5       # ours: the yellow-green interstage
SRB_R = 1.25
SRB_LEN = 15.0
SRB_Y0 = 0.25            # ours: the SRB nozzle exit a little above the LE-9 exits
SRB_DIST = R + SRB_R + 0.18

TAN = "#D29A5C"          # the foam, orange-tan in sunlight
TAN_DARK = shade(TAN, 0.9)
GREEN = "#C9CB8E"        # the yellow-green of the bare primed structure
WHITE = "#EEF0F1"
SKIRT = "#E8E2B8"        # the pale ribbed aft skirt
BELL = "#8E9399"
METAL = "#9A9FA6"
DARK = "#2E3034"
BROWN = "#6B4A36"


def frame_at(deg):
    a = math.radians(deg)
    rh = V(math.cos(a), 0, math.sin(a))
    th = V(-math.sin(a), 0, math.cos(a))
    up = V(0, 1, 0)
    return rh, th, up, np.column_stack([th, up, rh])


def le9(s, x, z):
    s.bell("le9", 2.55, 0.22, 0.9, 2.55, BELL, x=x, z=z, seg=28, n=12, p=1.7, ribs=3, inner_col="#3A3C41")
    s.body("le9-head", "#5E6268", frustum((x, 2.55, z), (x, 3.3, z), 0.45, 0.4, 14))
    s.body("le9-pump", "#7A7F86", frustum((x + 0.45, 2.9, z), (x + 0.45, 3.5, z), 0.2, 0.2, 10))


def first_stage(seg, engines):
    s = Stage("stage1")
    if engines == 2:
        for x in (-1.15, 1.15):
            le9(s, x, 0.0)
    else:
        for k in range(3):
            a = math.radians(90 + 120 * k)
            le9(s, 1.3 * math.cos(a), 1.3 * math.sin(a))
    s.plate_disc("aft-plate", 3.0, R - 0.05, DARK, up=False, seg=seg)
    s.barrel("aft-skirt", 3.0, 5.6, R, SKIRT, seg=seg, stringers=72, stringer_col=shade(SKIRT, 0.88), stringer_h=0.03, stringer_w=0.07)
    s.ring("aft-ring", 5.6, R, 0.12, "#D9D2A6", lift=0.02, seg=seg)
    # the hydrogen tank in tan foam, its ring frames just showing as bands
    s.barrel("lh2-foam", 5.6, 26.4, R, TAN, seg=seg, welds=4, weld_col=TAN_DARK, weld_w=0.08, panels=6, tint=0.025)
    s.barrel("intertank", 26.4, 28.4, R, GREEN, seg=seg, stringers=72, stringer_col=shade(GREEN, 0.9), stringer_h=0.03, stringer_w=0.06)
    s.ring("lox-ring", 28.6, R, 0.35, WHITE, lift=0.015, seg=seg)
    s.barrel("lox-foam", 28.8, 36.0, R, TAN, seg=seg, welds=2, weld_col=TAN_DARK, weld_w=0.08, panels=3, tint=0.025)
    s.barrel("fwd-skirt", 36.0, Y_S1_TOP, R, GREEN, seg=seg, stringers=72, stringer_col=shade(GREEN, 0.9), stringer_h=0.03, stringer_w=0.06)
    # two raceways, opposite, between where the boosters attach
    for a in (90, 270):
        rh, th, up, Rm = frame_at(a)
        s.body("raceway", "#A8743F", box(rh * (R + 0.09) + up * 20.5, (0.36, 30.0, 0.18), Rm))
        s.body("raceway-edge", "#8F6034", box(rh * (R + 0.19) + up * 20.5, (0.12, 30.0, 0.04), Rm))
        for y in np.arange(7.0, 35.0, 3.0):
            s.pad("raceway-clamp", float(y), a, R, (0.48, 0.12, 0.22), "#D8D9C8")
    for a in (35, 215):
        s.pad("umbilical-plate", 31.0, a, R, (0.8, 1.0, 0.08), "#BFC0B0")
    return s


def second_stage(seg):
    s = Stage("stage2")
    s.ring("sep-ring", Y_S1_TOP, R, 0.08, "#8C9096", lift=0.025, seg=seg)
    s.barrel("interstage", Y_S1_TOP, Y_INTER_TOP, R, GREEN, seg=seg, stringers=72, stringer_col=shade(GREEN, 0.9), stringer_h=0.03, stringer_w=0.06)
    s.ring("s2-ring", Y_INTER_TOP, R, 0.1, "#B9BB82", lift=0.02, seg=seg)
    s.barrel("s2-lower", Y_INTER_TOP, 44.3, R, GREEN, seg=seg, welds=1, weld_col=shade(GREEN, 0.86), panels=2, tint=0.02)
    s.barrel("s2-upper", 44.3, Y_FAIRING, R, TAN, seg=seg, welds=1, weld_col=TAN_DARK, panels=2, tint=0.02)
    s.pad("s2-raceway", 42.9, 90, R, (0.3, 7.0, 0.12), "#B9BB82")
    return s


def fairing(seg, length=None):
    s = Stage("fairing")
    base = Y_FAIRING
    length = length or FAIRING_LEN
    rf = R - 0.03
    cyl = length - 5.4      # the same 5.4 m ogive on both fairings (ours); the L fairing has 6 m more cylinder
    d_end, r_end, cap_h = 5.15, 0.55, 0.25
    L = 5.6
    rho = (rf * rf + L * L) / (2 * rf)
    pts = [(0.0, rf), (cyl, rf)]
    for i in range(1, 15):
        d = d_end * i / 14
        pts.append((cyl + d, math.sqrt(max(0.0, rho * rho - d * d)) + rf - rho))
    rc = (r_end ** 2 + cap_h ** 2) / (2 * cap_h)
    th0 = math.asin(min(1.0, r_end / rc))
    for i in range(1, 5):
        t = th0 * (1 - i / 4)
        pts.append((length - rc + rc * math.cos(t), rc * math.sin(t) + (1e-3 if i == 4 else 0.0)))
    s.add("fairing-skin", "body", "#F4F5F5", lib.lathe((0, base, 0), (0, 1, 0), pts, seg))
    for side in (0, 180):
        a = math.radians(side)
        nrm = V(math.cos(a), 0, math.sin(a))
        strip = [rod(nrm * (ra + 0.012) + V(0, base + ya, 0), nrm * (rb + 0.012) + V(0, base + yb, 0), 0.02, 4)
                 for (ya, ra), (yb, rb) in zip(pts[:-1], pts[1:])]
        s.body("fairing-seam", "#A5A9AE", merge(strip))
    s.ring("fairing-base", base + 0.2, rf, 0.4, "#E2E4E6", lift=0.015, seg=seg)
    s.ring("fairing-sep-line", base + 0.45, rf, 0.04, "#8C9096", lift=0.025, seg=seg)
    for a in (60, 240):
        s.pad("fairing-vent", base + 1.6, a, rf, (0.3, 0.3, 0.05), "#B9BDC2")
    return s


def srb(az, seg):
    """One SRB-3 at azimuth `az`: the brown nozzle, the aft skirt with the step fairing on its outboard face, the white
    case, the raceway strip, the blunt nose, the attach struts to the core."""
    rh, th, up, Rm = frame_at(az)
    c = rh * SRB_DIST
    s = Stage("srb-%d" % az)

    def lat(mesh):
        return lib.xf(mesh, t=(c[0], 0, c[2]))

    y0 = SRB_Y0
    s.bell("srb-nozzle", y0 + 1.5, 0.35, 0.85, 1.5, BROWN, x=c[0], z=c[2], seg=24, n=8, p=1.6, inner_col="#2B2624")
    s.add("aft-dome", "body", "#8E9399", lat(frustum((0, y0 + 1.5, 0), (0, y0 + 1.9, 0), 0.95, SRB_R - 0.02, seg)))
    s.add("aft-skirt", "body", "#E6E8EA", lat(frustum((0, y0 + 1.9, 0), (0, y0 + 3.0, 0), SRB_R + 0.03, SRB_R + 0.03, seg, caps=False)))
    nose_len = 2.6
    y_top = y0 + SRB_LEN - nose_len
    s.add("case", "body", WHITE, lat(frustum((0, y0 + 3.0, 0), (0, y_top, 0), SRB_R, SRB_R, seg, caps=False)))
    for y in (y0 + 6.5, y0 + 10.0):
        s.add("case-joint", "body", "#D3D6D9", lat(frustum((0, y - 0.05, 0), (0, y + 0.05, 0), SRB_R + 0.012, SRB_R + 0.012, seg, caps=False)))
    # the blunt nose: an ogive to a round tip, a ring of fasteners at its base
    pts = []
    rho = (SRB_R ** 2 + nose_len ** 2) / (2 * SRB_R)
    for i in range(0, 11):
        d = (nose_len - 0.35) * i / 10
        pts.append((d, math.sqrt(max(0.0, rho * rho - d * d)) + SRB_R - rho))
    r_last = pts[-1][1]
    for i in range(1, 5):
        t = math.radians(90 * i / 4)
        pts.append((nose_len - 0.35 + 0.35 * math.sin(t), max(r_last * math.cos(t), 1e-3)))
    s.add("nose", "body", "#F2F3F4", lat(lib.lathe((0, y_top, 0), (0, 1, 0), pts, seg)))
    s.add("nose-ring", "body", "#C9CCD0", lat(frustum((0, y_top - 0.08, 0), (0, y_top + 0.06, 0), SRB_R + 0.025, SRB_R + 0.025, seg, caps=False)))
    # the step fairing on the outboard face low down, and the raceway strip up the case
    s.body("step-fairing", "#E1E3E5", box(c + rh * (SRB_R + 0.12) + up * (y0 + 3.3), (0.9, 2.6, 0.3), Rm))
    s.body("step-fairing-top", "#E1E3E5", box(c + rh * (SRB_R + 0.06) + up * (y0 + 5.1), (0.6, 1.0, 0.18), Rm))
    s.body("srb-raceway", "#DADCDF", box(c + rh * (SRB_R + 0.06) + th * 0.45 + up * (y0 + 8.3), (0.16, 9.5, 0.12), Rm))
    # struts to the core: two aft, one forward thrust fitting under the nose
    for k in (-1, 1):
        s.body("aft-strut", METAL, rod(rh * (R + 0.05) + th * 0.45 * k + up * (y0 + 3.4), c - rh * (SRB_R - 0.05) + th * 0.35 * k + up * (y0 + 3.4), 0.07, 6))
    s.body("fwd-fitting", METAL, box(rh * (R + (SRB_DIST - SRB_R - R) / 2) + up * (y_top - 0.6), (0.5, 0.5, SRB_DIST - SRB_R - R + 0.15), Rm))
    return s


KINDS = {   # LE-9s, SRB-3 azimuths, fairing length, height
    "h3-22": (2, (0, 180), FAIRING_LEN, TOTAL),
    "h3-30": (3, (), FAIRING_LEN, TOTAL),
    # H3-24 with the L fairing: 16.4 m (JAXA) and 63 m (Wikipedia). The four SRB-3 in two pairs 45 degrees either side of
    # the H3-22's line, as JAXA's 1/20 models in the Kakamigahara Air and Space Museum carry them (Wikimedia Commons
    # "H3rocket ModelatKakamigaharaAirandSpaceMuseum" and "H3 rocket model in Kakamigahara ... 01", CC BY-SA 4.0, looked at
    # only): ours.
    "h3-24": (2, (45, 135, 225, 315), FAIRING_LEN_L, TOTAL_L),
}


def build(kind, seg=56):
    vid = kind + "-launch"
    engines, azs, flen, _ = KINDS[kind]
    veh = Vehicle(vid)
    veh.add("stage1", first_stage(seg, engines), (0.0, 18.0, 0.0))
    veh.add("stage2", second_stage(seg), (0.0, (Y_S1_TOP + Y_FAIRING) / 2, 0.0))
    veh.add("fairing", fairing(seg, flen), (0.0, Y_FAIRING + 4.0, 0.0))
    for k, az in enumerate(azs):
        rh = V(math.cos(math.radians(az)), 0, math.sin(math.radians(az)))
        veh.add("srb-%s" % "abcd"[k], srb(az, 32 if len(azs) == 2 else 24), tuple((rh * SRB_DIST + V(0, 7.5, 0)).tolist()))
    return veh


def check_height(veh, want):
    lo, hi = veh.whole().bounds()
    h = hi[1] - lo[1]
    print("  %s: %.2f m tall (want %.2f), %.2f m across, base at %.2f" % (veh.name, h, want, max(hi[0] - lo[0], hi[2] - lo[2]), lo[1]))
    assert abs(h - want) < 0.05, (veh.name, h, want)


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "out")
    os.makedirs(out, exist_ok=True)
    kinds = sys.argv[2:] or list(KINDS)
    for kind in kinds:
        v = build(kind)
        check_height(v, KINDS[kind][3])
        v.export(os.path.join(out, kind + "-launch.json"))
