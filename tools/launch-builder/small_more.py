"""Eight more rockets as they stand at liftoff, for the launch layer (internal #409, ninth batch): Themis, HANBIT-Nano, Orbex
Prime, Skyrora XL, RFA One, Zéphyr, Maia and Miura 5. +Y up the vehicle, the lowest point (a nozzle exit, or Themis's feet) on
y = 0, each built to the height of its row in registry/rockets.yaml.

  python3 small_more.py <outdir> [variant ...]      writes <variant>-launch.json (vlib.Vehicle.export); build.sh makes the glb

PUBLISHED (the rows' sources): heights, diameters, engine and stage counts.

OURS, read off public pictures (each only looked at; none traced, copied or shipped; listed per model in registry/models.yaml):
every station along the stack (measured along a side view and scaled by the published height), the fairings' shapes, the
legs, fins, bands and colours. Most of these rockets have not flown: they are built from their makers' renders or drawings
of them, and their rows and cards say so. No flag, lettering or logo is drawn: those are decals.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from longmarch_more import (Vehicle, Stage, lib, V, box, frustum, rod, merge, frame_at, tube, band, bells,  # noqa: E402
                            fairing, paint, check_height, ogive, FAIR, DARK, BELL, KBELL, RIB, WHITE)

GREY = "#C9CCD0"
RACE = "#D9DCDF"


def raceway(s, az, r, y0, y1, w=0.14, d=0.09, col=RACE):
    rh, th, up, Rm = frame_at(az)
    s.body("raceway", col, box(rh * (r + d / 2 + 0.02) + up * ((y0 + y1) / 2), (w, y1 - y0, d), Rm))


def recolour_fairing(f, col):
    """longmarch_more.fairing draws its skin in FAIR white; a dark fairing (RFA One's, Maia's) takes another colour."""
    f.m.parts[:] = [(l, ro, (col if c == FAIR else c), m) for l, ro, c, m in f.m.parts]
    f.tubes[:] = [t[:4] + (col,) + t[5:] if t[4] == FAIR else t for t in f.tubes]


def cluster(s, n, ring, centre, bell, col=KBELL, head=0.2):
    rt, re, L = bell
    if centre:
        bells(s, "engine", centre, 0.0, L, rt, re, L, col, head=head)
    if n:
        bells(s, "engine", n, ring, L, rt, re, L, col, az0=360.0 / n / 2, head=head)


# ---- Themis ---------------------------------------------------------------------------------------------------------------
def themis(seg):
    R = 1.75
    AL = "#C4C8CC"
    st = {}
    s = Stage("themis")
    y0 = 1.7                       # the aft bowl's bottom: the four legs stand on y = 0 below it
    s.bell("prometheus", y0 + 0.9, 0.2, 0.55, 1.2, BELL, seg=20, n=8, p=1.6, inner_col=DARK)
    prof = [(0.0, 0.6), (0.6, 1.25), (1.4, 1.62), (2.3, R)]
    s.add("aft-bowl", "body", "#B9BDC2", lib.lathe((0, y0, 0), (0, 1, 0), prof, seg))
    s.plate_disc("bowl-floor", y0, 0.6, DARK, up=False, seg=seg)
    tube(s, "aft-bay", y0 + 2.3, y0 + 8.6 - 2.0, R, AL, seg, welds=1)
    tube(s, "tank", y0 + 6.6, 25.6, R, AL, seg, welds=4)
    band(s, "dark-band", 24.6, 1.0, R, "#5A6068", seg)
    tube(s, "fwd-module", 25.6, 27.98, R, "#D2D5D8", seg, welds=0)
    s.plate_disc("flat-cap", 27.98, R, "#B9BDC2", up=True, seg=seg)
    s.cone("cap-boss", 27.98, 28.0, 0.5, 0.45, "#8E9399", seg=16)
    raceway(s, 200, R, y0 + 2.4, 27.8, w=0.3, d=0.12)
    rh, th, up, Rm = frame_at(160)
    s.body("pipe", "#B5B9BE", rod(rh * (R + 0.12) + up * 8.0, rh * (R + 0.12) + up * 15.0, 0.08, 6))
    for a in (45, 135, 225, 315):  # four splayed tubular legs, feet about 6 m out
        rh, th, up, Rm = frame_at(a)
        foot = rh * 6.0 + up * 0.4
        s.body("leg", "#D8DADE", rod(rh * (R + 0.05) + up * (y0 + 1.5), foot, 0.25, 8))
        s.body("leg-strut", "#D8DADE", rod(rh * (R + 0.05) + up * (y0 + 4.3), rh * 4.6 + up * 1.4, 0.14, 6))
        s.body("leg-foot", "#8E9399", frustum(tuple(rh * 6.0), tuple(rh * 6.0 + up * 0.3), 0.55, 0.4, 12))
    st["themis"] = s
    return st, 28.0


# ---- HANBIT-Nano ------------------------------------------------------------------------------------------------------------
def hanbit_nano(seg):
    R = 0.7
    k = 21.8 / 17.3               # the poster's stations, scaled to the row's height
    st = {}
    s1 = Stage("stage1")
    s1.bell("hybrid-nozzle", 0.9, 0.16, 0.48, 0.9, BELL, seg=20, n=8, p=1.5, inner_col=DARK)
    s1.plate_disc("aft-plate", 0.75, R, DARK, up=False, seg=seg)
    tube(s1, "stage1", 0.75, 7.2 * k, R, "#E8EAEC", seg, welds=1)
    band(s1, "aft-ring", 3.8 * k, 0.08, R, GREY, seg)
    raceway(s1, 180, R, 0.8, 7.2 * k - 0.1, w=0.1, d=0.07)
    st["stage1"] = s1
    s2 = Stage("stage2")
    tube(s2, "stage2", 7.2 * k, 13.95 * k, R, "#E8EAEC", seg, welds=0)
    band(s2, "sep-ring", 7.2 * k + 0.1, 0.12, R, GREY, seg)
    band(s2, "ring", 12.5 * k, 0.08, R, GREY, seg)
    st["stage2"] = s2
    f = Stage("fairing")
    base = 13.95 * k
    top = fairing(f, base, R, 0.0, R, 15.75 * k - base, 21.8 - 15.75 * k, seg, cap_h=0.12, r_end=0.14, vents=False)
    st["fairing"] = f
    return st, top


# ---- Orbex Prime -------------------------------------------------------------------------------------------------------------
def orbex_prime(seg):
    R = 0.725
    CARBON = "#141414"
    st = {}
    s1 = Stage("stage1")
    cluster(s1, 6, 0.42, 0, (0.07, 0.17, 0.45), head=0.12)
    s1.plate_disc("aft-plate", 0.45, R, "#2A2C2F", up=False, seg=seg)
    tube(s1, "stage1", 0.45, 11.8, R, CARBON, seg, welds=0)
    band(s1, "aft-ring", 1.0, 0.06, R, "#2E3033", seg)
    raceway(s1, 180, R, 0.6, 11.6, w=0.1, d=0.06, col="#24262A")
    st["stage1"] = s1
    s2 = Stage("stage2")
    tube(s2, "stage2", 11.8, 16.0, R, CARBON, seg, welds=0)
    band(s2, "interstage-ring", 11.85, 0.1, R, "#2E3033", seg)
    band(s2, "s2-ring", 14.6, 0.06, R, "#2E3033", seg)
    st["stage2"] = s2
    f = Stage("fairing")
    tube(f, "fairing-skin", 16.0, 17.3, R, CARBON, seg, welds=0)
    band(f, "fairing-base-ring", 16.1, 0.2, R, "#E8EEF5", seg)
    prof = [(0.0, R)] + ogive(R, 0.1, 1.7, 0.08)
    cut = 0.4                       # the nose is white above its first 0.4 m (the pad photograph)
    r_cut = float(np.interp(cut, [d for d, r in prof], [r for d, r in prof]))
    lo = [(d, r) for d, r in prof if d < cut] + [(cut, r_cut)]
    hi = [(0.0, r_cut)] + [(d - cut, r) for d, r in prof if d > cut]
    f.add("nose-carbon", "body", CARBON, lib.lathe((0, 17.3, 0), (0, 1, 0), lo, seg))
    f.add("nose-white", "body", "#E8EEF5", lib.lathe((0, 17.3 + cut, 0), (0, 1, 0), hi, seg))
    st["fairing"] = f
    return st, 19.0


# ---- Skyrora XL ---------------------------------------------------------------------------------------------------------------
def skyrora_xl(seg):
    R = 1.1
    BLUE = "#1F5FC8"
    st = {}
    s1 = Stage("stage1")
    cluster(s1, 8, 0.72, 1, (0.08, 0.2, 0.35), col="#8A8F99", head=0.12)
    s1.plate_disc("aft-plate", 0.35, 1.2, DARK, up=False, seg=seg)
    s1.cone("aft-flare", 0.35, 1.9, 1.2, 1.12, "#E6EEF5", seg=seg)
    s1.cone("flare-taper", 1.9, 2.5, 1.12, R, "#E6EEF5", seg=seg)
    for a in (45, 135, 225, 315):
        rh, th, up, Rm = frame_at(a)
        s1.body("strake", "#D6DEE6", lib.plate([rh * (1.17) + up * 0.4, rh * 1.45 + up * 0.4, rh * 1.45 + up * 1.2, rh * (R + 0.0) + up * 2.45], 0.06, th))
    tube(s1, "stage1", 2.5, 11.7, R, "#E6EEF5", seg, welds=1)
    st["stage1"] = s1
    s2 = Stage("upper")
    tube(s2, "stages-2-3", 11.7, 17.05, R, "#E6EEF5", seg, welds=0)
    band(s2, "seam", 11.75, 0.1, R, GREY, seg)
    band(s2, "seam", 15.15, 0.06, R, GREY, seg)
    band(s2, "sep-band", 17.0, 0.09, R, "#8A8F99", seg)
    raceway(s2, 180, R, 11.8, 16.9)
    st["upper"] = s2
    f = Stage("fairing")
    tube(f, "fairing-skin", 17.05, 18.8, R, BLUE, seg, welds=0)
    prof = [(0.0, R)] + ogive(R, 0.15, 3.9, 0.12)
    f.add("fairing-nose", "body", BLUE, lib.lathe((0, 18.8, 0), (0, 1, 0), prof, seg))
    band(f, "fairing-sep", 17.3, 0.04, R, "#16489A", seg)
    st["fairing"] = f
    return st, 22.7


# ---- RFA One ----------------------------------------------------------------------------------------------------------------
def rfa_one(seg):
    R = 1.0
    STEEL, BLACK, GOLD = "#B5ACA5", "#0C0C0C", "#C8962F"
    st = {}
    s1 = Stage("stage1")
    for i in (-1, 0, 1):
        for j in (-1, 0, 1):
            s1.bell("helix", 1.0, 0.07, 0.2, 1.0, "#6F747B", x=0.5 * i, z=0.5 * j, seg=12, n=6, p=1.6, inner_col=DARK)
    s1.plate_disc("aft-plate", 0.95, R, DARK, up=False, seg=seg)
    tube(s1, "stage1", 0.95, 17.9, R, STEEL, seg, welds=3)
    band(s1, "aft-skirt", 1.45, 0.9, R, BLACK, seg)
    raceway(s1, 90, R, 1.6, 23.0, w=0.12, d=0.1, col="#9E958E")
    st["stage1"] = s1
    s2 = Stage("upper")
    tube(s2, "upper", 17.9, 24.7, R, BLACK, seg, welds=0)
    band(s2, "s2-steel", 22.2, 2.0, R, STEEL, seg)
    band(s2, "seam", 20.1, 0.05, R, "#2A2A2A", seg)
    st["upper"] = s2
    f = Stage("fairing")
    top = fairing(f, 24.7, R, 0.0, R, 2.6, 2.7, seg, cap_h=0.12, r_end=0.18, vents=False)
    band(f, "gold-ring", 24.9, 0.4, R, GOLD, seg)
    recolour_fairing(f, BLACK)
    st["fairing"] = f
    return st, top


# ---- Zéphyr ----------------------------------------------------------------------------------------------------------------
def zephyr(seg):
    R, RU = 1.0, 0.905
    WH, BURG = "#F2F2F2", "#5A1424"
    st = {}
    s1 = Stage("stage1")
    cluster(s1, 6, 0.55, 1, (0.08, 0.22, 0.66), head=0.15)
    s1.plate_disc("aft-plate", 0.66, R, DARK, up=False, seg=seg)
    tube(s1, "stage1", 0.66, 17.7, R, BURG, seg, welds=0)
    band(s1, "base-band", 0.7, 0.08, R, "#1A1A1A", seg)
    band(s1, "aft-ring", 1.95, 0.06, R, "#3D0E18", seg)
    band(s1, "white-upper", 14.85, 5.7, R, WH, seg)
    raceway(s1, 180, R, 0.8, 17.5, w=0.1, d=0.07, col="#4A101D")
    st["stage1"] = s1
    s2 = Stage("stage2")
    s2.cone("step", 17.7, 17.95, R, RU, WH, seg=seg)
    tube(s2, "stage2", 17.95, 27.2, RU, WH, seg, welds=0)
    band(s2, "seam", 22.2, 0.06, RU, GREY, seg)
    for a in (0, 180):
        s2.pad("seam-tab", 22.2, a, RU, (0.2, 0.25, 0.05), "#D7D9DB")
    band(s2, "seam", 25.3, 0.05, RU, GREY, seg)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 27.2, RU, 0.0, RU, 0.3, 2.5, seg, cap_h=0.12, r_end=0.16, vents=False)
    st["fairing"] = f
    return st, top


# ---- Maia ----------------------------------------------------------------------------------------------------------------
def maia(seg):
    R = 1.75
    st = {}
    s1 = Stage("stage1")
    cluster(s1, 3, 0.85, 0, (0.24, 0.65, 1.0), head=0.4)
    s1.plate_disc("aft-plate", 1.0, R, DARK, up=False, seg=seg)
    tube(s1, "stage1", 1.0, 25.0, R, "#FFFFFF", seg, welds=3)
    band(s1, "aft-skirt", 1.95, 1.9, R, "#A8B0B8", seg)
    for a in (45, 135, 225, 315):
        rh, th, up, Rm = frame_at(a)
        s1.body("leg", "#2B2B2B", box(rh * (R + 0.14) + up * 4.55, (0.55, 6.7, 0.3), Rm))
        s1.body("leg-foot", "#5E6268", box(rh * (R + 0.2) + up * 1.3, (0.8, 0.3, 0.4), Rm))
    raceway(s1, 180, R, 3.0, 24.8)
    st["stage1"] = s1
    s2 = Stage("stage2")
    s2.barrel("interstage", 25.0, 27.4, R, "#E9ECEF", seg=seg, stringers=seg, stringer_col="#D2D6DA", stringer_h=0.015, stringer_w=0.04)
    for a in (0, 90, 180, 270):
        rh, th, up, Rm = frame_at(a)
        s2.body("grid-fin", "#2B2B2B", box(rh * (R + 0.11) + up * 26.2, (1.2, 2.0, 0.14), Rm))
    tube(s2, "stage2", 27.4, 36.8, R, "#FFFFFF", seg, welds=1)
    band(s2, "ring", 36.6, 0.12, R, "#A8B0B8", seg)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 36.8, R, 0.0, R, 8.0, 5.2, seg, cap_h=0.35, r_end=0.45, vents=False)
    recolour_fairing(f, "#2E3136")           # the maker's render: the fairing halves are dark
    st["fairing"] = f
    return st, top


# ---- Miura 5 ---------------------------------------------------------------------------------------------------------------
def miura_5(seg):
    R = 1.0
    WH = "#F4F4F2"
    st = {}
    s1 = Stage("stage1")
    cluster(s1, 4, 0.55, 1, (0.08, 0.24, 0.7), head=0.15)
    s1.plate_disc("aft-plate", 0.7, R, DARK, up=False, seg=seg)
    s1.cone("aero-cone", 0.55, 0.7, 0.25, 0.4, "#222222", seg=16)
    tube(s1, "stage1", 0.7, 23.7, R, WH, seg, welds=2)
    band(s1, "engine-bay", 1.45, 1.5, R, "#222222", seg)
    band(s1, "flag-red", 3.6, 0.2, R, "#C60B1E", seg)
    band(s1, "flag-yellow", 3.95, 0.5, R, "#FFC400", seg)
    band(s1, "flag-red", 4.3, 0.2, R, "#C60B1E", seg)
    band(s1, "eu-blue", 4.55, 0.3, R, "#003399", seg)
    band(s1, "seam", 11.9, 0.05, R, GREY, seg)
    band(s1, "flag-band", 23.05, 1.1, R, "#C60B1E", seg)
    for a in (90, 270):
        raceway(s1, a, R, 0.8, 23.0, w=0.15, d=0.06, col="#2A2A2A")
    st["stage1"] = s1
    s2 = Stage("stage2")
    tube(s2, "upper", 23.7, 30.2, R, WH, seg, welds=0)
    band(s2, "interstage", 25.05, 2.7, R, "#222222", seg)
    band(s2, "grey-ring", 23.75, 0.1, R, GREY, seg)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 30.2, R, 0.0, R, 2.5, 3.0, seg, cap_h=0.12, r_end=0.18, vents=False)
    band(f, "fairing-ring", 30.35, 0.12, R, GREY, seg)
    st["fairing"] = f
    return st, top


VARIANTS = {
    "themis": (themis, 28.0),
    "hanbit-nano": (hanbit_nano, 21.8),
    "orbex-prime": (orbex_prime, 19.0),
    "skyrora-xl": (skyrora_xl, 22.7),
    "rfa-one": (rfa_one, 30.0),
    "latitude-zephyr": (zephyr, 30.0),
    "maia": (maia, 50.0),
    "miura-5": (miura_5, 35.7),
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
