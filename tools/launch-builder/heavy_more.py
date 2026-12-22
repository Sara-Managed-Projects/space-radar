"""Seven more rockets as they stand at liftoff, for the launch layer (internal #409, seventh batch): Delta IV Heavy, Proton-M,
Angara A5, Angara 1.2, Minotaur I, Minotaur IV and Firefly Alpha Block 2 (the Vulcan VC6L is a variant in vulcan.py). +Y up
the vehicle, the lowest nozzle exit on y = 0, each built to the height of its row in registry/rockets.yaml.

  python3 heavy_more.py <outdir> [variant ...]      writes <variant>-launch.json (vlib.Vehicle.export); build.sh makes the glb

PUBLISHED (the rows' sources): heights, body, booster and fairing diameters, engine and stage counts.

OURS, read off public pictures (each only looked at; none traced, copied or shipped; listed per model in registry/models.yaml):
every station along the stack (measured along a side view and scaled by the published height), the fairings' shapes, the
bands and colours. Where a station is not published, the picture is drawn. No flag, lettering or logo is drawn: those are
decals.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from longmarch_more import (Vehicle, Stage, lib, V, box, frustum, rod, merge, frame_at, tube, band, bells, ogive,  # noqa: E402
                            fairing, paint, check_height, DARK, BELL, KBELL, RIB, WHITE)

GREY = "#C9CCD0"
RACE = "#D9DCDF"
ORANGE = "#C96A2E"      # the Delta IV's foam, the row's livery
SILVER = "#C3C8CE"      # Proton's bare aluminium
SILVER2 = "#B3B9C0"
OLIVE = "#6F7458"       # the Minuteman first stage
TAN = "#A99A7C"


def raceway(s, az, r, y0, y1, w=0.16, d=0.12, col=RACE, cx=(0.0, 0.0, 0.0)):
    rh, th, up, Rm = frame_at(az)
    s.body("raceway", col, box(V(*cx) + rh * (r + d / 2 + 0.02) + up * ((y0 + y1) / 2), (w, y1 - y0, d), Rm))


def nose_at(s, label, c, y0, r, length, cap, col, seg, r_end=0.12):
    prof = [(0.0, r)] + ogive(r, r_end, length, cap)
    s.add(label, "body", col, lib.lathe((c[0], y0, c[2]), (0, 1, 0), prof, seg))


# ---- Delta IV Heavy -----------------------------------------------------------------------------------------------
def cbc(s, c, seg, top, nose=None):
    """One Common Booster Core at c: the RS-68A under its grey conical aft skirt, the orange foam with the white centre
    body, a nose cone on the side cores."""
    R = 2.55
    t = (c[0], 0.0, c[2])
    s.bell("rs68a", 2.6, 0.5, 1.2, 2.6, "#6E7278", x=c[0], z=c[2], seg=24, n=8, p=1.6, inner_col=DARK)
    s.add("aft-plate", "body", DARK, lib.xf(lib.disc((0, 2.45, 0), V(0, -1, 0), 1.75, seg), t=t))
    s.add("aft-skirt", "body", "#9EA3A9", lib.xf(frustum((0, 2.45, 0), (0, 5.2, 0), 1.75, R, seg, caps=False), t=t))
    tube(s, "cbc", 5.2, top, R, ORANGE, seg, welds=0, cx=t)
    band(s, "cbc-seam", 18.9, 0.06, R, "#9C5222", seg, cx=t)
    band(s, "centre-body", 33.0, 5.9, R, "#ECEDEE", seg, cx=t)
    band(s, "cbc-seam", 28.9, 0.06, R, "#9C5222", seg, cx=t)
    band(s, "cbc-seam", 38.7, 0.06, R, "#9C5222", seg, cx=t)
    if nose:
        nose_at(s, "nose", c, top, R, nose, 0.3, "#EDEEF0", seg, r_end=0.5)


def delta_iv_heavy(seg):
    D = 5.25
    st = {}
    s = Stage("core")
    cbc(s, V(0, 0, 0), seg, 40.4)
    for az in (0.0, 180.0):
        rh = frame_at(az + 90)[0]
        raceway(s, az + 90, 2.55, 5.4, 40.2, w=0.3, d=0.14, col="#B8602A")
    st["core"] = s
    u = Stage("upper")
    tube(u, "interstage", 40.4, 51.0, 2.55, "#ECEDEE", seg, welds=0)
    band(u, "dcss-band", 48.6, 0.85, 2.55, "#8E9399", seg)
    band(u, "dcss-band", 50.4, 0.85, 2.55, "#8E9399", seg)
    st["upper"] = u
    f = Stage("fairing")
    top = fairing(f, 51.0, 2.55, 0.0, 2.55, 14.3, 5.4, seg, cap_h=0.5, r_end=0.9, vents=False)
    st["fairing"] = f
    for k, az in enumerate((0.0, 180.0)):
        b = Stage("booster-%s" % "ab"[k])
        c = frame_at(az)[0] * D
        cbc(b, c, seg, 40.4, nose=6.1)
        rh, th, up, Rm = frame_at(az)
        for y in (6.0, 38.0):
            b.body("attach", "#8C9096", box(rh * (D / 2) + up * y, (0.5, 0.6, 0.6), Rm))
        st[b.name] = b
    return st, top


# ---- Proton-M -----------------------------------------------------------------------------------------------------
def proton_m(seg):
    R, RT, RF = 2.05, 0.8, 2.175
    D = R + RT + 0.02
    st = {}
    s1 = Stage("stage1")
    s1.plate_disc("aft-plate", 1.55, R, DARK, up=False, seg=seg)
    tube(s1, "ox-tank", 1.55, 21.2, R, SILVER, seg, welds=3)
    st["stage1"] = s1
    for k in range(6):
        az = 60.0 * k
        b = Stage("outboard-%d" % k)
        c = frame_at(az)[0] * D
        t = (c[0], 0.0, c[2])
        b.bell("rd275m", 1.6, 0.2, 0.62, 1.6, BELL, x=c[0], z=c[2], seg=16, n=8, p=1.6, inner_col=DARK)
        b.add("o-base", "body", DARK, lib.xf(lib.disc((0, 1.5, 0), V(0, -1, 0), RT + 0.05, 20), t=t))
        b.add("o-skirt", "body", "#9AA0A7", lib.xf(frustum((0, 1.5, 0), (0, 2.3, 0), RT + 0.05, RT, 20, caps=False), t=t))
        tube(b, "o-tank", 2.3, 16.2, RT, SILVER2, 20, welds=2, cx=t)
        b.add("o-nose", "body", SILVER, lib.xf(frustum((0, 16.2, 0), (0, 20.2, 0), RT, 0.18, 20, caps=False), t=t))
        b.add("o-nose-tip", "body", "#9AA0A7", lib.xf(lib.disc((0, 20.2, 0), V(0, 1, 0), 0.18, 20), t=t))
        st[b.name] = b
    s2 = Stage("stage2")
    s2.truss_band("interstage-lattice", 21.2, 23.6, R - 0.03, R - 0.03, "#D9DCDF", n=16, tube=0.05)
    s2.dome("s2-aft-dome", 23.6, R - 0.1, 0.7, "#8E9399", up=False, seg=seg)
    s2.ring("lattice-ring", 21.25, R, 0.1, "#9AA0A7", lift=0.01, seg=seg)
    tube(s2, "stage2", 23.6, 37.6, R, SILVER, seg, welds=3)
    band(s2, "s2-ring", 37.4, 0.25, R, "#A3A9B0", seg)
    tube(s2, "stage3", 37.6, 43.0, R, SILVER, seg, welds=1)
    for a in (30, 150, 270):
        s2.pad("s3-vernier-pod", 38.4, a, R, (0.5, 1.2, 0.3), "#9AA0A7")
    raceway(s2, 90, R, 23.8, 42.8)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 43.0, R, 0.4, RF, 9.8, 5.0, seg, cap_h=0.3, r_end=0.35, vents=False)
    st["fairing"] = f
    return st, top


# ---- Angara ---------------------------------------------------------------------------------------------------------
def urm1(s, c, seg, top, nose=None):
    R = 1.45
    t = (c[0], 0.0, c[2])
    s.bell("rd191", 1.9, 0.22, 0.75, 1.9, BELL, x=c[0], z=c[2], seg=20, n=8, p=1.6, inner_col=DARK)
    s.add("aft-plate", "body", DARK, lib.xf(lib.disc((0, 1.85, 0), V(0, -1, 0), R, seg), t=t))
    tube(s, "urm1", 1.85, top, R, WHITE, seg, welds=0, cx=t)
    band(s, "aft-black", 3.55, 3.4, R, "#2B2D31", seg, cx=t)
    band(s, "urm1-seam", 13.7, 0.08, R, GREY, seg, cx=t)
    if nose:
        s.add("nose", "body", "#EDEEF0", lib.xf(frustum((0, top, 0), (0, top + nose - 0.25, 0), R, 0.28, seg, caps=False), t=t))
        s.add("nose-tip", "body", "#2B2D31", lib.xf(frustum((0, top + nose - 0.25, 0), (0, top + nose, 0), 0.28, 0.02, 12, caps=False), t=t))


def angara_a5(seg):
    R, R2, RF = 1.45, 1.8, 2.175
    D = 2 * R + 0.06
    st = {}
    s = Stage("core")
    urm1(s, V(0, 0, 0), seg, 35.4)
    s.cone("urm2-adapter", 35.4, 36.2, R, R2, WHITE, seg=seg)
    tube(s, "urm2", 36.2, 38.6, R2, WHITE, seg, welds=0)
    st["core"] = s
    f = Stage("fairing")
    top = fairing(f, 38.6, R2, 0.35, RF, 11.15, 5.3, seg, cap_h=0.3, r_end=0.3, vents=False)
    st["fairing"] = f
    for k, az in enumerate((45.0, 135.0, 225.0, 315.0)):
        b = Stage("booster-%s" % "abcd"[k])
        c = frame_at(az)[0] * D
        urm1(b, c, 32, 29.9, nose=2.9)
        rh, th, up, Rm = frame_at(az)
        for y in (5.6, 28.8):
            b.body("attach", "#8C9096", box(rh * (D / 2) + up * y, (0.35, 0.4, 0.3), Rm))
        st[b.name] = b
    return st, top


def angara_12(seg):
    R, R2 = 1.45, 1.8
    st = {}
    s = Stage("urm1")
    urm1(s, V(0, 0, 0), seg, 27.0)
    raceway(s, 90, R, 5.4, 26.8)
    st["urm1"] = s
    u = Stage("urm2")
    u.cone("urm2-adapter", 27.0, 27.8, R, R2, WHITE, seg=seg)
    tube(u, "urm2", 27.8, 32.5, R2, WHITE, seg, welds=1)
    band(u, "urm2-ring", 32.3, 0.2, R2, GREY, seg)
    st["urm2"] = u
    f = Stage("fairing")
    top = fairing(f, 32.5, R2, 0.0, R2, 5.0, 4.0, seg, cap_h=0.25, r_end=0.3, vents=False)
    st["fairing"] = f
    return st, top


# ---- Minotaur -------------------------------------------------------------------------------------------------------
def minotaur_i(seg):
    R = 0.835
    st = {}
    s1 = Stage("m55a1")
    bells(s1, "m55-nozzle", 4, 0.36, 1.0, 0.09, 0.26, 1.0, "#55585D", az0=45.0)
    s1.plate_disc("aft-plate", 0.95, R, DARK, up=False, seg=seg)
    s1.cone("aft-skirt", 0.95, 1.55, R + 0.06, R, "#5A5F4A", seg=seg)
    tube(s1, "m55-case", 1.55, 7.6, R, OLIVE, seg, welds=0)
    band(s1, "m55-ring", 6.9, 0.08, R, "#5A5F4A", seg)
    raceway(s1, 180, R, 1.6, 7.5, w=0.12, d=0.08, col="#5F6450")
    st["m55a1"] = s1
    s2 = Stage("sr19")
    tube(s2, "sr19-case", 7.6, 10.9, R, TAN, seg, welds=0)
    band(s2, "interstage-ring", 7.75, 0.2, R, "#8E8670", seg)
    tube(s2, "upper", 10.9, 13.5, R, WHITE, seg, welds=0)
    band(s2, "avionics-ring", 12.8, 0.12, R, GREY, seg)
    st["sr19"] = s2
    f = Stage("fairing")
    top = fairing(f, 13.5, R, 0.0, R, 2.4, 3.31, seg, cap_h=0.12, r_end=0.18, vents=False)
    st["fairing"] = f
    return st, top


def minotaur_iv(seg):
    R = 1.17
    st = {}
    s1 = Stage("sr118")
    s1.bell("sr118-nozzle", 0.95, 0.3, 0.75, 0.95, "#4B4E53", seg=24, n=8, p=1.5, inner_col=DARK)
    s1.plate_disc("aft-plate", 0.65, R, DARK, up=False, seg=seg)
    tube(s1, "sr118-case", 0.65, 8.5, R, WHITE, seg, welds=0)
    band(s1, "aft-ring", 0.85, 0.08, R, GREY, seg)
    raceway(s1, 180, R, 0.8, 8.4, w=0.14, d=0.09)
    st["sr118"] = s1
    s2 = Stage("upper")
    tube(s2, "upper-stages", 8.5, 17.6, R, "#F1F2F3", seg, welds=0)
    for y, h in ((8.6, 0.12), (12.0, 0.08), (14.5, 0.08), (17.0, 0.1), (17.4, 0.12)):
        band(s2, "stage-ring", y, h, R, GREY, seg)
    raceway(s2, 180, R, 8.6, 17.4, w=0.12, d=0.08)
    st["upper"] = s2
    f = Stage("fairing")
    tube(f, "fairing-skin", 17.6, 21.6, R, "#F1F2F3", seg, welds=0)
    band(f, "fairing-sep", 17.9, 0.05, R, "#8C9096", seg)
    f.cone("fairing-cone", 21.6, 23.45, R, 0.32, "#EEF0F1", seg=seg)
    f.cone("fairing-tip", 23.45, 23.88, 0.32, 0.04, "#3A3C41", seg=seg)
    st["fairing"] = f
    return st, 23.88


# ---- Firefly Alpha Block 2 ------------------------------------------------------------------------------------------
def firefly_alpha(seg):
    R = 1.1
    st = {}
    s1 = Stage("stage1")
    bells(s1, "reaver", 4, 0.48, 1.3, 0.12, 0.36, 1.3, KBELL, head=0.3)
    s1.plate_disc("aft-plate", 1.15, R, DARK, up=False, seg=seg)
    s1.barrel("aft-skirt", 1.15, 2.6, R, "#E3E5E7", seg=seg, stringers=seg, stringer_col="#CFD2D6", stringer_h=0.015, stringer_w=0.04)
    tube(s1, "stage1-tanks", 2.6, 21.0, R, "#EEF2F7", seg, welds=2)
    raceway(s1, 180, R, 2.7, 20.8, w=0.14, d=0.09)
    st["stage1"] = s1
    s2 = Stage("stage2")
    tube(s2, "interstage", 21.0, 26.7, R, "#EEF2F7", seg, welds=0)
    band(s2, "interstage-band", 22.1, 2.2, R, "#2E3034", seg)
    band(s2, "s2-ring", 26.5, 0.12, R, GREY, seg)
    raceway(s2, 180, R, 23.3, 26.5, w=0.12, d=0.08)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 26.7, R, 0.0, R, 2.2, 2.8, seg, cap_h=0.15, r_end=0.2, vents=False)
    st["fairing"] = f
    return st, top


VARIANTS = {
    "delta-iv-heavy": (delta_iv_heavy, 70.7),
    "proton-m": (proton_m, 58.2),
    "angara-a5": (angara_a5, 55.4),
    "angara-12": (angara_12, 41.5),
    "minotaur-i": (minotaur_i, 19.21),
    "minotaur-iv": (minotaur_iv, 23.88),
    "firefly-alpha": (firefly_alpha, 31.7),
}
SEG = {}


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
