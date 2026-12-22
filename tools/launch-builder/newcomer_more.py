"""Eight more rockets as they stand at liftoff, for the launch layer (internal #409, tenth batch): Eris Block 1, ZERO, Nova,
Long March 10A, Astra Rocket 4, the Gaganyaan abort-test booster (TV-D1), Callisto and HyImpulse's SL1. +Y up the vehicle,
the lowest point (a nozzle exit, or Callisto's feet) on y = 0, each built to the height of its row in registry/rockets.yaml.

  python3 newcomer_more.py <outdir> [variant ...]   writes <variant>-launch.json (vlib.Vehicle.export); build.sh makes the glb

PUBLISHED (the rows' sources): heights, diameters, engine and stage counts.

OURS, read off public pictures (each only looked at; none traced, copied or shipped; listed per model in registry/models.yaml):
every station along the stack (measured along a side view and scaled by the published height), the fairings' shapes, the
legs, fins, bands and colours. Most of these rockets have not flown: they are built from their makers' renders, and their
rows and cards say so. Long March 10A's second stage has never been shown: it is drawn at the length of the three-core
rocket's, and its row says so. No flag, lettering or logo is drawn: those are decals.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from longmarch_more import (Vehicle, Stage, lib, V, box, frustum, rod, merge, frame_at, tube, band, bells,  # noqa: E402
                            fairing, paint, check_height, ogive, FAIR, DARK, BELL, KBELL, RIB, WHITE)

GREY = "#C9CCD0"


def raceway(s, az, r, y0, y1, w=0.14, d=0.09, col="#D9DCDF"):
    rh, th, up, Rm = frame_at(az)
    s.body("raceway", col, box(rh * (r + d / 2 + 0.02) + up * ((y0 + y1) / 2), (w, y1 - y0, d), Rm))


def recolour_fairing(f, col):
    f.m.parts[:] = [(l, ro, (col if c == FAIR else c), m) for l, ro, c, m in f.m.parts]
    f.tubes[:] = [t[:4] + (col,) + t[5:] if t[4] == FAIR else t for t in f.tubes]


def escape_tower(s, y0, y1, r, col, motors_y, motor_span, seg=16):
    """A launch-escape tower: a slim tube with four canted motor nozzles and an ogive tip."""
    s.cone("tower", y0, y1 - 0.85, r, r * 0.92, col, seg=seg)
    s.add("tower-tip", "body", col, lib.lathe((0, y1 - 0.85, 0), (0, 1, 0),
                                              [(0.0, r * 0.92), (0.45, r * 0.7), (0.75, r * 0.35), (0.85, 0.0)], seg))
    for k in range(4):
        rh, th, up, Rm = frame_at(45 + 90 * k)
        a = rh * (r * 0.7) + up * (motors_y + 0.35)
        b = rh * (motor_span / 2) + up * (motors_y - 0.25)
        s.body("abort-nozzle", "#6A2A2A", frustum(tuple(a), tuple(b), 0.1, 0.2, 10))


# ---- Eris Block 1 ----------------------------------------------------------------------------------------------------------
def eris(seg):
    R, RU = 1.0, 0.75
    WH = "#ECEBE8"
    st = {}
    s1 = Stage("stage1")
    for i in (-1, 1):
        for j in (-1, 1):
            s1.bell("sirius", 0.82, 0.12, 0.33, 0.82, "#2A2A2A", x=0.45 * i, z=0.45 * j, seg=16, n=6, p=1.5, inner_col=DARK)
    s1.plate_disc("aft-plate", 0.82, R, DARK, up=False, seg=seg)
    tube(s1, "stage1", 0.82, 12.24, R, WH, seg, welds=1)
    band(s1, "panel-ring", 6.4, 0.05, R, "#D3D2CE", seg)
    raceway(s1, 180, R, 1.0, 12.1, col="#E2E1DD")
    s1.cone("taper", 12.24, 13.42, R, RU, WH, seg=seg)
    st["stage1"] = s1
    s2 = Stage("upper")
    tube(s2, "stages-2-3", 13.42, 20.89, RU, WH, seg, welds=1)
    band(s2, "stage-joint", 14.2, 0.1, RU, "#5E6064", seg)
    st["upper"] = s2
    f = Stage("fairing")
    top = fairing(f, 20.89, RU, 0.0, RU, 1.73, 2.38, seg, cap_h=0.1, r_end=0.12, vents=False)
    band(f, "fairing-base-ring", 20.95, 0.08, RU, "#B9B8B4", seg)
    st["fairing"] = f
    return st, top


# ---- ZERO -----------------------------------------------------------------------------------------------------------------
def zero(seg):
    R = 1.15
    SIL, BLK = "#C9CBD1", "#0B0B0E"
    st = {}
    s1 = Stage("stage1")
    bells(s1, "cosmos", 1, 0.0, 0.5, 0.1, 0.26, 0.5, KBELL, head=0.15)
    bells(s1, "cosmos", 8, 0.72, 0.5, 0.1, 0.24, 0.5, KBELL, az0=22.5, head=0.15)
    s1.plate_disc("aft-plate", 0.24, R, DARK, up=False, seg=seg)
    tube(s1, "stage1", 0.24, 20.32, R, SIL, seg, welds=3)
    band(s1, "aft-section", 1.625, 2.77, R, BLK, seg)
    band(s1, "intertank-ring", 11.2, 0.06, R, "#9A9DA4", seg)
    band(s1, "intertank-ring", 12.23, 0.06, R, "#9A9DA4", seg)
    raceway(s1, 180, R, 3.1, 20.1, col="#B4B7BD")
    st["stage1"] = s1
    s2 = Stage("stage2")
    tube(s2, "interstage-stage2", 20.32, 27.0, R, BLK, seg, welds=0)
    band(s2, "joint-ring", 23.37, 0.08, R, "#2A2B30", seg)
    band(s2, "frost", 25.2, 2.6, R, "#5A5F6C", seg)
    st["stage2"] = s2
    f = Stage("fairing")
    top = fairing(f, 27.0, R, 0.0, R, 2.53, 2.47, seg, cap_h=0.3, r_end=0.38, vents=False)
    recolour_fairing(f, BLK)
    band(f, "fairing-sep", 27.08, 0.05, R, "#2A2B30", seg)
    st["fairing"] = f
    return st, top


# ---- Nova -------------------------------------------------------------------------------------------------------------------
def nova(seg):
    STEEL, BAND = "#B4B8BC", "#9A9EA3"
    k = 1.17                       # stage 2 and the fairing, stretched to the published 40.2 m (13.1 m for stage 2 and up)
    st = {}
    s1 = Stage("stage1")
    bells(s1, "zenith", 1, 0.0, 0.75, 0.14, 0.42, 0.75, KBELL, head=0.15)
    bells(s1, "zenith", 6, 1.15, 0.75, 0.14, 0.42, 0.75, KBELL, head=0.15)
    s1.plate_disc("aft-plate", 0.89, 1.95, DARK, up=False, seg=seg)
    s1.barrel("aft-bay", 0.89, 1.82, 1.95, "#8E9297", seg=seg, stringers=seg, stringer_col="#A3A7AC", stringer_h=0.02, stringer_w=0.05)
    s1.cone("aft-ring", 1.82, 2.09, 2.035, 2.035, BAND, seg=seg)
    s1.cone("skirt", 2.09, 3.20, 1.97, 1.97, STEEL, seg=seg)
    s1.cone("skirt-taper", 3.20, 3.59, 1.97, 1.905, STEEL, seg=seg)
    tube(s1, "tank", 3.59, 24.52, 1.905, STEEL, seg, welds=6)
    band(s1, "intertank", 14.79, 1.2, 1.905, BAND, seg)
    s1.barrel("fwd-ribbed", 24.52, 25.51, 1.96, BAND, seg=seg, stringers=seg, stringer_col="#ADB1B5", stringer_h=0.02, stringer_w=0.05)
    s1.cone("top-skirt", 25.51, 27.10, 1.895, 1.895, STEEL, seg=seg)
    for a in (45, 135, 225, 315):        # the folded legs, flat to the aft bay
        rh, th, up, Rm = frame_at(a)
        s1.body("leg", "#A5A9AE", box(rh * (2.06) + up * 3.25, (0.5, 5.6, 0.12), Rm))
        s1.body("leg-foot", "#5E6268", box(rh * 2.13 + up * 0.55, (0.7, 0.3, 0.2), Rm))
    st["stage1"] = s1
    s2 = Stage("stage2")
    y = 27.10
    s2.add("heat-shield", "body", "#8C8F93", lib.lathe((0, y, 0), (0, 1, 0), [(0.0, 1.88), (0.3 * k, 2.0), (0.6 * k, 2.075)], seg))
    for i in range(24):                  # the ring of small chambers on the shield's rim
        a = math.radians(360 * i / 24)
        c = V(math.cos(a) * 1.98, y + 0.12, math.sin(a) * 1.98)
        s2.body("chamber", "#5A5D61", frustum(tuple(c), tuple(c + V(0, 0.2, 0)), 0.07, 0.04, 6))
    y1 = y + 0.6 * k
    s2.cone("rim", y1, y1 + 0.05 * k, 2.075, 2.135, "#E8EAEC", seg=seg)
    y2 = y1 + 0.05 * k
    s2.cone("stage2-taper", y2, y2 + 5.33 * k, 2.135, 1.43, "#E8EAEC", seg=seg)
    y3 = y2 + 5.33 * k
    s2.barrel("interface-ring", y3, y3 + 0.69 * k, 1.36, "#9AA0A6", seg=seg, stringers=seg, stringer_col="#B0B5BA", stringer_h=0.015, stringer_w=0.04)
    st["stage2"] = s2
    f = Stage("fairing")
    y4 = y3 + 0.69 * k
    prof = [(0.0, 1.33), (2.37 * k, 1.035), (2.37 * k + 0.02, 0.93), (2.80 * k, 0.93), (4.17 * k, 0.465)]
    prof += [(4.17 * k + 0.18, 0.40), (4.17 * k + 0.33, 0.24), (40.2 - y4, 0.0)]
    f.add("fairing", "body", "#C8CCD0", lib.lathe((0, y4, 0), (0, 1, 0), prof, seg))
    for side in (0, 180):
        a = math.radians(side)
        nrm = V(math.cos(a), 0, math.sin(a))
        strip = [rod(nrm * (ra + 0.012) + V(0, y4 + ya, 0), nrm * (rb + 0.012) + V(0, y4 + yb, 0), 0.025, 4)
                 for (ya, ra), (yb, rb) in zip(prof[:-1], prof[1:]) if rb > 0.2 and yb - ya > 0.05]
        f.body("fairing-seam", "#9AA0A6", merge(strip))
    st["fairing"] = f
    return st, 40.2


# ---- Long March 10A ---------------------------------------------------------------------------------------------------------
def long_march_10a(seg):
    R = 2.5
    WH = "#EEEEEE"
    st = {}
    s1 = Stage("stage1")
    for kk in range(7):
        if kk == 0:
            x = z = 0.0
        else:
            a = math.radians(60 * kk)
            x, z = 1.6 * math.cos(a), 1.6 * math.sin(a)
        s1.bell("yf100k", 1.3, 0.22, 0.55, 1.3, KBELL, x=x, z=z, seg=14, n=8, p=1.7, inner_col=DARK)
    s1.plate_disc("aft-plate", 0.57, 2.55, DARK, up=False, seg=seg)
    s1.cone("boat-tail", 0.57, 1.31, 2.55, R, "#2E2E2E", seg=seg)
    tube(s1, "stage1", 1.31, 39.0, R, WH, seg, welds=4)
    band(s1, "engine-bay", 2.63, 2.64, R, "#2E2E2E", seg)
    band(s1, "bright-ring", 1.36, 0.1, R, "#D9D9D9", seg)
    band(s1, "logo-band", 19.7, 7.2, R, "#D6CFC8", seg)
    band(s1, "ribbed-band", 37.9, 2.2, R, "#DADADA", seg)
    for a in (0, 90, 180, 270):
        rh, th, up, Rm = frame_at(a)
        s1.body("grid-fin", "#9A9A9A", box(rh * (R + 0.2) + up * 35.45, (1.9, 2.5, 0.35), Rm))
    for a in (45, 225):
        rh, th, up, Rm = frame_at(a)
        s1.body("capture-hook", "#B0B0B0", lib.plate([rh * (R - 0.05) + up * 31.6, rh * (R + 0.55) + up * 33.0,
                                                       rh * (R + 0.55) + up * 36.2, rh * (R - 0.05) + up * 37.4], 0.25, th))
    for a in (135, 315):
        raceway(s1, a, R, 1.5, 38.8, w=0.25, d=0.12, col="#E2E2E2")
    st["stage1"] = s1
    s2 = Stage("upper")
    tube(s2, "stage2", 39.0, 49.0, R, WH, seg, welds=1)
    band(s2, "interstage-ring", 39.15, 0.3, R, "#BDBDBD", seg)
    s2.cone("adapter", 49.0, 52.8, R, 2.4, "#E6E6E6", seg=seg)
    st["upper"] = s2
    t = Stage("shroud")
    t.plate_disc("shroud-base", 52.8, 2.4, "#D6D6D6", up=False, seg=seg)
    t.cone("shroud", 52.8, 58.5, 2.325, 0.575, "#F0F0F0", seg=seg)
    t.cone("tower-base", 58.5, 58.9, 0.575, 0.4, "#E0E0E0", seg=24)
    escape_tower(t, 58.9, 67.4, 0.4, "#F0F0F0", 60.7, 1.4)
    st["shroud"] = t
    return st, 67.4


# ---- Astra Rocket 4 ------------------------------------------------------------------------------------------------------
def astra_4(seg):
    R, RF = 0.9, 0.85
    SIL, WH = "#B1AEA8", "#F0F0EE"
    st = {}
    s1 = Stage("stage1")
    for x in (-0.35, 0.35):
        s1.bell("engine", 0.58, 0.12, 0.275, 0.58, KBELL, x=x, z=0.0, seg=16, n=6, p=1.5, inner_col=DARK)
    s1.plate_disc("aft-plate", 0.58, 0.73, DARK, up=False, seg=seg)
    s1.cone("boat-tail", 0.58, 1.84, 0.73, R, SIL, seg=seg)
    tube(s1, "stages", 1.84, 15.5, R, SIL, seg, welds=6)
    band(s1, "white-band", 13.4, 1.2, R, WH, seg)
    band(s1, "thin-ring", 14.3, 0.06, R, "#8A857D", seg)
    raceway(s1, 180, R, 2.0, 15.3, w=0.1, d=0.07, col="#A29F99")
    st["stages"] = s1
    f = Stage("fairing")
    f.cone("sep-ring", 15.5, 15.8, R, R, "#6A655D", seg=seg)
    f.plate_disc("ring-top", 15.8, R, "#6A655D", up=True, seg=seg)
    top = fairing(f, 15.8, RF, 0.0, RF, 1.6, 1.5, seg, cap_h=0.12, r_end=0.2, vents=False)
    st["fairing"] = f
    return st, top


# ---- Gaganyaan TV-D1 -------------------------------------------------------------------------------------------------------
def tv_d1(seg):
    R = 1.05
    WH, RED = "#E8E5DE", "#DB434A"
    st = {}
    s1 = Stage("booster")
    s1.bell("vikas", 0.67, 0.2, 0.385, 0.67, "#7E7D78", seg=24, n=8, p=1.4, inner_col=DARK)
    s1.plate_disc("base-plate", 0.6, R, "#9A9993", up=False, seg=seg)
    s1.cone("base-plate-rim", 0.6, 0.67, R, R, "#9A9993", seg=seg)
    tube(s1, "l40-stage", 0.67, 17.43, R, WH, seg, welds=2)
    band(s1, "aft-ring", 1.915, 0.09, R, "#B8B6AE", seg)
    s1.barrel("aft-skirt", 1.96, 3.9, R + 0.01, "#DCD9D1", seg=seg, stringers=seg, stringer_col="#CFCCC4", stringer_h=0.015, stringer_w=0.04)
    s1.barrel("ribbed-band", 9.2, 10.43, R + 0.01, "#DCD9D1", seg=seg, stringers=seg, stringer_col="#CFCCC4", stringer_h=0.015, stringer_w=0.04)
    band(s1, "joint", 15.16, 0.05, R, "#A9A79F", seg)
    band(s1, "line", 16.77, 0.04, R, "#A9A79F", seg)
    band(s1, "line", 17.06, 0.04, R, "#A9A79F", seg)
    for a in (0, 90, 180, 270):
        s1.pad("red-tab", 16.045, a, R, (0.3, 0.27, 0.04), RED)
    raceway(s1, 200, R, 3.26, 9.8, w=0.3, d=0.26, col="#DCD9D1")
    for a in (45, 135, 225, 315):        # four fins, the leading edge swept, a red band along it
        rh, th, up, Rm = frame_at(a)
        s1.body("fin", "#E2DFD8", lib.plate([rh * (R - 0.04) + up * 0.67, rh * 1.74 + up * 0.67,
                                               rh * 1.74 + up * 1.27, rh * (R - 0.04) + up * 1.75], 0.08, th))
        s1.body("fin-edge", RED, lib.plate([rh * 1.74 + up * 1.27, rh * 1.74 + up * 1.47,
                                              rh * (R - 0.04) + up * 1.95, rh * (R - 0.04) + up * 1.75], 0.08, th))
    st["booster"] = s1
    c = Stage("ces")
    c.cone("cm-adapter", 17.43, 18.53, R, 2.0, WH, seg=seg)
    tube(c, "ces-lower", 18.53, 19.6, 2.04, WH, seg, welds=0)
    c.plate_disc("ces-step", 19.6, 2.085, "#D8D5CD", up=False, seg=seg)
    prof = [(0.0, 2.085), (2.92, 2.085), (3.4, 2.03), (4.0, 1.825), (5.03, 1.205), (7.25, 0.415)]
    c.add("ces-fairing", "body", WH, lib.lathe((0, 19.6, 0), (0, 1, 0), prof, seg))
    c.plate_disc("ces-top", 26.85, 0.415, "#D8D5CD", up=True, seg=24)
    for a in (0, 90, 180, 270):
        rh, th, up, Rm = frame_at(a)
        c.body("grid-fin", "#4E4E4D", box(rh * 2.14 + up * 20.63, (0.9, 2.28, 0.1), Rm))
    for a in (45, 135, 225, 315):
        rh, th, up, Rm = frame_at(a)
        a0 = rh * 2.05 + up * 22.45
        c.body("hem-nozzle", "#7E7D78", frustum(tuple(a0), tuple(rh * 2.5 + up * 21.5), 0.16, 0.3, 12))
    escape_tower(c, 26.85, 34.954, 0.405, WH, 28.95, 2.23)
    for a in (90, 270):
        c.pad("tower-pod", 30.99, a, 0.4, (0.3, 1.14, 0.12), "#D8D5CD")
    c.cone("tower-ring", 33.06, 33.12, 0.39, 0.39, "#A9A79F", seg=16)
    st["ces"] = c
    return st, 34.954


# ---- Callisto -------------------------------------------------------------------------------------------------------------
def callisto(seg):
    R = 0.55
    k = 13.5 / 12.4                     # the render's foot-to-tip, scaled to the published 13.5 m
    y0 = 0.75 * k                       # the aft bay's bottom: the legs' feet stand on y = 0
    WH = "#EDEDED"
    st = {}
    s = Stage("callisto")
    s.bell("engine", y0, 0.1, 0.3, 0.6, "#5A5D61", seg=20, n=6, p=1.5, inner_col=DARK)
    s.plate_disc("aft-plate", y0, R, DARK, up=False, seg=seg)

    def z(v):
        return y0 + v * k
    tube(s, "body", y0, z(10.5), R, WH, seg, welds=2)
    band(s, "dark-ring", z(2.44), 0.28 * k, R, "#646270", seg)
    band(s, "tank-joint", z(7.56), 0.05, R, "#B9B9C0", seg)
    band(s, "dark-ring", z(9.275), 0.25 * k, R, "#646270", seg)
    s.add("nose", "body", "#3A3A40", lib.lathe((0, z(10.5), 0), (0, 1, 0), [(0.0, R)] + ogive(R, 0.0, 13.5 - z(10.5), 0.05), seg))
    for a in (45, 135, 225, 315):
        rh, th, up, Rm = frame_at(a)
        s.body("fin", "#B8B8B8", box(rh * (R + 0.42) + up * z(10.01), (0.06, 0.5 * k, 0.84), Rm))
        foot = rh * 1.6 + up * 0.1
        s.body("leg-strut", "#0A0A0A", rod(rh * (R + 0.02) + up * z(1.15), foot, 0.07, 8))
        s.body("leg-aframe", "#B0B0B0", rod(rh * (R + 0.02) + up * (y0 + 0.05), foot, 0.04, 6))
        s.body("leg-foot", "#5E6268", frustum(tuple(rh * 1.6), tuple(rh * 1.6 + up * 0.12), 0.22, 0.17, 12))
    st["callisto"] = s
    return st, 13.5


# ---- SL1 ------------------------------------------------------------------------------------------------------------------
def sl1(seg):
    R = 1.1
    WH = "#EFEFEF"
    st = {}
    s1 = Stage("stage1")
    for i in (-1, 0, 1):
        for j in (-1, 1):
            s1.bell("hybrid", 0.5, 0.1, 0.27, 0.5, "#4A4A4A", x=0.62 * i, z=0.42 * j, seg=14, n=6, p=1.5, inner_col=DARK)
    s1.body("aft-box", WH, box(V(0, 2.45, 0), (2.6, 3.9, 2.6), frame_at(45)[3]))   # the squared-off aft section
    s1.body("yellow-band", "#F5EA1B", box(V(0, 1.025, 0), (2.62, 0.95, 2.62), frame_at(45)[3]))
    s1.cone("flare", 4.4, 6.45, 1.5, 1.29, WH, seg=seg)
    s1.cone("taper", 6.45, 16.0, 1.29, R, WH, seg=seg)
    st["stage1"] = s1
    s2 = Stage("upper")
    tube(s2, "stages-2-3", 16.0, 22.45, R, WH, seg, welds=0)
    band(s2, "joint", 16.05, 0.06, R, "#797979", seg)
    band(s2, "joint", 20.14, 0.06, R, "#797979", seg)
    st["upper"] = s2
    f = Stage("fairing")
    top = fairing(f, 22.45, R, 0.0, R, 7.26, 3.29, seg, cap_h=0.25, r_end=0.35, vents=False)
    band(f, "fairing-joint", 22.5, 0.06, R, "#797979", seg)
    st["fairing"] = f
    return st, top


VARIANTS = {
    "eris-block-1": (eris, 25.0),
    "zero": (zero, 32.0),
    "stoke-nova": (nova, 40.2),
    "long-march-10a": (long_march_10a, 67.4),
    "astra-rocket-4": (astra_4, 18.9),
    "gaganyaan-tv-d1": (tv_d1, 34.954),
    "callisto": (callisto, 13.5),
    "hyimpulse-sl1": (sl1, 33.0),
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
