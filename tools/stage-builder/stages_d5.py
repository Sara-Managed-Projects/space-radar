"""Collection D5 (22 Dec 2026): the spent stages that collection D4 held back, split by what GCAT says each catalogue number is.

  python3 stages_d5.py <id> [<id> ...]     builds out/<id>/<id>.json  (then write-glb.mjs, as stages.py)

The catalogue names DELTA 1 R/B, R/B(1) and R/B(2) cover twenty-nine years of Thor-Delta and Delta flights and several stages:
the Altair and FW-4D third-stage motors of the 1960s, the Delta-P second stage of the 2000 and 3000 series, the Star 37E third
stage of the 3914, the Delta K. Each number was matched to its stage by J. McDowell's GCAT (satcat.tsv of 2026-12-20, CC BY 4.0:
the `Name`, `PLName` and `Bus` columns, e.g. 'Delta 128 / Delta SSPU DSV-3P-4 / Delta/TR-201'), and only the stages below are
routed (data/familyroutes.js). The same goes for DELTA 2 R/B(2): the Star 48B third stages, not the four Star 37FM ones.

Every stage below is built from the published numbers its docstring names, with public pictures looked at (never traced, copied
or projected) where any exists; what no source gives is said as OURS. Same conventions as stages_d3.py and stages_d4.py: +Y is
the stage's axis, the nozzle at -Y, metres; flat patches stand clear of welds and bands, open skirts have inside walls, so that no
two surfaces of different colours lie in one plane (tools/stage-builder/coplanar.py).
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stagelib import Stage, shade  # noqa: E402
from lib import V, box, frustum, rod  # noqa: E402
import lib  # noqa: E402
from stages import ang_ring, polar, BLACK, GOLD  # noqa: E402
from stages_d3 import inner  # noqa: E402

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out")
TITANIUM = "#6F6B66"   # the Star motors' bare titanium case, a warm dark grey in the photographs
ALU = "#B9BDC2"


def case(s, label, y0, r, h_aft, cyl, h_fwd, col, seg=56, aft_cap=0.0):
    """A solid motor's case: an aft dome `h_aft` tall standing down from y0+h_aft, a cylinder `cyl` long, a forward dome.
    Returns (y of the aft equator, y of the forward equator, y of the top)."""
    ya, yf = y0 + h_aft, y0 + h_aft + cyl
    s.dome(label + "-aft", ya, r, h_aft, col, up=False, seg=seg, n=10, cap_r=aft_cap)
    if cyl > 0:
        s.barrel(label, ya, yf, r, col, seg=seg)
    s.dome(label + "-fwd", yf, r, h_fwd, col, up=True, seg=seg, n=10)
    return ya, yf, yf + h_fwd


def cone_nozzle(s, label, y_top, r_top, r_exit, length, col, inner_col, seg=40):
    """A conical exit cone hanging from y_top: outer and inner shells and a lip (the bell with p=1 is a straight cone)."""
    s.bell(label, y_top, r_top, r_exit, length, col, seg=seg, n=6, p=1.0, inner_col=inner_col)


# ============================================================================================ Star 48B / PAM-D
def star48b():
    """The Delta II third stage with a Star 48B (catalogue DELTA 2 R/B(2) and DELTA 2 R/B(2) [PAM-D], the numbers GCAT names
    'Star 48B'): what stays in orbit after the spacecraft separates. The long-nozzle Star 48B (TE-M-711-18), qualified for the
    Delta II third stage: 1244.6 mm across, 2032.0 mm long overall, the exit cone 749.3 mm across, a titanium case with two
    integral flanges, the lower to the spin table and the upper to the payload attach fitting (Northrop Grumman Propulsion
    Products Catalog, 2016, pp. 102-103; ULA Delta II Payload Planners Guide, 2006, sect. 1.2.3). On the upper flange the 3712A
    payload attach fitting: 48.0 in (1219 mm) across at the motor, 37.0 in (940 mm) at the spacecraft, 12.0 in (305 mm) high
    (PPG fig. 5-7), carrying the nutation control system (a hydrazine tank and a thruster arm), the rate gyro, the battery and
    the sequencing box, and the yo-weights that tumble the spent stage (PPG sect. 5.2). The spin table is NOT on it: it stays on
    the second stage (PPG sect. 1.2.3, 'mounts the third stage to the second stage'; NASA KSC caption 05pd0016). Finish from
    NASA's photographs (looked at): the case bare matte grey titanium with lighter bands, the aluminium flange rings, a dark
    grey fitting with white-blanketed and gold-foiled boxes. OURS: the split of the case into domes and cylinder (aft dome
    0.45 m, cylinder 0.78 m, a flat forward dome 0.25 m), the exit cone's length (0.62 m), the places and sizes of the boxes, the
    tank and the yo-weights."""
    s = Stage("star48b-pamd")
    R = 0.6223
    yt = 0.64                                   # the throat, inside the aft dome; the exit at 0
    cone_nozzle(s, "exit-cone", yt, 0.06, 0.3747, yt, "#7A6E5E", "#2A2C30", seg=48)
    s.cone("nozzle-boot", 0.5, 0.62, 0.15, 0.2, "#3A3C40", seg=40)
    ya, yf, ytop = case(s, "case", 0.55, R, 0.45, 0.782, 0.25, TITANIUM, seg=64, aft_cap=0.19)
    s.ring("aft-flange", ya, R, 0.05, ALU, lift=0.012, seg=64)
    s.ring("fwd-flange", yf, R, 0.05, ALU, lift=0.012, seg=64)
    for y in (ya + 0.26, ya + 0.52):            # the case's lighter girth bands (photographs)
        s.ring("band", y, R, 0.03, ALU, lift=0.010, seg=64)
    s.pad("raceway", ya + 0.2, 200, R, (0.06, 0.36, 0.03), "#3A3C40")
    # the 3712A fitting: a short dark cone from the upper flange to the 37 in clamp ring
    yp0 = yf + 0.025
    s.cone("paf", yp0, yp0 + 0.305, 0.6096, 0.47, "#3A3C40", seg=64)
    Vv, F = frustum((0, yp0, 0), (0, yp0 + 0.305, 0), 0.5996, 0.46, 64, caps=False)   # its inside wall
    s.add("paf-in", "body", "#2A2C30", (Vv, F[:, ::-1]))
    s.ring("clamp-ring", yp0 + 0.305, 0.4726, 0.03, ALU, lift=0.012, seg=64)
    for k, a in enumerate(ang_ring(10, 9)):     # the clamp band's retainers (PPG fig. 5-7: ten)
        n = polar(1, a)
        s.add("retainer", "body", "#D9C27A", box(polar(0.47 + 0.025, a, yp0 + 0.27), (0.06, 0.05, 0.05),
                                                 lib.np.column_stack([V(-n[2], 0, n[0]), V(0, 1, 0), n])))
    # boxes on the fitting: NCS electronics, gyro, battery, sequencer, under white blankets or gold foil (photographs; places OURS)
    for k, (a, col) in enumerate(((30, "#E6E7E8"), (100, "#E6E7E8"), (170, GOLD), (250, "#E6E7E8"), (320, "#D9C27A"))):
        c = polar(0.53, a, yp0 + 0.16)
        n = polar(1, a)
        s.add("paf-box", "body" if col != GOLD else "foil", col,
              box(c + n * 0.06, (0.16, 0.14, 0.1), lib.np.column_stack([V(-n[2], 0, n[0]), V(0, 1, 0), n])))
    s.bottle("ncs-tank", polar(0.66, 210, yp0 + 0.12), 0.09, "#D3D6D9")
    s.struts("ncs-arm", [polar(0.6, 140, yp0 + 0.1)], [polar(0.86, 140, yp0 + 0.05)], ALU, r=0.018)
    s.add("ncs-thruster", "body", BLACK, frustum(polar(0.86, 140, yp0 + 0.05), polar(0.86, 140, yp0 - 0.04), 0.02, 0.035, 8, caps=True))
    for a in (60, 240):                         # the yo-weights in their brackets on the case
        s.add("yo-weight", "body", ALU, lib.sphere(polar(R + 0.05, a, yf - 0.08), 0.05, 6, 12, 180.0))
        s.pad("yo-bracket", yf - 0.08, a, R, (0.08, 0.1, 0.03), "#55595F")
    return s


# ============================================================================================ Delta-P second stage
def delta_p():
    """The Delta-P second stage of the Delta 2000 and 3000 series, McDonnell Douglas' 'SSPU' with TRW's TR-201 engine (catalogue
    DELTA 1 R/B and DELTA 1 R/B(1), the numbers GCAT names 'Delta SSPU DSV-3P-4' or '-4B', bus 'Delta/TR-201'). 5.94 m long
    (19.5 ft, the 'Delta 3914 vehicle elements' figure of NASA's Anik-B press kit, NTRS 19790003953; Wikipedia 'Delta-P'); the
    tanks about 1.4 m across (139.7 cm in the Delta 3910 table of NASA's WESTAR-V press kit, NTRS 19820017403; GCAT 1.4 m; NASA's
    1973 'Delta launch vehicle model 2914 series', NTRS 19730022101, says 'approximately 1.52 m'), with the 2.44 m adapter ring
    ('miniskirt') that carries the stage in the interstage and the fairing, cylindrical tanks with a common bulkhead, the Delta
    Inertial Guidance System over the tanks on a support cone, nitrogen cold-gas jets for attitude, two helium retro nozzles, and
    the third stage's spin table on top, which stays with this stage (NASA 1973; NATO 3-A press kit, NTRS 19760012115). The
    TR-201: 51 in from gimbal to tip and 34 in across without its columbium extension, 16:1, 43:1 with it (Wikipedia 'TR-201').
    No photograph of the stage outside its interstage was found: NASA's 'GOES-A encapsulation' (KSC-75P-0500, public domain,
    looked at) shows the white spin table and the strut cone under it. OURS: the finish (bare aluminium tanks, a dark guidance
    section, the white spin table), the extension's length (0.45 m) and exit (1.38 m, from 43:1 against the 34 in bell at
    16:1), the split of the length between engine, tanks and guidance section, the boxes and jets."""
    s = Stage("delta-p-stage")
    R = 0.70
    yt = 1.75                                    # the TR-201's throat plane (its gimbal 1.3 m above the fixed bell's tip)
    s.engine_head("tr201", yt, 0.15, 0.32, "#6F747B", line_col="#B5BAC1")
    s.bell_ext("tr201-bell", yt, 0.1, 0.69, yt, 1.3, "#7D838A", "#4C4F54", seg=48, n=18, p=1.7, ribs_fixed=4, ribs_ext=2,
               joint_col="#5A5F66")
    s.cone("aft-skirt", 2.05, 2.45, 0.5, R, "#9AA0A8", seg=56)
    s.dome("aft-dome", 2.6, R - 0.01, 0.35, "#A9AEB5", up=False, seg=56, n=8, cap_r=0.22)
    s.struts("engine-frame", [polar(0.2, a, yt + 0.3) for a in ang_ring(4)], [polar(0.62, a + 45, 2.45) for a in ang_ring(4)], "#8E949B", r=0.03)
    s.barrel("tanks", 2.45, 4.75, R, "#C3C7CC", seg=64, welds=2, weld_col="#A3A8AE", panels=2, tint=0.015)
    s.pad("raceway", 3.6, 120, R, (0.12, 2.0, 0.05), "#9AA0A8")
    for a in (45, 225):                          # the two helium retro nozzles, pointing forward (NASA 1973)
        s.add("retro", "body", BLACK, frustum(polar(R + 0.04, a, 4.5), polar(R + 0.04, a, 4.62), 0.025, 0.04, 8, caps=True))
        s.pad("retro-mount", 4.5, a, R, (0.1, 0.1, 0.04), "#55595F")
    s.ring("fwd-ring", 4.75, R, 0.05, "#8A9098", lift=0.012, seg=64)
    s.barrel("guidance", 4.75, 5.25, R, "#3C4047", seg=64)
    for k, a in enumerate(ang_ring(6, 10)):
        s.pad("digs-%d" % k, 5.0, a, R, (0.3, 0.26, 0.06), "#8A9098" if k % 2 else "#B9A06A")
    for a in (0, 90, 180, 270):                  # nitrogen jet clusters (eight nozzles in four pairs)
        s.thruster_pod("n2", 4.9, a + 45, R, "#55595F", BLACK, n=2, size=(0.14, 0.09, 0.07), spread=0.05)
    s.cone("support-cone", 5.25, 5.45, R, 1.18, "#A9AEB5", seg=72)
    s.barrel("miniskirt", 5.45, 5.6, 1.22, "#D9DBDD", seg=96)
    inner(s, "miniskirt-in", 5.45, 5.6, 1.22, "#8E949B", seg=96)
    s.plate_disc("miniskirt-top", 5.6, 1.22, "#B9BDC2", seg=96, r_in=0.5)
    s.plate_disc("miniskirt-bottom", 5.45, 1.22, "#7D838A", up=False, seg=96, r_in=1.16)
    for k, a in enumerate(ang_ring(2, 20)):      # umbilical and antenna blocks on the ring
        s.pad("ring-box-%d" % k, 5.53, a, 1.22, (0.2, 0.1, 0.06), "#55595F")
    # the spin table: a white drum with its spin rockets, on top
    s.barrel("spin-table", 5.6, 5.94, 0.5, "#E9EAEB", seg=48)
    s.plate_disc("spin-table-top", 5.94, 0.5, "#C9CCCF", seg=48, r_in=0.2)
    s.plate_disc("spin-table-hub", 5.92, 0.2, "#5A5F66", seg=32)
    for a in ang_ring(8, 22.5):                  # eight spin rockets (NATO 3-A press kit)
        s.add("spin-rocket", "body", "#9AA0A8", frustum(polar(0.53, a, 5.66), polar(0.53, a, 5.9), 0.035, 0.035, 10, caps=True))
    return s


# ============================================================================================ small solid third stages
def solid_motor(name, L, D, case_len, exit_r, cols, fwd_boss=True, collar=None, studs=True):
    """A slim filament-wound motor: hemispherical domes, a cylinder, a straight 18-degree exit cone, the overall length L."""
    s = Stage(name)
    R = D / 2
    cone_len = L - case_len
    yt = cone_len + 0.06                          # the cone's root sits 6 cm inside the aft dome
    cone_nozzle(s, "exit-cone", yt, 0.06, exit_r, yt, cols["cone"], "#2A2522", seg=36)
    s.ring("cone-lip", 0.045, exit_r * 0.97, 0.03, cols["lip"], lift=0.008, seg=36)
    h = R * 0.92
    ya, yf, ytop = case(s, "case", cone_len, R, h, case_len - 2 * h, h, cols["case"], seg=48, aft_cap=0.08)
    if collar:
        s.cone("aft-collar", cone_len - 0.02, cone_len + 0.07, 0.085, 0.16, collar, seg=36)
    if studs:
        for y in (ya, yf):
            s.ring("doubler", y, R, 0.04, cols["band"], lift=0.010, seg=48)
    if fwd_boss:
        s.add("fwd-boss", "body", ALU, frustum((0, ytop - 0.03, 0), (0, ytop + 0.0, 0), 0.07, 0.06, 20, caps=True))
    return s


def altair():
    """The Altair third stage of the Thor-Delta and Delta A to E (catalogue DELTA 1 R/B and DELTA 1 R/B(2), the numbers GCAT names
    'Altair X-248-A5' or 'Altair 2 X-258'), 1960-1967: the Hercules Altair 2 X-258, 59.25 in (1.505 m) long, its case 18.04 in
    (0.458 m) across and 42.82 in (1.088 m) long, a Spiralloy glass-fibre case with hemispherical wound domes, a straight exit
    cone with an 18 degree half-angle 16.28 in (0.414 m) across (NASA 'Scout motor performance analysis and prediction study',
    NTRS 19660003758; NTRS 19650013559: X258-B1 58.4 in by 18.05 in). The older X-248 of the first five numbers is the same
    form within 3 cm (60 in by 17 in: Smithsonian NASM A19680576000), so both wear this file. Its spin table stayed on the
    second stage (NASA, NTRS 19630013243). Finish from the Smithsonian's photograph of an X-248 (Commons 'Altair X248-A2 rocket
    stage.jpg', public domain, looked at): an olive-yellow translucent glass-fibre case, a brass-coloured collar and an aluminium
    ring at the aft end, a brown tape-wound phenolic exit cone. OURS: the domes' height, the collar and the bands' sizes."""
    return solid_motor("altair-x258", 1.505, 0.458, 1.088, 0.207,
                       {"cone": "#7A4A2A", "lip": "#B9BDC2", "case": "#9C9A55", "band": "#B49A5E"}, collar="#B49A5E")


def fw4d():
    """The FW-4D third stage of the Delta E and later Thor-Deltas (catalogue DELTA 1 R/B, DELTA 1 R/B(2) and THOR DELTA 1 R/B, the
    numbers GCAT names 'FW4D'), 1966-1971: United Technology Center's FW-4D, 58.4 in (1.483 m) long overall, 19.6 in (0.498 m)
    across, a glass-fibre case, an expansion ratio of about 50 (NASA, Dembrow, 'Flight performance of FW-4D solid-propellant
    rocket motor on Delta 50', NTRS 19690011514). No photograph of an FW-4 was found under a licence that allows looking it up
    here; the form is the case section of that report. OURS: the case's length (1.06 m), the exit cone's exit (0.36 m across),
    the domes and the whole finish (a pale glass-fibre case, a dark exit cone)."""
    return solid_motor("fw4d", 1.483, 0.498, 1.06, 0.18,
                       {"cone": "#3A3734", "lip": "#9AA0A8", "case": "#C9C3A6", "band": "#8E949B"}, collar=None)


def star37e():
    """The Star 37E (Thiokol TE-M-364-4) third stage of the Delta 2914, 3914 and 3920 (catalogue DELTA 1 R/B(2) and R/B(3), the
    numbers GCAT names 'Star 37E'): 36.8 in (0.935 m) across (Northrop Grumman Propulsion Products Catalog, history table), 1.47 m
    long (NASA's RCA-F press kit table, NTRS 19830012718; NATO 3-A kit: 1.4 m; GCAT 1.7 m), the TE-364-3's case with a 14 in
    cylinder added between its two hemispheres (NASA, NTRS 19730022101). Finish from the US Air Force museum's photograph of a
    TE-M-364-4 (Commons 'TE-M-364 Rocket Engine USAF.jpg', public domain, looked at): a bare satin-grey titanium case, two
    bright flange bands round the cylinder, a dark exit cone with a pale attach ring. OURS: the exit cone (0.53 m across, 0.30 m
    of it below the case) and the forward boss."""
    s = Stage("star37e")
    R = 0.4675
    cyl = 0.356
    yc = 0.30                                    # the aft dome's pole
    yt = yc + 0.12
    cone_nozzle(s, "exit-cone", yt, 0.07, 0.265, yt, "#2C2B2E", "#1A1A1C", seg=40)
    s.ring("cone-ring", yc + 0.02, 0.15, 0.04, "#C9CCCF", lift=0.012, seg=32)
    ya, yf, ytop = case(s, "case", yc, R, R * 0.88, cyl, 1.47 - yc - R * 0.88 - cyl, "#8E8C88", seg=56, aft_cap=0.13)
    s.ring("flange-aft", ya, R, 0.035, "#C9CCCF", lift=0.012, seg=56)
    s.ring("flange-fwd", yf, R, 0.035, "#C9CCCF", lift=0.012, seg=56)
    for k, a in enumerate(ang_ring(16, 0)):      # the bolt heads round the upper flange
        s.add("bolt", "body", "#6F747B", frustum(polar(R + 0.004, a, yf), polar(R + 0.03, a, yf), 0.008, 0.008, 6, caps=True))
    s.add("fwd-boss", "body", "#9AA0A8", frustum((0, ytop - 0.03, 0), (0, ytop + 0.02, 0), 0.08, 0.07, 20, caps=True))
    s.pad("raceway", (ya + yf) / 2, 150, R, (0.05, 0.3, 0.025), "#55595F")
    return s


# ============================================================================================ Long March 12 second stage
def cz12_2():
    """Long March 12 second stage (catalogue CZ-12 R/B; not CZ-12B, a different rocket): 3.8 m across, the first stage's width
    with no step (Xinhua, 1 Dec 2024; Wikipedia 'Long March 12'), two kerosene engines of 180 kN each (The Paper; Wikipedia and
    GCAT name them YF-115), the YF-115 2.325 m long and 0.946 m across (Wikipedia 'YF-115'). The stage's length is not
    published: OURS, 10.0 m, GCAT's figure (which it marks uncertain), matching the CZ-12 render read against its 3.8 m. Finish
    from the CZ-12 render (Commons 'CZ-12 rendering.jpg', CC BY-SA 4.0, looked at) and the launch photograph of its second flight
    (Commons '长征十二号运载火箭（遥二）点火起飞.jpg', CC BY-SA 3.0, China News Service, looked at): a white stage with a dark
    blue band at the separation plane, small grey ports and a cable tunnel. OURS: the aft skirt, thrust frame, tanks' split,
    equipment bay, boxes, attitude pods and the adapter."""
    s = Stage("cz12-stage2")
    R = 1.9
    yt = 1.75
    for sx in (-1, 1):
        x = sx * 0.7
        s.engine_head("yf115", yt, 0.2, 0.5, "#6F747B", x=x, line_col="#B5BAC1")
        s.bell("yf115-bell", yt, 0.09, 0.473, yt, "#8C9299", x=x, seg=40, n=16, p=1.7, ribs=8, tilt=(0, sx * 2.0), inner_col="#3A3D43")
    s.struts("thrust-frame", [V(sx * 0.7, yt + 0.4, 0) for sx in (-1, 1) for _ in range(3)],
             [polar(1.65, a, 2.65) for a in (150, 210, 180, 330, 30, 0)], "#8E949B", r=0.05)
    s.barrel("aft-skirt", 2.0, 2.75, R, "#ECEDEE", seg=80, stringers=28, stringer_col="#D3D6D9")
    inner(s, "aft-skirt-in", 2.0, 2.75, R, "#8E949B", seg=80)
    s.barrel("sep-band", 2.0, 2.18, R + 0.006, "#1F2D5C", seg=80)
    s.dome("lox-aft-dome", 2.75, R - 0.02, 0.75, "#CFD2D5", up=False, seg=72, n=8, cap_r=0.35)
    s.barrel("tanks", 2.75, 8.9, R, "#F0F1F1", seg=80, welds=2, weld_col="#D5D8DB", panels=3, tint=0.01)
    s.pad("cable-tunnel", 5.8, 300, R, (0.22, 6.0, 0.12), "#DADDDF")
    for k in range(10):                          # the ladder pattern of the tunnel's covers
        s.pad("tunnel-cover", 3.1 + 0.55 * k, 300, R + 0.11, (0.18, 0.08, 0.02), "#B9BDC2")
    for k, (y, a) in enumerate(((3.4, 60), (5.2, 120), (7.4, 200), (4.4, 250))):
        s.pad("port-%d" % k, y, a, R, (0.22, 0.22, 0.04), "#8E949B")
    s.barrel("veb", 8.9, 9.5, R, "#E9EAEB", seg=80)
    for k, a in enumerate(ang_ring(8, 25)):
        s.pad("veb-box-%d" % k, 9.2, a, R, (0.48, 0.28, 0.06), "#B9BDC2")
    s.barrel("top-band", 9.5, 9.66, R, "#1F2D5C", seg=80)
    s.plate_disc("veb-deck", 9.66, R, "#9AA0A8", seg=80, r_in=0.8)
    s.cone("adapter", 9.66, 10.0, 1.0, 0.65, "#3A3D43", seg=56)
    s.ring("adapter-ring", 10.0, 0.65, 0.05, "#A9AEB5", lift=0.015, seg=48)
    s.plate_disc("adapter-plate", 10.0, 0.65, "#2E3034", seg=48)
    for a in (0, 90, 180, 270):
        s.thruster_pod("acs", 2.45, a + 45, R, "#43474D", BLACK, n=3, size=(0.3, 0.18, 0.12))
    return s


BUILDERS = {"star48b": star48b, "delta_p": delta_p, "altair": altair, "fw4d": fw4d, "star37e": star37e, "cz12_2": cz12_2}

if __name__ == "__main__":
    names = sys.argv[1:] or list(BUILDERS)
    for name in names:
        st = BUILDERS[name]()
        d = os.path.join(OUT, name)
        js, png, tris, ncol, length = st.export(d)
        print(name, tris, "tris", ncol, "colours", "%.2f m" % length, js, flush=True)
