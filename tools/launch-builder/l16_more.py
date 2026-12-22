"""Three more launch-layer files (batch layers-16): Smart Dragon 3 (Jielong-3), Space One's KAIROS, and an illustrative form
for the row `small-commercial-orbital` ("a small commercial launcher"). +Y up the vehicle, the nozzle exit on y = 0, each built
to the height of its row in registry/rockets.yaml.

  python3 l16_more.py <outdir> [variant ...]      writes <variant>-launch.json (vlib.Vehicle.export); build.sh makes the glb

PUBLISHED (read 2026-12-22):
  - Smart Dragon 3: 31 m tall, 2.64 m across (2.65 m in the article's text), four solid stages, a 3.35 m fairing, launched from
    a converted barge (Wikipedia "Smart Dragon 3").
  - KAIROS: about 18 m tall, a representative diameter of 1.35 m, three solid stages and a monopropellant post-boost stage, a
    1.5 m payload fairing (Japanese Wikipedia "カイロス (ロケット)", whose infobox says 1.55 m and whose table says 1.5 m; the
    table's 1.5 m is drawn) (Wikipedia "KAIROS (rocket)").
  - the small commercial launcher: NOTHING is published, because it is no one vehicle. Its 20 m and 1.5 m are the row's
    class-typical numbers (`class: inferred`), and the whole shape is ours.

OURS, read off pictures (each only looked at; none traced, copied or shipped):
  - Smart Dragon 3: every station along the stack, measured along the maiden launch in "Jielong-3 Carrier Rocket Maidan
    Flight (cropped).png" (Wikimedia Commons) and scaled so that the 2.65 m body gives the published 3.35 m fairing to within
    a pixel: the aft skirt, the joint between the lower two stages at about 11 m, the step to a narrower 2.35 m neck for the
    upper stages at 17.3 m, the fairing's long boat-tail, cylinder and blunt nose, the white livery and the raceway. The nozzle's
    1.0 m (hidden in the plume in the picture) is ours.
  - KAIROS: every station along the stack, measured on Space One's own side render of the vehicle (space-one.co.jp, the
    home page's rocket picture, 164 x 1981 px, which gives the 1.35 m body to 1 %) and scaled by the published 18 m: the
    flared aft skirt, the nozzle's exit, the joint between the first and second stages at 8.1 m, the four gold bands above it,
    the fairing's short boat-tail, its gold base ring, its cylinder and its rounded cone. The white livery is the render's;
    a replica on Commons ("カイロスロケット.png") has a grey fairing, and the flown vehicle is drawn as the render.
  - the small commercial launcher: a white two-stage body with one nozzle, a grey interstage band, a fairing a little wider
    than the body and an ogive. It is a form for the class, and its card says so.
No flag, lettering or logo is drawn: those are decals.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from longmarch_more import (Vehicle, Stage, lib, V, box, frame_at, tube, band, bells,  # noqa: E402
                            fairing, paint, check_height, DARK, BELL)

WHITE = "#EEF0F1"
GREY = "#C9CCD0"
RACE = "#D9DCDF"
GOLD = "#A8956A"       # KAIROS's bands, in the maker's render
ABL = "#5B5F65"        # a solid motor's nozzle


def raceway(s, az, r, y0, y1, w=0.14, d=0.09, col=RACE):
    rh, th, up, Rm = frame_at(az)
    s.body("raceway", col, box(rh * (r + d / 2 + 0.02) + up * ((y0 + y1) / 2), (w, y1 - y0, d), Rm))


def nose_lathe(s, label, base, pts, col, seg):
    """A nose from measured (d, r) stations above `base`, closed at the tip."""
    s.add(label, "body", col, lib.lathe((0, base, 0), (0, 1, 0), pts, seg))


# ---- Smart Dragon 3 (Jielong-3) ------------------------------------------------------------------------------------------
def jielong_3(seg):
    R, RN, RF = 1.325, 1.175, 1.675
    st = {}
    s1 = Stage("lower")
    s1.bell("nozzle", 1.0, 0.3, 0.78, 1.0, ABL, seg=24, n=8, p=1.5, inner_col=DARK)
    s1.plate_disc("aft-plate", 0.85, R + 0.05, DARK, up=False, seg=seg)
    s1.barrel("aft-skirt", 0.85, 1.86, R + 0.05, GREY, seg=seg)
    s1.cone("aft-shoulder", 1.86, 1.96, R + 0.05, R, GREY, seg=seg)
    tube(s1, "stages-1-2", 1.96, 17.3, R, WHITE, seg, welds=0)
    band(s1, "stage-joint", 11.0, 0.12, R, "#4A4D52", seg)
    band(s1, "ring", 2.6, 0.06, R, GREY, seg)
    raceway(s1, 180, R, 2.0, 17.2)
    for a in (0, 180):
        s1.pad("aft-box", 11.6, a + 90, R, (0.3, 0.9, 0.1), "#DCDFE2")
    st["lower"] = s1
    u = Stage("upper")
    u.cone("step", 17.3, 17.7, R, RN, WHITE, seg=seg)
    tube(u, "neck", 17.7, 21.1, RN, "#E2E4E6", seg, welds=0)
    band(u, "neck-ring", 19.4, 0.06, RN, GREY, seg)
    st["upper"] = u
    f = Stage("fairing")
    top = fairing(f, 21.1, RN, 2.5, RF, 4.3, 3.1, seg, cap_h=0.45, r_end=0.55, vents=False)
    f.m.parts[:] = [p for p in f.m.parts if p[0] != "fairing-boat-ribs"]   # the photograph shows a smooth boat-tail
    st["fairing"] = f
    return st, top


# ---- KAIROS ---------------------------------------------------------------------------------------------------------------
def kairos(seg):
    R, RS, RF = 0.675, 0.73, 0.75
    st = {}
    s1 = Stage("stages")
    s1.bell("nozzle", 0.34, 0.2, 0.51, 0.34, ABL, seg=24, n=8, p=1.4, inner_col=DARK)
    s1.plate_disc("aft-plate", 0.36, RS, DARK, up=False, seg=seg)
    s1.add("aft-skirt", "body", WHITE, lib.lathe((0, 0.36, 0), (0, 1, 0), [(0.0, RS), (0.70, RS), (0.83, R)], seg))
    tube(s1, "stages", 1.19, 13.89, R, WHITE, seg, welds=0)
    band(s1, "skirt-line", 1.30, 0.03, R, GREY, seg)
    band(s1, "stage-joint", 8.09, 0.06, R, "#6E6A60", seg)
    band(s1, "seam", 9.03, 0.02, R, GREY, seg)
    for y in (9.51, 11.23, 12.58, 13.20):
        band(s1, "gold-band", y, 0.045, R, GOLD, seg)
    st["stages"] = s1
    f = Stage("fairing")
    f.cone("boat-tail", 13.89, 14.08, R, RF, WHITE, seg=seg)
    tube(f, "fairing-skin", 14.08, 15.82, RF, WHITE, seg, welds=0)
    band(f, "gold-ring", 14.11, 0.05, RF, GOLD, seg)
    nose = [(0.0, RF), (0.545, 0.65), (1.09, 0.513), (1.64, 0.314), (1.94, 0.18), (2.07, 0.11), (2.13, 0.06), (2.18, 0.001)]
    nose_lathe(f, "fairing-nose", 15.82, nose, WHITE, seg)
    for side in (90, 270):
        a = math.radians(side)
        nrm = V(math.cos(a), 0, math.sin(a))
        f.body("fairing-seam", "#B4B8BD", lib.rod(nrm * (RF + 0.008) + V(0, 14.14, 0), nrm * (RF + 0.008) + V(0, 15.8, 0), 0.012, 4))
    st["fairing"] = f
    return st, 18.0


# ---- a small commercial launcher (illustrative form) ----------------------------------------------------------------------
def small_launcher_form(seg):
    R, RF = 0.75, 0.8
    st = {}
    s1 = Stage("stages")
    bells(s1, "engine", 1, 0.0, 0.9, 0.18, 0.5, 0.9, BELL, head=0.2)
    s1.plate_disc("aft-plate", 0.9, R, DARK, up=False, seg=seg)
    s1.barrel("aft-skirt", 0.9, 1.9, R, GREY, seg=seg)
    tube(s1, "stage-1", 1.9, 11.6, R, WHITE, seg, welds=1)
    tube(s1, "stage-2", 11.6, 15.6, R, WHITE, seg, welds=0)
    band(s1, "interstage", 11.6, 0.7, R, GREY, seg)
    raceway(s1, 180, R, 2.0, 15.4, w=0.1, d=0.07)
    st["stages"] = s1
    f = Stage("fairing")
    top = fairing(f, 15.6, R, 0.2, RF, 1.9, 2.3, seg, cap_h=0.2, r_end=0.2, vents=False)
    st["fairing"] = f
    return st, top


VARIANTS = {"jielong-3": (jielong_3, 31.0), "kairos": (kairos, 18.0), "small-launcher-form": (small_launcher_form, 20.0)}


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
