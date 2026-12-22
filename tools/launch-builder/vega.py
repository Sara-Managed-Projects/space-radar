"""Vega-C as it stands at liftoff, for the launch layer (internal #409, fifth batch), +Y up the vehicle, the P120C's nozzle exit
on y = 0.

  python3 vega.py <outdir> [vega-c]      writes vega-c-launch.json (vlib.Vehicle.export); build.sh makes the glb

PUBLISHED: "nearly 35 metres" (ESA, Vega-C); the P120C first stage 3.4 m across, a single body with no strap-ons, the Zefiro 40
and the AVUM+ above it, a 3.3 m fairing (Wikipedia "Vega-C", read 2026-12-22).

OURS, read off a side view of the scale model on Wikimedia Commons ('Maquette Vega C DSC 0020.JPG', Pline, CC BY-SA 4.0, looked
at only, none traced, copied or shipped) and checked against ESA's 'Vega-C- launching Smile into space ESA518186.png' (CC BY-SA
3.0 IGO): where the P120C ends and the cone up to the narrower upper stages begins, the row of fairings round that shoulder, the
rings along the Zefiro 40 and the AVUM+, the fairing's boat-tail, cylinder and ogive. Stations are measured along the picture and
scaled by the published height. No lettering or logo is drawn: those are decals.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from longmarch_more import Vehicle, Stage, tube, band, bells, fairing, paint, check_height, DARK, BELL  # noqa: E402

WHITE = "#EEF0F1"
RING = "#A7ADB4"


def vega_c(seg):
    R, RU, RF = 1.7, 1.15, 1.65
    st = {}
    s1 = Stage("p120c")
    bells(s1, "p120c-nozzle", 1, 0.0, 0.95, 0.35, 0.8, 0.95, BELL)
    s1.plate_disc("aft-plate", 0.65, R, DARK, up=False, seg=seg)
    tube(s1, "p120c-case", 0.65, 13.7, R, WHITE, seg, welds=0)
    for y in (1.15, 1.35, 13.4):
        band(s1, "p120c-ring", y, 0.06, R, RING, seg)
    st["p120c"] = s1
    s2 = Stage("upper")
    s2.cone("shoulder", 13.7, 14.6, R, RU, WHITE, seg=seg)
    for k in range(8):
        a = 360.0 * k / 8 + 22.5
        s2.pad("shoulder-fairing", 13.95, a, R - 0.12, (0.28, 0.3, 0.18), "#E2E5E8")
    tube(s2, "z40-avum", 14.6, 27.1, RU, WHITE, seg, welds=0)
    for y in (15.6, 17.0, 20.4, 21.8, 24.4, 25.4):
        band(s2, "stage-ring", y, 0.07, RU, RING, seg)
    st["upper"] = s2
    f = Stage("fairing")
    fairing(f, 27.1, RU, 1.2, RF, 2.1, 4.4, seg, cap_h=0.35, r_end=0.45, vents=False)
    st["fairing"] = f
    return st, 34.8


VARIANTS = {"vega-c": (vega_c, 34.8)}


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
