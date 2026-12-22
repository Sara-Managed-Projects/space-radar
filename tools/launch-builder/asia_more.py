"""Nine more rockets as they stand at liftoff, for the launch layer (internal #409, sixth batch): Epsilon S, Kuaizhou-1A,
Kuaizhou-11, Ceres-1, Zhuque-2, Zhuque-2E, Long March 5B, Long March 12A and Nuri. +Y up the vehicle, the lowest nozzle exit
on y = 0, each built to the height of its row in registry/rockets.yaml.

  python3 asia_more.py <outdir> [variant ...]      writes <variant>-launch.json (vlib.Vehicle.export); build.sh makes the glb

PUBLISHED (the rows' sources): heights, body and fairing diameters, engine counts and stage counts.

OURS, read off public pictures (each only looked at; none traced, copied or shipped; listed per model in registry/models.yaml):
every station along the stack (measured along a side view and scaled by the published height), the fairings' shapes, the
fins, legs, raceways and bands, the colours. Where a station is not published, the picture is drawn. No flag, lettering or
logo is drawn: those are decals.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from longmarch_more import (Vehicle, Stage, lib, V, box, frustum, rod, merge, frame_at, tube, band, rect, bells,  # noqa: E402
                            fairing, paint, check_height, kerosene_aft, DARK, BELL, KBELL, RIB, RED, WHITE)

GREY = "#C9CCD0"
LIGHT = "#E4E6E8"
RACE = "#D9DCDF"
ABL = "#7A3B2E"        # an ablative solid-motor nozzle's red-brown


def raceway(s, az, r, y0, y1, w=0.16, d=0.12, col=RACE):
    rh, th, up, Rm = frame_at(az)
    s.body("raceway", col, box(rh * (r + d / 2 + 0.02) + up * ((y0 + y1) / 2), (w, y1 - y0, d), Rm))


def fins(s, azs, r, y0, root_top, tip_top, span, thick=0.08, col="#E9EBED"):
    for a in azs:
        rh, th, up, Rm = frame_at(a)
        root0, root1 = rh * (r - 0.02) + up * (y0 + 0.04), rh * (r - 0.02) + up * root_top
        tip0, tip1 = rh * (r + span) + up * (y0 + 0.04), rh * (r + span) + up * tip_top
        s.body("fin", col, lib.plate([root0, tip0, tip1, root1], thick, th))


def solid_aft(s, r, y_skirt, r_skirt, nozzle, col=WHITE, seg=40, ncol=ABL):
    """A solid motor's single nozzle (exit on y = 0) and its aft skirt from the nozzle's top to y_skirt."""
    rt, re, L = nozzle
    s.bell("nozzle", L, rt, re, L, ncol, seg=24, n=8, p=1.5, inner_col=DARK)
    s.plate_disc("aft-plate", L * 0.85, r_skirt, DARK, up=False, seg=seg)
    s.cone("aft-skirt", L * 0.85, y_skirt, r_skirt, r, col, seg=seg)


# ---- the vehicles ------------------------------------------------------------------------------------------------
def epsilon_s(seg):
    R = 1.25
    st = {}
    s1 = Stage("srb3")
    solid_aft(s1, R, 3.15, 1.36, (0.34, 0.98, 1.0))
    tube(s1, "srb3-case", 3.15, 12.0, R, WHITE, seg, welds=0)
    for y in (3.3, 3.48):
        band(s1, "red-stripe", y, 0.07, R, RED, seg)
    rect(s1, 0, 0.08, 3.55, 9.6, RED)
    raceway(s1, 180, R, 3.2, 11.9)
    s1.pad("aft-tunnel", 2.2, 0, 1.31, (0.22, 1.5, 0.2), "#E6E8EA")
    s1.pad("aft-tunnel", 2.2, 180, 1.31, (0.22, 1.5, 0.2), "#E6E8EA")
    st["srb3"] = s1
    s2 = Stage("upper")
    tube(s2, "upper-skin", 12.0, 20.3, R, "#ECEEF0", seg, welds=0)
    band(s2, "interstage-ring", 13.5, 0.16, R, GREY, seg)
    band(s2, "e31-ring", 17.0, 0.08, R, GREY, seg)
    band(s2, "fairing-ring", 20.0, 0.34, R, "#D3D6D9", seg)
    raceway(s2, 180, R, 12.1, 16.4)
    st["upper"] = s2
    f = Stage("fairing")
    top = fairing(f, 20.3, R, 0.0, R, 3.65, 3.25, seg, cap_h=0.25, r_end=0.28, vents=False)
    f.pad("fairing-door", 22.6, 300, R, (0.45, 0.45, 0.03), "#DCDFE2")
    st["fairing"] = f
    return st, top


def kuaizhou_1a(seg):
    R = 0.7
    GREEN = "#3E5A45"
    st = {}
    s1 = Stage("stage1")
    solid_aft(s1, R, 0.95, 0.74, (0.15, 0.42, 0.9))
    tube(s1, "stage1-case", 0.95, 9.7, R, WHITE, seg, welds=1)
    band(s1, "green-band", 3.3, 0.6, R, GREEN, seg)
    raceway(s1, 180, R, 1.0, 9.6, w=0.1, d=0.07)
    for a in (45, 135, 225, 315):
        s1.pad("aft-lug", 1.6, a, R, (0.16, 0.5, 0.1), "#8E9399")
    st["stage1"] = s1
    s2 = Stage("upper")
    tube(s2, "upper-skin", 9.7, 17.6, R, WHITE, seg, welds=0)
    band(s2, "green-band", 11.75, 4.1, R, GREEN, seg)
    band(s2, "stage-ring", 14.9, 0.05, R, GREY, seg)
    raceway(s2, 180, R, 9.8, 17.4, w=0.1, d=0.07)
    st["upper"] = s2
    f = Stage("fairing")
    top = fairing(f, 17.6, R, 0.0, R, 0.45, 1.35, seg, cap_h=0.12, r_end=0.16, vents=False)
    band(f, "fairing-dark", 17.85, 0.3, R, "#3A3C41", seg)
    st["fairing"] = f
    return st, top


def kuaizhou_11(seg):
    R = 1.1
    OLIVE = "#6E736C"
    st = {}
    s1 = Stage("stage1")
    solid_aft(s1, R, 2.15, 1.24, (0.22, 0.62, 1.0), col="#8A8F95")
    tube(s1, "stage1-case", 2.15, 16.5, R, WHITE, seg, welds=1)
    band(s1, "grey-band", 13.15, 6.7, R, OLIVE, seg)
    band(s1, "stage-ring", 9.8, 0.06, R, GREY, seg)
    raceway(s1, 180, R, 2.2, 16.3, w=0.12, d=0.08)
    for a in (45, 135, 225, 315):
        s1.pad("aft-lug", 1.5, a, 1.2, (0.22, 0.7, 0.14), "#5E6268")
    st["stage1"] = s1
    f = Stage("fairing")
    fairing(f, 16.5, R, 0.0, R, 4.4, 2.3, seg, cap_h=0.06, r_end=0.14, vents=False)
    band(f, "fairing-dark", 20.7, 0.4, R, "#3A3C41", seg)
    f.cone("nose-spike", 23.2, 25.0, 0.13, 0.015, "#D6D9DC", seg=12)
    st["fairing"] = f
    return st, 25.0


def ceres_1(seg):
    R = 0.7
    st = {}
    s1 = Stage("stage1")
    solid_aft(s1, R, 0.8, 0.72, (0.14, 0.4, 0.85))
    tube(s1, "solid-stages", 0.8, 12.7, R, WHITE, seg, welds=2)
    band(s1, "red-band", 1.8, 0.08, R, RED, seg)
    band(s1, "stage-ring", 7.4, 0.05, R, GREY, seg)
    fins(s1, (45, 135, 225, 315), R, 0.8, 2.0, 1.2, 0.36)
    raceway(s1, 180, R, 0.9, 12.5, w=0.1, d=0.06)
    st["stage1"] = s1
    s2 = Stage("upper")
    tube(s2, "upper-skin", 12.7, 14.8, R, WHITE, seg, welds=0)
    band(s2, "red-band", 12.82, 0.09, R, RED, seg)
    st["upper"] = s2
    f = Stage("fairing")
    top = fairing(f, 14.8, R, 0.0, R, 1.75, 3.45, seg, cap_h=0.12, r_end=0.12, vents=False)
    st["fairing"] = f
    return st, top


def nuri(seg):
    R, RU = 1.75, 1.3
    st = {}
    s1 = Stage("stage1")
    bells(s1, "kre075", 4, 0.78, 1.6, 0.2, 0.5, 1.6, BELL, head=0.35)
    s1.plate_disc("aft-plate", 1.4, R - 0.02, DARK, up=False, seg=seg)
    s1.barrel("aft-skirt", 1.4, 3.2, R, LIGHT, seg=seg, stringers=seg, stringer_col="#CFD2D6", stringer_h=0.02, stringer_w=0.05)
    for a in (45, 135, 225, 315):
        s1.pad("aft-fairing", 2.6, a, R, (0.5, 2.2, 0.28), "#E6E8EA")
    tube(s1, "stage1-tanks", 3.2, 24.65, R, WHITE, seg, welds=3)
    band(s1, "intertank", 12.7, 0.12, R, GREY, seg)
    raceway(s1, 180, R, 3.3, 24.5)
    st["stage1"] = s1
    s2 = Stage("interstage")
    tube(s2, "interstage", 24.65, 27.6, R, "#E8EAEC", seg, welds=0)
    band(s2, "interstage-ring", 24.75, 0.12, R, GREY, seg)
    for a in (0, 90, 180, 270):
        s2.pad("interstage-pod", 26.4, a + 45, R, (0.4, 1.3, 0.22), "#E3E5E7")
    s2.cone("step", 27.6, 28.3, R, RU, WHITE, seg=seg)
    tube(s2, "upper-stages", 28.3, 41.2, RU, WHITE, seg, welds=1)
    band(s2, "stage-ring", 33.0, 0.22, RU, "#D9DCDF", seg)
    band(s2, "stage-ring", 37.5, 0.12, RU, GREY, seg)
    raceway(s2, 180, RU, 28.4, 37.3, w=0.12, d=0.08)
    st["upper"] = s2
    f = Stage("fairing")
    top = fairing(f, 41.2, RU, 0.0, RU, 3.4, 2.6, seg, cap_h=0.2, r_end=0.3)
    st["fairing"] = f
    return st, top


def zhuque_2(seg):
    R = 1.675
    st = {}
    s1 = Stage("stage1")
    kerosene_aft(s1, 4.1, R, seg, 4, 0.78, bell=(0.18, 0.48, 1.1))
    fins(s1, (45, 135, 225, 315), R, 1.1, 3.5, 2.1, 1.55, thick=0.1)
    tube(s1, "stage1-tanks", 4.1, 27.4, R, WHITE, seg, welds=3)
    band(s1, "intertank", 15.5, 0.3, R, "#DDE0E3", seg)
    for a in (90, 270):
        raceway(s1, a, R, 4.2, 27.2, w=0.6, d=0.3, col="#E6E8EA")
    st["stage1"] = s1
    s2 = Stage("stage2")
    tube(s2, "stage2", 27.4, 38.1, R, WHITE, seg, welds=1)
    band(s2, "interstage-ring", 27.55, 0.2, R, GREY, seg)
    band(s2, "stage-ring", 32.7, 0.25, R, "#D3D6D9", seg)
    raceway(s2, 180, R, 27.6, 37.9, w=0.14, d=0.1)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 38.1, R, 0.0, R, 8.2, 3.2, seg, cap_h=0.3, r_end=0.4)
    st["fairing"] = f
    return st, top


def zhuque_2e(seg):
    R, RF = 1.675, 2.1
    st = {}
    s1 = Stage("stage1")
    kerosene_aft(s1, 4.2, R, seg, 4, 0.78, bell=(0.18, 0.48, 1.1))
    tube(s1, "stage1-tanks", 4.2, 34.5, R, WHITE, seg, welds=4)
    band(s1, "intertank", 17.8, 0.35, R, "#DDE0E3", seg)
    raceway(s1, 180, R, 4.3, 34.3)
    st["stage1"] = s1
    s2 = Stage("stage2")
    s2.barrel("interstage", 34.5, 36.0, R, RIB, seg=seg, stringers=seg, stringer_col="#CFD2D6", stringer_h=0.02, stringer_w=0.05)
    tube(s2, "stage2", 36.0, 47.3, R, WHITE, seg, welds=1)
    band(s2, "stage-ring", 46.9, 0.2, R, "#D3D6D9", seg)
    raceway(s2, 180, R, 36.1, 46.7, w=0.14, d=0.1)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 47.3, R, 0.9, RF, 4.75, 2.95, seg, cap_h=0.35, r_end=0.55)
    st["fairing"] = f
    return st, top


def long_march_5b(seg):
    import longmarch5 as lm5
    st = {"core": lm5.core(seg)}
    f = Stage("fairing")
    base = lm5.Y_CORE_TOP
    top = fairing(f, base, lm5.RC, 0.35, 2.6, 53.66 - base - 0.35 - 6.4, 6.4, seg, cap_h=0.35, r_end=0.5)
    band(f, "fairing-base-band", base + 0.95, 1.1, 2.6, "#E2E4E6", seg)
    band(f, "fairing-gold-line", base + 1.6, 0.05, 2.6, "#B8A060", seg)
    st["fairing"] = f
    for k, az in enumerate((0, 90, 180, 270)):
        b = lm5.booster(az, 20)
        # the 5's booster skirt is a capped frustum whose base cap, its dark base disc and the engine heads' bottoms share
        # y = 1.9: built here open, the dark disc 3 cm lower (BRIEF-3D-ALL, no coplanar layers)
        rh = V(math.cos(math.radians(az)), 0, math.sin(math.radians(az)))
        c = rh * lm5.B_DIST
        keep = [p for p in b.m.parts if p[0] not in ("skirt", "skirt-base")]
        b.m.parts[:] = keep
        b.add("skirt", "body", "#E6E8EA", lib.xf(frustum((0, 1.9, 0), (0, 4.6, 0), lm5.RB + 0.38, lm5.RB, 20, caps=False), t=(c[0], 0, c[2])))
        b.add("skirt-base", "body", DARK, lib.xf(lib.disc((0, 1.87, 0), V(0, -1, 0), lm5.RB + 0.38, 20), t=(c[0], 0, c[2])))
        st["booster-%s" % "abcd"[k]] = b
    return st, top


def long_march_12a(seg):
    R, RF = 1.9, 2.1
    st = {}
    s1 = Stage("stage1")
    bells(s1, "longyun70", 1, 0.0, 1.4, 0.2, 0.5, 1.4, KBELL, head=0.4)
    bells(s1, "longyun70", 6, 1.2, 1.4, 0.2, 0.5, 1.4, KBELL, az0=30.0, head=0.4)
    s1.plate_disc("aft-plate", 1.25, R - 0.02, DARK, up=False, seg=seg)
    s1.barrel("aft-skirt", 1.25, 4.0, R, RIB, seg=seg, stringers=seg, stringer_col="#CFD2D6", stringer_h=0.02, stringer_w=0.05)
    for a in (0, 90, 180, 270):            # the four stowed legs, about 5.7 m, each with its foot
        rh, th, up, Rm = frame_at(a)
        s1.body("leg", "#3A3C41", box(rh * (R + 0.2) + up * 3.95, (0.42, 5.7, 0.3), Rm))
        s1.body("leg-foot", "#5E6268", box(rh * (R + 0.24) + up * 1.0, (0.7, 0.18, 0.38), Rm))
    for a in (45, 135, 225, 315):           # the T-tail fins near the bottom
        rh, th, up, Rm = frame_at(a)
        s1.body("t-fin", "#E9EBED", lib.plate([rh * (R - 0.02) + up * 1.4, rh * (R + 0.75) + up * 1.4, rh * (R + 0.75) + up * 3.2,
                                                 rh * (R - 0.02) + up * 4.4], 0.1, th))
        s1.body("t-fin-cap", "#DADDE0", box(rh * (R + 0.78) + up * 2.3, (0.7, 2.0, 0.1), Rm))
    tube(s1, "stage1-tanks", 4.0, 42.1, R, WHITE, seg, welds=5)
    band(s1, "intertank", 24.0, 0.5, R, "#DDE0E3", seg)
    raceway(s1, 180, R, 4.1, 41.9)
    st["stage1"] = s1
    s2 = Stage("stage2")
    s2.barrel("interstage", 42.1, 47.0, R, RIB, seg=seg, stringers=seg, stringer_col="#CFD2D6", stringer_h=0.02, stringer_w=0.05)
    for a in (45, 135, 225, 315):           # the four segmented fins, folded flat
        rh, th, up, Rm = frame_at(a)
        s2.body("grid-fin", "#3F4247", box(rh * (R + 0.11) + up * 44.9, (1.0, 1.7, 0.12), Rm))
        s2.body("grid-fin-hinge", "#6F747B", box(rh * (R + 0.08) + up * 45.85, (0.5, 0.18, 0.16), Rm))
    tube(s2, "stage2", 47.0, 58.2, R, WHITE, seg, welds=1)
    band(s2, "stage-ring", 58.0, 0.25, R, "#3A3C41", seg)
    raceway(s2, 180, R, 47.1, 57.8, w=0.14, d=0.1)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 58.2, R, 0.6, RF, 4.4, 5.8, seg, cap_h=0.35, r_end=0.5)
    st["fairing"] = f
    return st, top


VARIANTS = {
    "epsilon-s": (epsilon_s, 27.2),
    "kuaizhou-1a": (kuaizhou_1a, 19.4),
    "kuaizhou-11": (kuaizhou_11, 25.0),
    "ceres-1": (ceres_1, 20.0),
    "zhuque-2": (zhuque_2, 49.5),
    "zhuque-2e": (zhuque_2e, 55.9),
    "long-march-5b": (long_march_5b, 53.66),
    "long-march-12a": (long_march_12a, 69.0),
    "nuri": (nuri, 47.2),
}
SEG = {"long-march-5b": 28, "long-march-12a": 40}


def build(variant, seg=48):
    fn, total = VARIANTS[variant]
    stages, _ = fn(min(seg, SEG.get(variant, seg)))
    veh = Vehicle(variant + "-launch")
    for name, s in stages.items():
        veh.add(name, paint(s), (0.0, 0.0, 0.0))
    return veh, total


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "out")
    os.makedirs(out, exist_ok=True)
    for v in (sys.argv[2:] or list(VARIANTS)):
        veh, total = build(v)
        check_height(veh, total)
        veh.export(os.path.join(out, v + "-launch.json"))
