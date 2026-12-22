"""Collection D6 (22 Dec 2026): the spent stages of the `visual` layer (the brightest objects in the sky) that still wore the generic
stage, and their siblings in the debris field, each number matched to its stage by GCAT.

  python3 stages_d6.py <id> [<id> ...]     builds out/<id>/<id>.json  (then write-glb.mjs, as stages.py)

Which stage each catalogue number is was read from J. McDowell's GCAT (satcat.tsv of 2026-12-20, CC BY 4.0: the `Name`, `PLName`
and `Bus` columns, e.g. 'Ariane H10-3 V151', 'Titan 4B-28 Stage 2', 'Soyuz-U-PVB No. 143 Blok-I'), and only the stages below are
routed (data/familyroutes.js). TITAN 4B R/B is the Titan IV core's second stage, not a Centaur or an IUS: GCAT names every one
'Stage 2'; the Centaur T flies under the names TITAN 4/401/4A/4B CENTAUR R/B. GSLV R/B is two stages: the GSLV Mk II's CUS and, for
one number (the one on the `visual` layer), the LVM3's C25, which also flies as LVM3 R/B.

Every stage below is built from the published numbers its docstring names, with public pictures looked at (never traced, copied or
projected); what no source gives is said as OURS. Same conventions as stages_d3.py to stages_d5.py: +Y is the stage's axis, the
nozzle at -Y, metres; flat patches stand clear of welds and bands, open skirts have inside walls, so that no two surfaces of
different colours lie in one plane (tools/stage-builder/coplanar.py).
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stagelib import Stage, shade  # noqa: E402
from lib import V, box, frustum, rod, torus  # noqa: E402
import lib  # noqa: E402
from stages import ang_ring, polar, BLACK  # noqa: E402
from stages_d3 import inner  # noqa: E402

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out")
np = lib.np


def frame_at(a):
    """The rotation whose columns are (tangent, up, outward normal) at azimuth a (degrees): for boxes standing on a skin."""
    n = polar(1, a)
    return np.column_stack([V(-n[2], 0, n[0]), V(0, 1, 0), n])


def dome_c(s, label, y_eq, r, h, col, up=True, seg=64, n=8, cap_r=0.2):
    """stagelib's dome with a flattened pole, and the pole's disc closing it (a flattened dome is open at its pole)."""
    s.dome(label, y_eq, r, h, col, up=up, seg=seg, n=n, cap_r=cap_r)
    s.plate_disc(label + "-pole", y_eq + (h if up else -h), cap_r + 0.002, col, up=up, seg=max(16, seg // 2))


def tile_grid(s, label, y0, y1, r, col, rows, cols, line_col, lift=0.006, w=0.022):
    """Insulation tiles on a cylinder: the barrel itself in `col`, and a raised grid of thin seams (rings and ribs) in
    `line_col` standing `lift` proud of it, never lying on it (coplanar.py)."""
    s.barrel(label, y0, y1, r, col, seg=72, welds=rows - 1, weld_col=line_col, weld_w=w, weld_lift=lift,
             stringers=cols, stringer_col=line_col, stringer_w=w, stringer_h=lift)


# ============================================================================================ Ariane 4 H10
def ariane4_h10():
    """The Ariane 4 third stage, H10 (also H10+ and H10-3), with the vehicle equipment bay on top: what reaches orbit (catalogue
    ARIANE 40, 42L, 42P, 44L, 44LP, 44P R/B and their '+' and '+3' forms, the numbers GCAT names 'Ariane H10', 'H10+' or 'H10-3').
    2.6 m across (Wikipedia 'Ariane 4' and fr 'Ariane 4': 2.6 m for the second and third stages; GCAT 2.6 m); the stage 11.05 m
    long (the Ariane 44L H10-3 figure of the launch-vehicle tables; the H10+ tank 32 cm longer than the H10's, Wikipedia
    'Ariane 4'), 12.1 m with the equipment bay (GCAT); one HM7B, 2.01 m long and 0.992 m across (Wikipedia 'HM7B'). Finish from
    NASA's launch photograph of the Ariane 42P that carried TOPEX/Poseidon (Commons 'Ariane42P rocket.png', public domain, looked at): the upper (hydrogen) tank
    under brown tiled insulation, between the white interstage below (which stays on the second stage) and the grey equipment
    bay that flares out to the 4 m fairing above; the HM7B from the museum photograph (Commons 'SNECMA HM7B rocket engine.jpg',
    CC BY-SA 3.0, looked at): a bronze-grey bell under the turbopump and its exhaust duct. OURS: the oxygen tank's finish (a
    grey insulated barrel, hidden by the interstage in every photograph), the split of the length between the tanks (oxygen
    3.3 m, hydrogen 6.0 m), the equipment bay's form (a cone from 2.6 m to 3.9 m, 1.05 m high in all), the tile grid's pitch, the
    raceway and the boxes."""
    s = Stage("ariane4-h10")
    R = 1.3
    yt = 1.45                                    # the HM7B's throat plane; the exit at 0
    s.engine_head("hm7b", yt, 0.16, 0.42, "#7C7468", line_col="#B5B0A6")
    s.bell("hm7b-bell", yt, 0.08, 0.496, yt, "#8A7C68", seg=44, n=16, p=1.75, ribs=6, inner_col="#3A332C")
    s.pipe("hm7b-exhaust", [V(0.2, yt + 0.25, 0.05), V(0.42, yt - 0.2, 0.08), V(0.52, 0.35, 0.1)], 0.045, "#9A938A")
    s.struts("thrust-cone", [polar(0.2, a, yt + 0.45) for a in ang_ring(6)], [polar(1.05, a + 30, 2.25) for a in ang_ring(6)], "#8E949B", r=0.035)
    s.cone("aft-skirt", 2.05, 2.35, 1.0, R, "#9AA0A8", seg=64)
    dome_c(s, "lox-aft-dome", 2.35, R - 0.01, 0.55, "#C9CCCF", up=False, seg=64, n=8, cap_r=0.3)
    s.ring("aft-ring", 2.35, R, 0.06, "#7D838A", lift=0.014, seg=72)
    s.barrel("lox-tank", 2.35, 5.65, R, "#B9BDC2", seg=72, welds=1, weld_col="#9AA0A8", panels=2, tint=0.02)
    s.ring("tank-joint", 5.65, R, 0.08, "#6F747B", lift=0.014, seg=72)
    tile_grid(s, "lh2-tank", 5.65, 11.05, R, "#7A5A3A", 14, 36, "#5E4430")
    s.pad("raceway", 8.3, 200, R, (0.16, 5.2, 0.07), "#D5D8DB")
    for k, y in enumerate((3.2, 4.6)):          # oxygen fill and vent ports (OURS)
        s.pad("port-%d" % k, y, 120 + 70 * k, R, (0.24, 0.2, 0.05), "#7D838A")
    s.ring("fwd-ring", 11.05, R, 0.06, "#9AA0A8", lift=0.014, seg=72)
    # the vehicle equipment bay: a grey cone flaring to the fairing's ring, with its boxes and the payload adapter's cone inside
    s.cone("veb-cone", 11.05, 11.65, R + 0.01, 1.95, "#A9AEB5", seg=80)
    s.barrel("veb-ring", 11.65, 12.1, 1.95, "#C3C7CC", seg=96)
    inner(s, "veb-ring-in", 11.65, 12.1, 1.95, "#6F747B", seg=96)
    s.plate_disc("veb-top", 12.1, 1.95, "#9AA0A8", seg=96, r_in=1.88)
    s.plate_disc("veb-deck", 11.7, 1.94, "#5A5F66", seg=96, r_in=0.9)
    for k, a in enumerate(ang_ring(8, 12)):       # the computer, gyros, batteries and telemetry boxes on the deck (OURS places)
        c = polar(1.45, a, 11.7 + 0.14)
        s.add("veb-box", "body", "#D9DBDD" if k % 2 else "#8E949B", box(c, (0.34, 0.26, 0.26), frame_at(a)))
    s.cone("adapter", 11.7, 12.0, 0.9, 0.7, "#3A3D43", seg=56)
    s.ring("adapter-ring", 12.0, 0.7, 0.04, "#A9AEB5", lift=0.012, seg=48)
    for a in (45, 225):                           # the bay's hydrazine attitude pods under its ring
        s.thruster_pod("acs", 11.45, a, 1.6, "#55595F", BLACK, n=2, size=(0.2, 0.14, 0.1))
    return s


# ============================================================================================ Agena D
def agena_d():
    """The Agena D upper stage (catalogue ATLAS AGENA D R/B, ATLAS AGENA R/B and R/B(1), THOR AGENA D R/B, THORAD AGENA D R/B,
    TITAN 34B AGENA D R/B, TITAN 34B AGENA R/B and TITAN 34B R/B, the numbers GCAT names 'Agena D'): 60 in (1.52 m) across, 248 in
    (6.3 m) long in its orbital form (Wikipedia 'Agena (rocket stage)'), one Bell 8096 engine with its nozzle extension; the
    standard Agena D's forward equipment section with its plug-in modules, the integral fuel and oxidiser tanks and the aft rack
    for optional gear (same page; Wikipedia 'Agena target vehicle', the Gemini target built on it, 5 ft by 26 ft with the docking
    adapter). Finish from NASA's photographs of the Gemini target vehicle (Commons 'Agena D close up.jpg' and 'The Agena Target
    Docking Vehicle at a distance of approximately 80 feet from the Gemini-11 spacecraft.jpg', public domain, looked at): a bright
    bare-aluminium tank section with a dark band, a white-painted aft section with boxes round the engine, a forward section of
    rectangular panels; and the National Reconnaissance Office's factory photograph 'Agena ProductionLine CAL37.jpg' (public domain, looked at): the tank's rows of
    rivets and stencils, the open aft rack round the engine. OURS: the split of the length (nozzle 1.0 m below the aft rack, aft
    section 1.1 m, tanks 3.0 m, forward section 1.2 m), the nozzle's exit (0.86 m across), the boxes, jets and sensors."""
    s = Stage("agena-d")
    R = 0.762
    yt = 1.3                                     # the Bell 8096's throat plane; the extension's exit at 0
    s.engine_head("bell8096", yt, 0.13, 0.34, "#6F747B", line_col="#B5BAC1")
    s.bell_ext("bell8096-bell", yt, 0.07, 0.43, yt, 0.65, "#8C9299", "#4E4A46", seg=44, n=18, p=1.6, ribs_fixed=4, ribs_ext=2)
    # the aft rack: a white open drum round the engine with its boxes and the gas bottles
    s.barrel("aft-rack", 1.0, 2.1, R, "#E3E5E7", seg=64)
    inner(s, "aft-rack-in", 1.0, 2.1, R, "#8E949B", seg=64)
    s.plate_disc("aft-rack-rim", 1.0, R, "#9AA0A8", up=False, seg=64, r_in=R - 0.05)
    for k, a in enumerate(ang_ring(6, 15)):
        s.pad("rack-box-%d" % k, 1.55, a, R, (0.32, 0.36, 0.06), "#C9CCCF" if k % 2 else "#55595F")
    for a in (90, 270):                           # nitrogen attitude jets in pairs at the aft end
        s.thruster_pod("n2", 1.2, a, R, "#55595F", BLACK, n=3, size=(0.24, 0.12, 0.09), spread=0.07)
    for a in (0, 180):
        s.bottle("n2-sphere", polar(0.45, a, 1.75), 0.2, "#D3D6D9")
    dome_c(s, "aft-dome", 2.1, R - 0.01, 0.35, "#A9AEB5", up=False, seg=56, n=8, cap_r=0.16)
    s.ring("aft-ring", 2.1, R, 0.05, "#9AA0A8", lift=0.012, seg=64)
    # the integral tanks: bright bare aluminium with rows of rivets (rings) and a dark band at the bulkhead
    s.barrel("tanks", 2.1, 5.1, R, "#D7DADE", seg=64, welds=3, weld_col="#A9AEB5", weld_w=0.02, panels=3, tint=0.02)
    s.barrel("bulkhead-band", 3.55, 3.85, R + 0.006, "#3C4047", seg=64)
    s.pad("raceway", 3.6, 300, R, (0.1, 2.9, 0.05), "#B9BDC2")
    s.ring("fwd-tank-ring", 5.1, R, 0.05, "#9AA0A8", lift=0.012, seg=64)
    # the forward equipment section: panels and module doors, two horizon sensors and the payload ring
    s.barrel("fwd-section", 5.1, 6.15, R, "#C9CCCF", seg=64)
    for k, a in enumerate(ang_ring(8, 0)):
        s.pad("module-%d" % k, 5.62, a, R, (0.42, 0.7, 0.03), "#8E949B" if k % 2 else "#E6E7E8")
    for a in (60, 120):
        s.add("horizon-sensor", "body", "#2E3034", frustum(polar(R - 0.02, a, 5.95), polar(R + 0.12, a, 5.95), 0.07, 0.05, 12, caps=True))
    s.add("antenna", "body", "#B9BDC2", rod(polar(R - 0.02, 200, 5.4), polar(R + 0.35, 200, 5.4), 0.012, 6))
    s.cone("fwd-adapter", 6.15, 6.3, R, 0.66, "#6F747B", seg=64)
    s.plate_disc("fwd-plate", 6.3, 0.66, "#3A3D43", seg=48)
    return s


# ============================================================================================ Titan IV core, second stage
def titan4_stage2():
    """The Titan IV core's second stage (catalogue TITAN 4 R/B, TITAN 4A R/B and TITAN 4B R/B, the numbers GCAT names 'Titan 4 Stage
    2' or 'Titan 4B-nn Stage 2'): one LR91-AJ-11, 2.81 m long and 1.63 m across, 49.2:1 (Wikipedia 'LR91'); the stage 3.05 m across
    (Wikipedia 'Titan IV': 10 ft), 9.9 m long (GCAT). Finish from public-domain US government and NASA launch photographs (Commons 'Titan IVB launching
    DSP-22 satellite.jpg' and 'Titan IVB-Centaur leaves Launch Pad 40 with Cassini-Huygens on Board.jpg', public domain, looked
    at): the core's tan insulated skin with white bands and a brown cable raceway, the white forward skirt under the fairing.
    OURS: the split of the length (engine 2.8 m with 0.45 m of it inside the aft skirt, tanks 5.7 m, forward skirt 0.95 m), the
    bands' places, the roll-control nozzle and the boxes."""
    s = Stage("titan4-stage2")
    R = 1.525
    yt = 2.3                                     # the LR91's throat plane; the extension's exit at 0
    s.engine_head("lr91", yt, 0.22, 0.5, "#6F747B", line_col="#B5BAC1", lines=5)
    s.bell_ext("lr91-bell", yt, 0.12, 0.815, yt, 1.0, "#8A8F96", "#3E3B38", seg=56, n=20, p=1.7, ribs_fixed=6, ribs_ext=4)
    s.pipe("roll-duct", [V(0.25, yt + 0.4, 0.1), V(0.7, yt + 0.1, 0.2), V(0.95, yt - 0.45, 0.25)], 0.07, "#7D838A")
    s.add("roll-nozzle", "body", "#3A3734", frustum(V(0.95, yt - 0.45, 0.25), V(0.98, yt - 0.75, 0.26), 0.08, 0.14, 12, caps=False))
    s.struts("thrust-frame", [polar(0.24, a, yt + 0.55) for a in ang_ring(6)], [polar(1.3, a + 30, 2.95) for a in ang_ring(6)], "#8E949B", r=0.05)
    s.barrel("aft-skirt", 2.75, 3.25, R, "#E6E7E8", seg=80)
    inner(s, "aft-skirt-in", 2.75, 3.25, R, "#8E949B", seg=80)
    dome_c(s, "fuel-aft-dome", 3.25, R - 0.01, 0.75, "#9AA0A8", up=False, seg=72, n=8, cap_r=0.3)
    TAN = "#A88B62"
    s.barrel("tanks", 3.25, 8.95, R, TAN, seg=80, welds=2, weld_col="#8F7550", panels=3, tint=0.02)
    for k, y in enumerate((3.25, 5.6, 7.3)):    # the white bands of the photographs
        s.barrel("band-%d" % k, y + 0.02, y + 0.34, R + 0.008, "#E9EAEB", seg=80)
    s.pad("raceway", 6.1, 180, R, (0.3, 5.5, 0.1), "#6A4E34")
    for k, (y, a) in enumerate(((4.2, 40), (6.6, 100), (8.2, 260))):
        s.pad("port-%d" % k, y, a, R, (0.3, 0.26, 0.05), "#55595F")
    s.ring("fwd-ring", 8.95, R, 0.06, "#B9BDC2", lift=0.014, seg=80)
    s.barrel("fwd-skirt", 8.95, 9.9, R, "#ECEDEE", seg=80)
    inner(s, "fwd-skirt-in", 8.95, 9.9, R, "#8E949B", seg=80)
    dome_c(s, "ox-fwd-dome", 8.95, R - 0.02, 0.6, "#B9BDC2", up=True, seg=72, n=8, cap_r=0.25)
    for k, a in enumerate(ang_ring(6, 20)):       # the guidance and flight-control boxes on the forward skirt's inside
        s.add("avionics", "body", "#43474D" if k % 2 else "#C9CCCF", box(polar(R - 0.22, a, 9.4), (0.42, 0.3, 0.24), frame_at(a)))
    s.plate_disc("fwd-skirt-rim", 9.9, R, "#9AA0A8", seg=80, r_in=R - 0.06)
    return s


# ============================================================================================ Centaur T (Titan IV Centaur)
def centaur_t():
    """The Titan IV Centaur, Centaur T (catalogue TITAN 4 CENTAUR R/B, TITAN 401 CENTAUR R/B, TITAN 4A and 4B CENTAUR R/B, the numbers
    GCAT names 'Centaur T' or 'Centaur TC-nn'): the wide-body Centaur G-Prime's tanks, 4.3 m across (GCAT 4.3 m; ULA 'History of
    the Titan Centaur launch vehicle': the hydrogen tank 14 ft across against the Atlas Centaur's 10 ft), 9.0 m long (GCAT;
    Wikipedia 'Centaur G': the G-Prime 9.0 m), two RL10A-3-3A engines (Wikipedia 'Titan IV'), the RL10A-3 family 1.73 m long with a
    0.99 m exit (Wikipedia 'RL10', RL10A-3S), a three-layer radiation shield over the tanks (Wikipedia 'Centaur G'). Pictures: the
    US government photograph of a Centaur T hoisted into the Titan IV's tower (Commons 'Centaur-T stage of a Titan IV rocket.jpg',
    public domain, looked at): the two RL10 bells side by side under the aft bulkhead crowded with spheres, lines and boxes, the
    stage's barrel and the rounded shoulder of the forward end; NASA's 'Centaur before it is mating to the Titan IVB.jpg' (public
    domain, looked at): the same proportions under its covers. OURS: the shield's finish (silvery blanket with its seams), the
    forward adapter's form and boxes, the split of the length, the spheres' and boxes' places."""
    s = Stage("centaur-t")
    R = 2.15
    yt = 1.3
    for sx in (-1, 1):
        x = sx * 0.62
        s.engine_head("rl10", yt, 0.13, 0.36, "#6F747B", x=x, line_col="#B5BAC1", lines=3)
        s.bell("rl10-bell", yt, 0.07, 0.495, yt, "#8C9299", x=x, seg=40, n=16, p=1.7, ribs=10, tilt=(0, sx * 1.5), inner_col="#3A3D43")
    s.struts("thrust-beams", [V(sx * 0.62, yt + 0.45, dz) for sx in (-1, 1) for dz in (-0.2, 0.2)],
             [polar(1.55, a, 2.0) for a in (150, 210, 30, 330)], "#8E949B", r=0.05)
    # the aft bulkhead: the oxygen tank's lower dome, bare, crowded with spheres, lines and boxes
    dome_c(s, "lox-aft-dome", 2.4, R - 0.01, 0.9, "#B0B5BB", up=False, seg=72, n=10, cap_r=0.5)
    for k, a in enumerate(ang_ring(6, 30)):
        s.bottle("helium", polar(1.4, a, 1.42), 0.24, "#C9CCCF" if k % 2 else "#D9DBDD")
    for k, a in enumerate(ang_ring(4, 0)):
        s.bottle("hydrazine", polar(0.95, a, 1.35), 0.17, "#9AA0A8")
    for k, a in enumerate(ang_ring(8, 15)):
        s.add("aft-box", "body", "#43474D" if k % 2 else "#E6E7E8", box(polar(1.8, a, 1.8), (0.36, 0.2, 0.26), frame_at(a)))
    s.pipe("feed-l", [V(0.0, 1.62, 0.0), V(0.4, 1.75, 0.0), V(0.62, 1.75, 0.0)], 0.06, "#B5BAC1")
    s.pipe("feed-r", [V(0.0, 1.62, 0.0), V(-0.4, 1.75, 0.0), V(-0.62, 1.75, 0.0)], 0.06, "#B5BAC1")
    s.ring("aft-ring", 2.4, R, 0.08, "#7D838A", lift=0.02, seg=96)
    # the barrel under its radiation shield: a silvery blanket with seam rings and lacing ribs
    s.barrel("shield", 2.4, 7.4, R + 0.015, "#C6C9CC", role="foil", seg=96, welds=4, weld_col="#9EA3A9", weld_w=0.05,
             weld_lift=0.012, stringers=12, stringer_col="#AEB2B7", stringer_w=0.04, stringer_h=0.008)
    s.pad("tunnel", 4.9, 90, R + 0.015, (0.3, 4.8, 0.14), "#B9BDC2")
    for k, a in enumerate((20, 160, 250)):
        s.pad("vent-%d" % k, 6.9, a, R + 0.015, (0.26, 0.22, 0.08), "#55595F")
    s.ring("fwd-ring", 7.4, R + 0.015, 0.08, "#7D838A", lift=0.02, seg=96)
    # the forward end: the shoulder of the hydrogen tank's dome and the forward adapter with its avionics boxes
    s.cone("shoulder", 7.4, 7.95, R + 0.015, 1.75, "#C6C9CC", role="foil", seg=96)
    s.barrel("fwd-adapter", 7.95, 8.75, 1.75, "#D9DBDD", seg=96)
    for k, a in enumerate(ang_ring(10, 9)):
        s.pad("adapter-box-%d" % k, 8.35, a, 1.75, (0.4, 0.42, 0.1), "#43474D" if k % 3 == 0 else ("#E6E7E8" if k % 3 == 1 else "#9AA0A8"))
    s.ring("adapter-ring", 8.75, 1.75, 0.06, "#9AA0A8", lift=0.015, seg=96)
    s.cone("payload-cone", 8.75, 9.0, 1.7, 1.45, "#3A3D43", seg=80)
    s.plate_disc("payload-plate", 9.0, 1.45, "#2E3034", seg=80)
    for a in (45, 135, 225, 315):
        s.thruster_pod("acs", 7.7, a, 1.95, "#55595F", BLACK, n=3, size=(0.24, 0.14, 0.11))
    return s


# ============================================================================================ GSLV Mk II CUS
def gslv_cus():
    """The GSLV Mk II's cryogenic upper stage, CUS (catalogue GSLV R/B, the numbers GCAT names 'GSLV-Fnn CUS15'): 2.8 m across and
    9.9 m long with 15 t of propellant, the CUS12 of the earlier flights 8.7 m (Wikipedia 'Geosynchronous Satellite Launch
    Vehicle'; GCAT 9.9 m by 2.8 m), one CE-7.5, 2.14 m long and 1.56 m across, and its two steering engines (Wikipedia 'CE-7.5';
    ISRO 'GSLV' page). Pictures: ISRO's photograph 'Indigenous Cryogenic Upper Stage of GSLV-F09 at Stage Preparation Facility.jpg'
    (Commons, GODL-India, looked at): the CE-7.5's dark bell and its two steering-engine chambers standing below a short white
    insulated aft rim and white-blanketed boxes, the tanks' grey-silver insulation panels with long lines along them.
    Collection D7 (models/layers-10): the aft skirt no longer runs from 0 to 2.6 m round the engine (it hid the CE-7.5 from the side
    and from below); it is a short thrust-frame skirt from 1.95 to 2.6 m, so the engine, its bell and the steering engines show as
    the photographs show them. OURS: the split of the length (aft skirt 0.65 m above the engine, tanks 6.4 m, equipment bay 0.9 m),
    the bell's length (1.5 m of the engine's 2.14 m), the lines' and boxes' places, the equipment bay's finish."""
    s = Stage("gslv-cus")
    R = 1.4
    YA = 2.6                                     # the top of the aft skirt, the oxygen tank's lower ring
    YS = 1.95                                    # the skirt's lower rim (D7: was 0, round the whole engine)
    s.barrel("aft-skirt", YS, YA, R, "#8E9399", seg=80, stringers=20, stringer_col="#7D8288")
    inner(s, "aft-skirt-in", YS, YA, R, "#2C2E32", seg=80)
    s.barrel("aft-rim", YS, YS + 0.22, R + 0.012, "#ECEDEE", seg=80)
    s.plate_disc("aft-rim-face", YS, R + 0.012, "#D9DBDD", up=False, seg=80, r_in=R - 0.14)
    yt = 1.5                                     # the CE-7.5's throat plane; the exit at 0
    s.engine_head("ce75", yt, 0.22, 0.45, "#6F747B", line_col="#B5BAC1")
    s.bell("ce75-bell", yt, 0.1, 0.76, yt, "#3E3C3A", seg=56, n=18, p=1.7, ribs=8, inner_col="#1F1F21")
    s.pipe("ce75-turbine-exhaust", [V(0.25, yt + 0.3, 0.1), V(0.55, yt - 0.1, 0.12), V(0.7, 0.75, 0.14)], 0.05, "#9A938A")
    s.bottle("ce75-gas-generator", V(-0.3, yt + 0.25, -0.25), 0.12, "#8C9299")
    for a in (90, 270):                           # the two steering engines, gimballed beside the main one, hung from the skirt
        c = polar(1.0, a)
        s.bell("steering", 1.45, 0.04, 0.12, 0.42, "#8C9299", x=c[0], z=c[2], seg=20, n=8, p=1.6, inner_col="#2A2C30")
        s.add("steering-head", "body", "#6F747B", frustum(V(c[0], 1.45, c[2]), V(c[0], 1.75, c[2]), 0.07, 0.06, 12, caps=True))
        s.struts("steering-mount", [V(c[0], 1.74, c[2] + d) for d in (-0.05, 0.05)], [polar(R - 0.08, a + d, YS + 0.05) for d in (-8, 8)], "#8E949B", r=0.025)
    for k, a in enumerate(ang_ring(4, 45)):       # white-blanketed boxes on the thrust frame inside the skirt
        s.add("skirt-box", "body", "#E6E7E8", box(polar(1.0, a, 2.3), (0.34, 0.3, 0.22), frame_at(a)))
    s.struts("thrust-frame", [polar(0.24, a, yt + 0.47) for a in ang_ring(6)], [polar(1.3, a + 30, 2.05) for a in ang_ring(6)], "#8E949B", r=0.04)
    dome_c(s, "lox-aft-dome", YA, R - 0.012, 0.5, "#A9AEB5", up=False, seg=72, n=8, cap_r=0.35)
    s.ring("aft-ring", YA, R, 0.06, "#6F747B", lift=0.014, seg=80)
    s.barrel("tanks", YA, 9.0, R, "#A2A7AD", seg=80, welds=4, weld_col="#868B91", weld_w=0.03, panels=6, tint=0.035)
    for k, a in enumerate((70, 110)):             # the two long lines along the tanks
        s.add("line", "body", "#C9CCCF", frustum(polar(R + 0.09, a, 2.0), polar(R + 0.09, a, 8.9), 0.075, 0.075, 12, caps=True))
        for y in (2.3, 4.4, 6.2, 8.0):
            s.pad("line-clip", y, a, R, (0.12, 0.08, 0.1), "#6F747B")
    s.pad("tunnel", 5.6, 250, R, (0.22, 6.4, 0.09), "#B9BDC2")
    s.ring("fwd-ring", 9.0, R, 0.06, "#6F747B", lift=0.014, seg=80)
    s.barrel("equipment-bay", 9.0, 9.9, R, "#E3E5E7", seg=80)
    for k, a in enumerate(ang_ring(6, 0)):
        s.pad("bay-box-%d" % k, 9.45, a, R, (0.36, 0.3, 0.05), "#8E949B" if k % 2 else "#C9A24A", role="body" if k % 2 else "foil")
    s.plate_disc("bay-deck", 9.9, R, "#9AA0A8", seg=80, r_in=0.7)
    s.cone("adapter", 9.9, 10.05, 0.7, 0.58, "#3A3D43", seg=48)
    return s


# ============================================================================================ LVM3 C25
def lvm3_c25():
    """The LVM3's cryogenic upper stage, C25 (catalogue LVM3 R/B, and GSLV R/B for the one number GCAT names 'LVM-3 M2 Stage 2', bus
    C25): 4.0 m across and 13.545 m long, 28 t of propellant, one CE-20 (Wikipedia 'LVM3'; GCAT 13.3 m by 4.0 m), the CE-20 with a
    100:1 nozzle (Wikipedia 'CE-20'); the stage's equipment bay with the flight computers and inertial navigation on top (Wikipedia
    'LVM3'). Picture: ISRO's photograph 'C25 Cryogenic Stage at Stage Preparation Facility.jpg' (Commons, GODL-India, looked at): the
    long dark CE-20 nozzle well clear of the stage's aft ring, the engine's grey-wrapped lines, a pale yellow-green flange, the
    open aft skirt with its struts inside, the tanks' dark blue-grey insulation with two pale ducts along them. OURS: the
    nozzle's length (2.2 m) and exit (1.9 m across), the split of the length (aft skirt 1.4 m, tanks 8.9 m, equipment bay 0.65 m),
    the equipment bay's finish (white, as the vehicle is), the boxes' places."""
    s = Stage("lvm3-c25")
    R = 2.0
    yt = 2.55
    s.engine_head("ce20", yt, 0.26, 0.6, "#8E949B", pump_col="#B9BDC2", line_col="#C9CCCF", lines=5)
    s.bell("ce20-bell", yt, 0.13, 0.95, yt, "#34363A", seg=56, n=20, p=1.9, ribs=0, inner_col="#1C1D1F")
    s.ring("ce20-manifold", yt - 0.35, 0.36, 0.08, "#8E949B", lift=0.02, seg=32)
    s.struts("thrust-frame", [polar(0.3, a, yt + 0.6) for a in ang_ring(8)], [polar(1.85, a + 22.5, 3.4) for a in ang_ring(8)], "#5A5F66", r=0.06)
    s.ring("aft-flange", 2.6, R, 0.1, "#C8C98A", lift=0.025, seg=96)
    s.barrel("aft-skirt", 2.6, 4.0, R, "#7C8088", seg=96)
    inner(s, "aft-skirt-in", 2.6, 4.0, R, "#2E3034", seg=96)
    s.plate_disc("aft-skirt-rim", 2.6, R, "#C8C98A", up=False, seg=96, r_in=R - 0.12)
    dome_c(s, "lox-aft-dome", 4.0, R - 0.012, 0.95, "#5E6470", up=False, seg=80, n=8, cap_r=0.5)
    s.ring("tank-ring", 4.0, R, 0.06, "#C8C98A", lift=0.016, seg=96)
    s.barrel("tanks", 4.0, 12.9, R, "#596171", seg=96, welds=3, weld_col="#4A515E", weld_w=0.04, panels=5, tint=0.03)
    for a in (75, 105):                           # the two pale ducts along the tanks
        s.add("duct", "body", "#C9CCD3", frustum(polar(R + 0.13, a, 3.4), polar(R + 0.13, a, 12.8), 0.11, 0.11, 14, caps=True))
        for y in (5.0, 7.0, 9.0, 11.0):
            s.pad("duct-clip", y, a, R, (0.18, 0.1, 0.14), "#43474D")
    s.pad("tunnel", 8.5, 230, R, (0.3, 8.4, 0.12), "#8E949B")
    s.ring("fwd-ring", 12.9, R, 0.06, "#C8C98A", lift=0.016, seg=96)
    s.barrel("equipment-bay", 12.9, 13.545, R, "#E6E7E8", seg=96)
    for k, a in enumerate(ang_ring(8, 10)):
        s.pad("bay-box-%d" % k, 13.22, a, R, (0.46, 0.32, 0.05), "#8E949B" if k % 2 else "#43474D")
    s.plate_disc("bay-deck", 13.545, R, "#9AA0A8", seg=96, r_in=0.95)
    s.cone("adapter", 13.545, 13.75, 0.95, 0.8, "#3A3D43", seg=56)
    return s


# ============================================================================================ Soyuz Blok I
def blok_i(name, engine):
    """The Soyuz third stage, Blok I, as it stays in orbit after its aft section has fallen away in three pieces (catalogue SL-4 R/B,
    the numbers GCAT names 'Soyuz-U-PVB No. 143 Blok-I' and 'Soyuz-2-1b Blok-I'): 2.66 m across, 6.745 m long (russianspaceweb
    'Soyuz third stage'; GCAT 6.7 m by 2.7 m; Wikipedia 'Soyuz-2' 6.7 m); from the top a cylindrical forward ring, the kerosene tank
    of two hemispheres with skirts, the cylindrical intertank with its avionics and six hatches, the oxygen tank with a cylinder
    between its hemispheres and blanketed bulkheads, the conical engine skirt welded to its lower ring (russianspaceweb). The
    Soyuz-U's RD-0110: four fixed chambers and four vernier nozzles, 1.575 m long, 2.24 m across (Wikipedia 'RD-0110'; Commons
    'RD-0110 rocket engine.jpg', CC BY-SA 3.0, looked at: four bells and the verniers in a tube frame); the Soyuz-2.1b's RD-0124:
    four gimballed chambers, 1.575 m long, 2.4 m across (Wikipedia 'RD-0124'; Commons 'Rocket-motor-RD-0124-Salon-du-bourget-
    2013-DSC 0055.jpg', CC BY-SA 4.0, looked at). Finish from NASA's launch photograph 'Soyuz TM-31 launch.jpg' (public domain,
    looked at): the third stage's light grey paint under the fairing. OURS: the split of the length (engine 1.5 m, skirt 0.55 m,
    oxygen tank 2.15 m, intertank 0.75 m, fuel tank 1.45 m, ring 0.4 m), the hatches' and boxes' places."""
    s = Stage(name)
    R = 1.33
    GREY = "#B3B8B2"
    yt = 1.15
    ring_r = 1.12 if engine == "rd0110" else 1.2
    for k, a in enumerate(ang_ring(4, 45)):       # the four main chambers
        c = polar(0.62, a)
        tilt = (0, 0)                              # drawn at rest (the RD-0124 gimbals its four)
        s.engine_head("chamber-%d" % k, yt, 0.12, 0.3, "#7D838A", x=c[0], z=c[2], seg=16, lines=2, line_col="#B5BAC1")
        s.bell("bell-%d" % k, yt, 0.06, 0.33 if engine == "rd0110" else 0.36, yt, "#A3A8AE", x=c[0], z=c[2], seg=32, n=14, p=1.7,
               ribs=4, tilt=tilt, inner_col="#3A3D43")
    if engine == "rd0110":                        # the four verniers, fed by the turbine's exhaust
        for k, a in enumerate(ang_ring(4, 0)):
            c = polar(0.95, a)
            s.bell("vernier-%d" % k, yt + 0.35, 0.03, 0.09, 0.32, "#8C9299", x=c[0], z=c[2], seg=16, n=8, p=1.5, inner_col="#2A2C30")
    s.add("turbopump", "body", "#8E949B", frustum((0, yt + 0.15, 0), (0, yt + 0.75, 0), 0.22, 0.2, 20, caps=True))
    s.add("frame-ring", "body", "#9AA0A8", torus((0, yt + 0.4, 0), (0, 1, 0), ring_r, 0.03, 48, 6))
    s.struts("frame", [polar(ring_r, a, yt + 0.4) for a in ang_ring(8)], [polar(0.97, a + 22.5, 1.47) for a in ang_ring(8)], "#9AA0A8", r=0.028)
    s.struts("frame-feet", [polar(ring_r, a, yt + 0.4) for a in ang_ring(4, 45)], [polar(0.62, a, yt + 0.32) for a in ang_ring(4, 45)], "#9AA0A8", r=0.025)
    s.cone("engine-skirt", 1.45, 2.0, 0.98, R, GREY, seg=64)
    dome_c(s, "lox-aft-dome", 2.0, R - 0.012, 0.5, "#C8B27A", up=False, seg=64, n=8, cap_r=0.25)   # the blanketed bulkhead
    s.ring("skirt-ring", 2.0, R, 0.06, "#8E949B", lift=0.014, seg=72)
    s.barrel("lox-tank", 2.0, 4.15, R, GREY, seg=72, welds=1, weld_col="#999E98", panels=2, tint=0.02)
    s.ring("intertank-ring", 4.15, R, 0.05, "#8E949B", lift=0.012, seg=72)
    s.barrel("intertank", 4.15, 4.9, R, "#A4A9A3", seg=72, stringers=24, stringer_col="#8E948D")
    for k, a in enumerate(ang_ring(6, 10)):       # the six access hatches
        s.pad("hatch-%d" % k, 4.52, a, R, (0.34, 0.4, 0.03), "#8A8F89")
    s.ring("fuel-ring", 4.9, R, 0.05, "#8E949B", lift=0.012, seg=72)
    s.barrel("fuel-tank", 4.9, 6.35, R, GREY, seg=72, welds=1, weld_col="#999E98")
    s.ring("fwd-ring-joint", 6.35, R, 0.05, "#8E949B", lift=0.012, seg=72)
    s.barrel("fwd-ring", 6.35, 6.745, R, "#9DA29C", seg=72)
    inner(s, "fwd-ring-in", 6.35, 6.745, R, "#5A5F66", seg=72)
    dome_c(s, "fuel-fwd-dome", 6.35, R - 0.015, 0.36, "#8E949B", up=True, seg=64, n=8, cap_r=0.3)
    s.plate_disc("fwd-rim", 6.745, R, "#7D838A", seg=72, r_in=R - 0.07)
    for k, a in enumerate(ang_ring(4, 0)):        # the fairing's separation pushers on the forward ring
        s.add("pusher", "body", "#55595F", box(polar(R - 0.12, a, 6.6), (0.12, 0.2, 0.12), frame_at(a)))
    s.pad("raceway", 4.2, 300, R, (0.12, 3.9, 0.05), "#8E948D")
    return s


def blok_i_u():
    return blok_i("soyuz-blok-i", "rd0110")


def blok_i_2():
    return blok_i("soyuz2-blok-i", "rd0124")


BUILDERS = {"h10": ariane4_h10, "agena_d": agena_d, "titan4_2": titan4_stage2, "centaur_t": centaur_t, "cus": gslv_cus,
            "c25": lvm3_c25, "blok_i": blok_i_u, "blok_i_2": blok_i_2}

if __name__ == "__main__":
    names = sys.argv[1:] or list(BUILDERS)
    for name in names:
        st = BUILDERS[name]()
        d = os.path.join(OUT, name)
        js, png, tris, ncol, length = st.export(d)
        print(name, tris, "tris", ncol, "colours", "%.2f m" % length, js, flush=True)
