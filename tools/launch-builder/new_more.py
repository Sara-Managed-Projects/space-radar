"""Nine more rockets as they stand at liftoff, for the launch layer (internal #409, eighth batch): Neutron, Terran R, Spectrum,
Long March 10, Gravity-1, Gravity-2, Kinetica-1, Hyperbola-3 and Nebula-1. +Y up the vehicle, the lowest nozzle exit on y = 0,
each built to the height of its row in registry/rockets.yaml.

  python3 new_more.py <outdir> [variant ...]      writes <variant>-launch.json (vlib.Vehicle.export); build.sh makes the glb

PUBLISHED (the rows' sources): heights, body and fairing diameters, engine and stage counts.

OURS, read off public pictures (each only looked at; none traced, copied or shipped; listed per model in registry/models.yaml):
every station along the stack (measured along a side view and scaled by the published height), the fairings' shapes, the
legs, grid fins, strakes, bands and colours. Several of these rockets have not flown, or flew only a few times: they are
built from the makers' own renders, and their rows and cards say so. No flag, lettering or logo is drawn: those are decals.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from longmarch_more import (Vehicle, Stage, lib, V, box, frustum, rod, merge, frame_at, tube, band, bells, ogive,  # noqa: E402
                            fairing, paint, check_height, booster, DARK, BELL, KBELL, RIB, WHITE)

GREY = "#C9CCD0"
RACE = "#D9DCDF"


def raceway(s, az, r, y0, y1, w=0.16, d=0.12, col=RACE):
    rh, th, up, Rm = frame_at(az)
    s.body("raceway", col, box(rh * (r + d / 2 + 0.02) + up * ((y0 + y1) / 2), (w, y1 - y0, d), Rm))


def legs(s, r, y0, y1, w, d, col, azs=(45, 135, 225, 315), foot=True):
    """Landing legs folded flat up the side: a box `w` wide standing `d` proud, with a foot pad at the bottom."""
    for a in azs:
        rh, th, up, Rm = frame_at(a)
        s.body("leg", col, box(rh * (r + d / 2 - 0.02) + up * ((y0 + y1) / 2), (w, y1 - y0, d), Rm))
        if foot:
            s.body("leg-foot", "#5E6268", box(rh * (r + d + 0.06) + up * (y0 + 0.15), (w * 1.4, 0.3, 0.16), Rm))


def grid_fins(s, r, y, h, w, d, col, azs=(0, 90, 180, 270)):
    for a in azs:
        rh, th, up, Rm = frame_at(a)
        s.body("grid-fin", col, box(rh * (r + d / 2 + 0.03) + up * y, (w, h, d), Rm))
        s.body("grid-fin-hinge", "#6F747B", box(rh * (r + 0.05) + up * (y + h / 2 + 0.08), (w * 0.4, 0.16, 0.12), Rm))


def ring_engines(s, n_ring, ring, centre, bell, col=KBELL, head=0.35):
    rt, re, L = bell
    if centre:
        bells(s, "engine", centre, 0.0, L, rt, re, L, col, head=head)
    bells(s, "engine", n_ring, ring, L, rt, re, L, col, az0=360.0 / n_ring / 2, head=head)


# ---- Neutron ----------------------------------------------------------------------------------------------------------
def neutron(seg):
    RB, RT = 3.5, 2.5
    BODY, NOSE = "#2A2E33", "#3A3F45"
    st = {}
    s1 = Stage("stage1")
    ring_engines(s1, 8, 1.75, 1, (0.22, 0.6, 1.3))
    s1.plate_disc("aft-plate", 1.2, RB, DARK, up=False, seg=seg)
    s1.cone("body-taper", 1.2, 30.0, RB, RT, BODY, seg=seg)
    for a in (45, 135, 225, 315):   # the four legs, folded as fins at the base
        rh, th, up, Rm = frame_at(a)
        s1.body("leg-fin", "#15171A", lib.plate([rh * (RB - 0.06) + up * 1.25, rh * (RB + 0.85) + up * 1.25,
                                                   rh * (RB + 0.15) + up * 6.5, rh * (3.25 - 0.06) + up * 9.0], 0.22, th))
    rh, th, up, Rm = frame_at(180)
    s1.body("raceway", "#1E2125", rod(rh * 3.43 + up * 2.0, rh * 2.6 + up * 29.0, 0.09, 6))
    tube(s1, "upper-body", 30.0, 35.3, RT, BODY, seg, welds=0)
    band(s1, "fairing-hinge-band", 34.9, 0.25, RT, "#15171A", seg)
    st["stage1"] = s1
    f = Stage("fairing")
    prof = [(0.0, RT)] + ogive(RT, 0.55, 7.5, 0.45)
    f.add("fairing-nose", "body", NOSE, lib.lathe((0, 35.3, 0), (0, 1, 0), prof, seg))
    for side in (90, 270):     # the hinge line down the Hungry Hippo's jaws
        a = math.radians(side)
        nrm = V(math.cos(a), 0, math.sin(a))
        strip = [rod(nrm * (ra + 0.012) + V(0, 35.3 + ya, 0), nrm * (rb + 0.012) + V(0, 35.3 + yb, 0), 0.025, 4)
                 for (ya, ra), (yb, rb) in zip(prof[:-1], prof[1:]) if rb > 0.2 and yb > ya]
        f.body("fairing-seam", "#4F555C", merge(strip))
    st["fairing"] = f
    return st, 42.8


# ---- Terran R -----------------------------------------------------------------------------------------------------------
def terran_r(seg):
    R = 2.7
    SIL = "#B8BFC4"
    st = {}
    s1 = Stage("stage1")
    ring_engines(s1, 9, 1.85, 4, (0.2, 0.55, 1.2))
    s1.plate_disc("aft-plate", 1.0, R, DARK, up=False, seg=seg)
    tube(s1, "stage1", 1.0, 49.2, R, SIL, seg, welds=4)
    band(s1, "engine-section", 4.2, 6.4, R, "#141414", seg)
    band(s1, "fade-dark", 9.3, 3.8, R, "#3A3D40", seg)
    band(s1, "fade-mid", 13.6, 4.8, R, "#7C8287", seg)
    band(s1, "panel-ring", 28.8, 0.08, R, "#9CA4A9", seg)
    legs(s1, R, 0.9, 14.3, 0.8, 0.9, "#1A1C1F", azs=(0, 90, 180, 270))
    for a in (45, 135, 225, 315):
        s1.pad("strake", 16.5, a, R, (0.12, 23.5, 0.32), "#A3AAAF")
    st["stage1"] = s1
    s2 = Stage("stage2")
    s2.barrel("interstage-ring", 49.2, 50.4, R, "#2A2C2F", seg=seg, stringers=seg, stringer_col="#3A3D40", stringer_h=0.02, stringer_w=0.05)
    tube(s2, "interstage", 50.4, 67.5, R, SIL, seg, welds=1)
    band(s2, "gold-ring", 59.0, 0.6, R, "#B08A4A", seg)
    band(s2, "gold-ring", 67.3, 0.3, R, "#B08A4A", seg)
    grid_fins(s2, R, 51.3, 1.6, 1.6, 0.25, "#2A2C2F", azs=(0, 90, 180, 270))
    raceway(s2, 135, R, 50.5, 67.2)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 67.5, R, 0.0, R, 12.4, 7.1, seg, cap_h=0.4, r_end=0.55, vents=False)
    st["fairing"] = f
    return st, top


# ---- Spectrum -----------------------------------------------------------------------------------------------------------
def spectrum(seg):
    R = 1.0
    NAVY = "#26323B"
    st = {}
    s1 = Stage("stage1")
    ring_engines(s1, 8, 0.6, 1, (0.08, 0.2, 0.4), head=0.12)
    s1.plate_disc("aft-plate", 0.35, R, DARK, up=False, seg=seg)
    tube(s1, "stage1", 0.35, 18.85, R, NAVY, seg, welds=0)
    band(s1, "aft-skirt", 1.9, 3.1, R, "#F2F3F4", seg)
    band(s1, "vent-ring", 9.1, 0.12, R, "#3E4A54", seg)
    band(s1, "interstage", 17.7, 2.3, R, "#F2F3F4", seg)
    for a in (60, 240):
        s1.pad("interstage-tab", 18.6, a, R, (0.18, 0.25, 0.05), "#26323B")
    st["stage1"] = s1
    s2 = Stage("stage2")
    tube(s2, "stage2", 18.85, 22.9, R, NAVY, seg, welds=0)
    band(s2, "vent-row", 21.3, 0.1, R, "#3E4A54", seg)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 22.9, R, 0.0, R, 2.65, 2.45, seg, cap_h=0.12, r_end=0.18, vents=False)
    st["fairing"] = f
    return st, top


# ---- Long March 10 ------------------------------------------------------------------------------------------------------
def lm10_body(s, c, seg, top):
    """One 5 m body: seven YF-100K, the ribbed aft skirt, the white tank with its grey band at the top."""
    R = 2.5
    t = (c[0], 0.0, c[2])
    for k in range(7):
        if k == 0:
            x, z = c[0], c[2]
        else:
            a = math.radians(60 * k)
            x, z = c[0] + 1.6 * math.cos(a), c[2] + 1.6 * math.sin(a)
        s.bell("yf100k", 1.3, 0.22, 0.55, 1.3, KBELL, x=x, z=z, seg=14, n=8, p=1.7, inner_col=DARK)
    s.add("aft-plate", "body", DARK, lib.xf(lib.disc((0, 1.2, 0), V(0, -1, 0), R, seg), t=t))
    tube(s, "body", 1.2, top, R, WHITE, seg, welds=3, cx=t)
    band(s, "aft-band", 4.7, 0.5, R, "#A9ADB2", seg, cx=t)


def long_march_10(seg):
    R, D = 2.5, 5.15
    st = {}
    c = Stage("core")
    lm10_body(c, V(0, 0, 0), seg, 50.2)
    band(c, "core-band", 50.0, 0.4, R, "#A9ADB2", seg)
    st["core"] = c
    u = Stage("upper")
    u.barrel("interstage", 50.2, 52.4, R, RIB, seg=seg, stringers=seg, stringer_col="#CFD2D6", stringer_h=0.02, stringer_w=0.05)
    tube(u, "stage2-3", 52.4, 77.6, R, WHITE, seg, welds=2)
    band(u, "stage-band", 64.3, 0.4, R, "#A9ADB2", seg)
    band(u, "stage-band", 77.3, 0.4, R, "#A9ADB2", seg)
    st["upper"] = u
    f = Stage("fairing")
    tube(f, "spacecraft-fairing", 77.6, 81.5, R, "#F3F4F5", seg, welds=0)
    f.cone("fairing-cone", 81.5, 85.0, R, 0.75, "#F3F4F5", seg=seg)
    f.cone("tower-base", 85.0, 86.0, 0.75, 0.45, "#D6D9DC", seg=24)
    f.cone("escape-tower", 86.0, 91.0, 0.45, 0.3, "#EEF0F1", seg=16)
    for k in range(4):
        rh, th, up, Rm = frame_at(45 + 90 * k)
        f.body("tower-fin", "#C9CCD0", box(rh * 0.6 + up * 88.0, (0.06, 1.4, 0.45), Rm))
    f.cone("tower-spike", 91.0, 92.5, 0.12, 0.03, "#B5B9BE", seg=12)
    st["fairing"] = f
    for k, az in enumerate((0.0, 180.0)):
        b = Stage("booster-%s" % "ab"[k])
        cc = frame_at(az)[0] * D
        lm10_body(b, cc, 36, 47.3)
        band(b, "b-band", 47.1, 0.4, R, "#A9ADB2", 36, cx=(cc[0], 0, cc[2]))
        b.add("nose", "body", "#F1F2F3", lib.xf(frustum((0, 47.3, 0), (0, 53.0, 0), R, 0.2, 36, caps=False), t=(cc[0], 0, cc[2])))
        rh, th, up, Rm = frame_at(az)
        b.body("fin", "#E9EBED", lib.plate([cc + rh * (R - 0.05) + up * 1.3, cc + rh * (R + 1.6) + up * 1.3,
                                             cc + rh * (R + 1.6) + up * 2.6, cc + rh * (R - 0.05) + up * 6.0], 0.16, th))
        for y in (6.0, 45.0):
            b.body("attach", "#8C9096", box(rh * (D / 2) + up * y, (0.5, 0.6, 0.4), Rm))
        st[b.name] = b
    return st, 92.5


# ---- Gravity -----------------------------------------------------------------------------------------------------------
def gravity_1(seg):
    R, RU, RF, RB = 1.325, 1.0, 2.1, 0.7
    D = R + RB + 0.05
    st = {}
    s1 = Stage("core")
    s1.bell("nozzle", 1.1, 0.26, 0.75, 1.1, "#5B5F65", seg=24, n=8, p=1.5, inner_col=DARK)
    s1.plate_disc("aft-plate", 0.95, R, DARK, up=False, seg=seg)
    tube(s1, "core", 0.95, 15.5, R, WHITE, seg, welds=2)
    s1.cone("step", 15.5, 16.2, R, RU, WHITE, seg=seg)
    tube(s1, "upper", 16.2, 21.9, RU, WHITE, seg, welds=1)
    band(s1, "upper-ring", 19.0, 0.08, RU, GREY, seg)
    st["core"] = s1
    f = Stage("fairing")
    top = fairing(f, 21.9, RU, 0.8, RF, 3.5, 3.2, seg, cap_h=0.3, r_end=0.4, vents=False)
    st["fairing"] = f
    for k, az in enumerate((45.0, 135.0, 225.0, 315.0)):
        b = Stage("booster-%s" % "abcd"[k])
        booster(b, az, D, RB, 0.0, 0.85, 10.3, 12.3, 24, nozzle=(0.16, 0.42, 0.85), nose_kind="cone", struts=(2.0, 9.6))
        st[b.name] = b
    return st, top


def gravity_2(seg):
    R, RF = 2.1, 2.6
    st = {}
    s1 = Stage("stage1")
    ring_engines(s1, 8, 1.4, 1, (0.2, 0.5, 0.95))
    s1.plate_disc("aft-plate", 0.95, R, DARK, up=False, seg=seg)
    s1.cone("engine-skirt", 0.95, 3.5, R + 0.15, R, "#8A878C", seg=seg)
    s1.barrel("aft-band", 3.5, 6.8, R, "#817D83", seg=seg, stringers=seg, stringer_col="#9A979C", stringer_h=0.02, stringer_w=0.05)
    tube(s1, "stage1", 6.8, 43.5, R, "#EEF0F5", seg, welds=4)
    legs(s1, R, 1.8, 11.3, 0.7, 0.3, "#D3D6DA")
    grid_fins(s1, R, 41.15, 4.1, 1.5, 0.45, "#1B2F7A")
    for a in (45, 225):
        s1.pad("thruster-pod", 41.0, a, R, (0.4, 0.6, 0.25), "#F4F5F7")
    st["stage1"] = s1
    s2 = Stage("stage2")
    tube(s2, "stage2", 43.5, 54.0, R, "#EEF0F5", seg, welds=0)
    band(s2, "grey-ring", 44.25, 1.5, R, "#817D83", seg)
    band(s2, "white-ribbed", 46.6, 3.2, R, "#E2E4E8", seg)
    band(s2, "dark-band", 49.15, 1.1, R, "#393E40", seg)
    band(s2, "grey-band", 50.8, 1.2, R, "#817D83", seg)
    band(s2, "blue-ring", 53.8, 0.35, R, "#2B4E92", seg)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 54.0, R, 3.3, RF, 7.1, 5.6, seg, cap_h=0.4, r_end=0.55, vents=False)
    st["fairing"] = f
    return st, top


# ---- Kinetica-1 ----------------------------------------------------------------------------------------------------------
def kinetica_1(seg):
    R, RU = 1.325, 1.0
    st = {}
    s1 = Stage("stages")
    s1.bell("nozzle", 0.9, 0.24, 0.7, 0.9, "#5B5F65", seg=24, n=8, p=1.5, inner_col=DARK)
    s1.plate_disc("aft-plate", 0.75, R, DARK, up=False, seg=seg)
    s1.barrel("aft-skirt", 0.75, 1.75, R, GREY, seg=seg, stringers=seg, stringer_col="#B4B8BD", stringer_h=0.015, stringer_w=0.04)
    tube(s1, "solid-stages", 1.75, 16.7, R, "#F2F2F0", seg, welds=0)
    band(s1, "ring", 5.0, 0.12, R, "#C0C3C8", seg)
    band(s1, "interstage-1", 10.5, 0.9, R, "#C0C3C8", seg)
    band(s1, "interstage-2", 13.9, 0.4, R, "#C0C3C8", seg)
    raceway(s1, 180, R, 1.8, 16.5, w=0.14, d=0.09)
    st["stages"] = s1
    u = Stage("upper")
    u.cone("step", 16.7, 18.1, R, RU, "#F2F2F0", seg=seg)
    tube(u, "upper-module", 18.1, 21.6, RU, "#F2F2F0", seg, welds=0)
    st["upper"] = u
    f = Stage("fairing")
    top = fairing(f, 21.6, RU, 1.1, R, 4.0, 3.0, seg, cap_h=0.2, r_end=0.3, vents=False)
    st["fairing"] = f
    return st, top


# ---- Hyperbola-3 ---------------------------------------------------------------------------------------------------------
def hyperbola_3(seg):
    R, RF = 2.1, 2.6
    st = {}
    s1 = Stage("stage1")
    ring_engines(s1, 8, 1.4, 1, (0.2, 0.52, 1.2))
    s1.plate_disc("aft-plate", 1.2, R, DARK, up=False, seg=seg)
    s1.barrel("aft-skirt", 1.2, 4.0, R, "#C9CBCE", seg=seg, stringers=seg, stringer_col="#B4B8BD", stringer_h=0.02, stringer_w=0.05)
    tube(s1, "stage1", 4.0, 46.5, R, "#D9DADC", seg, welds=4)
    band(s1, "intertank", 27.1, 2.6, R, "#C4C6C9", seg)
    legs(s1, R, 1.3, 12.7, 1.4, 0.4, "#2E2F33")
    grid_fins(s1, R, 46.5, 2.2, 1.3, 0.35, "#2E2F33")
    st["stage1"] = s1
    s2 = Stage("stage2")
    tube(s2, "interstage", 46.5, 62.8, R, "#D9DADC", seg, welds=1)
    band(s2, "interstage-ring", 47.7, 0.25, R, "#A9ADB2", seg)
    band(s2, "stage2-ring", 53.4, 0.25, R, "#A9ADB2", seg)
    raceway(s2, 180, R, 47.9, 62.6)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 62.8, R, 1.4, RF, 9.6, 4.0, seg, cap_h=0.35, r_end=0.55, vents=False)
    st["fairing"] = f
    return st, top


# ---- Nebula-1 ------------------------------------------------------------------------------------------------------------
def nebula_1(seg):
    R, RU = 1.675, 1.125
    BLUE = "#1E3F8F"
    st = {}
    s1 = Stage("stage1")
    for i in (-1, 0, 1):
        for j in (-1, 0, 1):
            s1.bell("thunder-r", 0.8, 0.1, 0.28, 0.8, KBELL, x=0.75 * i, z=0.75 * j, seg=14, n=6, p=1.6, inner_col=DARK)
    s1.plate_disc("aft-plate", 0.8, R, DARK, up=False, seg=seg)
    tube(s1, "fuel-tank", 0.8, 8.1, R, "#F5F5F5", seg, welds=1)
    band(s1, "engine-bay", 2.25, 2.9, R, BLUE, seg)
    band(s1, "engine-ring", 2.9, 0.12, R, "#1A1C20", seg)
    s1.barrel("intertank", 8.1, 10.8, R, "#E2E4E6", seg=seg, stringers=seg, stringer_col="#CFD2D6", stringer_h=0.015, stringer_w=0.04)
    tube(s1, "ox-tank", 10.8, 16.4, R, "#F5F5F5", seg, welds=1)
    st["stage1"] = s1
    s2 = Stage("interstage")
    s2.cone("interstage", 16.4, 20.8, R, RU, BLUE, seg=seg)
    for a in (0, 90, 180, 270):
        rh, th, up, Rm = frame_at(a)
        s2.body("grid-fin", "#23262B", box(rh * (R + 0.25) + up * 17.15, (0.9, 1.5, 0.12), Rm))
    tube(s2, "stage2", 20.8, 26.6, RU, "#F5F5F5", seg, welds=0)
    band(s2, "ribbed-band", 23.3, 1.8, RU, "#E2E4E6", seg)
    band(s2, "fairing-ring", 26.45, 0.3, RU, "#D3D6D9", seg)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 26.6, RU, 0.0, RU, 1.9, 1.7, seg, cap_h=0.15, r_end=0.22, vents=False)
    st["fairing"] = f
    return st, top


VARIANTS = {
    "neutron": (neutron, 42.8),
    "terran-r": (terran_r, 87.0),
    "spectrum": (spectrum, 28.0),
    "long-march-10": (long_march_10, 92.5),
    "gravity-1": (gravity_1, 29.4),
    "gravity-2": (gravity_2, 70.0),
    "kinetica-1": (kinetica_1, 29.7),
    "hyperbola-3": (hyperbola_3, 77.8),
    "nebula-1": (nebula_1, 30.2),
}
SEG = {"long-march-10": 36}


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
