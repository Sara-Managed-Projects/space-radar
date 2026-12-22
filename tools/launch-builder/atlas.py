"""Atlas V N22 with its Starliner and the 551, as they stand at liftoff, for the launch layer (internal #409, fifth batch), +Y up the
vehicle, the RD-180's nozzle exits on y = 0.

  python3 atlas.py <outdir> [atlas-v-n22|atlas-v-551]      writes <variant>-launch.json (vlib.Vehicle.export); build.sh makes the glbs

The N22 and the 551 are built: every Atlas V still to fly is an N22 for Starliner, and the recent launches drawn on the map
include the 551's last Amazon Leo flights (Launch Library 2, read 2026-12-22: four in the last twelve months, the last on
2 July 2026). The 401 last flew in November 2022 (Wikipedia "Atlas V").

551: 59.7 m (Launch Library 2's configuration); five GEM 63 boosters 1.6 m x 20.1 m; RUAG's 5.4 m fairing, the long one 26.5 m,
over the Centaur and the payload (Wikipedia "Atlas V"). Its stations above the core are the published lengths; the core is the
N22's.

PUBLISHED: the stack "stands 172 feet tall" (52.4 m, ULA on the Starliner missions); the Common Core Booster 3.81 m across
and 32.5 m long on one RD-180 (one engine, two chambers and two nozzles); two AJ-60A solid boosters 1.6 m x 17.0 m; the Centaur
3.05 m across with two RL10s; Starliner 4.56 m across (Wikipedia "Atlas V", "AJ-60A", "Boeing Starliner").

OURS, read off NASA's photographs on Wikimedia Commons (public domain, looked at only, none traced, copied or shipped):
'Boeing Orbital Flight Test-2 Prelaunch (KSC-20220518-PH-KLS01 0147).jpg', the N22 on its launcher side-on, and
'Boeing Orbital Flight Test (NHQ201912180008).jpg' from above: where the booster's tan ends and the white interstage begins,
the Centaur's insulated section and its cable tray, the aeroskirt under the service module, the capsule's window band, the
solid boosters' length against the core. Stations are measured from the core's base in that picture, scaled by the published
height. No flag, lettering or logo is drawn: those are decals.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import longmarch_more as lm  # noqa: E402  the shared stage helpers: painted tubes, bells, boosters
from longmarch_more import Vehicle, Stage, lib, V, rod, tube, band, bells, booster, fairing, paint, check_height, DARK, BELL, WELD  # noqa: E402,F401

CORE = "#C4A68B"      # the Common Core Booster's tan insulation
WHITE = "#EEF0F1"
SM = "#E8EBEE"
CM = "#F1F3F5"
WINDOW = "#3E4652"
TOP = "#C9CED4"
TRAY = "#DADDE0"


def core_stage(R, seg):
    s1 = Stage("core")
    bells(s1, "rd180", 2, 0.72, 1.45, 0.3, 0.68, 1.45, BELL, az0=0.0, head=None)
    s1.plate_disc("aft-heat-shield", 1.0, R, DARK, up=False, seg=seg)
    tube(s1, "core-tank", 1.0, 31.6, R, CORE, seg, welds=2)
    rh = V(math.cos(math.radians(250)), 0, math.sin(math.radians(250)))
    s1.body("core-raceway", TRAY, rod(rh * (R + 0.08) + V(0, 2.0, 0), rh * (R + 0.08) + V(0, 31.3, 0), 0.09, 6))
    return s1


def atlas_n22(seg):
    R, RC, RS = 1.905, 1.65, 2.28
    st = {}
    st["core"] = core_stage(R, seg)
    for k, az in enumerate((0, 180)):
        b = Stage("srb-%s" % "ab"[k])
        booster(b, az, R + 0.8 + 0.06, 0.8, 0.0, 1.0, 15.7, 17.6, 24, nozzle=(0.18, 0.55, 1.0), col=WHITE, struts=(2.0, 14.9))
        st[b.name] = b
    s2 = Stage("centaur")
    tube(s2, "interstage", 31.6, 37.1, R, WHITE, seg, welds=0)
    band(s2, "isa-seam", 35.4, 0.06, R, WELD, seg)
    s2.plate_disc("isa-shoulder", 37.1, R, WHITE, up=True, seg=seg, r_in=RC)
    tube(s2, "centaur-insulation", 37.1, 43.5, RC, WHITE, seg, welds=3)
    s2.pad("cable-tray", 39.4, 70, RC, (0.3, 3.4, 0.16), TRAY)
    st["centaur"] = s2
    s3 = Stage("starliner")
    s3.cone("aeroskirt", 43.5, 44.3, RC, RS, SM, seg=seg)
    tube(s3, "service-module", 44.3, 48.0, RS, SM, seg, welds=0)
    band(s3, "sm-seam", 46.2, 0.05, RS, "#B6BCC3", seg)
    band(s3, "sm-top-band", 47.85, 0.3, RS, "#9AA2AC", seg)
    # the crew module: heat-shield rim, lower cone, the window band, upper cone and the docking cover, one surface in pieces
    prof = [(0.0, RS), (0.18, RS - 0.04), (1.7, 1.78), (2.15, 1.62), (3.15, 1.25), (3.55, 0.95), (3.95, 0.5), (4.25, 0.15), (4.4, 0.0)]
    cuts = ((0, 2, CM), (2, 4, WINDOW), (4, 5, CM), (5, 8, TOP))
    for i0, i1, c in cuts:
        pts = [(d - prof[i0][0], r) for d, r in prof[i0:i1 + 1]]
        s3.add("crew-module", "body", c, lib.lathe((0, 48.0 + prof[i0][0], 0), (0, 1, 0), pts, seg))
    st["starliner"] = s3
    return st, 52.4


def atlas_551(seg):
    """The 551: the same core, five GEM 63s round it (the sixth place, over the umbilicals, empty), a short Centaur interstage
    and the 5.4 m long fairing (26.5 m) over the Centaur and the payload. 59.7 m (Launch Library 2's configuration)."""
    R, RF = 1.905, 2.7
    st = {"core": core_stage(R, seg)}
    for k, az in enumerate((0, 60, 120, 180, 240)):
        b = Stage("gem63-%d" % k)
        booster(b, az, R + 0.79 + 0.06, 0.79, 0.0, 1.0, 18.9, 20.6, 24, nozzle=(0.2, 0.6, 1.0), col=WHITE, struts=(2.0, 18.1))
        st[b.name] = b
    s2 = Stage("centaur-isa")
    tube(s2, "isa", 31.6, 33.2, R, WHITE, seg, welds=0)
    st["centaur-isa"] = s2
    f = Stage("fairing")
    fairing(f, 33.2, R, 1.8, RF, 17.2, 7.5, seg, cap_h=0.5, r_end=0.6, vents=False)
    st["fairing"] = f
    return st, 59.7


VARIANTS = {"atlas-v-n22": (atlas_n22, 52.4), "atlas-v-551": (atlas_551, 59.7)}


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
