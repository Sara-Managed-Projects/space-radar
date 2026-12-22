"""Collection D3 (21 Dec 2026): the spent stages most numerous in orbit that still wore the generic stage.

  python3 stages_d3.py <id> [<id> ...]     builds out/<id>/<id>.json  (then write-glb.mjs, as stages.py)

Every stage below is built from the published numbers its docstring names, with public photographs looked at (never traced,
copied or projected); the registry row of each lists them. What no source gives is said in the docstring as OURS. Built on the
same Stage calls as stages.py (collection D2), with the same conventions: +Y is the stage's axis, the engine at -Y, metres.
"""
import math
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stagelib import Stage, shade  # noqa: E402
from lib import V, rod, box, frustum, merge  # noqa: E402
import lib  # noqa: E402
from stages import ang_ring, polar, checker, BLACK, GOLD  # noqa: E402

def inner(s, label, y0, y1, r, col, seg=72):
    """The inside wall of an open skirt (lib's frustum faces outward only, so an open end showed the far side's ribs from
    behind): the same cylinder 1 cm in, wound inward."""
    Vv, F = frustum((0, y0, 0), (0, y1, 0), r - 0.01, r - 0.01, seg, caps=False)
    s.add(label, "body", col, (Vv, F[:, ::-1]))


OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out")


# ============================================================================================ Ariane 5 ESC-A
def esca():
    """Ariane 5 ESC-A cryogenic upper stage with its vehicle equipment bay (catalogue ARIANE 5 R/B of the ECA flights).
    ESC-A: 5.4 m across, 4.711 m between its interface rings, 4 540 kg dry (Ariane 5 User's Manual issue 5 rev 2, 2016;
    Wikipedia 'Ariane 5'). The LH2 tank is the 5.4 m body; the LOX tank, derived from Ariane 4's H10, hangs in the hollow of
    the LH2 tank's lower bulkhead on struts, no common bulkhead (ESA Bulletin 123). One HM7B: 2.01 m long, 0.99 m across
    (Wikipedia 'HM7B'). The interstage stays on the main stage, so the HM7B's bell shows below the aft ring in orbit (our reading
    of the manual). The VEB-C rides on top: composite, lower than the 1.56 m generic VEB (ESA 'Ariane 5 ECA'), its height not
    published: OURS at 0.7 m, with its cone to the 2 624 mm interface. Gaseous-hydrogen roll thrusters: two clusters (manual).
    Finish from ESA's photograph of the stage being stacked for Webb (Commons 'Webb's Ariane 5 gains upper stage', CC BY 2.0,
    looked at): a smooth white cylinder with two weld lines and the HM7B's bell just below its lower edge. The VEB-C's dark
    composite and its boxes are OURS (no clear picture of it was found)."""
    s = Stage("ariane5-esca")
    R = 2.7
    y0 = 1.0                        # the lower interface ring
    yt = 1.45                       # HM7B throat
    s.engine_head("hm7b", yt, 0.2, 0.5, "#6F747B", line_col="#B5BAC1")
    s.bell("hm7b-bell", yt, 0.08, 0.495, yt, "#8C9299", seg=40, n=16, p=1.7, ribs=10, inner_col="#3A3D43")
    s.cone("thrust-cone", yt + 0.45, 2.2, 0.35, 1.0, "#9DA3AA", seg=40)
    s.struts("thrust-struts", [polar(0.4, a, yt + 0.5) for a in ang_ring(8)], [polar(1.15, a + 22, 2.35) for a in ang_ring(8)], "#B4B9BF", r=0.035)
    s.sphere("lox-tank", (0, 2.55, 0), 1.3, "#C8CCD0", nlat=12, seg=44, squash=0.62)
    s.foil_patches("lox-blanket", 2.25, 2.85, 1.3, "#D9DBD6", 6, seed=3, size=(0.8, 0.4))
    s.struts("lox-struts", [polar(1.2, a, 2.6) for a in ang_ring(12, 7)], [polar(R - 0.05, a + 12, y0 + 0.2) for a in ang_ring(12, 7)], "#A9AEB5", r=0.03)
    s.dome("lh2-aft-bulkhead", 3.6, R - 0.03, 1.15, "#C9CCCF", up=False, seg=64, n=10, cap_r=0.4)
    s.barrel("aft-skirt", y0, 2.25, R, "#E2E4E6", seg=72, welds=1, weld_col="#B9BDC2", stringers=0)
    inner(s, "aft-skirt-in", y0, 3.0, R, "#7B8086")
    s.ring("aft-ring", y0, R, 0.08, "#8A9098", lift=0.03, seg=72)
    s.barrel("lh2-tank", 2.25, 5.35, R, "#ECEDED", seg=72, welds=2, weld_col="#C9CCCF", panels=3, tint=0.008)
    s.barrel("fwd-skirt", 5.35, y0 + 4.711, R, "#E4E6E8", seg=72)
    s.ring("fwd-ring", y0 + 4.711, R, 0.08, "#8A9098", lift=0.03, seg=72)
    yv = y0 + 4.711
    s.barrel("veb-c", yv, yv + 0.7, R, "#2E3135", seg=72, stringers=24, stringer_col="#3D4046")
    for k, a in enumerate(ang_ring(10, 15)):
        s.pad("veb-box-%d" % k, yv + 0.35, a, R, (0.5, 0.36, 0.05), "#5A5F66")
    for a in (70, 250):            # the two transmitter antennas (ESA)
        s.pad("antenna", yv + 0.45, a, R, (0.12, 0.2, 0.1), "#E3E5E7")
    s.cone("veb-cone", yv + 0.7, yv + 1.25, R, 1.312, "#3A3D43", seg=72)
    s.ring("interface-2624", yv + 1.25, 1.312, 0.07, "#A9AEB5", lift=0.02, seg=56)
    s.plate_disc("interface-plate", yv + 1.25, 1.312, "#26282C", seg=56)
    for a in (40, 220):            # the two GH2 thruster clusters of the ballistic phase
        s.thruster_pod("gh2", 1.7, a, R, "#5C6168", BLACK, n=3, size=(0.36, 0.2, 0.14))
    for a in (130, 310):
        s.bottle("sphere", polar(1.9, a, 1.45), 0.28, "#D8DADC")
    return s


# ============================================================================================ Molniya fourth stage
def blok_l():
    """Molniya fourth stage, Blok L and its successors Blok ML and 2BL (catalogue SL-6 R/B(2)): 2.6 m across, 2.8 m long, one
    S1.5400 (11D33) (Astronautix 'Molniya 8K78', mirrored at fplib.org; skyrocket.de 'Blok ML'). Built on the Vostok third
    stage, with two toroidal tanks of 600 mm section inside a cylindrical body (Astronautix). The jettisoned ullage unit (BOZ) is
    a catalogue object of its own (SL-6 PLAT) and is not drawn. Finish from the Blok L of the Memorial Museum of Cosmonautics
    (Commons 'Block L.jpg', CC BY-SA 4.0, looked at): a quilted pale blanket over the body, scorched brown at its seams, grey
    feed lines and engine frame over it, a plain metal bell. The nozzle exit (0.8 m) and the adapter ring are OURS, read off it."""
    s = Stage("molniya-blok-l")
    R = 1.3
    yt = 0.8
    s.engine_head("11d33", yt, 0.2, 0.35, "#6F747B", line_col="#B5BAC1")
    s.bell("11d33-bell", yt, 0.08, 0.4, yt, "#C2C6CB", seg=40, n=14, p=1.6, ribs=0, inner_col="#9DA2A8")
    s.struts("engine-frame", [polar(0.25, a, yt + 0.3) for a in ang_ring(6)], [polar(0.9, a + 30, 1.25) for a in ang_ring(6)], "#8E949B", r=0.04)
    s.dome("aft-dome", 1.25, R, 0.4, "#CFC9BB", up=False, seg=56, n=8, cap_r=0.55)
    s.barrel("body", 1.25, 2.6, R, "#D8D2C4", seg=64, panels=4, tint=0.03)  # no weld rings: the quilt covers the seams
    s.foil_patches("quilt", 1.3, 2.55, R, "#CBC3B2", 14, seed=11, size=(0.7, 0.45), amp=0.0, lift=0.02)  # flat: the app's foil look crinkles it
    s.foil_patches("scorch", 1.35, 2.5, R + 0.02, "#8E6A4A", 6, seed=12, size=(0.35, 0.25), amp=0.0)
    s.ring("fwd-ring", 2.6, R, 0.08, "#9AA0A8", lift=0.03, seg=64)
    s.cone("adapter", 2.6, 2.8, R, 0.95, "#B9BDC2", seg=56)
    s.plate_disc("adapter-plate", 2.8, 0.95, "#3A3D43", seg=56)
    for k, a in enumerate(ang_ring(5, 10)):     # the feed lines and frames that run over the blanket
        s.pipe("line-%d" % k, [polar(R + 0.06, a, 1.3), polar(R + 0.06, a, 2.4), polar(R - 0.1, a + 8, 2.65)], 0.035, "#9EA4AA")
    for a in (60, 240):
        s.thruster_pod("att", 2.3, a, R, "#5C6168", BLACK, n=2)
    s.pad("box", 1.9, 150, R, (0.4, 0.3, 0.12), "#7D838A")
    return s


# ============================================================================================ IUS
IUS_R = 1.45        # 2.9 m across the skirts (5.18 m x 2.8-2.9 m overall: NASA wslfweb IUS sheet; Weebau)


def ius1():
    """Inertial Upper Stage, first stage (catalogue IUS R/B(1)): the SRM-1 (Orbus-21), 2.34 m across and 3.15 m long (Wikipedia
    'Inertial Upper Stage'; Weebau gives 3.52 m), in its aft skirt and with the interstage, which goes with stage 1 (NASA: 'SRM-1 +
    interstage'). The skirts are 2.9 m across. Their lengths are not published: OURS, so that the stage is 3.5 m from the
    nozzle's exit to the top of the interstage. Finish from NASA's photographs (public domain, looked at: 'IUS rocket stage',
    'Preparation of an Inertial Upper Stage', 'IUS in preparation for Chandra launch'): white skins, a gold blanket round the
    aft skirt, the motor's dark nozzle below, and the SRM-1's white forward dome seen inside the open interstage."""
    s = Stage("ius-stage1")
    R = IUS_R
    s.bell("srm1-nozzle", 0.75, 0.2, 0.62, 0.75, "#2E3034", seg=44, n=12, p=1.5, inner_col="#1E1F22")
    s.cone("nozzle-boot", 0.72, 1.0, 0.36, 0.95, "#3A3D43", seg=44)
    s.dome("srm1-aft-dome", 1.45, 1.17, 0.5, "#E9EAEB", up=False, seg=56, n=8, cap_r=0.36)
    s.barrel("aft-skirt", 0.95, 1.75, R, "#E4E6E8", seg=72, stringers=24, stringer_col="#C9CCCF")
    s.ring("aft-ring", 0.95, R, 0.08, "#9AA0A8", lift=0.03, seg=72)
    s.foil_patches("aft-blanket", 1.05, 1.7, R, GOLD, 12, seed=21, size=(0.9, 0.45), amp=0.0, lift=0.025)  # flat: the app's foil look crinkles it
    s.barrel("gold-band", 1.75, 2.15, R, "#C79B3B", role="foil", seg=72)
    s.barrel("interstage", 2.15, 3.45, R, "#EDEEEF", seg=72, welds=1, stringers=36, stringer_col="#D3D6D9")
    inner(s, "interstage-in", 2.3, 3.45, R, "#C9CCCF")
    inner(s, "aft-skirt-in", 0.95, 1.5, R, "#9AA0A8")
    s.ring("fwd-ring", 3.45, R, 0.07, "#9AA0A8", lift=0.025, seg=72)
    s.plate_disc("interstage-floor", 2.3, R, "#55595F", seg=72, r_in=1.17)
    s.dome("srm1-fwd-dome", 2.3, 1.17, 0.75, "#F1F1F0", up=True, seg=56, n=10, cap_r=0.18)
    s.ring("srm1-boss", 3.05, 0.18, 0.08, "#8A9098", lift=0.01, seg=24)
    for k, a in enumerate(ang_ring(4, 45)):
        s.pad("tunnel-%d" % k, 2.8, a, R, (0.18, 1.1, 0.07), "#C9CCCF")
    s.pad("label-band", 2.7, 0, R, (0.9, 0.24, 0.015), "#26282C")
    return s


def ius2():
    """Inertial Upper Stage, second stage (catalogue IUS R/B(2)): the equipment support section (avionics, batteries, the
    hydrazine attitude system, and the payload ring) on the SRM-2 (Orbus-6), 1.60 m across and 1.98 m long with its extendible
    exit cone stowed, 3.20 m with it deployed, as it stays (Wikipedia; Weebau, which gives the 3.05 m payload ring). The
    section's height and the cone's exit width are not published: OURS (0.5 m; 1.4 m from the 181:1 expansion). Finish from
    NASA's photographs (looked at): a white section ringed with boxes and the black carbon exit cone."""
    s = Stage("ius-stage2")
    yt = 1.5
    s.bell_ext("srm2-nozzle", yt, 0.1, 0.7, 1.5, 0.45, "#3A3D43", "#1C1D20", seg=48, n=20, p=1.6, ribs_fixed=0, ribs_ext=3,
               joint_col="#55595F")
    s.dome("srm2-aft-dome", 1.85, 0.8, 0.4, "#E4E6E8", up=False, seg=48, n=8, cap_r=0.12)
    s.barrel("srm2-case", 1.85, 2.9, 0.8, "#E9EAEB", seg=56, welds=1)
    s.dome("srm2-fwd-dome", 2.9, 0.8, 0.35, "#E4E6E8", up=True, seg=48, n=8)
    s.cone("ess-cone", 2.8, 3.25, 0.82, 1.4, "#D7DADD", seg=64)
    s.barrel("ess", 3.25, 3.7, 1.4, "#F0F1F2", seg=72, stringers=24, stringer_col="#D7DADD")
    s.ring("payload-ring", 3.7, 1.52, 0.08, "#A9AEB5", lift=0.0, seg=72)
    s.plate_disc("ess-deck", 3.74, 1.52, "#C9CCCF", seg=72, r_in=0.5)
    for k, a in enumerate(ang_ring(12, 8)):
        s.pad("avionics-%d" % k, 3.47, a, 1.4, (0.36, 0.3, 0.12), "#D9DBDD" if k % 3 else "#B9A06A")
    for a in ang_ring(3, 30):
        s.bottle("n2h4", polar(1.05, a, 3.05), 0.22, "#E2E4E6")
        s.thruster_pod("rcs", 3.3, a + 60, 1.4, "#5C6168", BLACK, n=2)
    s.foil_patches("cable-blanket", 3.3, 3.65, 1.4, GOLD, 3, seed=7, size=(0.3, 0.3))
    return s


# ============================================================================================ Titan III Transtage
def transtage():
    """Titan III Transtage (catalogue TITAN 3C TRANSTAGE R/B and TITAN 34D TRANSTAGE R/B): 3.05 m across, 4.57 m long (Wikipedia
    'Transtage'; NASA ODPO, Cowardin et al. 2017, 'about 3 m by 4.5 m'). Two gimballed AJ10-138 engines. Layout and finish from
    NASA ODPO's description of the stage and from the USAF photograph 'Transtage rocket stage' (public domain, looked at): a
    forward control module, a semi-monocoque barrel in a checkerboard of iridited and silver-painted panels; the aft propulsion
    module open to space, a large oxidiser tank and a smaller fuel tank side by side under gold blanket, helium bottles, the
    struts and the two engines, their bells blue (glass frit) and green-painted. The bells' size is OURS, read off the photograph."""
    s = Stage("titan-transtage")
    R = 1.525
    yt = 1.25
    for sx in (-1, 1):
        x = sx * 0.62
        s.engine_head("aj10-138", yt, 0.15, 0.25, "#6F747B", x=x, line_col="#B5BAC1")
        s.bell("aj10-bell", yt, 0.08, 0.5, yt, "#3C5A72", x=x, seg=40, n=14, p=1.7, ribs=3, rib_col="#4F7A4F", tilt=(0, sx * 2.0),
               inner_col="#2A3238")
    s.ring("aft-frame", 1.6, 1.25, 0.06, "#A9AEB5", lift=0.0, seg=56)
    s.struts("thrust-struts", [V(sx * 0.62, yt + 0.25, sz * 0.2) for sx in (-1, 1) for sz in (-1, 1)],
             [polar(1.25, a, 1.6) for a in (200, 340, 160, 20)], "#9AA0A8", r=0.04)
    # the asymmetric pair: a large oxidiser tank and a smaller fuel tank, a cone on a sphere as the photograph shows
    s.sphere("ox-tank", (0.35, 2.15, 0.2), 0.78, GOLD, role="foil", nlat=14, seg=40)
    s.add("ox-tip", "foil", "#B89242", frustum((0.35, 2.6, 0.2), (0.35, 3.1, 0.2), 0.55, 0.12, 40, caps=True))
    s.sphere("fuel-tank", (-0.75, 2.2, -0.45), 0.55, "#C9A24A", role="foil", nlat=12, seg=32)
    for a in (100, 280):
        s.bottle("he", polar(1.15, a, 2.0), 0.24, "#D6D8DA")
    s.struts("tank-struts", [polar(1.45, a, 1.62) for a in ang_ring(8)], [polar(1.45, a + 22, 3.05) for a in ang_ring(8)], "#B4B9BF", r=0.035)
    s.pipe("feed", [V(0.35, 1.4, 0.2), V(0.1, 1.55, 0.0), V(-0.5, yt + 0.32, 0.0)], 0.05, "#A9AEB5")
    s.pipe("feed2", [V(-0.75, 1.65, -0.45), V(0.62, yt + 0.25, -0.1)], 0.045, "#A9AEB5")
    s.ring("mid-ring", 3.05, R, 0.08, "#9AA0A8", lift=0.02, seg=72)
    s.barrel("control-module", 3.05, 4.57, R, "#BFC3C7", seg=72)
    checker(s, 3.1, 4.5, R, 24, "#767C83", "#DDE0E2", rows=4)
    s.ring("fwd-ring", 4.57, R, 0.07, "#8A9098", lift=0.025, seg=72)
    s.plate_disc("fwd-deck", 4.57, R, "#5A5F66", seg=72)
    s.plate_disc("aft-deck", 3.05, R, "#6A6F76", up=False, seg=72, r_in=0.0)
    for a in (45, 135, 225, 315):
        s.thruster_pod("acs", 3.3, a, R, "#5C6168", BLACK, n=2)
    return s


# ============================================================================================ Delta IV DCSS
def dcss(width):
    """Delta IV cryogenic second stage, DCSS (catalogue DELTA 4 R/B and DELTA 4H R/B), in its 4 m and 5 m versions: the LH2 tank
    4 or 5 m across, a separate 3.2 m LOX tank, an oblate spheroid, hung below it on a truss with the equipment shelf on its aft
    dome; 12.2 m (4 m) and 13.7 m (5 m) tall (Wikipedia 'Delta Cryogenic Second Stage'; ULA's launch booklets). One RL10B-2,
    its carbon-carbon extension deployed as it stays: 4.15 m long, 2.15 m across (ULA 'Delta IV'; Wikipedia 'RL10'). The
    interstage stays on the booster. Finish from ULA and NASA photographs (public domain or CC0: 'Second stage of a Delta IV
    Medium rocket', 'Second stage of a Delta IV Heavy rocket', 'DCSS Upper Stage at the Discovery Cube', looked at): the LH2
    tank under white spray-on foam, silver blanket over the LOX tank and the shelf, red composite helium bottles, a bronze ring
    at the LOX tank's equator. The stage lengths above are with the bell stowed; deployed it is about 1.95 m longer."""
    big = width >= 5
    s = Stage("dcss-%dm" % width)
    R = width / 2.0
    yt = 4.15                         # throat at the top of the deployed bell
    s.engine_head("rl10b2", yt, 0.25, 0.55, "#6F747B", line_col="#C8A04A")
    s.bell_ext("rl10b2-bell", yt, 0.08, 1.075, 4.15, 1.6, "#5E636A", "#2A2B2E", seg=56, n=22, p=1.7, ribs_fixed=8, ribs_ext=0,
               joint_col="#8A9098")
    # the equipment shelf and the LOX tank
    ylox = 5.75
    s.sphere("lox-tank", (0, ylox, 0), 1.6, "#CBCED2", role="foil", nlat=14, seg=56, squash=0.72)
    s.foil_patches("lox-blanket", ylox - 0.6, ylox + 0.6, 1.6, "#DDE0E3", 10, seed=31, size=(0.9, 0.5), amp=0.0, lift=0.02)  # flat: the app's foil look crinkles it
    s.ring("lox-equator", ylox, 1.6, 0.12, "#A9844A", lift=0.05, seg=64)
    s.plate_disc("equipment-shelf", ylox - 0.95, 1.25, "#B9BDC2", up=False, seg=56)
    for k, a in enumerate(ang_ring(10, 5)):
        s.add("shelf-box-%d" % k, "body", "#D9DBDD" if k % 2 else "#4A4E54",
              box(polar(0.85, a, ylox - 1.15), (0.34, 0.3, 0.3)))
    for a in ang_ring(4, 30):          # the red helium bottles (ULA photographs)
        s.add("he", "body", "#B5372E", lib.sphere(polar(1.25, a, ylox - 0.9), 0.3, 8, 16, 180.0, 1.25))
    ylh = 7.2
    s.struts("lox-truss", [polar(1.45, a, ylox + 0.4) for a in ang_ring(12)], [polar(R - 0.1, a + 15, ylh) for a in ang_ring(12)], "#3A3D43", r=0.045)
    for a in ang_ring(4, 60):
        s.add("he-fwd", "body", "#B5372E", lib.sphere(polar(R - 0.55, a, ylh - 0.4), 0.26, 8, 16, 180.0, 1.4))
    s.dome("lh2-aft-dome", ylh + 0.2, R, R * 0.55, "#C7CACD", role="foil", up=False, seg=72, n=10)
    s.ring("aft-ring", ylh + 0.2, R, 0.1, "#9AA0A8", lift=0.03, seg=72)
    ytop = 14.3 if big else 13.0
    s.barrel("lh2-tank", ylh + 0.2, ytop, R, "#ECECE8", seg=72, welds=3 if big else 2, weld_col="#D6D6D0", panels=6, tint=0.015)
    s.pad("cable-tunnel", (ylh + ytop) / 2, 200, R, (0.3, ytop - ylh - 0.6, 0.18), "#E2E2DD")
    s.ring("fwd-ring", ytop, R, 0.1, "#9AA0A8", lift=0.03, seg=72)
    s.dome("lh2-fwd-dome", ytop, R - 0.05, R * 0.4, "#D9DBDD", role="foil", seg=72, n=10, cap_r=0.95)
    s.cone("paf", ytop + R * 0.4 - 0.15, ytop + R * 0.4 + 0.25, 1.0, 0.8, "#3A3D43", seg=56)
    s.ring("paf-ring", ytop + R * 0.4 + 0.25, 0.8, 0.06, "#A9AEB5", lift=0.02, seg=48)
    for a in (0, 180):
        s.thruster_pod("rcs", ylh + 0.6, a + 30, R, "#D5D7D9", BLACK, n=3, size=(0.4, 0.3, 0.2))
    return s


# ============================================================================================ Long March 3 third stage
def cz3_third():
    """Long March 3A, 3B and 3C third stage, H-18 (catalogue CZ-3A R/B, CZ-3B R/B, CZ-3C R/B, and CZ-3 R/B for the earlier
    stage of the same plan): 3.0 m across; 12.375 m with its interstage (Wikipedia 'Long March 3A' and 'Long March 3B'), which
    stays on the second stage. LH2 above LOX with a common bulkhead, the vehicle equipment bay on top, which stays with it
    (LM-3C user's manual, chapter 2). Two YF-75, each 2.8 m long and 1.5 m across, gimballed singly (Wikipedia 'YF-75'). The
    stage without its interstage is not published: OURS, 10.3 m. Finish from CASC's display models and launch photographs
    (Commons 'CZ-3B rendering', CC BY-SA 4.0, looked at): a white stage with a navy band at its top, metal bells; the aft skirt
    and the equipment boxes are OURS."""
    s = Stage("cz3-third-stage")
    R = 1.5
    yt = 2.0
    for sx in (-1, 1):
        x = sx * 0.73
        s.engine_head("yf75", yt, 0.22, 0.55, "#6F747B", x=x, line_col="#B5BAC1")
        s.bell("yf75-bell", yt, 0.1, 0.72, yt, "#9AA0A8", x=x, seg=40, n=16, p=1.7, ribs=12, tilt=(0, sx * 2.5), inner_col="#3F4348")
    s.struts("engine-frame", [V(sx * 0.73, yt + 0.4, 0) for sx in (-1, 1) for _ in range(3)],
             [polar(1.3, a, 2.75) for a in (150, 210, 180, 330, 30, 0)], "#8E949B", r=0.04)
    s.cone("aft-skirt", 2.6, 3.1, 1.3, R, "#B9BDC2", seg=64)
    s.dome("lox-aft-dome", 3.25, R - 0.02, 0.6, "#D5D7D9", up=False, seg=64, n=8)
    s.barrel("lox-tank", 3.1, 4.6, R, "#E9EAEB", seg=64, welds=1, weld_col="#C9CCCF")
    s.barrel("lh2-tank", 4.6, 9.4, R, "#EEEFEF", seg=64, welds=3, weld_col="#D2D5D8", panels=4, tint=0.012)
    s.barrel("band", 8.4, 8.62, R + 0.004, "#1F2D5C", seg=64)
    s.pad("cable-tunnel", 6.3, 200, R, (0.22, 6.0, 0.12), "#D7DADC")
    s.barrel("veb", 9.4, 9.85, R, "#C3C7CB", seg=64)
    for k, a in enumerate(ang_ring(8, 20)):
        s.pad("veb-box-%d" % k, 9.62, a, R, (0.4, 0.28, 0.06), "#9DA2A8")
    s.cone("adapter", 9.85, 10.3, R, 0.75, "#D3D6D9", seg=64)
    s.ring("adapter-ring", 10.3, 0.75, 0.06, "#5C6168", lift=0.02, seg=48)
    s.plate_disc("adapter-plate", 10.3, 0.75, "#3A3D43", seg=48)
    for a in (45, 225):
        s.thruster_pod("acs", 3.0, a, 1.42, "#43474D", BLACK, n=3)
    return s


BUILDERS = {
    "esca": esca, "blok_l": blok_l, "ius1": ius1, "ius2": ius2, "transtage": transtage,
    "dcss4": lambda: dcss(4), "dcss5": lambda: dcss(5), "cz3": cz3_third,
}

if __name__ == "__main__":
    names = sys.argv[1:] or list(BUILDERS)
    for name in names:
        st = BUILDERS[name]()
        d = os.path.join(OUT, name)
        js, png, tris, ncol, length = st.export(d)
        print(name, tris, "tris", ncol, "colours", "%.2f m" % length, js, flush=True)
