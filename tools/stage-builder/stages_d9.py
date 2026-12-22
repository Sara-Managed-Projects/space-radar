"""Collection D9 (22 Dec 2026, models/layers-15): the kick and apogee motors that wore the D7 size-class forms (kick-small-form,
kick-large-form), and three rocket bodies that wore a near relative's file, on files of their own.

  python3 stages_d9.py <key> [<key> ...]     builds out/<key>/<id>.json  (then write-glb.mjs, as stages.py)

BUILT FROM PUBLISHED DIMENSIONS (kind built-from-dimensions):
  - four Star motors at the sizes of Northrop Grumman's Propulsion Products Catalog (2023 edition, the data sheets of the Star 24,
    26B, 27, 63D and 63F: motor diameter, motor length, nozzle exit diameter, case material), their look from the same catalogue's
    product photographs (looked at only): the Star 24, 26B and 27 apogee and upper-stage motors, and the Star 63D of the PAM-D2 and
    the Star 63F;
  - the first Long March 3's third stage (H-8, one four-chamber YF-73), 2.25 m across, which wore the Long March 3A/3B/3C H-18's
    3.0 m file;
  - the H-II second stage (one LE-5A, 4.0 m across and 11 m long), which wore the shorter H-IIA second stage's file;
  - the Long March 2F second stage (15.52 m long, 3.35 m across), which wore the 7.757 m Long March 2C second stage's file.

Which stage each catalogue number is was read from J. McDowell's GCAT (satcat.tsv of 2026-12-20, CC BY 4.0: Name, PLName, Bus, Motor,
Length, Diameter); data/familyroutes.js STAGES says it row by row. Same conventions as stages_d3.py to stages_d8.py: +Y is the stage's
axis, the nozzle's exit at y = 0, metres; flanges and bands stand clear of the skin they ring, open skirts have inside walls, so that
no two surfaces of different colours lie in one plane (tools/stage-builder/coplanar.py). No mirror pass: every part is placed by its
own call.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from stagelib import Stage  # noqa: E402
from lib import V, box, frustum, rod  # noqa: E402
import lib  # noqa: E402
from stages import ang_ring, polar, BLACK, cz2_second, STEEL_D  # noqa: E402
from stages_d3 import inner  # noqa: E402
from stages_d6 import dome_c, frame_at  # noqa: E402

OUT = os.path.join(HERE, "..", "out")
IN = 0.0254
TI = "#A3A5A8"          # the Star motors' bare titanium case: a satin mid grey in the catalogue's photographs
TI_DK = "#7E8185"
ALU = "#C9CCCF"


def bolt_ring(s, label, y, r, n, col, size=0.018):
    """A circle of bolt heads standing on a flange's face, each a little box."""
    for a in ang_ring(n, 360.0 / n / 2):
        s.add(label, "body", col, box(polar(r, a, y), (size, size * 0.8, size), frame_at(a)))


def nozzle_cone(s, label, y_top, r_top, r_exit, length, col, inner_col="#1E1E20", seg=48, p=1.4, ribs=0):
    """A solid motor's exit cone hanging from y_top down to the exit at y_top - length."""
    s.bell(label, y_top, r_top, r_exit, length, col, seg=seg, n=12, p=p, inner_col=inner_col, ribs=ribs)


# ============================================================================================ Star 24
def star24():
    """The Star 24 (TE-M-604, Thiokol; catalogue NTS 1 AKM and LAGEOS 1 AKM, the numbers GCAT names 'Star 24'): 24.5 in (0.622 m)
    across and 40.5 in (1.029 m) long, the nozzle's exit 14.88 in (0.378 m) across, a titanium case (Northrop Grumman Propulsion
    Products Catalog, the STAR 24 sheet). Its look from the catalogue's photograph of the motor (looked at): a near-spherical bare
    titanium case, a bolted girth flange round its middle, a harness looping from the flange round the forward end to the igniter's
    two leads, a bolted ring where the long bright-metal exit cone meets the aft pole. OURS: the case drawn as a sphere 0.622 m across,
    the cone's throat end (0.08 m) and its length below the case, the harness's path."""
    s = Stage("star24")
    R = 24.5 * IN / 2
    L = 40.5 * IN
    rc = L - R                                    # the sphere's centre: its forward pole at the motor's length
    s.sphere("case", V(0, rc, 0), R, TI, seg=56, nlat=28)
    s.ring("girth-flange", rc + 0.02, R, 0.03, TI_DK, lift=0.012, seg=56)
    bolt_ring(s, "girth-bolts", rc + 0.02, R + 0.016, 28, "#6F7276", size=0.014)
    y_attach = rc - R * 0.88                      # where the exit cone meets the aft pole
    r_attach = (R * R - (rc - y_attach) ** 2) ** 0.5
    s.ring("nozzle-flange", y_attach, r_attach * 0.98, 0.03, TI_DK, lift=0.01, seg=40)
    nozzle_cone(s, "exit-cone", y_attach - 0.01, 0.085, 14.88 * IN / 2, y_attach - 0.01, "#C3C6CA", seg=48, p=1.25)
    # the harness: from the flange over the forward end to the igniter's leads on the pole
    import math
    path = [polar((R + 0.02) * math.sin(math.radians(t)), 300 - (85 - t) * 0.3, rc + (R + 0.02) * math.cos(math.radians(t))) for t in (85, 65, 45, 25)]
    path.append(polar(0.07, 300, L - 0.005))
    s.pipe("harness", path, 0.008, "#8E9194")
    s.add("igniter-boss", "body", "#7E8185", frustum(V(0, L - 0.02, 0), V(0, L + 0.015, 0), 0.06, 0.05, 20, caps=True))
    for x in (-0.025, 0.025):
        s.add("igniter-lead", "body", "#B9BCC0", rod(V(x, L + 0.015, 0), V(x, L + 0.035, 0.015), 0.008, 8))
    return s


# ============================================================================================ Star 26B
def star26b():
    """The Star 26B (TE-M-442-1, Thiokol), the Burner IIA's second stage (catalogue THOR BURNER 2 R/B and THOR BURNER 2A R/B, the numbers
    GCAT names 'Burner IIA No. n' with motor 'Star 26B S/N 00n'): 26.1 in (0.663 m) across and 33.1 in (0.841 m) long, the nozzle's exit
    12.5 in (0.318 m) across (Northrop Grumman Propulsion Products Catalog, the STAR 26 sheets). Its look from the catalogue's photograph of
    the Star 26 (looked at): a spherical bare-metal case with a faint girth weld, a wide thin mounting flange round it a little aft of the
    middle, a bolted ring at the aft pole, a short stubby exit cone with a valve body and a small fitting on its side. OURS: the case drawn
    as a sphere 0.663 m across, the flange's width and place, the cone's throat end and the fittings' sizes; the Burner IIA's structure
    round the motor is not published here and is not drawn (the card says so)."""
    s = Stage("star26b")
    R = 26.1 * IN / 2
    L = 33.1 * IN
    rc = L - R
    s.sphere("case", V(0, rc, 0), R, "#B5B8BC", seg=56, nlat=28)
    s.ring("girth-weld", rc + 0.06, R, 0.012, "#9EA1A5", lift=0.004, seg=56)
    yf = rc - 0.1                                  # the mounting flange, aft of the middle
    rf = (R * R - 0.1 ** 2) ** 0.5
    s.ring("mount-flange", yf, rf, 0.012, "#C9CCCF", lift=0.05, seg=64)
    y_attach = rc - R * 0.8
    r_attach = (R * R - (rc - y_attach) ** 2) ** 0.5
    s.ring("aft-ring", y_attach + 0.02, r_attach, 0.04, "#8E9194", lift=0.012, seg=48)
    bolt_ring(s, "aft-bolts", y_attach + 0.02, r_attach + 0.03, 20, "#6F7276", size=0.016)
    nozzle_cone(s, "exit-cone", y_attach, 0.1, 12.5 * IN / 2, y_attach, "#BFC2C6", seg=48, p=1.1)
    s.add("valve-body", "body", "#8E9194", rod(polar(0.15, 20, y_attach - 0.05), polar(0.2, 20, y_attach + 0.02), 0.03, 10))
    s.add("fitting", "body", "#6F7276", rod(polar(0.13, 200, y_attach - 0.06), polar(0.17, 200, y_attach - 0.06), 0.015, 8))
    s.add("fwd-boss", "body", "#8E9194", frustum(V(0, L - 0.015, 0), V(0, L + 0.01, 0), 0.07, 0.06, 20, caps=True))
    return s


# ============================================================================================ Star 27
def star27():
    """The Star 27 (TE-M-616, Thiokol), the apogee motor of GOES 4 to 7, Himawari 1 to 5 and NTS 2 (catalogue GOES n AKM, HIMAWARI-n AKM,
    NTS 2 AKM, the numbers GCAT names 'Star 27'): 27.3 in (0.693 m) across and 48.7 in (1.237 m) long, the nozzle's exit 19.1 in
    (0.485 m) across, a titanium case (Northrop Grumman Propulsion Products Catalog, the STAR 27 sheet). Its look from the catalogue's
    photograph of the motor (looked at): a bare titanium case, a rounded forward dome on a short cylinder, a thin girth flange where the
    cylinder meets the aft dome, the aft dome closing to a bolted ring, and a long dark exit cone; the igniter's two leads on the forward
    pole. Proportions read off that photograph: the forward dome 0.16 m, the cylinder 0.40 m, the aft dome 0.19 m, the cone 0.49 m.
    OURS: those proportions (read, not published) and the throat's size."""
    s = Stage("star27")
    R = 27.3 * IN / 2
    L = 48.7 * IN
    yn = 0.486                                     # the cone's top: the aft dome's pole ring
    ya = yn + 0.19                                 # the aft dome's equator, the girth flange
    yf = ya + 0.40
    s.dome("aft-dome", ya, R, ya - yn + 0.01, TI, up=False, seg=56, n=10, cap_r=0.15)
    s.barrel("case", ya, yf, R, TI, seg=56)
    s.dome("fwd-dome", yf, R, L - yf, TI, up=True, seg=56, n=12)
    s.ring("girth-flange", ya + 0.012, R, 0.016, "#C9CCCF", lift=0.022, seg=64)
    s.ring("aft-ring", yn + 0.012, 0.15, 0.03, "#8E9194", lift=0.012, seg=40)
    bolt_ring(s, "aft-bolts", yn + 0.012, 0.172, 18, "#6F7276", size=0.014)
    nozzle_cone(s, "exit-cone", yn, 0.12, 19.1 * IN / 2, yn, "#4A4B4E", inner_col="#232325", seg=48, p=1.6)
    for x in (-0.02, 0.02):
        s.add("igniter-lead", "body", "#B9BCC0", rod(V(x, L - 0.01, 0.02), V(x, L + 0.04, 0.04), 0.008, 8))
    return s


# ============================================================================================ Star 63D and 63F
def star63(name, L, re, nozzle_len, paf):
    """The Star 63 case as the catalogue's photographs show it (looked at): a short Kevlar-epoxy cylinder 63 in (1.60 m) across wrapped in
    crinkled silver insulation, white attach rings with bolt holes at both ends of the cylinder, the dark forward dome showing ahead of the
    forward ring, the aft dome under the same silver wrap, and a light exit cone. The ends of the cylinder sit at the catalogue photograph's
    proportions (forward dome 0.12 m, cylinder 0.70 m, aft dome 0.32 m); OURS: those proportions and the throat's size."""
    s = Stage(name)
    R = 0.8001
    yt = nozzle_len                                # the cone's top
    ya = yt + 0.32                                 # the aft dome's equator, the aft ring
    yf = ya + 0.70
    nozzle_cone(s, "exit-cone", yt + 0.02, 0.2, re, yt + 0.02, "#D6D2C6", inner_col="#2A2A2C", seg=56, p=1.3, ribs=0)
    s.ring("nozzle-ring", yt + 0.04, 0.2, 0.04, "#9EA1A5", lift=0.012, seg=40)
    s.dome("aft-dome", ya, R - 0.01, ya - yt, "#C8CBCF", up=False, seg=72, n=10, cap_r=0.2, role="foil")
    s.barrel("case", ya, yf, R, "#D4D7DA", seg=72, role="foil", welds=5, weld_col="#B9BCC0", weld_w=0.02, weld_lift=0.006)
    for y in (ya, yf):
        s.ring("attach-ring", y, R, 0.09, "#E6E3DA", lift=0.03, seg=72)
        for k, a in enumerate(ang_ring(36, 5)):
            s.add("bolt-hole", "body", "#8E8B83", box(polar(R + 0.032, a, y), (0.018, 0.018, 0.012), frame_at(a)))
    dome_c(s, "fwd-dome", yf, R - 0.03, 0.12 if not paf else 0.1, "#2E2F31", up=True, seg=72, n=8, cap_r=0.25)
    top = L
    if paf:   # the PAM-D2's payload attach fitting on the forward ring (as the PAM-D's 3712A: a short dark cone with boxes; sizes OURS)
        y0 = yf + 0.045
        s.cone("paf", y0, top - 0.02, R - 0.04, 0.6, "#3A3C40", seg=72)
        Vv, F = frustum((0, y0, 0), (0, top - 0.02, 0), R - 0.05, 0.59, 72, caps=False)
        s.add("paf-in", "body", "#2A2C30", (Vv, F[:, ::-1]))
        s.ring("clamp-ring", top - 0.02, 0.6, 0.03, ALU, lift=0.012, seg=64)
        for k, (a, col, role) in enumerate(((30, "#E6E7E8", "body"), (120, "#C9A24A", "foil"), (210, "#E6E7E8", "body"), (300, "#D9C27A", "body"))):
            c = polar(0.72, a, y0 + 0.1)
            n = polar(1, a)
            s.add("paf-box", role, col, box(c + n * 0.06, (0.2, 0.12, 0.1), frame_at(a)))
    else:     # the Star 63F's forward boss
        s.add("fwd-boss", "body", "#55585C", frustum(V(0, yf + 0.11, 0), V(0, top, 0), 0.26, 0.22, 32, caps=True))
    return s


def star63d():
    """The Star 63D (TE-M-936, Thiokol) of the PAM-D2 (catalogue SATCOM K1 and K2 R/B [PAM-D2] and SKYNET 4A R/B [PAM-D2], the numbers
    GCAT names 'Star 63D'): 63.0 in (1.600 m) across and 70.0 in (1.778 m) long, the nozzle's exit 21.82 in (0.554 m) across, a Kevlar-epoxy
    case (Northrop Grumman Propulsion Products Catalog, the STAR 63D sheet). The stage in orbit keeps its payload attach fitting: drawn on
    the forward ring, within the motor's 1.778 m. OURS: the cone's length (0.48 m), the fitting's height and boxes."""
    return star63("star63d", 70.0 * IN, 21.82 * IN / 2, 0.48, True)


def star63f():
    """The Star 63F (TE-M-963-2, Thiokol), the perigee motor of Optus B1 and B3 on the Long March 2E (catalogue OPTUS B1 R/B(STAR 63F) and
    OPTUS B3 PKM, the numbers GCAT names 'Star 63F'): 63.1 in (1.603 m) across and 106.7 in (2.710 m) long, the nozzle's exit 39.4 in (1.0 m)
    across, a Kevlar-epoxy case (Northrop Grumman Propulsion Products Catalog, the STAR 63F sheet). The catalogue's photograph shows the
    case as the 63D's, and a short foil-wrapped cone that is not the 1.0 m flight cone: the cone here is drawn at the published exit. OURS:
    the cone's length (1.38 m, what the published length leaves below the case), the forward boss."""
    return star63("star63f", 106.7 * IN, 39.4 * IN / 2, 1.38, False)


# ============================================================================================ Long March 3 third stage (H-8)
def cz3_h8():
    """The first Long March 3's third stage, H-8 (catalogue CZ-3 R/B, the numbers GCAT names 'CZ-3 Yn Stage 3'): 2.25 m across and 10.36 m
    high, one YF-73, liquid hydrogen and oxygen, 1965 kg empty (Wikipedia 'Long March 3', third-stage table; GCAT gives 7.5 m by 2.3 m).
    The YF-73 is four small chambers round one turbopump, each gimballed (Wikipedia 'YF-73'). Finish from the rendering of the Long March 3
    (Commons 'CZ-3 rendering (cropped).jpg', CC BY-SA 4.0, looked at): the narrower white third stage above the second stage, one navy band
    near its top under the fairing. OURS: the chambers' size (0.6 m long, 0.36 m across at the exit) and spacing, the split of the 10.36 m
    (the engine bay 2.1 m, the tanks with their common bulkhead, the equipment bay 0.55 m, the adapter), the boxes and the attitude pods."""
    s = Stage("cz3-h8")
    R = 1.125
    yt = 0.62
    s.engine_head("yf73-pump", yt + 0.22, 0.2, 0.42, "#6F747B", line_col="#B5BAC1", lines=4)
    for k, a in enumerate(ang_ring(4, 45)):
        p = polar(0.42, a, 0.0)
        s.engine_head("yf73-head-%d" % k, yt, 0.1, 0.2, "#5C6168", x=p[0], z=p[2], seg=16, lines=2)
        s.bell("yf73-bell", yt, 0.06, 0.18, 0.6, "#9AA0A8", x=p[0], z=p[2], seg=32, n=12, p=1.7, ribs=4, inner_col="#3F4348")
    s.struts("engine-frame", [polar(0.25, a, yt + 0.5) for a in ang_ring(6)], [polar(R - 0.05, a + 30, 2.05) for a in ang_ring(6)], STEEL_D, r=0.035)
    s.barrel("aft-skirt", 1.0, 2.1, R, "#E6E8EA", seg=72, stringers=24, stringer_col="#CDD0D3", stringer_h=0.012, stringer_w=0.04)
    inner(s, "aft-skirt-in", 1.0, 2.1, R, "#4A4D52", seg=72)
    s.plate_disc("aft-skirt-rim", 1.0, R, "#9AA0A8", up=False, seg=72, r_in=R - 0.05)
    dome_c(s, "lox-aft-dome", 2.1, R - 0.02, 0.5, "#D5D7D9", up=False, seg=72, n=8, cap_r=0.3)
    for a in (45, 225):
        s.thruster_pod("acs", 1.7, a, R, "#43474D", BLACK, n=3, size=(0.26, 0.16, 0.12))
    s.ring("aft-ring", 2.1, R, 0.06, "#C9CCCF", lift=0.015, seg=72)
    s.barrel("lox-tank", 2.13, 3.6, R, "#EDEEEF", seg=72, welds=1, weld_col="#CDD0D3")
    s.ring("bulkhead-ring", 3.62, R, 0.05, "#C9CCCF", lift=0.012, seg=72)
    s.barrel("lh2-tank", 3.65, 9.05, R, "#F0F1F1", seg=72, welds=3, weld_col="#D2D5D8", panels=4, tint=0.012)
    s.pad("cable-tunnel", 5.6, 200, R, (0.2, 6.6, 0.1), "#D7DADC")
    s.barrel("band", 8.55, 8.75, R + 0.004, "#1F2D5C", seg=72)
    s.barrel("veb", 9.07, 9.6, R, "#C3C7CB", seg=72)
    s.ring("veb-ring", 9.06, R, 0.03, "#8E9399", lift=0.01, seg=72)
    for k, a in enumerate(ang_ring(8, 20)):
        s.pad("veb-box-%d" % k, 9.33, a, R, (0.34, 0.24, 0.05), "#9DA2A8")
    s.cone("adapter", 9.6, 10.31, R, 0.6, "#D3D6D9", seg=64)
    s.ring("adapter-ring", 10.31, 0.6, 0.05, "#5C6168", lift=0.02, seg=48)
    s.plate_disc("adapter-plate", 10.335, 0.6, "#3A3D43", seg=48)
    return s


# ============================================================================================ H-II second stage
def h2_stage2():
    """The H-II second stage (catalogue H-2 R/B and H-2 R/B(2), the numbers GCAT names 'H-II-nF Stage 2'): 4.0 m across and 11 m long,
    one LE-5A, liquid hydrogen and oxygen (Japanese Wikipedia 'H-IIロケット', the table of main data; GCAT 11.0 m by 4.0 m). Finish from the
    full-size H-II at the Tsukuba Space Center (Commons 'HII Tsukuba museum.jpg', CC BY-SA 4.0, looked at): the second stage's pale green
    ribbed skin between the yellow interstage below (which stays on the first stage) and a yellow ring under the fairing. OURS: the LE-5A's
    nozzle (drawn at the LE-5B's size, 2.45 m from throat to exit, 1.6 m across), the dark open aft skirt with its RCS pods (the H-IIA's),
    the domes, the split of the length, the vent and the cable ducts."""
    s = Stage("h2-stage2")
    R = 2.0
    yt = 2.45
    s.engine_head("le5a", yt, 0.45, 0.42, "#7C8189", line_col="#B5BAC1")
    s.bell_ext("le5a-bell", yt, 0.17, 0.80, 2.45, 0.95, "#BDB5A8", "#202226", seg=56, n=26, p=1.8, ribs_fixed=7, ribs_ext=0, joint_col="#6C7077")
    for a in (70, 250):
        s.add("actuator", "body", "#A9AEB5", rod(polar(0.62, a, 3.0), polar(0.30, a, 2.55), 0.04, 8))
    s.barrel("aft-skirt", 2.9, 4.3, R, "#34363B", seg=72, welds=1, weld_col="#4B4E55")
    inner(s, "aft-skirt-in", 2.9, 4.3, R, "#26282C", seg=72)
    s.plate_disc("aft-skirt-rim", 2.9, R, "#9A9FA7", up=False, seg=72, r_in=R - 0.06)
    dome_c(s, "lox-aft-dome", 4.3, R - 0.03, 1.2, "#B9A47F", up=False, seg=72, n=10, cap_r=0.45)
    for a in (35, 125, 215, 305):
        s.thruster_pod("rcs", 3.4, a, R, "#3C3F45", "#15161A", n=2, size=(0.4, 0.25, 0.15))
    s.ring("aft-flange", 4.3, R, 0.1, "#9A9FA7", lift=0.03, seg=72)
    s.barrel("tank", 4.36, 10.1, R, "#D3DCCB", seg=96, stringers=72, stringer_col="#C2CCBA", stringer_h=0.02, stringer_w=0.05,
             welds=2, weld_col="#B7C1AF", weld_lift=0.025)
    s.pad("cable-duct", 7.2, 160, R + 0.02, (0.22, 5.2, 0.08), "#C9D1C2")
    s.pad("cable-duct-2", 7.2, 330, R + 0.02, (0.16, 5.2, 0.07), "#BFC8B8")
    s.ring("fwd-flange", 10.12, R, 0.1, "#A7ACB3", lift=0.035, seg=72)
    s.barrel("fwd-ring", 10.18, 11.0, R, "#E0A63A", seg=72)
    inner(s, "fwd-ring-in", 10.18, 11.0, R, "#3A3C40", seg=72)
    dome_c(s, "lh2-fwd-dome", 10.15, R - 0.04, 0.75, "#CBB48A", up=True, seg=72, n=10, cap_r=0.4)
    s.plate_disc("fwd-rim", 11.0, R, "#9A9FA7", seg=72, r_in=R - 0.08)
    s.pipe("vent-pipe", [polar(0.4, 0, 10.92), polar(1.2, 0, 10.75), polar(1.85, 0, 10.45)], 0.04, "#B9BEC5")
    return s


# ============================================================================================ Long March 2F second stage
def cz2f_stage2():
    """The Long March 2F second stage (catalogue CZ-2F R/B, the numbers GCAT names 'CZ-2F Tn Stage 2'): 15.52 m high, 5500 kg empty, one
    YF-24B, the YF-22 main engine with four YF-23 verniers (Wikipedia 'Long March 2F'; GCAT 15.5 m by 3.3 m), 3.35 m across, the vehicle's
    width. The same plan as the Long March 2C and 2D second stages (stages.py cz2_second, collection D2), at its own length; finish from the
    rendering of the Long March 2F (Commons 'CZ-2F rendering.jpg', CC BY-SA 4.0, looked at): the white stage with two red dashed lines
    down its sides. Lettering and flags are not drawn. OURS: as cz2_second's (the bells, the split of the length), the dashes' pitch."""
    s = cz2_second(15.52, "cz2f-stage2")
    R = 1.675
    for a in (90, 270):                            # the red dashed lines, a dash every 0.5 m down both sides
        for k in range(18):
            y = 4.2 + 0.55 * k
            s.pad("red-dash", y, a + (6 if k % 2 else -6), R, (0.12, 0.3, 0.02), "#B8323A")
    return s


BUILDERS = {
    "star24": star24, "star26b": star26b, "star27": star27, "star63d": star63d, "star63f": star63f,
    "cz3-h8": cz3_h8, "h2-stage2": h2_stage2, "cz2f-stage2": cz2f_stage2,
}

if __name__ == "__main__":
    names = sys.argv[1:] or list(BUILDERS)
    for name in names:
        st = BUILDERS[name]()
        d = os.path.join(OUT, name)
        js, png, tris, ncol, length = st.export(d)
        print(name, tris, "tris", ncol, "colours", "%.2f m" % length, js, flush=True)
