"""Collection D8 (22 Dec 2026, models/layers-13): the liquid upper stages that wore the size-class forms of collection D7
(liquid-small-form, liquid-large-form) move onto their own files.

  python3 stages_d8.py <key> [<key> ...]     builds out/<key>/<id>.json  (then write-glb.mjs, as stages.py)

BUILT FROM PUBLISHED DIMENSIONS (kind built-from-dimensions), each stage as it stays in orbit, without the interstage that falls
away with the stage below and without the payload's adapter: the Vulcan's Centaur V, the Ariane 6 upper stage (ULPM), the H3 second
stage, the Long March 5 second stage, the Electron second stage, the Firefly Alpha second stage, the Nuri (KSLV-II) third stage and
the Vega's AVUM. Where this project's launch layer already draws the vehicle (tools/launch-builder/vulcan.py, ariane6.py, h3.py,
longmarch5.py, electron.py), the launch file's stage is only the outside of a tank between an interstage and a fairing, with no
engine, dome or thrust structure; the stage here keeps that file's colours, bands and boxes (imported from it, so the two never
drift apart) and adds what the launch file hides.

Which stage each catalogue number is was read from J. McDowell's GCAT (satcat.tsv and satcat100k.tsv of 2026-12-22, CC BY 4.0:
Name, PLName, Bus, mass, length, diameter); data/familyroutes.js STAGES says it row by row. Same conventions as stages_d3.py to
stages_d7.py: +Y is the stage's axis, the nozzle's exit at y = 0, metres; flat patches stand clear of welds and bands, open skirts
have inside walls, so that no two surfaces of different colours lie in one plane (tools/stage-builder/coplanar.py). No mirror pass:
every part is placed by its own call.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "launch-builder"))
from stagelib import Stage, shade  # noqa: E402
from lib import V  # noqa: E402
import lib  # noqa: E402
from stages import ang_ring, polar, BLACK  # noqa: E402
from stages_d3 import inner  # noqa: E402
from stages_d6 import dome_c  # noqa: E402
import vulcan as LV  # noqa: E402   the launch layer's Vulcan: its Centaur's colours
import ariane6 as LA  # noqa: E402  the launch layer's Ariane 6: its upper stage's colours
import h3 as LH  # noqa: E402       the launch layer's H3: its second stage's colours
import longmarch5 as LC  # noqa: E402  the launch layer's Long March 5: its second stage's colours
import electron as LE  # noqa: E402    the launch layer's Electron: its carbon and metal

OUT = os.path.join(HERE, "..", "out")
STEEL = "#8E949B"


def thrust_frame(s, xs, y_eng, R_top, y_top, col=STEEL, r=0.04, n=4, a0=45):
    """Struts from the engines' gimbal blocks to a ring of points under the aft dome."""
    pa, pb = [], []
    for x in xs:
        for a in ang_ring(n, a0):
            pa.append(V(x, y_eng, 0))
            pb.append(polar(R_top, a, y_top))
    s.struts("thrust-frame", pa, pb, col, r=r)


# ============================================================================================ Centaur V
def centaur_v():
    """The Vulcan's upper stage, Centaur V (catalogue VULCAN CENTAUR R/B, the numbers GCAT names 'Centaur V-00n'): 5.4 m across and
    12.6 m long with two RL10C (Wikipedia 'Centaur (rocket stage)', the CV-HE flown so far; GCAT gives 11.7 m); the RL10C-1-1 2.46 m long
    and 1.57 m across at the exit (Wikipedia 'RL10'). Pictures: NASA's rollout photograph of the first Vulcan (Commons 'Centaur V (CLPS PM-1
    Astrobotic-ULA Rollout for Launch) (cropped)', public domain, looked at): the white foam over the tank with its fine texture, the
    ribbed forward skirt under a gold ring, the line of boxes low on the tank with a rounded cover, the tunnel up one side. Colours, the
    gold rings and the boxes' places as on the launch layer's Vulcan (tools/launch-builder/vulcan.py centaur()). OURS: the aft dome's
    depth, the engines' spacing and gimbal blocks, the thrust frame, the bottles, the RCS pods, the forward deck; the split of the
    12.6 m (engines 2.46 m, the tank barrel, the forward skirt 1.3 m as on the launch file)."""
    s = Stage("centaur-v")
    R = 2.7
    xs = (-1.2, 1.2)
    for x in xs:
        s.engine_head("rl10c", 1.95, 0.2, 0.5, "#6F747B", x=x, line_col="#B5BAC1")
        s.bell("rl10c-bell", 1.95, 0.09, 0.785, 1.95, "#5B4E46", x=x, seg=48, n=18, p=1.75, ribs=10, rib_col="#6E625A", inner_col="#2A2522")
    yb = 2.9                                     # the barrel's lower edge, the aft dome's equator
    thrust_frame(s, xs, 2.4, 1.9, yb - 0.32, r=0.05)
    dome_c(s, "lox-aft-dome", yb, R - 0.02, 0.5, "#BFC3C8", up=False, seg=96, n=10, cap_r=0.6)
    for a in (90, 270):
        s.bottle("helium", polar(1.95, a, yb - 0.28), 0.22, "#D9DBDD")
    for a in (0, 180):
        s.thruster_pod("rcs", yb - 0.12, a, R - 0.35, "#55595F", BLACK, n=2, size=(0.3, 0.18, 0.14))
    s.ring("aft-ring", yb, R, 0.1, LV.GOLD, lift=0.02, seg=96)
    yf = 12.6 - 1.3
    s.barrel("centaur-tank", yb + 0.05, yf - 0.05, R, LV.FOAM, seg=96, welds=3, weld_col="#DFE0E2", panels=3, tint=0.01)
    s.ring("centaur-line", yb + 0.7, R, 0.25, "#E6E7E9", lift=0.05, seg=96)
    for a in (20, 110, 250):
        s.pad("centaur-box", yb + 0.8, a, R + 0.05, (0.7, 0.55, 0.12), "#E1E3E5")
    s.pad("centaur-dome-cover", yb + 1.5, 70, R + 0.05, (0.35, 0.55, 0.25), "#E3E5E7")
    s.pad("tunnel", (yb + yf) / 2 + 0.3, 160, R, (0.22, yf - yb - 1.4, 0.12), "#E4E5E7")
    s.ring("fwd-ring", yf, R, 0.1, LV.GOLD, lift=0.02, seg=96)
    s.barrel("fwd-skirt", yf + 0.07, 12.6, R, LV.RIB, seg=96, stringers=48, stringer_col="#C4C8CC", stringer_h=0.03, stringer_w=0.06)
    inner(s, "fwd-skirt-in", yf + 0.07, 12.6, R, "#5A5F66", seg=96)
    dome_c(s, "lh2-fwd-dome", yf + 0.05, R - 0.03, 0.9, "#C9CCCF", up=True, seg=96, n=10, cap_r=0.5)
    s.plate_disc("fwd-rim", 12.6, R, "#9AA0A8", seg=96, r_in=R - 0.08)
    for k, a in enumerate(ang_ring(6, 30)):        # the avionics boxes on the inside of the forward skirt
        s.add("avionics", "body", "#3A3D43" if k % 2 else "#8E9399",
              lib.box(polar(R - 0.32, a, 12.0), (0.5, 0.4, 0.3), _frame(a)))
    return s


def _frame(a):
    n = polar(1, a)
    return lib.np.column_stack([V(-n[2], 0, n[0]), V(0, 1, 0), n])


# ============================================================================================ Ariane 6 ULPM
def ariane6_ulpm():
    """The Ariane 6 upper stage, ULPM (catalogue ARIANE 6 R/B, the numbers GCAT names 'Ariane 60nn ULPM'): 5.4 m across (Wikipedia
    'Ariane 6'; GCAT 5.5 m), 12.1 m long (GCAT), one Vinci, 3.22 m long and 1.84 m across (Wikipedia 'Vinci (rocket engine)').
    Pictures: DLR's photographs of the first flight stage at Lampoldshausen (Commons 'Ariane 6 upper stage on DLR P5.2 test stand 01
    (cropped)' and 'Ariane 6 upper stage unpacked at DLR Lampoldshausen 01', CC BY 3.0 DE, looked at): the white stage, its upper third
    ribbed, a ring between the two tanks, the smooth lower tank with a hatch and a small gold plate, the steel ring and the plumbing round
    the Vinci at the aft end; the purple ring on top is the test adapter and is left off. Colours and the gold-brown bands as on the
    launch layer's Ariane 6 (tools/launch-builder/ariane6.py upper()). OURS: the split of the length (Vinci 2.9 m below the aft ring,
    lower tank 3.8 m, upper tank 1.9 m, ribbed forward section 2.4 m), the Vinci's exit drawn at the published 1.84 m, its nozzle
    extension's share, the thrust cone, the APU and its lines, the forward deck."""
    s = Stage("ariane6-ulpm")
    R = 2.7
    yt = 2.75
    s.engine_head("vinci", yt, 0.3, 0.5, "#6F747B", line_col="#B5BAC1", lines=6)
    s.bell_ext("vinci-bell", yt, 0.13, 0.92, 2.75, 1.0, "#7A6E64", "#2E3034", seg=64, n=26, p=1.8, ribs_fixed=8, joint_col="#5C6168")
    s.cone("thrust-cone", yt + 0.35, 3.75, 0.45, 2.0, "#8E939A", seg=72)
    for a in (40, 220):                           # the APU and its lines on the aft bulkhead
        c = polar(1.55, a, 3.45)
        s.add("apu", "body", "#5A5F66", lib.box(c, (0.55, 0.4, 0.45), _frame(a)))
        s.pipe("apu-line", [c + V(0, 0.15, 0), polar(0.9, a + 20, 3.5), polar(0.35, a + 40, yt + 0.4)], 0.04, "#B5BAC1")
    for a in (130, 310):
        s.bottle("helium", polar(1.9, a, 3.5), 0.26, "#D9DBDD")
    yb = 3.85
    dome_c(s, "lox-aft-dome", yb, R - 0.02, 0.4, "#C3C7CB", up=False, seg=96, n=10, cap_r=0.9)
    s.ring("aft-ring", yb, R, 0.12, "#8E939A", lift=0.03, seg=96)
    for a in ang_ring(24, 7.5):
        s.pad("aft-bracket", yb - 0.12, a, R - 0.06, (0.12, 0.16, 0.12), "#6F747B")
    s.barrel("lox-tank", yb + 0.06, 7.6, R, LA.WHITE, seg=96, welds=1, weld_col="#D3D6D9")
    s.pad("hatch", 5.4, 200, R, (0.5, 0.5, 0.03), "#E3E5E7")
    s.pad("gold-plate", 6.4, 250, R, (0.16, 0.16, 0.025), "#B8A060")
    s.pad("line-box", 5.7, 30, R, (0.25, 3.0, 0.14), "#E3E5E7")
    s.ring("band-tanks", 7.65, R, 0.1, LA.BAND, lift=0.02, seg=96)
    s.barrel("lh2-tank", 7.7, 9.6, R, LA.WHITE, seg=96)
    s.ring("band-fwd", 9.65, R, 0.1, "#C9CDD1", lift=0.02, seg=96)
    s.barrel("fwd-section", 9.7, 12.0, R, LA.GREYW, seg=96, stringers=96, stringer_col=LA.RIB, stringer_h=0.025, stringer_w=0.06)
    s.pad("ladder", 9.3, 30, R, (0.2, 4.2, 0.1), "#C9CDD1")
    s.ring("band-top", 12.0, R, 0.1, LA.BAND, lift=0.02, seg=96)
    s.plate_disc("deck", 12.05, R, "#8E939A", seg=96, r_in=1.3)
    s.cone("deck-cone", 12.05, 12.1, 1.3, 1.25, "#55595F", seg=72)
    s.plate_disc("deck-plate", 12.1, 1.25, "#2E3034", seg=72)
    return s


# ============================================================================================ H3 second stage
def h3_stage2():
    """The H3 second stage (catalogue H3 R/B, the numbers GCAT names 'H3 Fn Stage 2'): 12 m high (Wikipedia 'H3 (rocket)', citing JAXA's
    launch plan for H3 F9), 5.2 m across (GCAT; the vehicle 5.27 m), one LE-5B-3, 2.79 m long (Wikipedia 'LE-5'), its nozzle drawn as
    the H-IIA second stage's LE-5B (stages.py h2a). Pictures: the launch of TF2 (Commons '2024.2.17H3ロケットTF2打上げ', nvs-live.com, CC BY 4.0, looked at): the
    yellow-green and tan second stage below the fairing; the LE-5 at the Tsukuba Space Center (Commons 'LE-5.JPG', looked at): the banded regeneratively cooled nozzle. Colours as
    on the launch layer's H3 (tools/launch-builder/h3.py second_stage()). OURS: the split of the length, the dark open aft skirt round
    the engine (the H-IIA's), the bulkheads, the vent and the forward ring."""
    s = Stage("h3-stage2")
    R = 2.6
    yt = 2.45
    s.engine_head("le5b3", yt, 0.45, 0.42, "#868A8F", line_col="#9A9FA7")
    s.bell_ext("le5b3-bell", yt, 0.17, 0.80, 2.45, 0.95, "#8C8478", "#202226", seg=64, n=26, p=1.8, ribs_fixed=7, joint_col="#868A8F")
    for a in (70, 250):
        s.add("actuator", "body", "#9A9FA7", lib.rod(polar(0.62, a, 3.0), polar(0.30, a, 2.55), 0.04, 8))
    s.barrel("aft-skirt", 2.9, 4.4, R, "#34363B", seg=96, welds=1, weld_col="#202226")
    inner(s, "aft-skirt-in", 2.9, 4.4, R, "#26282C", seg=96)
    s.plate_disc("aft-skirt-rim", 2.9, R, "#9A9FA7", up=False, seg=96, r_in=R - 0.06)
    dome_c(s, "lox-aft-dome", 4.4, R - 0.03, 1.2, "#B9A47F", up=False, seg=96, n=10, cap_r=0.5)
    for a in (35, 125, 215, 305):
        s.thruster_pod("rcs", 3.4, a, R, "#34363B", "#202226", n=2, size=(0.45, 0.28, 0.16))
    s.ring("aft-flange", 4.4, R, 0.1, "#9A9FA7", lift=0.03, seg=96)
    s.barrel("s2-lower", 4.45, 8.0, R, LH.GREEN, seg=96, welds=1, weld_col="#B9BB82", panels=1)
    s.ring("tank-joint", 8.05, R, 0.1, "#B9BB82", lift=0.02, seg=96)
    s.barrel("s2-upper", 8.1, 11.2, R, LH.TAN, seg=96, welds=1, weld_col=LH.TAN_DARK, panels=1)
    s.pad("s2-raceway", 7.8, 90, R, (0.3, 6.4, 0.12), "#B9BB82")
    s.ring("fwd-flange", 11.25, R, 0.14, "#A7ACB3", lift=0.04, seg=96)
    s.barrel("fwd-ring", 11.3, 11.6, R, LH.GREEN, seg=96)
    inner(s, "fwd-ring-in", 11.3, 11.6, R, "#202226", seg=96)
    dome_c(s, "lh2-fwd-dome", 11.3, R - 0.03, 0.7, "#CBB48A", up=True, seg=96, n=10, cap_r=0.45)
    s.plate_disc("fwd-rim", 11.6, R, "#9A9FA7", seg=96, r_in=R - 0.08)
    s.pipe("vent-pipe", [polar(0.5, 0, 12.0), polar(1.2, 0, 11.85), polar(2.0, 0, 11.55)], 0.04, "#9A9FA7")
    s.add("vent-boss", "body", "#9A9FA7", lib.frustum(V(0, 11.97, 0), V(0, 12.06, 0), 0.3, 0.3, 32, caps=True))
    return s


# ============================================================================================ Long March 5 second stage
def cz5_stage2():
    """The Long March 5 second stage, H5-2 (catalogue CZ-5 R/B, the numbers GCAT names 'CZ-5 Yn Stage 2'): 11.54 m high and 5 m across,
    5100 kg empty, two YF-75D (Wikipedia 'Long March 5' and 'YF-75D'; GCAT gives 10.6 m). Pictures: the rollout photograph on Commons ('Long
    March 5 rolling out at WSLS', CC BY 4.0, CALT, looked at): the white second stage below the fairing. Colours, stringers, the conduit and the two boxes as on the launch layer's
    Long March 5 (tools/launch-builder/longmarch5.py second_stage()). OURS: the YF-75D's size (2.6 m long, 1.08 m across at the exit,
    reading the 'Diameter' of Wikipedia's table as the exit), their spacing and the thrust frame, the domes, the split of the length,
    the bottles and the forward deck."""
    s = Stage("cz5-stage2")
    R = 2.5
    xs = (-0.95, 0.95)
    yt = 2.1
    for k, x in enumerate(xs):
        s.engine_head("yf75d", yt, 0.2, 0.5, "#6F747B", x=x, line_col="#B5BAC1")
        s.bell("yf75d-bell", yt, 0.1, 0.54, yt, "#9AA0A8", x=x, seg=48, n=16, p=1.7, ribs=12, inner_col="#3F4348")
    thrust_frame(s, xs, 2.55, 1.8, 2.75, r=0.05)
    yb = 3.0
    dome_c(s, "lox-aft-dome", yb, R - 0.02, 0.35, "#C9CCCF", up=False, seg=96, n=10, cap_r=1.0)
    for a in (90, 270):
        s.bottle("helium", polar(1.7, a, yb - 0.2), 0.2, "#D9DBDD")
    for a in (135, 315):
        s.thruster_pod("acs", yb + 0.25, a, R, "#43474D", BLACK, n=3, size=(0.35, 0.2, 0.14))
    s.ring("aft-ring", yb, R, 0.08, "#C2C5C9", lift=0.02, seg=96)
    yf = 11.54 - 1.4
    s.barrel("s2-tank", yb + 0.06, yf, R, LC.WHITE, seg=96, welds=2, weld_col=LC.WELD, stringers=60, stringer_col="#E1E3E5",
             stringer_h=0.015, stringer_w=0.05)
    s.pad("s2-conduit", (yb + yf) / 2, 45, R, (0.22, yf - yb - 0.6, 0.1), "#D2D5D8")
    for a in (100, 280):
        s.pad("s2-box", yb + 0.8, a, R, (0.4, 1.1, 0.25), "#E3E5E7")
    s.ring("s2-gold-line", yf - 0.2, R, 0.05, "#B8A060", lift=0.03, seg=96)
    s.barrel("s2-fwd", yf, 11.54, R, LC.RIB, seg=96, stringers=60, stringer_col="#C6C9CD", stringer_h=0.03, stringer_w=0.06)
    inner(s, "s2-fwd-in", yf, 11.54, R, "#55595F", seg=96)
    dome_c(s, "lh2-fwd-dome", yf, R - 0.03, 0.9, "#D5D7D9", up=True, seg=96, n=10, cap_r=0.5)
    s.plate_disc("fwd-rim", 11.54, R, "#9AA0A8", seg=96, r_in=R - 0.08)
    for k, a in enumerate(ang_ring(8, 22.5)):
        s.add("avionics", "body", "#3A3D43" if k % 2 else "#9DA2A8", lib.box(polar(R - 0.3, a, 11.05), (0.5, 0.36, 0.3), _frame(a)))
    return s


# ============================================================================================ Electron second stage
def electron_stage2():
    """The Electron second stage (catalogue ELECTRON R/B, the numbers GCAT names 'Electron nn Stage 2'): 1.2 m across and 2.4 m long
    (Wikipedia 'Rocket Lab Electron', reporting Rocket Lab's payload user's guide; GCAT the same), carbon composite, one vacuum
    Rutherford 'with a longer nozzle' (Wikipedia 'Rutherford (rocket engine)'). Pictures: NASA's photographs of the PREFIRE launches
    (Commons 'Rocket Lab PREFIRE and Ice Launch (KSC-20240605-PH-RKL01 0005)', public domain, looked at): the black carbon stage and
    the bare-metal band under the kick stage. The carbon and the metal as on the launch layer's Electron (tools/launch-builder/electron.py).
    OURS: the vacuum nozzle's size (0.85 m long, 0.44 m across at the exit), the engine's pumps and battery boxes, the domes, the split of
    the length, the forward ring's height."""
    s = Stage("electron-stage2")
    R = 0.6
    yt = 0.85
    s.engine_head("rutherford-vac", yt, 0.09, 0.18, "#6F737A", line_col="#A3A7AC", lines=3)
    s.bell("rutherford-vac-bell", yt, 0.045, 0.22, yt, "#3A3C40", seg=40, n=16, p=1.6, ribs=4, rib_col="#4A4C50", inner_col="#1C1D20")
    s.cone("thrust-cone", yt + 0.12, 1.12, 0.12, 0.5, LE.METAL_DK, seg=48)
    for a in (60, 180, 300):                       # the pumps' battery packs on the aft bulkhead
        s.add("battery", "body", "#2E3034", lib.box(polar(0.38, a, 1.05), (0.2, 0.12, 0.14), _frame(a)))
    yb = 1.2
    dome_c(s, "aft-dome", yb, R - 0.01, 0.12, LE.CARBON_HI, up=False, seg=64, n=8, cap_r=0.5)
    s.ring("aft-ring", yb, R, 0.04, LE.METAL, lift=0.006, seg=64)
    s.barrel("s2-tanks", yb + 0.02, 2.2, R, LE.CARBON, seg=64, welds=1, weld_col=LE.CARBON_HI, panels=2, tint=0.015)
    s.pad("raceway", 1.7, 180, R, (0.06, 0.9, 0.03), "#1C1D20")
    for a in (90, 270):
        s.thruster_pod("rcs", 1.4, a, R, "#2E3034", BLACK, n=2, spread=0.06, size=(0.12, 0.08, 0.06))
    s.barrel("fwd-band", 2.2, 2.4, R + 0.004, LE.METAL, seg=64)
    inner(s, "fwd-band-in", 2.2, 2.4, R + 0.004, "#4A4D52", seg=64)
    dome_c(s, "fwd-dome", 2.2, R - 0.02, 0.1, LE.CARBON_HI, up=True, seg=64, n=8, cap_r=0.25)
    s.plate_disc("fwd-rim", 2.4, R + 0.004, LE.METAL_DK, seg=64, r_in=R - 0.03)
    for a in (0, 120, 240):
        s.pad("band-hatch", 2.3, a, R + 0.004, (0.14, 0.1, 0.012), LE.METAL_DK)
    return s


# ============================================================================================ Firefly Alpha second stage
def firefly_alpha_stage2():
    """The Firefly Alpha second stage (catalogue FIREFLY ALPHA R/B, the numbers GCAT names 'Alpha FLTA00n Stage 2'): 1.8 m across
    (Wikipedia 'Firefly Alpha', the same for both stages), all carbon composite, one Lightning (the same article); 5.8 m long (GCAT).
    Pictures: Commons 'Firefly Alpha 1st Flight.jpg' (CC BY-SA 4.0, looked at): the black carbon stages below the white fairing.
    OURS: the Lightning's size and its long dark nozzle extension (2.0 m from throat to exit, 1.0 m across at the exit), its turbopump, the thrust cone, the domes, the
    split of the length, the forward ring and the RCS pods. The logo and lettering are decals and are not drawn."""
    s = Stage("firefly-alpha-stage2")
    R = 0.9
    yt = 2.0
    s.engine_head("lightning", yt, 0.14, 0.32, "#6F737A", line_col="#A3A7AC", lines=4)
    s.bell_ext("lightning-bell", yt, 0.07, 0.5, 2.0, 0.55, "#5E5A55", "#2B2C2F", seg=56, n=22, p=1.7, ribs_fixed=4, joint_col="#55595F")
    s.cone("thrust-cone", yt + 0.25, 2.55, 0.2, 0.75, "#7E8388", seg=56)
    for a in (45, 225):
        s.bottle("helium", polar(0.55, a, 2.45), 0.13, "#C9CCCF")
    yb = 2.65
    dome_c(s, "aft-dome", yb, R - 0.01, 0.18, "#303236", up=False, seg=72, n=8, cap_r=0.5)
    s.ring("aft-ring", yb, R, 0.05, "#A3A7AC", lift=0.008, seg=72)
    s.barrel("tanks", yb + 0.03, 5.5, R, "#232528", seg=72, welds=1, weld_col="#2E3135", panels=3, tint=0.02)
    s.pad("raceway", 4.1, 180, R, (0.1, 2.6, 0.05), "#1A1B1E")
    for a in (0, 120, 240):
        s.thruster_pod("rcs", 2.95, a, R, "#2E3034", BLACK, n=2, spread=0.07, size=(0.16, 0.1, 0.08))
    s.barrel("fwd-ring", 5.5, 5.8, R + 0.005, "#A3A7AC", seg=72)
    inner(s, "fwd-ring-in", 5.5, 5.8, R + 0.005, "#4A4D52", seg=72)
    dome_c(s, "fwd-dome", 5.5, R - 0.02, 0.14, "#303236", up=True, seg=72, n=8, cap_r=0.3)
    s.plate_disc("fwd-rim", 5.8, R + 0.005, "#7E8388", seg=72, r_in=R - 0.04)
    return s


# ============================================================================================ Nuri third stage
def nuri_stage3():
    """The Nuri (KSLV-II) third stage (catalogue KSLV-II R/B, the numbers GCAT names 'KSLV-II No. n Stage 3'): 3.5 m high and 2.6 m
    across, one KRE-007 (Wikipedia 'Nuri (rocket)'; GCAT gives 4.0 m). Pictures: the replica on Commons ('KSLV-II replica.jpg', CC0,
    looked at): the white upper stages and their rings. Colours as on the launch layer's Nuri (tools/launch-builder/asia_more.py on main). OURS: the KRE-007's size
    (1.2 m from throat to exit, 0.9 m across at the exit), the open aft skirt round its head, the domes, the split of the length, the
    equipment ring, the boxes and the RCS pods."""
    s = Stage("nuri-stage3")
    R = 1.3
    yt = 1.2
    s.engine_head("kre007", yt, 0.16, 0.3, "#6F747B", line_col="#B5BAC1")
    s.bell("kre007-bell", yt, 0.07, 0.45, yt, "#8A8F96", seg=48, n=16, p=1.7, ribs=6, inner_col="#34373C")
    s.struts("engine-frame", [polar(0.12, a, yt + 0.28) for a in ang_ring(6)], [polar(1.0, a + 30, 1.95) for a in ang_ring(6)], STEEL, r=0.035)
    s.barrel("aft-skirt", 1.25, 2.0, R, "#E6E8EA", seg=80, stringers=40, stringer_col="#D0D3D7", stringer_h=0.015, stringer_w=0.04)
    inner(s, "aft-skirt-in", 1.25, 2.0, R, "#4A4D52", seg=80)
    s.plate_disc("aft-skirt-rim", 1.25, R, "#8E9399", up=False, seg=80, r_in=R - 0.05)
    dome_c(s, "lox-aft-dome", 2.0, R - 0.02, 0.4, "#C3C7CB", up=False, seg=80, n=8, cap_r=0.3)
    for a in (45, 225):
        s.thruster_pod("rcs", 1.6, a, R, "#55595F", BLACK, n=2, size=(0.24, 0.14, 0.1))
    s.ring("aft-ring", 2.0, R, 0.06, "#C9CCCF", lift=0.015, seg=80)
    s.barrel("tanks", 2.03, 3.1, R, "#F0F1F2", seg=80, welds=1, weld_col="#D5D8DB")
    s.pad("raceway", 2.55, 180, R, (0.12, 0.9, 0.08), "#DCDFE2")
    s.ring("grey-band", 3.12, R, 0.06, "#8E9399", lift=0.015, seg=80)
    s.barrel("equipment-ring", 3.15, 3.5, R, "#D9DCDF", seg=80)
    inner(s, "equipment-ring-in", 3.15, 3.5, R, "#4A4D52", seg=80)
    for k, a in enumerate(ang_ring(6, 30)):
        s.pad("equipment-box-%d" % k, 3.33, a, R, (0.34, 0.2, 0.05), "#8E9399" if k % 2 else "#C9A24A", role="body" if k % 2 else "foil")
    dome_c(s, "fwd-dome", 3.15, R - 0.03, 0.28, "#C9CCCF", up=True, seg=80, n=8, cap_r=0.3)
    s.plate_disc("fwd-rim", 3.5, R, "#9AA0A8", seg=80, r_in=R - 0.06)
    return s


# ============================================================================================ Vega AVUM
def vega_avum():
    """The Vega's fourth stage, AVUM (catalogue AVUM R/B, the numbers GCAT names 'Vega AVUM VVnn'): 1.7 m high and 1.9 m across,
    147 kg empty, one RD-843 pressure-fed engine (Wikipedia 'Vega (rocket)'; GCAT the same). Pictures: ESA's photograph of the Vega-C's
    AVUM+ in its shaker test (Commons 'Vega-C upper stage shaker test.jpg', CC BY-SA 3.0 IGO, looked at): the white cylinder with its
    metal bands, the gold harness and tape, the propellant tanks' silver domes over the top deck; the original AVUM has the same build
    at its own size. OURS: the RD-843's nozzle (0.3 m long, 0.2 m across), the lower cone onto the Zefiro 9, the bands' places, the
    tanks' and boxes' places, the attitude thruster pods and the payload ring."""
    s = Stage("vega-avum")
    R = 0.95
    yt = 0.3
    s.engine_head("rd843", yt, 0.06, 0.14, "#6F747B", pump_col="#6F747B", line_col="#B5BAC1", lines=3)
    s.bell("rd843-bell", yt, 0.025, 0.1, yt, "#3A3836", seg=32, n=10, p=1.5, inner_col="#1E1E20")
    s.cone("aft-cone", 0.36, 0.5, 0.55, R, "#9AA0A8", seg=72)
    s.plate_disc("aft-plate", 0.36, 0.55, "#55595F", up=False, seg=72, r_in=0.08)
    s.ring("aft-band", 0.52, R, 0.04, "#B9BDC2", lift=0.012, seg=96)
    s.barrel("body", 0.54, 1.1, R, "#ECEDEE", seg=96)
    s.ring("mid-band", 1.12, R, 0.04, "#B9BDC2", lift=0.012, seg=96)
    s.barrel("avionics-ring", 1.14, 1.42, R, "#E6E7E8", seg=96)
    s.ring("top-band", 1.43, R, 0.03, "#B9BDC2", lift=0.012, seg=96)
    for k, a in enumerate(ang_ring(6, 15)):
        s.pad("panel-%d" % k, 0.8, a, R, (0.16, 0.16, 0.02), "#55595F")
        s.pad("tape-%d" % k, 0.95, a + 20, R, (0.05, 0.6, 0.015), "#C9A24A", role="foil")
    for a in (60, 240):
        s.pad("avionics-box", 1.28, a, R, (0.24, 0.18, 0.12), "#8E9399")
    for a in (0, 90, 180, 270):
        s.thruster_pod("racs", 0.7, a + 45, R, "#55595F", BLACK, n=2, spread=0.07, size=(0.14, 0.1, 0.08))
    s.plate_disc("top-deck", 1.44, R, "#8E9399", seg=96, r_in=0.0)
    for k, a in enumerate(ang_ring(4, 45)):        # the four propellant tanks' upper domes over the deck
        s.add("tank-dome", "body", "#C9CCCF", lib.dome(polar(0.55, a, 1.44), 0.26, nlat=6, nlon=24))
    s.add("payload-ring", "body", "#3A3D43", lib.frustum(V(0, 1.44, 0), V(0, 1.7, 0), 0.5, 0.47, 64, caps=False))
    s.plate_disc("payload-plate", 1.7, 0.47, "#2E3034", seg=64)
    return s


BUILDERS = {
    "centaur-v": centaur_v, "ariane6-ulpm": ariane6_ulpm, "h3-stage2": h3_stage2, "cz5-stage2": cz5_stage2,
    "electron-stage2": electron_stage2, "firefly-alpha-stage2": firefly_alpha_stage2, "nuri-stage3": nuri_stage3, "vega-avum": vega_avum,
}

if __name__ == "__main__":
    names = sys.argv[1:] or list(BUILDERS)
    for name in names:
        st = BUILDERS[name]()
        d = os.path.join(OUT, name)
        js, png, tris, ncol, length = st.export(d)
        print(name, tris, "tris", ncol, "colours", "%.2f m" % length, js, flush=True)
