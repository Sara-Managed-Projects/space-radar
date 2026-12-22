"""ISRO's PSLV (XL and core alone) and LVM3 as they stand at liftoff, for the launch layer (internal #409, fifth batch), +Y up
the vehicle, the lowest nozzle exits on y = 0.

  python3 isro.py <outdir> [pslv-xl|pslv-ca|lvm3]      writes <variant>-launch.json; build.sh makes the glbs

PUBLISHED (Wikipedia "PSLV" and "LVM3", read 2026-12-21; ISRO's mission brochures for PSLV-C62 and LVM3-M6):
  PSLV  44 m, the first stage 2.8 m across; the payload fairing 3.2 m; six PSOM-XL strap-ons 1 m across (the XL; the CA
        flies none); two SITVC tanks on the first stage.
  LVM3  43.43 m; the L110 core 4.0 m across; two S200 boosters 3.2 m x 25 m; a 5 m fairing 10.75 m long.

OURS, read off the vehicle pictures in ISRO's own brochures (PSLV-C62 on its pad, LVM3-M5 and -M6 on theirs; ISRO, under the
Government Open Data License - India, looked at only, none traced, copied or shipped) and checked against ISRO's photographs on
Wikimedia Commons ('PSLV-CA-C29.jpg', '02 GSLV Mk III D2 with GSAT-29 on Second Launch Pad ... .jpg'): where the PSLV's maroon
ribbed sections and white tanks change, the strap-ons' red noses and aft ends and how high they stand; the LVM3's black
equipment-bay band under the fairing, its ribbed interstage, the L110's aft cone and the S200s' noses and aft fairings. Stations
are measured along each picture and scaled by the published height. No flag, lettering or logo is drawn: those are decals.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from longmarch_more import (Vehicle, Stage, lib, V, rod, frustum, tube, band, bells, fairing, frame_at, paint, check_height,  # noqa: E402
                            ogive, DARK, BELL)

WHITE = "#EEF0F1"
MAROON = "#9C2A22"
MAROON_RIB = "#7E211B"
GREY = "#C9CDD1"
BLACK = "#26282C"


def strapon(s, az, dist, rb, y_exit, y_body, y_top, y_tip, seg, red_aft=0.0, nose_col=MAROON, col=WHITE, nozzle=(0.12, 0.3, 0.7),
            struts=(2.0, None)):
    """A solid strap-on at azimuth az: a nozzle, a painted body (its lowest `red_aft` metres maroon, as the tube's own faces),
    a nose in `nose_col`, two aft struts and a forward beam to the core."""
    rh, th, up, Rm = frame_at(az)
    c = rh * dist
    t = (c[0], 0, c[2])
    rt, re, L = nozzle
    s.bell("s-nozzle", y_exit + L, rt, re, L, BELL, x=c[0], z=c[2], seg=16, n=8, p=1.7, inner_col=DARK)
    s.add("s-base", "body", DARK, lib.xf(lib.disc((0, y_body, 0), V(0, -1, 0), rb, seg), t=t))
    tube(s, "s-body", y_body, y_top, rb, col, seg, welds=2, cx=t)
    if red_aft > 0:
        band(s, "s-aft", y_body + red_aft / 2, red_aft, rb, MAROON, seg, cx=t)
    prof = [(0.0, rb)] + ogive(rb, 0.1 * rb, y_tip - y_top, 0.08)
    s.add("s-nose", "body", nose_col, lib.lathe((c[0], y_top, c[2]), (0, 1, 0), prof, seg))
    y_aft, y_fwd = struts
    y_fwd = y_fwd if y_fwd is not None else y_top - 0.6
    rc = dist - rb - 0.05
    for k in (-1, 1):
        s.body("s-strut", "#7E838A", rod(rh * (rc - 0.1) + th * 0.2 * k + up * y_aft, c - rh * (rb - 0.05) + th * 0.25 * k + up * (y_aft + 0.25), 0.04, 6))
    s.body("s-beam", "#7E838A", rod(rh * (rc - 0.1) + up * y_fwd, c - rh * (rb - 0.05) + up * (y_fwd - 0.15), 0.07, 6))


def ribbed(s, label, y0, y1, r, seg):
    s.barrel(label, y0, y1, r, MAROON, seg=seg, stringers=48, stringer_col=MAROON_RIB, stringer_h=0.02, stringer_w=0.05)


def pslv(seg, xl=True):
    R, RF = 1.4, 1.6
    st = {}
    s1 = Stage("ps1")
    s1.plate_disc("aft-plate", 0.35, R, DARK, up=False, seg=seg)
    bells(s1, "s139-nozzle", 1, 0.0, 0.35, 0.3, 0.55, 0.35, BELL)
    ribbed(s1, "ps1-aft", 0.35, 3.05, R, seg)
    tube(s1, "ps1-case", 3.05, 21.2, R, WHITE, seg, welds=4)
    for az in (0, 180):   # the two SITVC tanks, between strap-ons
        rh, th, up, Rm = frame_at(az)
        c = rh * (R + 0.33)
        t = (c[0], 0, c[2])
        tube(s1, "sitvc-tank", 2.0, 9.9, 0.3, WHITE, seg=16, welds=1, cx=t)
        band(s1, "sitvc-aft", 2.9, 1.8, 0.3, MAROON, 16, cx=t)
        s1.add("sitvc-base", "body", DARK, lib.xf(lib.disc((0, 2.0, 0), V(0, -1, 0), 0.3, 16), t=t))
        s1.add("sitvc-nose", "body", MAROON, lib.xf(frustum((0, 9.9, 0), (0, 10.7, 0), 0.3, 0.05, 16, caps=False), t=t))
    st["ps1"] = s1
    if xl:
        for k, az in enumerate((30, 90, 150, 210, 270, 330)):
            b = Stage("strapon-%d" % k)
            strapon(b, az, R + 0.5 + 0.06, 0.5, 0.0, 0.7, 13.4, 14.6, 20, red_aft=2.6, struts=(1.6, 12.8))
            st[b.name] = b
    s2 = Stage("ps2")
    ribbed(s2, "ps1-ps2-interstage", 21.2, 26.4, R, seg)
    tube(s2, "ps2-tank", 26.4, 32.1, R, WHITE, seg, welds=1)
    ribbed(s2, "ps3-ps4-shroud", 32.1, 36.2, R, seg)
    st["ps2"] = s2
    f = Stage("fairing")
    fairing(f, 36.2, R, 0.55, RF, 3.85, 3.4, seg, cap_h=0.3, r_end=0.38, vents=False)
    st["fairing"] = f
    return st, 44.0


def lvm3(seg):
    R, RB, RF, R2 = 2.0, 1.6, 2.5, 2.0
    st = {}
    core = Stage("l110")
    bells(core, "vikas", 2, 0.75, 1.75, 0.25, 0.6, 1.5, BELL, az0=0.0)
    core.cone("aft-cone", 1.2, 4.1, 1.15, R, WHITE, seg=seg)
    core.plate_disc("aft-plate", 1.2, 1.15, DARK, up=False, seg=seg)
    tube(core, "l110-tanks", 4.1, 22.5, R, WHITE, seg, welds=3)
    band(core, "l110-lower-panels", 8.6, 7.0, R, "#E2E3E1", seg)
    rh = V(math.cos(math.radians(270)), 0, math.sin(math.radians(270)))
    core.body("l110-raceway", "#D9DCDF", rod(rh * (R + 0.07) + V(0, 4.4, 0), rh * (R + 0.07) + V(0, 22.3, 0), 0.08, 6))
    st["l110"] = core
    for k, az in enumerate((90, 270)):
        b = Stage("s200-%s" % "ab"[k])
        rh_, th_, up_, Rm_ = frame_at(az)
        c = rh_ * (R + RB + 0.15)
        t = (c[0], 0, c[2])
        b.bell("s200-nozzle", 1.6, 0.4, 0.95, 1.6, BELL, x=c[0], z=c[2], seg=20, n=8, p=1.7, inner_col=DARK)
        b.add("s200-flare", "body", WHITE, lib.xf(frustum((0, 1.0, 0), (0, 2.2, 0), RB + 0.12, RB, seg, caps=False), t=t))
        b.add("s200-base", "body", DARK, lib.xf(lib.disc((0, 1.0, 0), V(0, -1, 0), RB + 0.12, seg), t=t))
        tube(b, "s200-case", 2.2, 21.4, RB, WHITE, seg, welds=4, cx=t)
        prof = [(0.0, RB)] + ogive(RB, 0.22 * RB, 3.6, 0.25)
        b.add("s200-nose", "body", WHITE, lib.lathe((c[0], 21.4, c[2]), (0, 1, 0), prof, seg))
        # the aft fairing outboard (over the nozzle's actuators): a slim cone standing on the pad
        a = c + rh_ * (RB + 0.35)
        b.add("s200-aft-fairing", "body", "#E6E8EA", frustum((a[0], 0.6, a[2]), (a[0], 5.4, a[2]), 0.42, 0.06, 16, caps=False))
        b.add("s200-aft-fairing-base", "body", DARK, lib.disc((a[0], 0.6, a[2]), V(0, -1, 0), 0.42, 16))
        for k2 in (-1, 1):
            b.body("s200-strut", "#7E838A", rod(rh_ * (R - 0.05) + th_ * 0.5 * k2 + up_ * 3.0, c - rh_ * (RB - 0.05) + th_ * 0.55 * k2 + up_ * 3.3, 0.08, 6))
        b.body("s200-beam", "#7E838A", rod(rh_ * (R - 0.05) + up_ * 20.4, c - rh_ * (RB - 0.05) + up_ * 20.2, 0.14, 8))
        st[b.name] = b
    up = Stage("c25")
    up.barrel("interstage", 22.5, 25.0, R, GREY, seg=seg, stringers=36, stringer_col="#AEB3B8", stringer_h=0.03, stringer_w=0.06)
    tube(up, "c25-tank", 25.0, 31.18, R2, WHITE, seg, welds=1)
    band(up, "c25-check", 31.03, 0.25, R2, "#5A5E64", seg)
    tube(up, "equipment-bay", 31.18, 32.68, R2, BLACK, seg, welds=0)
    up.plate_disc("eb-shoulder", 32.64, RF, BLACK, up=False, seg=seg, r_in=R2)
    st["c25"] = up
    f = Stage("fairing")
    fairing(f, 32.68, RF, 0.0, RF, 4.6, 6.15, seg, cap_h=0.6, r_end=0.9, vents=False)
    st["fairing"] = f
    return st, 43.43


def gslv_mk2(seg):
    """GSLV Mk II: the S139 core and its four liquid L40H strap-ons, black interstages, the 2.8 m GS2 and cryogenic GS3, the
    3.4 m fairing. Stations read off ISRO's GSLV-F17 brochure picture (the vehicle on its pad), scaled to 49.13 m."""
    R, RF, RS = 1.4, 1.7, 1.05
    st = {}
    s1 = Stage("gs1")
    s1.plate_disc("aft-plate", 0.6, R, DARK, up=False, seg=seg)
    bells(s1, "s139-nozzle", 1, 0.0, 0.6, 0.3, 0.55, 0.6, BELL)
    tube(s1, "gs1-case", 0.6, 18.9, R, WHITE, seg, welds=4)
    st["gs1"] = s1
    for k, az in enumerate((45, 135, 225, 315)):
        b = Stage("l40-%d" % k)
        strapon(b, az, R + RS + 0.06, RS, 0.0, 1.0, 16.0, 18.8, 24, nose_col=WHITE, nozzle=(0.2, 0.45, 1.0), struts=(2.0, 15.2))
        st[b.name] = b
    s2 = Stage("gs2")
    tube(s2, "gs1-gs2-interstage", 18.9, 20.85, R, BLACK, seg, welds=0)
    tube(s2, "gs2-tank", 20.85, 34.55, R, WHITE, seg, welds=3)
    tube(s2, "gs2-gs3-interstage", 34.55, 36.2, R, BLACK, seg, welds=0)
    tube(s2, "gs3", 36.2, 41.9, R, WHITE, seg, welds=1)
    st["gs2"] = s2
    f = Stage("fairing")
    fairing(f, 41.9, R, 0.4, RF, 3.3, 3.53, seg, cap_h=0.3, r_end=0.4, vents=False)
    st["fairing"] = f
    return st, 49.13


SSLV_BLUE = "#1F4FA0"
SSLV_RED = "#A8332B"


def sslv(seg):
    """SSLV: three solid stages and the velocity-trimming module under a 2 m fairing, the open lattice interstage, the blue
    bands and the red flared aft skirt with its four fins. Stations read off the side view in ISRO's SSLV-D3 brochure, 34 m."""
    R = 1.0
    st = {}
    s1 = Stage("ss1")
    bells(s1, "ss1-nozzle", 1, 0.0, 0.5, 0.28, 0.6, 0.5, BELL)
    s1.cone("aft-flare", 0.05, 1.44, 1.32, R, SSLV_RED, seg=seg)
    s1.plate_disc("aft-plate", 0.05, 1.32, DARK, up=False, seg=seg)
    for az in (45, 135, 225, 315):
        rh, th, up, Rm = frame_at(az)
        s1.body("fin", SSLV_RED, lib.plate([rh * 1.2 + up * 0.1, rh * 1.75 + up * 0.1, rh * 1.75 + up * 0.7, rh * 1.02 + up * 2.2], 0.07, th))
    tube(s1, "ss1-case", 1.44, 18.8, R, WHITE, seg, welds=3)
    band(s1, "ss1-aft-blue", 2.42, 1.96, R, SSLV_BLUE, seg)
    for y in (5.35, 5.6, 15.95, 16.2):
        band(s1, "ss1-line", y, 0.08, R, SSLV_BLUE, seg)
    st["ss1"] = s1
    s2 = Stage("ss2")
    tube(s2, "ss2-top", 18.8, 20.6, R, SSLV_BLUE, seg, welds=0)
    s2.body("ss3-aft", "#3A3E46", frustum((0, 20.6, 0), (0, 22.6, 0), R * 0.7, R * 0.7, 24))
    s2.truss_band("lattice", 20.6, 22.6, R, R, "#E8EAEC", n=12, tube=0.035)
    tube(s2, "ss3-vtm", 22.6, 29.1, R, WHITE, seg, welds=0)
    for y in (24.6, 25.3, 28.2, 28.9):
        band(s2, "ss3-ring", y, 0.07, R, "#9EA4AB", seg)
    st["ss2"] = s2
    f = Stage("fairing")
    fairing(f, 29.1, R, 0.0, R, 2.5, 2.4, seg, cap_h=0.25, r_end=0.3, vents=False)
    st["fairing"] = f
    return st, 34.0


VARIANTS = {
    "pslv-xl": (lambda seg: pslv(seg, True), 44.0),
    "pslv-ca": (lambda seg: pslv(seg, False), 44.0),
    "lvm3": (lvm3, 43.43),
    "gslv-mk2": (gslv_mk2, 49.13),
    "sslv": (sslv, 34.0),
}


def build(variant, seg=48):
    fn, total = VARIANTS[variant]
    stages, _ = fn(seg)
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
