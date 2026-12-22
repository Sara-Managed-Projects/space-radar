"""Collection D4 (22 Dec 2026): the next spent stages most numerous in orbit that still wore the generic stage.

  python3 stages_d4.py <id> [<id> ...]     builds out/<id>/<id>.json  (then write-glb.mjs, as stages.py)

Every stage below is built from the published numbers its docstring names, with public pictures looked at (never traced, copied
or projected); the registry row of each lists them. What no source gives is said in the docstring as OURS. Built on the same
Stage calls as stages.py and stages_d3.py, with the same conventions: +Y is the stage's axis, the engine at -Y, metres. As in D3,
foil and paint patches are flat and stand clear of welds and bands, and open skirts have their inside walls (`inner`), so that
no two surfaces of different colours lie in one plane (tools/stage-builder/coplanar.py).
"""
import math
import numpy as np
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stagelib import Stage, shade  # noqa: E402
from lib import V, box, frustum  # noqa: E402
import lib  # noqa: E402
from stages import ang_ring, polar, BLACK, GOLD  # noqa: E402
from stages_d3 import inner  # noqa: E402

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out")


def capsule(s, label, c, r, half, col, role="body", seg=32, nlat=8):
    """A tank standing upright: a cylinder `2*half` long between two hemispheres, centred at c."""
    c = V(c)
    s.add(label, role, col, frustum(c - V(0, half, 0), c + V(0, half, 0), r, r, seg, caps=False))
    for sgn in (1, -1):
        pts = [(r * math.sin(math.radians(90 * k / nlat)), r * math.cos(math.radians(90 * k / nlat))) for k in range(nlat + 1)]
        prof = [(h, rr) for h, rr in pts]
        s.add(label, role, col, lib.lathe(tuple(c + V(0, sgn * half, 0)), (0, sgn, 0), prof, seg))


def stripe(s, label, y0, y1, r, ang_deg, width, n, c1, c2, lift=0.024, cols=2):
    """A vertical checker stripe (the CASC red-and-white roll stripe): `n` rows of `cols` tiles bent round the skin, lifted
    `lift` clear of it and 12 mm clear of the weld rings, each colour one group."""
    per = {c1: [], c2: []}
    da = width / r / cols
    a_mid = math.radians(ang_deg)
    for row in range(n):
        ya, yb = y0 + (y1 - y0) * row / n, y0 + (y1 - y0) * (row + 1) / n
        for k in range(cols):
            a0 = a_mid - width / r / 2 + da * k
            a1 = a0 + da
            P = [[(r + lift) * math.cos(a), y, (r + lift) * math.sin(a)] for a in (a0, a1) for y in (ya, yb)]
            col = c1 if (row + k) % 2 == 0 else c2
            per[col].append((np.array(P), np.array([[0, 1, 3], [0, 3, 2]])))
    for col, parts in per.items():
        if parts:
            s.body(label, col, lib.merge(parts))


# ============================================================================================ Electron kick stage
def electron_kick():
    """Rocket Lab Electron's kick stage (catalogue ELECTRON KICK STAGE R/B): the third stage that carries the payloads from the
    second stage's orbit to their own and stays in orbit after them. 1.2 m across, Electron's diameter (Rocket Lab 'Electron');
    0.405 m tall (the figure this collection's brief gives for the stage; Rocket Lab's own page was not readable today). One Curie
    engine (Wikipedia 'Electron (rocket)', 'Curie (rocket engine)': about 120 N, restartable), a cold-gas reaction control system
    (Rocket Lab via Wikipedia), a carbon-composite structure (Rocket Lab). Layout from Rocket Lab's exploded drawing of Electron
    (Commons 'Electron small launch vehicle of the Rocket Lab Mission to Venus', CC BY 4.0, looked at): a short drum under the
    round payload plate, which is wider than the drum's top. OURS: the split of the height between the black carbon drum and
    the pale upper ring, the Curie's bell (0.14 m long, 0.11 m across), the two cold-gas pods and the boxes on the plate."""
    s = Stage("electron-kick-stage")
    R = 0.6
    yt = 0.16                         # the Curie's throat
    s.add("curie-head", "body", "#8A9098", frustum((0, yt, 0), (0, yt + 0.05, 0), 0.035, 0.03, 16, caps=False))  # the 3D-printed chamber and valve
    s.add("curie-valve", "body", "#B9BDC2", box((0.05, yt + 0.03, 0), (0.04, 0.03, 0.03)))
    s.bell("curie-bell", yt, 0.018, 0.055, 0.14, "#5E636A", seg=24, n=10, p=1.6, ribs=0, inner_col="#2A2B2E")
    s.cone("aft-skirt", 0.2, 0.26, 0.5, R, "#1E1F22", seg=64)
    s.plate_disc("aft-plate", 0.2, 0.5, "#2A2C30", up=False, seg=64, r_in=0.08)
    s.barrel("drum", 0.26, 0.47, R, "#1E1F22", seg=72, stringers=16, stringer_col="#2C2E33", stringer_w=0.03)
    s.ring("drum-ring", 0.47, R, 0.02, "#3A3D43", lift=0.006, seg=72)
    s.cone("upper-ring", 0.48, 0.605, R - 0.02, 0.57, "#D9DBDE", seg=72)
    s.plate_disc("payload-plate", 0.605, 0.57, "#C4C8CD", seg=72)
    s.ring("plate-rim", 0.6, 0.57, 0.02, "#9AA0A8", lift=0.008, seg=72)
    for k, a in enumerate(ang_ring(12, 15)):                  # the bolt bosses of the dispensers, OURS
        s.add("plate-boss", "body", "#7D838A", frustum(polar(0.45, a, 0.6), polar(0.45, a, 0.625), 0.025, 0.02, 10, caps=True))
    for k, a in enumerate((30, 150, 270)):                    # avionics and battery boxes, OURS
        s.add("plate-box", "body", "#3A3D43", box(polar(0.22, a, 0.64), (0.18, 0.07, 0.12)))
    s.add("plate-hub", "body", "#9AA0A8", frustum((0, 0.6, 0), (0, 0.64, 0), 0.08, 0.07, 24, caps=True))
    for a in (90, 270):                                       # the two cold-gas pods: a flat block, two short nozzles out of its face
        s.pad("rcs", 0.36, a, R, (0.12, 0.08, 0.035), "#55595F")
        n = V(math.cos(math.radians(a)), 0, math.sin(math.radians(a)))
        t_ = V(-math.sin(math.radians(a)), 0, math.cos(math.radians(a)))
        for off in (-0.03, 0.03):
            base = n * (R + 0.015) + t_ * off + V(0, 0.36, 0)
            s.add("rcs-n", "body", BLACK, frustum(base, base + n * 0.03, 0.01, 0.016, 8, caps=True))
    for a in (0, 180):                                        # the umbilical and a sensor box, OURS
        s.pad("umbilical", 0.36, a, R, (0.08, 0.1, 0.035), "#9AA0A8")
    s.add("cg-tank", "body", "#B9BDC2", lib.sphere((0.3, 0.33, 0.25), 0.09, 8, 16, 180.0))
    return s


# ============================================================================================ Ariane 5 EPS
def ariane5_eps():
    """Ariane 5's storable-propellant upper stage, EPS, with the vehicle equipment bay it is mounted in (catalogue ARIANE 5 R/B
    of the G, G+, GS and ES flights; a NORAD list: the 22 numbers that layers-1 left off the ESC-A list). EPS: 3.35 m high, its
    structure 3.94 m across at the bottom and 2.62 m at the top; two pairs of tanks (MMH and N2O4), an Aestus engine on a gimbal
    (ESA 'Storable Propellant Stage (EPS)'); two helium spheres (ESA image caption 'Storable propellant upper stage', 2004).
    Aestus: 2.20 m long, 1.31 m across (Wikipedia 'Aestus'). The VEB: 5.4 m across, 1.56 m high (Arianespace, Ariane 5 User's
    Manual), with the hydrazine attitude control system (SCA) in two modules. Finish from the two museum photographs (Commons
    'Ariane 5 EPS Upper Stage.jpg', CC BY 4.0, and 'Ariane EPS 5 Oberstufe.JPG', CC BY-SA 4.0, looked at): a bare aluminium cone
    over four round-ended tanks, two black helium spheres and black struts, the Aestus' plain bell. OURS: the VEB's place round
    the cone's foot, the cone's height (0.6 m), the tanks' size and places and the VEB's white skin."""
    s = Stage("ariane5-eps")
    ALU = "#C3C7CC"
    yt = 1.7                                   # Aestus throat; exit at 0
    s.engine_head("aestus", yt, 0.16, 0.45, "#7D838A", line_col="#B5BAC1")
    s.bell("aestus-bell", yt, 0.09, 0.655, yt, "#A3A8AE", seg=48, n=16, p=1.8, ribs=1, rib_col="#8A9098", inner_col="#4A4D52")
    for k, a in enumerate(ang_ring(4, 45)):    # the four tanks, two MMH and two N2O4
        capsule(s, "tank", polar(1.12, a, 2.05), 0.6, 0.38, "#B4B9BF" if k % 2 else ALU, seg=36)
    for a in (0, 180):                         # the two helium spheres, black (photographs)
        s.add("he", "body", "#2B2C2F", lib.sphere(polar(1.6, a, 1.55), 0.42, 10, 24, 180.0))
    s.pipe("feed-a", [polar(1.12, 45, 1.2), polar(0.4, 45, 1.1), polar(0.18, 45, yt + 0.3)], 0.035, "#9AA0A8")
    s.pipe("feed-b", [polar(1.12, 225, 1.2), polar(0.4, 225, 1.1), polar(0.18, 225, yt + 0.3)], 0.035, "#9AA0A8")
    s.struts("struts", [polar(1.9, a, 2.73) for a in ang_ring(8, 22.5)], [polar(1.45, a + 10, 1.4) for a in ang_ring(8, 22.5)], "#232427", r=0.035)
    yr = 2.75                                  # the foot of the cone, 3.94 m
    s.plate_disc("cone-floor", yr, 1.97, "#A9AEB5", up=False, seg=72)
    s.ring("cone-foot", yr, 1.97, 0.06, "#9AA0A8", lift=0.02, seg=72)
    s.cone("cone", yr, 3.35, 1.97, 1.31, ALU, seg=72)
    s.ring("interface-2624", 3.35, 1.312, 0.05, "#8A9098", lift=0.015, seg=56)
    s.plate_disc("interface-plate", 3.33, 1.31, "#5A5F66", seg=56)
    for k, a in enumerate(ang_ring(6, 10)):     # pipework panels on the cone (photographs)
        s.pad("cone-box", 3.0, a, 1.72, (0.34, 0.2, 0.08), "#8E949B", tilt=0.0)
    # the vehicle equipment bay: an annular box round the cone's foot
    yv0, yv1 = 1.4, 2.96
    s.barrel("veb", yv0, yv1, 2.7, "#E6E7E8", seg=96, welds=1, weld_col="#C9CCCF")
    inner(s, "veb-in", yv0, yv1, 2.04, "#8E949B", seg=72)
    s.plate_disc("veb-top", yv1, 2.7, "#D3D6D9", seg=96, r_in=2.03)
    s.plate_disc("veb-bottom", yv0, 2.7, "#7D838A", up=False, seg=96, r_in=2.03)
    s.ring("veb-top-ring", yv1, 2.7, 0.06, "#A9AEB5", lift=0.02, seg=96)
    for k, a in enumerate(ang_ring(10, 18)):   # avionics boxes on the VEB's deck, OURS
        s.add("veb-box", "body", "#5A5F66" if k % 2 else "#B9A06A", box(polar(2.36, a, yv1 + 0.08), (0.42, 0.16, 0.32)))
    for a in (60, 240):                        # the SCA's two hydrazine modules
        s.thruster_pod("sca", 2.2, a, 2.7, "#8E949B", BLACK, n=3, size=(0.5, 0.36, 0.2), spread=0.14)
        s.bottle("sca-tank", polar(2.38, a + 14, yv1 + 0.25), 0.2, "#D9DBDD")
    return s


# ============================================================================================ Pegasus third stage
def pegasus3():
    """Pegasus third stage (catalogue PEGASUS R/B, the single rocket body of each flight in orbit): the Orion 38 motor, 0.97 m
    across and 1.34 m long (Wikipedia 'Pegasus (rocket)'; 'Orion (rocket stage)' gives 1.3 m), with the avionics section on its
    forward end, which carries the flight computer, batteries and the nitrogen cold-gas attitude thrusters and stays with the
    stage (Northrop Grumman 'Pegasus User's Guide', layout only). The section's height (0.45 m), the nozzle's exit (0.5 m) and the
    finish are OURS: no photograph of the third stage alone was found; the one looked at (Commons '20180328 Pegasus XL
    Udvar-Hazy.jpg', CC0) shows only the vehicle's white outside. Drawn with a dark filament-wound case, a pale aft dome round the
    nozzle and a grey avionics deck."""
    s = Stage("pegasus-stage3")
    R = 0.485
    yt = 0.55
    s.bell("orion38-nozzle", yt, 0.07, 0.25, 0.55, "#2C2D30", seg=40, n=12, p=1.5, inner_col="#1A1B1D")
    s.cone("nozzle-boot", yt - 0.04, yt + 0.12, 0.13, 0.3, "#3A3D43", seg=40)
    s.dome("aft-dome", 0.85, R, 0.32, "#B9BDC2", up=False, seg=56, n=8, cap_r=0.24)
    s.barrel("case", 0.85, 1.55, R, "#2E3034", seg=64, welds=0, panels=1)
    s.ring("aft-y-ring", 0.85, R, 0.04, "#6F747B", lift=0.012, seg=64)
    s.dome("fwd-dome", 1.55, R, 0.24, "#3A3D43", up=True, seg=56, n=8, cap_r=0.2)
    s.ring("fwd-y-ring", 1.55, R, 0.04, "#6F747B", lift=0.012, seg=64)
    s.barrel("avionics", 1.6, 1.89, R, "#7D838A", seg=64, stringers=12, stringer_col="#6A6F76", stringer_w=0.03)
    inner(s, "avionics-in", 1.6, 1.89, R, "#4A4E54", seg=64)
    s.plate_disc("avionics-deck", 1.82, R - 0.01, "#9AA0A8", seg=64, r_in=0.12)
    s.ring("payload-ring", 1.89, R - 0.04, 0.03, "#C9CCCF", lift=0.0, seg=64)
    for k, a in enumerate(ang_ring(6, 0)):     # the boxes on the deck, OURS
        s.add("avionics-box", "body", "#2E3034" if k % 2 else "#B9A06A", box(polar(0.3, a, 1.86), (0.16, 0.07, 0.11)))
    s.add("n2-bottle", "body", "#D3D6D9", lib.sphere((0, 1.87, 0), 0.11, 8, 16, 180.0))
    for a in (45, 135, 225, 315):              # nitrogen cold-gas thrusters
        s.thruster_pod("cgt", 1.72, a, R, "#55595F", BLACK, n=2, size=(0.1, 0.07, 0.05), spread=0.04)
    s.pad("raceway", 1.2, 90, R, (0.07, 0.6, 0.03), "#5A5F66")
    return s


# ============================================================================================ Long March 6A second stage
def cz6a2():
    """Long March 6A second stage (catalogue CZ-6A R/B): 3.35 m across, one YF-115 kerosene engine (Wikipedia 'Long March 6A');
    the YF-115 2.325 m long and 0.946 m across (Wikipedia 'YF-115'). The stage's length is not published: OURS, 6.6 m from the
    nozzle's exit to the payload adapter, read off the CZ-6A render (Commons 'CZ-6A rendering.png', CC BY 4.0, looked at), which
    also gives the finish: a white stage with a navy band at its top and the red-and-white checker roll stripe; the aft skirt,
    the thrust frame, the equipment boxes and the four attitude-control pods are OURS."""
    s = Stage("cz6a-stage2")
    R = 1.675
    yt = 1.75
    s.engine_head("yf115", yt, 0.2, 0.5, "#6F747B", line_col="#B5BAC1")
    s.bell("yf115-bell", yt, 0.09, 0.473, yt, "#8C9299", seg=44, n=16, p=1.7, ribs=8, inner_col="#3A3D43")
    s.struts("thrust-frame", [polar(0.3, a, yt + 0.4) for a in ang_ring(6)], [polar(1.45, a + 30, 2.5) for a in ang_ring(6)], "#8E949B", r=0.045)
    s.barrel("aft-skirt", 1.95, 2.55, R, "#E4E6E8", seg=72, stringers=24, stringer_col="#CFD2D5")
    inner(s, "aft-skirt-in", 1.95, 2.55, R, "#8E949B")
    s.ring("aft-ring", 1.95, R, 0.06, "#9AA0A8", lift=0.02, seg=72)
    s.dome("lox-aft-dome", 2.55, R - 0.02, 0.65, "#CFD2D5", up=False, seg=64, n=8, cap_r=0.3)
    s.barrel("tanks", 2.55, 5.9, R, "#EEEFEF", seg=72, welds=2, weld_col="#D2D5D8", panels=3, tint=0.01)
    stripe(s, "roll-stripe", 2.7, 5.75, R, 200, 0.22, 18, "#C0302B", "#F2F2F2")
    s.pad("cable-tunnel", 4.2, 330, R, (0.2, 3.3, 0.1), "#D7DADC")
    s.barrel("veb", 5.9, 6.25, R, "#E9EAEB", seg=72)
    s.barrel("band", 6.25, 6.4, R, "#1F2D5C", seg=72)
    for k, a in enumerate(ang_ring(8, 25)):
        s.pad("veb-box-%d" % k, 6.08, a, R, (0.45, 0.24, 0.06), "#B9BDC2")
    s.plate_disc("veb-deck", 6.4, R, "#9AA0A8", seg=72, r_in=0.75)
    s.cone("adapter", 6.4, 6.6, 0.9, 0.6, "#3A3D43", seg=56)
    s.ring("adapter-ring", 6.6, 0.6, 0.05, "#A9AEB5", lift=0.015, seg=48)
    s.plate_disc("adapter-plate", 6.6, 0.6, "#2E3034", seg=48)
    for a in (0, 90, 180, 270):
        s.thruster_pod("acs", 2.25, a + 45, R, "#43474D", BLACK, n=3, size=(0.3, 0.18, 0.12))
    return s


# ============================================================================================ Long March 8A second stage
def cz8a2():
    """Long March 8A second stage (catalogue CZ-8A R/B): 3.35 m across, to match the core stage, with two YF-75H (Wikipedia
    'Long March 8': '2 upgraded versions of the YF-75D engines (known as the YF-75H)'), on the plan of the Long March 3B third
    stage that the CZ-8 uses as its second stage (the same article): LH2 above LOX, the equipment bay on top. The length is
    not published apart from the infobox's 12.375 m with the interstage, which stays on the core: OURS, 10.3 m as for the CZ-3
    stage (collection D3). The YF-75H's size is OURS, the YF-75's (2.8 m by 1.5 m, Wikipedia 'YF-75'). Finish from the CZ-8A
    render (Commons 'CZ-8A rendering.jpg', CC BY-SA 4.0) and the launch photograph of its third flight (Commons '长征八号甲运载火箭
    （遥三）起飞.jpg', CC BY 3.0, China News Service), looked at: a plain white stage."""
    s = Stage("cz8a-stage2")
    R = 1.675
    yt = 2.0
    for sx in (-1, 1):
        x = sx * 0.78
        s.engine_head("yf75h", yt, 0.22, 0.55, "#6F747B", x=x, line_col="#B5BAC1")
        s.bell("yf75h-bell", yt, 0.1, 0.72, yt, "#9AA0A8", x=x, seg=40, n=16, p=1.7, ribs=12, tilt=(0, sx * 2.5), inner_col="#3F4348")
    s.struts("engine-frame", [V(sx * 0.78, yt + 0.4, 0) for sx in (-1, 1) for _ in range(3)],
             [polar(1.45, a, 2.75) for a in (150, 210, 180, 330, 30, 0)], "#8E949B", r=0.045)
    s.cone("aft-skirt", 2.6, 3.1, 1.45, R, "#B9BDC2", seg=64)
    s.dome("lox-aft-dome", 3.25, R - 0.02, 0.65, "#D5D7D9", up=False, seg=64, n=8)
    s.barrel("lox-tank", 3.1, 4.6, R, "#E9EAEB", seg=72, welds=1, weld_col="#C9CCCF")
    s.barrel("lh2-tank", 4.6, 9.4, R, "#EEEFEF", seg=72, welds=3, weld_col="#D2D5D8", panels=4, tint=0.012)
    s.pad("cable-tunnel", 6.3, 200, R, (0.22, 6.0, 0.12), "#D7DADC")
    s.barrel("veb", 9.4, 9.85, R, "#C3C7CB", seg=72)
    for k, a in enumerate(ang_ring(8, 20)):
        s.pad("veb-box-%d" % k, 9.62, a, R, (0.42, 0.28, 0.06), "#9DA2A8")
    s.cone("adapter", 9.85, 10.3, R, 0.75, "#D3D6D9", seg=72)
    s.ring("adapter-ring", 10.3, 0.75, 0.06, "#5C6168", lift=0.02, seg=48)
    s.plate_disc("adapter-plate", 10.3, 0.75, "#3A3D43", seg=48)
    for a in (45, 225):
        s.thruster_pod("acs", 3.0, a, 1.6, "#43474D", BLACK, n=3)
    return s


# ============================================================================================ Thor Ablestar
def ablestar():
    """Able-Star, the restartable second stage of the Thor-Able-Star (catalogue THOR ABLESTAR R/B): 4.52 m high, 1.40 m across,
    one AJ10-104 or -104D (Wikipedia 'Able (rocket stage)'), an enlarged Able. Finish from the USAF pad photographs (Commons 'Thor
    Able Star with Transit 3A Nov 30 1960 pad.jpg' and 'Thor Able Star with NNS O-1 Oct 6 1964.jpg', public domain, looked at):
    a pale stage under the payload's shroud. OURS: the split between the aft skirt, the tank section and the forward guidance
    section, the bell's size (0.9 m long, 0.66 m across) and the boxes; no photograph of the stage outside its shroud was found."""
    s = Stage("thor-ablestar")
    R = 0.70
    yt = 0.9
    s.engine_head("aj10-104", yt, 0.16, 0.35, "#6F747B", line_col="#B5BAC1")
    s.bell("aj10-bell", yt, 0.08, 0.33, yt, "#7D838A", seg=40, n=14, p=1.7, ribs=4, inner_col="#3A3D43")
    s.barrel("aft-skirt", 1.0, 1.55, R, "#D9DBDD", seg=64, stringers=16, stringer_col="#C4C8CC")
    inner(s, "aft-skirt-in", 1.0, 1.55, R, "#7D838A", seg=64)
    s.ring("aft-ring", 1.0, R, 0.05, "#8A9098", lift=0.015, seg=64)
    s.dome("aft-dome", 1.55, R - 0.02, 0.35, "#A9AEB5", up=False, seg=56, n=8, cap_r=0.15)
    s.struts("engine-frame", [polar(0.15, a, yt + 0.35) for a in ang_ring(4)], [polar(0.62, a + 45, 1.45) for a in ang_ring(4)], "#8E949B", r=0.03)
    s.barrel("tanks", 1.55, 3.75, R, "#ECEDED", seg=64, welds=2, weld_col="#C9CCCF", panels=2, tint=0.01)
    s.pad("raceway", 2.65, 150, R, (0.12, 2.0, 0.05), "#C9CCCF")
    s.ring("mid-ring", 3.75, R, 0.05, "#8A9098", lift=0.015, seg=64)
    s.barrel("guidance", 3.75, 4.35, R, "#B9BDC2", seg=64, stringers=12, stringer_col="#A9AEB5")
    for k, a in enumerate(ang_ring(6, 15)):
        s.pad("guidance-box-%d" % k, 4.05, a, R, (0.3, 0.26, 0.06), "#6F747B" if k % 2 else "#C9A24A")
    s.cone("adapter", 4.35, 4.52, R, 0.42, "#8A9098", seg=56)
    s.plate_disc("adapter-plate", 4.52, 0.42, "#3A3D43", seg=48)
    for a in (0, 180):                       # attitude control (nitrogen) jets
        s.thruster_pod("acs", 3.95, a + 90, R, "#55595F", BLACK, n=2, size=(0.16, 0.1, 0.08), spread=0.06)
    s.bottle("n2", polar(0.0, 0, 0.0) + V(0, 1.25, 0) + polar(0.42, 300, 0.0), 0.13, "#D3D6D9")
    return s


BUILDERS = {
    "electron_kick": electron_kick, "eps": ariane5_eps, "pegasus3": pegasus3, "cz6a2": cz6a2, "cz8a2": cz8a2, "ablestar": ablestar,
}

if __name__ == "__main__":
    names = sys.argv[1:] or list(BUILDERS)
    for name in names:
        st = BUILDERS[name]()
        d = os.path.join(OUT, name)
        js, png, tris, ncol, length = st.export(d)
        print(name, tris, "tris", ncol, "colours", "%.2f m" % length, js, flush=True)
