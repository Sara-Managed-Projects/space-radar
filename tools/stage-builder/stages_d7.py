"""Collection D7 (22 Dec 2026, models/layers-10): the rocket bodies in orbit that still wore the generic stage after collection D6.

  python3 stages_d7.py <key> [<key> ...]     builds out/<key>/<id>.json  (then write-glb.mjs, as stages.py)

Two kinds of file are built here, and the registry row of each says which:

  BUILT FROM PUBLISHED DIMENSIONS (kind built-from-dimensions): the Ariane 1 H8 and the Ariane 2/3 H10, each under the cylindrical
  vehicle equipment bay of its own generation (Ariane 4's flares out to a 4 m fairing: ariane4-h10.glb); the Agena B; the Minotaur IV
  fourth stage (the Orion 38 in its guidance-and-control skirt, 2.34 m across); the Titan IIIE's Centaur D-1T; the Atlas II/IIA/IIAS
  Centaur II; the Saturn V's S-IVB with its instrument unit.

  ILLUSTRATIVE FORMS (kind illustrative, origin built): honest shapes of a KIND of stage, sized from what is published (GCAT's mass,
  length and diameter, a motor's published size), for stages whose own size or look is not published, and size-class forms (a small
  and a large solid kick motor, a small, a medium and a large liquid upper stage, an adapter, a small unidentified piece) worn as
  "the kind of thing, not this one" by the bodies no build covers. A form is never presented as a photo-matched build.

Which stage each catalogue number is was read from J. McDowell's GCAT (satcat.tsv of 2026-12-20, CC BY 4.0: Name, PLName, Bus, Motor,
mass, length, diameter); data/familyroutes.js STAGES says it row by row. Same conventions as stages_d3.py to stages_d6.py: +Y is the
stage's axis, the nozzle at -Y, metres; flat patches stand clear of welds and bands, open skirts have inside walls, so that no two
surfaces of different colours lie in one plane (tools/stage-builder/coplanar.py). No mirror pass: every part is placed by its own call.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stagelib import Stage  # noqa: E402
from lib import V, box, frustum, rod  # noqa: E402
import lib  # noqa: E402
from stages import ang_ring, polar, BLACK  # noqa: E402
from stages_d3 import inner  # noqa: E402
from stages_d6 import frame_at, dome_c, tile_grid  # noqa: E402

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out")
np = lib.np


def skin_box(s, label, y, a, r, size, col, role="body"):
    """A box standing on a cylinder's skin at azimuth a, its inner face sunk 1 cm into the skin (never lying on it)."""
    c = polar(r + size[2] / 2 - 0.01, a, y)
    s.add(label, role, col, box(c, size, frame_at(a)))


# ============================================================================================ Ariane 1 H8, Ariane 2/3 H10
def ariane_upper(name, top, lh2_tiles):
    """The third stage of Ariane 1, 2 and 3 with the cylindrical vehicle equipment bay of that generation on top. `top` is the stage's
    length with its engine (H8 9.1 m, fr Wikipedia 'Ariane 1'; H10 9.89 m, Wikipedia 'Ariane 2'); 2.6 m across (both pages); the bay
    1.15 m high and 2.6 m across (fr Wikipedia 'Ariane 1'); one HM7 (Ariane 1) or HM7B (Ariane 2, 3), 2.01 m long and 0.99 m across
    at the exit (Wikipedia 'HM7B'; the HM7 drawn to the same size, OURS)."""
    s = Stage(name)
    R = 1.3
    yt = 1.45                                    # the throat plane; the exit at 0
    s.engine_head("hm7", yt, 0.16, 0.42, "#7C7468", line_col="#B5B0A6")
    s.bell("hm7-bell", yt, 0.08, 0.496, yt, "#8A7C68", seg=44, n=16, p=1.75, ribs=6, inner_col="#3A332C")
    s.pipe("hm7-exhaust", [V(0.2, yt + 0.25, 0.05), V(0.42, yt - 0.2, 0.08), V(0.52, 0.35, 0.1)], 0.045, "#9A938A")
    s.struts("thrust-cone", [polar(0.2, a, yt + 0.45) for a in ang_ring(6)], [polar(1.05, a + 30, 2.25) for a in ang_ring(6)], "#8E949B", r=0.035)
    s.cone("aft-skirt", 2.05, 2.35, 1.0, R, "#9AA0A8", seg=64)
    dome_c(s, "lox-aft-dome", 2.35, R - 0.01, 0.55, "#C9CCCF", up=False, seg=64, n=8, cap_r=0.3)
    s.ring("aft-ring", 2.35, R, 0.06, "#7D838A", lift=0.014, seg=72)
    ylox = 2.35 + (top - 2.35) * 0.36            # the oxygen tank's share of the barrel (OURS)
    s.barrel("lox-tank", 2.35, ylox, R, "#B9BDC2", seg=72, welds=1, weld_col="#9AA0A8", panels=2, tint=0.02)
    s.ring("tank-joint", ylox, R, 0.08, "#6F747B", lift=0.014, seg=72)
    if lh2_tiles:                                # Ariane 2/3: the hydrogen tank under its beige insulation tiles (the Ariane 3 model)
        tile_grid(s, "lh2-tank", ylox, top, R, "#C8B48C", 12, 32, "#A8946C")
    else:                                        # Ariane 1: the silver-grey hydrogen tank with its stringers (the Le Bourget vehicle)
        s.barrel("lh2-tank", ylox, top, R, "#B4B9BF", seg=72, welds=3, weld_col="#8E949B", stringers=24,
                 stringer_col="#A3A8AE", stringer_w=0.04, stringer_h=0.008)
    s.pad("raceway", (ylox + top) / 2 + 0.3, 200, R, (0.16, top - ylox - 0.8, 0.07), "#D5D8DB")
    for k, y in enumerate((2.9, 3.9)):            # oxygen fill and vent ports (OURS)
        s.pad("port-%d" % k, y, 120 + 70 * k, R, (0.24, 0.2, 0.05), "#7D838A")
    s.ring("fwd-ring", top, R, 0.06, "#9AA0A8", lift=0.014, seg=72)
    # the equipment bay of Ariane 1 to 3: a dark cylinder as wide as the stage, its frame posts and window panels lighter
    yb = top + 1.15
    s.barrel("veb", top, yb, R, "#2E3136", seg=72)
    for k, a in enumerate(ang_ring(12, 15)):
        s.pad("veb-post-%d" % k, top + 0.575, a, R, (0.08, 1.0, 0.035), "#A9AEB5")
    for k, a in enumerate(ang_ring(6, 0)):
        s.pad("veb-panel-%d" % k, top + 0.6, a, R, (0.34, 0.5, 0.02), "#55595F" if k % 2 else "#C9CCCF")
    s.ring("veb-top-ring", yb, R, 0.05, "#A9AEB5", lift=0.014, seg=72)
    s.plate_disc("veb-deck", yb, R, "#5A5F66", seg=72, r_in=0.75)
    s.cone("adapter", yb, yb + 0.25, 0.75, 0.6, "#3A3D43", seg=48)
    s.plate_disc("adapter-top", yb + 0.25, 0.6, "#2E3034", seg=48)
    return s


def ariane1_h8():
    """The Ariane 1 third stage, H8 (catalogue ARIANE 1 R/B, the numbers GCAT names 'Ariane H8 Vnn'): 2.6 m across, 9.1 m long, 8.2 t of
    oxygen and hydrogen, 1550 kg dry (fr Wikipedia 'Ariane 1'), the equipment bay 1.15 m high and 2.6 m across on top (same page); one
    HM7 (Wikipedia 'Ariane 1'). Pictures: the Ariane 1 at the Musee de l'Air, Le Bourget (Commons 'Ariane 1 Le Bourget FRA 001.jpg',
    CC BY-SA 3.0, looked at): a silver-grey third stage with a raceway under the dark equipment-bay band with its lighter frame posts.
    OURS: the split of the length between the tanks, the HM7 drawn to the HM7B's size, the ports, the bay's panels."""
    return ariane_upper("ariane1-h8", 9.1, False)


def ariane23_h10():
    """The Ariane 2 and Ariane 3 third stage, H10 (catalogue ARIANE 2 R/B and ARIANE 3 R/B, the numbers GCAT names 'Ariane H10 S/N
    Tnn'): 2.6 m across, 9.89 m long (Wikipedia 'Ariane 2'; the H8's tanks lengthened for 30 % more propellant, same page and fr
    Wikipedia 'Ariane 3'), one HM7B; the equipment bay of Ariane 1 to 3 on top, 1.15 m high and 2.6 m across (fr Wikipedia 'Ariane 1').
    Pictures: 'Ariane 3 model.jpg' (Commons, CC BY-SA 3.0, looked at): a beige insulated third stage under the dark bay band. OURS: the
    split of the length, the tile grid's pitch, the ports, the bay's panels."""
    return ariane_upper("ariane23-h10", 9.89, True)


# ============================================================================================ Agena B
def agena_b():
    """The Agena B upper stage (catalogue ATLAS AGENA B R/B and THOR AGENA B R/B, the numbers GCAT names 'Agena B 6nnn'): 1.5 m across
    and 7.2 m high (NASA SP-4012, NASA Historical Data Book vol. II, the Agena B's table), longer tanks than the Agena A for a longer
    burn and an engine that restarts in orbit, one Bell 8081 (Wikipedia 'Agena (rocket stage)'). The Agena D (agena-d.glb) is 6.3 m
    with its standard forward modules. OURS: the split of the length (the nozzle 1.3 m below the aft section, the aft section 1.0 m,
    the tanks 3.7 m, the forward section 1.2 m), the nozzle's exit (0.8 m across), the finish (bright aluminium tanks with rivet rows
    and a dark bulkhead band, a white aft section, a grey forward section), boxes, jets and sensors."""
    s = Stage("agena-b")
    R = 0.762
    yt = 1.3
    s.engine_head("bell8081", yt, 0.13, 0.34, "#6F747B", line_col="#B5BAC1")
    s.bell("bell8081-bell", yt, 0.07, 0.4, yt, "#7A7F86", seg=44, n=16, p=1.6, ribs=5, inner_col="#3A3D43")
    s.barrel("aft-section", 1.3, 2.3, R, "#E3E5E7", seg=64)
    inner(s, "aft-section-in", 1.3, 2.3, R, "#8E949B", seg=64)
    s.plate_disc("aft-rim", 1.3, R, "#9AA0A8", up=False, seg=64, r_in=R - 0.05)
    for k, a in enumerate(ang_ring(4, 45)):
        s.pad("aft-box-%d" % k, 1.8, a, R, (0.3, 0.34, 0.06), "#C9CCCF" if k % 2 else "#55595F")
    for a in (90, 270):
        s.thruster_pod("n2", 1.45, a, R, "#55595F", BLACK, n=3, size=(0.22, 0.12, 0.09), spread=0.07)
    s.bottle("n2-sphere", polar(0.42, 0, 1.95), 0.2, "#D3D6D9")
    s.struts("engine-mount", [polar(0.18, a, yt + 0.32) for a in ang_ring(4)], [polar(R - 0.04, a + 45, 2.2) for a in ang_ring(4)], "#8E949B", r=0.03)
    dome_c(s, "aft-dome", 2.3, R - 0.01, 0.35, "#A9AEB5", up=False, seg=56, n=8, cap_r=0.16)
    s.ring("aft-ring", 2.3, R, 0.05, "#9AA0A8", lift=0.012, seg=64)
    s.barrel("tanks", 2.3, 6.0, R, "#D7DADE", seg=64, welds=4, weld_col="#A9AEB5", weld_w=0.02, panels=4, tint=0.02)
    s.barrel("bulkhead-band", 4.0, 4.3, R + 0.006, "#3C4047", seg=64)
    s.pad("raceway", 4.15, 300, R, (0.1, 3.5, 0.05), "#B9BDC2")
    s.ring("fwd-tank-ring", 6.0, R, 0.05, "#9AA0A8", lift=0.012, seg=64)
    s.barrel("fwd-section", 6.0, 7.05, R, "#AEB3B9", seg=64, stringers=16, stringer_col="#9AA0A8", stringer_w=0.03, stringer_h=0.006)
    for k, a in enumerate(ang_ring(4, 20)):
        s.pad("fwd-door-%d" % k, 6.5, a, R, (0.4, 0.5, 0.03), "#E6E7E8")
    s.add("horizon-sensor", "body", "#2E3034", frustum(polar(R - 0.02, 120, 6.85), polar(R + 0.12, 120, 6.85), 0.07, 0.05, 12, caps=True))
    s.add("antenna", "body", "#B9BDC2", rod(polar(R - 0.02, 200, 6.3), polar(R + 0.3, 200, 6.3), 0.012, 6))
    s.cone("fwd-adapter", 7.05, 7.2, R, 0.6, "#6F747B", seg=64)
    s.plate_disc("fwd-plate", 7.2, 0.6, "#3A3D43", seg=48)
    return s


# ============================================================================================ Minotaur IV fourth stage
def minotaur4_stage4():
    """The Minotaur IV fourth stage as it reaches orbit (catalogue MINOTAUR 4 R/B, the numbers GCAT names 'GCA/Orion 38', 2.2-2.5 m
    long, 2.3-2.4 m across): the Orion 38 motor, 0.97 m across and 1.3 m long (Wikipedia 'Orion (rocket stage)'), hung on its motor
    adapter cone inside the guidance-and-control-assembly (GCA) skirt, the avionics assembly ring above it and the payload adapter
    cone on top; the vehicle 2.34 m (92 in) across (Wikipedia 'Minotaur IV'). Pictures: Northrop Grumman's exploded view of the
    Minotaur IV (Commons 'Minotaur IV exploded-view diagram.svg', public domain, looked at): the plain GCA skirt, the avionics ring
    with its boxes and flange, the motor adapter cone, the Orion 38 with its gold dome. OURS: the heights of the skirt (1.25 m), the
    avionics ring (0.6 m) and the payload cone (0.65 m), the nozzle's exit (0.5 m across), the boxes' places."""
    s = Stage("minotaur4-stage4")
    R = 1.17
    s.barrel("gca-skirt", 0.0, 1.25, R, "#C9CCD0", seg=80)
    inner(s, "gca-skirt-in", 0.0, 1.25, R, "#8E949B", seg=80)
    s.ring("gca-lower-ring", 0.04, R, 0.08, "#8E949B", lift=0.012, seg=80)
    s.ring("frangible-joint", 1.25, R, 0.06, "#3A3D43", lift=0.014, seg=80)
    # the Orion 38, its nozzle down in the skirt, its case on the motor adapter cone
    s.bell("orion38-nozzle", 0.95, 0.07, 0.25, 0.5, "#5A5652", seg=36, n=12, p=1.6, inner_col="#1E1E20")
    s.cone("orion38-aft", 0.95, 1.15, 0.2, 0.485, "#D9DBDD", seg=48)
    s.barrel("orion38-case", 1.15, 1.85, 0.485, "#E3E5E7", seg=48)
    dome_c(s, "orion38-dome", 1.85, 0.475, 0.28, "#C9A24A", up=True, seg=48, n=8, cap_r=0.1)
    s.cone("motor-adapter", 1.28, 1.5, R - 0.02, 0.5, "#9AA0A8", seg=72)
    # the avionics assembly: a narrower ring on a flange, with its boxes
    s.plate_disc("avionics-flange", 1.31, R + 0.012, "#B9BDC2", up=True, seg=80, r_in=0.95)
    s.barrel("avionics-ring", 1.31, 1.9, 0.95, "#55595F", seg=72)
    inner(s, "avionics-ring-in", 1.31, 1.9, 0.95, "#3A3D43", seg=72)
    for k, a in enumerate(ang_ring(10, 8)):
        skin_box(s, "avionics-box-%d" % k, 1.6, a, 0.95, (0.26, 0.3, 0.16), "#2E3034" if k % 3 else "#C9CCCF")
    s.ring("avionics-top-ring", 1.9, 0.95, 0.05, "#A9AEB5", lift=0.012, seg=72)
    s.cone("payload-cone", 1.92, 2.5, 0.92, 0.6, "#3A3D43", seg=64)
    s.plate_disc("payload-ring", 2.5, 0.6, "#8E949B", seg=48, r_in=0.5)
    return s


# ============================================================================================ Centaur D-1T and Centaur II
def centaur_classic(name, top, R, shell, shell_role, ext, re=0.5, dx=0.55):
    """A Centaur of the 3 m family: two RL10s under the aft bulkhead with its spheres and boxes, the tank barrel, the conical forward
    bulkhead and the equipment module on top. `top` is the stage's length, `shell` the finish of the barrel, `ext` the RL10A-4's
    longer nozzle (Centaur IIA), `re` the exit radius, `dx` each engine's distance from the axis."""
    s = Stage(name)
    yt = 1.35 + ext
    for sx in (-1, 1):
        x = sx * dx
        s.engine_head("rl10", yt, 0.13, 0.36, "#6F747B", x=x, line_col="#B5BAC1", lines=3)
        s.bell("rl10-bell", yt, 0.07, re, yt, "#8C9299", x=x, seg=40, n=16, p=1.7, ribs=10, inner_col="#3A3D43")
    ya = yt + 0.7                                # the aft bulkhead's lowest point
    s.struts("thrust-beams", [V(sx * dx, yt + 0.45, dz) for sx in (-1, 1) for dz in (-0.2, 0.2)],
             [polar(1.2, a, ya + 0.75) for a in (150, 210, 30, 330)], "#8E949B", r=0.045)
    yeq = ya + 0.85
    dome_c(s, "lox-aft-dome", yeq, R - 0.01, 0.85, "#B0B5BB", up=False, seg=72, n=10, cap_r=0.4)
    for k, a in enumerate(ang_ring(4, 45)):
        s.bottle("helium", polar(1.05, a, ya + 0.35), 0.2, "#D9DBDD")
    for k, a in enumerate(ang_ring(2, 0)):
        s.bottle("hydrazine", polar(0.95, a + 90, ya + 0.3), 0.16, "#9AA0A8")
    for k, a in enumerate(ang_ring(6, 15)):
        s.add("aft-box", "body", "#43474D" if k % 2 else "#E6E7E8", box(polar(1.3, a, yeq - 0.3), (0.3, 0.2, 0.22), frame_at(a)))
    s.ring("aft-ring", yeq, R, 0.07, "#7D838A", lift=0.018, seg=88)
    ycone = top - 2.1
    s.barrel("tank", yeq, ycone, R + 0.01, shell, role=shell_role, seg=88, welds=3, weld_col="#8E949B", weld_w=0.05,
             weld_lift=0.012, stringers=8, stringer_col="#9EA3A9", stringer_w=0.04, stringer_h=0.008)
    s.pad("tunnel", (yeq + ycone) / 2, 90, R + 0.01, (0.26, ycone - yeq - 0.4, 0.12), "#B9BDC2")
    for a in (45, 135, 225, 315):
        s.thruster_pod("acs", yeq + 0.4, a, R + 0.01, "#55595F", BLACK, n=2, size=(0.22, 0.13, 0.1))
    s.ring("fwd-ring", ycone, R + 0.01, 0.07, "#7D838A", lift=0.018, seg=88)
    s.cone("fwd-bulkhead", ycone, top - 0.75, R + 0.01, 0.95, shell, role=shell_role, seg=88)
    s.barrel("equipment-module", top - 0.75, top - 0.15, 0.95, "#D9DBDD", seg=72)
    for k, a in enumerate(ang_ring(8, 10)):
        s.pad("module-box-%d" % k, top - 0.45, a, 0.95, (0.3, 0.34, 0.08), "#43474D" if k % 2 else "#9AA0A8")
    s.ring("module-ring", top - 0.15, 0.95, 0.04, "#9AA0A8", lift=0.012, seg=72)
    s.cone("payload-cone", top - 0.13, top, 0.92, 0.75, "#3A3D43", seg=64)
    s.plate_disc("payload-plate", top, 0.75, "#2E3034", seg=64)
    return s


def centaur_d1t():
    """The Titan IIIE's Centaur D-1T (catalogue TITAN 3E CENTAUR R/B and R/B(1), the numbers GCAT names 'Centaur D-1T TC-n'): 3.0 m
    across, 9.6 m long, 1827 kg inert, two RL10A-3-3 (Wikipedia 'Centaur (rocket stage)', the D-1T's table), its tanks under an
    insulation blanket for the long coasts the Centaur standard shroud allowed (Wikipedia 'Titan IIIE'). Pictures: NASA's cutaway
    painting of the Titan III/Centaur (Commons 'Cut view of a Titan IIIE-Centaur.JPG', public domain, looked at): the silvery stage
    with its conical forward end inside the shroud. OURS: the blanket's finish and seams, the split of the length, the RL10A-3-3's
    size (1.7 m long, 1.0 m across at the exit), the spheres' and boxes' places."""
    return centaur_classic("centaur-d1t", 9.6, 1.5, "#C6C9CC", "foil", 0.0)


def centaur_2():
    """The Atlas II, IIA and IIAS Centaur, Centaur II and IIA (catalogue ATLAS 2 CENTAUR R/B, ATLAS 2A CENTAUR R/B, ATLAS 2AS CENTAUR R/B
    and their (1) forms, ATLAS 2A R/B, the numbers GCAT names 'Centaur II' or 'Centaur IIA AC-nnn'): 10.1 m long with almost 17 t of
    propellant, its tanks 0.9 m longer than the Centaur I's, two RL10A-3-3A (II) or RL10A-4 (IIA) (Wikipedia 'Atlas II'); 3.05 m
    across (Wikipedia 'Centaur (rocket stage)', the 3 m tanks of the family). OURS: the finish (the light grey foam insulation with its
    panel seams), the split of the length, the spheres and boxes; the engines drawn as the RL10A-4, 2.29 m long and 1.17 m across at the exit (Wikipedia 'RL10'), for the Centaur II's RL10A-3-3A too."""
    return centaur_classic("centaur-2", 10.1, 1.525, "#D6D8DA", "body", 0.55, re=0.585, dx=0.66)


# ============================================================================================ S-IVB
def s_ivb():
    """The Saturn V's third stage, S-IVB-500, with its instrument unit (catalogue SATURN 5 R/B, the numbers GCAT names 'Saturn
    S-IVB-50n'): 6.60 m across, 17.81 m high, one J-2, two auxiliary propulsion system (APS) modules on the aft skirt (Wikipedia
    'S-IVB'); the J-2 3.4 m long and 2.0 m across at the exit (Wikipedia 'J-2 (rocket engine)'); the instrument unit 0.91 m high and
    6.6 m across (Wikipedia 'Saturn V instrument unit'). Pictures: Apollo 9's photograph of its S-IVB in Earth orbit (Commons
    'Apollo-9 s-ivb.jpg', NASA, public domain, looked at): the forward skirt's grey corrugated band and the instrument unit's ring of
    boxes above the white tank, the APS pod at the aft end. OURS: the split of the length (aft skirt 1.5 m, tank 11.5 m, forward skirt
    2.4 m), the J-2's bell 2.3 m of its length, the stringers' and lines' places, the instrument unit's finish; the spacecraft-LM adapter
    left off (its panels were thrown off in orbit)."""
    s = Stage("s-ivb")
    R = 3.3
    yt = 2.3
    s.engine_head("j2", yt, 0.42, 1.05, "#5E6166", line_col="#A9AEB5", lines=6)
    s.bell("j2-bell", yt, 0.2, 1.0, yt, "#3E3F42", seg=56, n=18, p=1.7, ribs=12, inner_col="#1E1F21")
    s.pipe("j2-exhaust", [V(0.5, yt + 0.6, 0.2), V(0.9, yt - 0.2, 0.3), V(1.0, 0.9, 0.3)], 0.09, "#8C9299")
    s.cone("thrust-structure", yt + 1.0, 4.4, 0.55, 2.2, "#5E6166", seg=72)
    dome_c(s, "lox-aft-dome", 4.6, R - 0.02, 1.5, "#B9BDC2", up=False, seg=96, n=10, cap_r=2.2)
    s.barrel("aft-skirt", 2.6, 4.6, R, "#E8EAEC", seg=120, stringers=48, stringer_col="#D2D5D8", stringer_w=0.05, stringer_h=0.01)
    inner(s, "aft-skirt-in", 2.6, 4.6, R, "#3A3D43", seg=120)
    s.plate_disc("aft-skirt-rim", 2.6, R, "#9AA0A8", up=False, seg=120, r_in=R - 0.06)
    for a in (0, 180):                            # the two APS modules
        c = polar(R + 0.35, a, 3.4)
        s.add("aps", "body", "#55595F", box(c, (1.1, 1.4, 0.72), frame_at(a)))
        for d in (-0.3, 0.3):
            s.add("aps-nozzle", "body", BLACK, frustum(polar(R + 0.68, a + d * 8, 3.2), polar(R + 0.85, a + d * 8, 3.2), 0.05, 0.09, 10, caps=False))
    s.ring("aft-joint", 4.6, R, 0.1, "#9AA0A8", lift=0.02, seg=120)
    s.barrel("tank", 4.6, 16.1, R, "#EDEEEF", seg=120, welds=5, weld_col="#C9CCCF", weld_w=0.04, weld_lift=0.012)
    s.pad("tunnel", 10.3, 100, R, (0.4, 11.0, 0.18), "#D9DBDD")
    s.pad("lh2-vent-line", 10.3, 260, R, (0.2, 10.6, 0.14), "#C9CCCF")
    for k, a in enumerate((40, 220)):
        s.pad("fill-panel-%d" % k, 6.0, a, R, (0.6, 0.5, 0.06), "#55595F")
    s.ring("fwd-joint", 16.1, R, 0.1, "#9AA0A8", lift=0.02, seg=120)
    s.barrel("fwd-skirt", 16.1, 17.81, R, "#8E9399", seg=120, stringers=72, stringer_col="#6F747B", stringer_w=0.05, stringer_h=0.012)
    dome_c(s, "lh2-fwd-dome", 16.1, R - 0.02, 1.3, "#B9BDC2", up=True, seg=96, n=10, cap_r=1.0)
    s.ring("iu-lower", 17.81, R, 0.06, "#6F747B", lift=0.02, seg=120)
    s.barrel("iu", 17.81, 18.72, R, "#E3E5E7", seg=120)
    inner(s, "iu-in", 17.81, 18.72, R, "#55595F", seg=120)
    for k, a in enumerate(ang_ring(16, 5)):
        skin_box(s, "iu-box-%d" % k, 18.27, a, R, (0.5, 0.5, 0.1), "#2E3034" if k % 2 else "#9AA0A8")
    s.ring("iu-upper", 18.72, R, 0.05, "#6F747B", lift=0.02, seg=120)
    s.plate_disc("iu-top-rim", 18.72, R, "#9AA0A8", seg=120, r_in=R - 0.08)
    return s


# ============================================================================================ forms
def solid_motor(s, y0, R, case_len, nozzle_len, re, case_col, dome_col=None, nozzle_col="#3A3836"):
    """A solid motor standing on its nozzle: the nozzle's exit at y0, the aft dome, the case barrel, the forward dome. Returns its top."""
    yn = y0 + nozzle_len
    s.bell("nozzle", yn, re * 0.3, re, nozzle_len, nozzle_col, seg=36, n=12, p=1.5, inner_col="#1E1E20")
    dome_c(s, "aft-dome", yn + R * 0.45, R - 0.005, R * 0.45, dome_col or case_col, up=False, seg=48, n=8, cap_r=re * 0.4)
    yc = yn + R * 0.45 + case_len
    s.barrel("case", yn + R * 0.45, yc, R, case_col, seg=48)
    dome_c(s, "fwd-dome", yc, R - 0.005, R * 0.45, dome_col or case_col, up=True, seg=48, n=8, cap_r=R * 0.25)
    return yc + R * 0.45


def soz_motor_form():
    """FORM: the SOZ ullage and attitude motor of the Proton's Blok D/DM (catalogue SL-12 R/B(AUX MOTOR), the numbers GCAT names 'SOZ'):
    a pod 1.0-1.1 m long and 0.5-0.6 m across, 56-60 kg dry (GCAT). What it looks like in detail is not published here: drawn as a
    rounded pod with its attachment rail and its small nozzles at the aft end. OURS: everything but the size."""
    s = Stage("soz-motor-form")
    R = 0.26
    s.barrel("pod", 0.18, 0.86, R, "#8E9399", seg=40, welds=1, weld_col="#6F747B")
    dome_c(s, "pod-aft", 0.18, R - 0.005, 0.14, "#6F747B", up=False, seg=40, n=6, cap_r=0.06)
    dome_c(s, "pod-fwd", 0.86, R - 0.005, 0.22, "#8E9399", up=True, seg=40, n=6, cap_r=0.05)
    for a in (0, 120, 240):                       # the small nozzles at the aft end
        c = polar(0.13, a, 0.0)
        s.bell("ullage-nozzle", 0.1, 0.02, 0.05, 0.1, "#3A3836", x=c[0], z=c[2], seg=14, n=6, p=1.4, inner_col="#1E1E20")
    s.add("rail", "body", "#55595F", box(V(0.0, 0.55, -R - 0.03), (0.12, 0.8, 0.08)))
    for y in (0.3, 0.8):
        s.add("rail-fitting", "body", "#2E3034", box(V(0.0, y, -R - 0.08), (0.18, 0.08, 0.06)))
    s.pad("label-plate", 0.55, 90, R, (0.12, 0.2, 0.02), "#C9CCCF")
    return s


def dnepr_stage3_form():
    """FORM: the Dnepr's third stage, the R-36M2's dispensing stage (catalogue SL-24 R/B, SS-18 R/B and DNEPR 1 R/B, the numbers GCAT names
    'Dnepr nn Stage 3' or 'Dnepr nn DS', bus 15A18-BR): GCAT gives about 1000 kg and 3.0 m by 3.0 m; its own dimensions and look are not
    published. Drawn as a squat drum of that width with a ring of tanks, a four-chamber engine block below and a payload frame above.
    OURS: everything but the width and the mass."""
    s = Stage("dnepr-stage3-form")
    R = 1.5
    s.barrel("drum", 0.55, 1.45, R, "#7A7F74", seg=72, stringers=24, stringer_col="#5E6358", stringer_w=0.05, stringer_h=0.01)
    inner(s, "drum-in", 0.55, 1.45, R, "#3A3D43", seg=72)
    s.plate_disc("drum-floor", 0.6, R - 0.012, "#55595F", up=True, seg=72)
    s.plate_disc("drum-floor-under", 0.55, R, "#4A4E54", up=False, seg=72)
    s.toroid("tank-ring", 1.0, 0.95, 0.32, "#9AA092", seg=56, side=14)
    for a in (45, 135, 225, 315):                  # the four chambers of the engine block, gimballed under the floor
        c = polar(0.55, a)
        s.bell("chamber", 0.55, 0.05, 0.16, 0.45, "#3A3836", x=c[0], z=c[2], seg=20, n=8, p=1.5, inner_col="#1E1E20")
    s.ring("top-ring", 1.45, R, 0.06, "#55595F", lift=0.014, seg=72)
    s.plate_disc("deck", 1.45, R, "#8E9399", up=True, seg=72, r_in=0.7)
    s.truss_band("payload-frame", 1.45, 2.3, 0.7, 0.55, "#A9AEB5", n=8, tube=0.035)
    s.ring("payload-ring", 2.3, 0.55, 0.06, "#2E3034", lift=0.012, seg=48)
    for k, a in enumerate(ang_ring(6, 30)):
        skin_box(s, "drum-box-%d" % k, 1.0, a, R, (0.4, 0.4, 0.12), "#C9CCCF" if k % 2 else "#43474D")
    return s


def yz_form():
    """FORM: the Yuanzheng-1 and -2 upper stages (catalogue YZ-1 R/B, YZ-1S R/B, YZ-2 R/B, the numbers GCAT names 'Yuanzheng-1 Yn',
    'YZ-1S', 'YZ-2'): GCAT gives 2075-2500 kg dry and 4.0 m by 3.0 m; the stage's own dimensions are not published. Drawn as the kind
    of upper stage the name says: a squat frame 3.0 m across with four spherical tanks round a single engine, a ring of boxes and a
    payload adapter on top. OURS: everything but the width and the mass."""
    s = Stage("yz-form")
    R = 1.5
    s.bell("main-engine", 0.75, 0.08, 0.32, 0.75, "#3E3C3A", seg=36, n=12, p=1.6, ribs=4, inner_col="#1E1E20")
    s.engine_head("engine-head", 0.75, 0.14, 0.3, "#6F747B")
    s.plate_disc("lower-deck-under", 1.1, R, "#55595F", up=False, seg=72)
    s.plate_disc("lower-deck", 1.14, R - 0.01, "#8E9399", up=True, seg=72)
    s.barrel("lower-deck-edge", 1.1, 1.14, R, "#55595F", seg=72)
    for a in (45, 135, 225, 315):
        s.sphere("tank", polar(0.88, a, 1.72), 0.52, "#D9DBDD" if a in (45, 225) else "#B9BDC2", seg=28, nlat=14)
    s.truss_band("frame", 1.14, 2.4, R - 0.05, R - 0.05, "#7D838A", n=12, tube=0.04)
    s.plate_disc("upper-deck", 2.4, R, "#C9CCCF", up=True, seg=72, r_in=0.75)
    s.plate_disc("upper-deck-under", 2.36, R, "#55595F", up=False, seg=72, r_in=0.75)
    s.barrel("upper-deck-edge", 2.36, 2.4, R, "#55595F", seg=72)
    for k, a in enumerate(ang_ring(8, 22.5)):
        s.add("deck-box", "foil" if k % 2 else "body", "#C9A24A" if k % 2 else "#43474D", box(polar(1.15, a, 2.54), (0.34, 0.3, 0.3), frame_at(a)))
    for a in (0, 90, 180, 270):
        s.thruster_pod("rcs", 1.3, a, R - 0.05, "#55595F", BLACK, n=2, size=(0.2, 0.12, 0.1))
    s.cone("payload-adapter", 2.4, 3.0, 0.75, 0.6, "#3A3D43", seg=48)
    s.plate_disc("payload-ring", 3.0, 0.6, "#8E949B", seg=48)
    return s


def burner2_form():
    """FORM: the Burner II upper stage (catalogue THOR BURNER 2 R/B and ATLAS F BURNER 2 R/B, the numbers GCAT names 'Burner II No. n',
    Star 37B): GCAT gives 136-154 kg and 1.7 m by 1.6 m; the Star 37B motor 0.9 m across (GCAT for the Star 37 family). The stage's own
    structure is not published here: drawn as an open frame 1.6 m across round a Star 37-class motor, with its equipment panels and
    attitude jets. OURS: the frame, the panels, the jets."""
    s = Stage("burner2-form")
    R = 0.8
    top = solid_motor(s, 0.0, 0.46, 0.35, 0.45, 0.24, "#D9DBDD")
    s.truss_band("frame", 0.45, 1.35, R, R, "#8E949B", n=8, tube=0.03)
    s.ring("frame-lower", 0.45, R, 0.06, "#55595F", lift=0.01, seg=48)
    s.ring("frame-upper", 1.35, R, 0.06, "#55595F", lift=0.01, seg=48)
    for k, a in enumerate(ang_ring(4, 45)):
        s.add("equipment-panel", "foil" if k % 2 else "body", "#C9A24A" if k % 2 else "#E3E5E7", box(polar(R - 0.08, a, 0.9), (0.5, 0.55, 0.06), frame_at(a)))
    for a in (0, 180):
        s.thruster_pod("jets", 0.6, a, R, "#55595F", BLACK, n=2, size=(0.18, 0.1, 0.08))
    s.struts("motor-mount", [polar(0.4, a, top - 0.25) for a in ang_ring(4)], [polar(R - 0.02, a, 1.32) for a in ang_ring(4)], "#7D838A", r=0.025)
    s.plate_disc("payload-plate", top + 0.05, 0.45, "#3A3D43", seg=40)
    s.cone("payload-cone", top - 0.05, top + 0.05, 0.3, 0.45, "#55595F", seg=40)
    return s


def star37_form():
    """FORM: a Star 37-class solid upper-stage motor (catalogue DELTA 1 R/B and R/B(2), N-1 R/B and DELTA 2 R/B(2), the numbers GCAT names
    Star 37D, 37C, 37N or 37FM): 0.9-1.2 m across and 1.0-2.0 m long by GCAT; the case of the variants this form stands for is not
    measured here. Drawn as a spherical-ended case 0.93 m across with its nozzle and the attach ring that stays with a spent motor.
    OURS: the length (1.7 m with the nozzle), the nozzle's exit, the ring."""
    s = Stage("star37-form")
    top = solid_motor(s, 0.0, 0.465, 0.62, 0.6, 0.27, "#D3D5D8", dome_col="#C6C9CC")
    s.ring("attach-ring", top - 0.35, 0.465, 0.07, "#55595F", lift=0.012, seg=48)
    s.cone("fwd-fitting", top - 0.06, top + 0.08, 0.2, 0.15, "#3A3D43", seg=24)
    s.plate_disc("fwd-fitting-top", top + 0.08, 0.15, "#2E3034", seg=24)
    s.pad("igniter-cover", top - 0.6, 90, 0.465, (0.12, 0.16, 0.04), "#8E9399")
    return s


def delta_dsv3_form():
    """FORM: the Delta second stage of the DSV-3E, DSV-3N and DSV-3P generations (catalogue DELTA 1 R/B and THORAD DELTA 1 R/B, the numbers
    GCAT names 'DSV-3E-n', 'DSV-3N-4' or 'DSV-3P-4'; and the N-II's second stage under N-2 R/B): GCAT gives 750-950 kg and 4.8-6.0 m by
    1.4 m; one AJ10-118F (GCAT). The look of these generations is not published here: drawn as a 1.4 m tank barrel with its guidance
    section, the AJ10 under a short skirt and the third-stage attach truss on top. OURS: everything but the length class and width."""
    s = Stage("delta-dsv3-form")
    R = 0.7
    yt = 1.05
    s.engine_head("aj10", yt, 0.12, 0.3, "#6F747B", line_col="#B5BAC1")
    s.bell("aj10-bell", yt, 0.06, 0.34, yt, "#8C8378", seg=36, n=14, p=1.6, ribs=5, inner_col="#3A332C")
    s.barrel("aft-skirt", 1.2, 1.7, R, "#E3E5E7", seg=56)
    inner(s, "aft-skirt-in", 1.2, 1.7, R, "#55595F", seg=56)
    s.plate_disc("aft-skirt-rim", 1.2, R, "#9AA0A8", up=False, seg=56, r_in=R - 0.04)
    s.struts("engine-mount", [polar(0.15, a, yt + 0.28) for a in ang_ring(4)], [polar(R - 0.03, a + 45, 1.6) for a in ang_ring(4)], "#8E949B", r=0.025)
    dome_c(s, "aft-dome", 1.7, R - 0.01, 0.3, "#A9AEB5", up=False, seg=48, n=6, cap_r=0.14)
    s.ring("aft-ring", 1.7, R, 0.05, "#7D838A", lift=0.012, seg=56)
    s.barrel("tanks", 1.7, 4.1, R, "#EDEEEF", seg=56, welds=2, weld_col="#C9CCCF", panels=2, tint=0.02)
    s.pad("raceway", 2.9, 180, R, (0.1, 2.2, 0.05), "#B9BDC2")
    s.ring("fwd-ring", 4.1, R, 0.05, "#7D838A", lift=0.012, seg=56)
    s.barrel("guidance-section", 4.1, 4.7, R, "#43474D", seg=56, stringers=12, stringer_col="#55595F", stringer_w=0.03, stringer_h=0.006)
    for k, a in enumerate(ang_ring(4, 20)):
        s.pad("guidance-door-%d" % k, 4.4, a, R, (0.3, 0.36, 0.03), "#C9CCCF")
    for a in (90, 270):
        s.thruster_pod("n2", 4.2, a, R, "#55595F", BLACK, n=2, size=(0.16, 0.1, 0.08))
    s.plate_disc("top-deck", 4.7, R, "#8E9399", seg=56, r_in=0.35)
    s.truss_band("attach-truss", 4.7, 5.0, 0.55, 0.38, "#A9AEB5", n=6, tube=0.025)
    s.ring("spin-table-ring", 5.0, 0.38, 0.05, "#2E3034", lift=0.01, seg=40)
    return s


def haps_form():
    """FORM: the Hydrazine Auxiliary Propulsion System, HAPS, flown on the Pegasus (catalogue PEGASUS R/B(2) and HAPS R/B, the numbers GCAT
    names 'HAPS n'): GCAT gives 97-386 kg and 0.8-1.8 m by 1.0 m. Its look is not published here: drawn as a 1.0 m drum of three
    spherical tanks round three small thrusters, an avionics deck and a payload ring. OURS: everything but the width."""
    s = Stage("haps-form")
    R = 0.5
    s.plate_disc("base-under", 0.2, R, "#3A3D43", up=False, seg=48)
    s.barrel("base-edge", 0.2, 0.26, R, "#3A3D43", seg=48)
    s.plate_disc("base", 0.26, R - 0.005, "#8E9399", up=True, seg=48)
    for a in (0, 120, 240):
        c = polar(0.2, a + 60, 0.0)
        s.bell("thruster", 0.2, 0.015, 0.05, 0.16, "#3A3836", x=c[0], z=c[2], seg=14, n=6, p=1.4, inner_col="#1E1E20")
        s.sphere("hydrazine-tank", polar(0.27, a, 0.52), 0.21, "#D9DBDD", seg=24, nlat=12)
    s.truss_band("frame", 0.26, 0.82, R - 0.03, R - 0.03, "#7D838A", n=6, tube=0.02)
    s.plate_disc("deck", 0.82, R, "#C9A24A", up=True, role="foil", seg=48)
    s.plate_disc("deck-under", 0.78, R, "#55595F", up=False, seg=48)
    s.barrel("deck-edge", 0.78, 0.82, R, "#55595F", seg=48)
    for k, a in enumerate(ang_ring(3, 30)):
        s.add("avionics-box", "body", "#43474D", box(polar(0.3, a, 0.89), (0.2, 0.16, 0.14), frame_at(a)))
    s.cone("payload-ring", 0.82, 0.98, 0.32, 0.3, "#2E3034", seg=36)
    return s


def kick_small_form():
    """FORM, a size class: a small solid kick or apogee motor, 0.7 m across and 1.3 m long, the size GCAT gives for the Star 13 to Star 27,
    SVM, MAGE 1, FW-5, Shanxi and the like (0.3-1.0 m across, 0.6-1.5 m long). Worn as 'the kind of thing, not this one' by the small
    motors no build covers; where no picture of the motor is public, the row says so. OURS: the shape (a spherical-ended case, its
    nozzle and a mounting ring)."""
    s = Stage("kick-small-form")
    top = solid_motor(s, 0.0, 0.35, 0.5, 0.45, 0.2, "#CFD1D4", dome_col="#BFC2C6")
    s.ring("mount-ring", top - 0.33, 0.35, 0.06, "#55595F", lift=0.01, seg=40)
    for a in (0, 120, 240):
        s.add("mount-lug", "body", "#3A3D43", box(polar(0.39, a, top - 0.33), (0.08, 0.1, 0.07), frame_at(a)))
    s.cone("fwd-boss", top - 0.04, top + 0.06, 0.12, 0.1, "#55595F", seg=20)
    return s


def kick_large_form():
    """FORM, a size class: a large solid kick or upper-stage motor, 1.5 m across and 2.5 m long, the size GCAT gives for the Star 63, the
    PAM-D2 and the Leasat perigee motors, the FG-46, KM-V, M-40, the Chinese solid launchers' fourth stages and the like (1.0-1.7 m
    across, 1.5-2.7 m long). Worn as 'the kind of thing, not this one'; where no picture of the stage is public, the row says so.
    OURS: the shape (a cylindrical case with domes, its nozzle, a forward adapter cone with boxes)."""
    s = Stage("kick-large-form")
    top = solid_motor(s, 0.0, 0.75, 1.0, 0.7, 0.38, "#D3D5D8", dome_col="#C2C5C9")
    s.ring("aft-ring", 0.7 + 0.34, 0.75, 0.06, "#55595F", lift=0.012, seg=56)
    s.ring("fwd-ring", top - 0.34, 0.75, 0.06, "#55595F", lift=0.012, seg=56)
    s.barrel("adapter-skirt", top - 0.34, top + 0.15, 0.62, "#43474D", seg=56)
    for k, a in enumerate(ang_ring(6, 0)):
        skin_box(s, "adapter-box-%d" % k, top - 0.05, a, 0.62, (0.22, 0.2, 0.12), "#C9CCCF" if k % 2 else "#2E3034")
    s.plate_disc("adapter-top", top + 0.15, 0.62, "#8E9399", seg=56, r_in=0.3)
    s.pad("raceway", 0.7 + 0.34 + 0.5, 90, 0.75, (0.08, 0.7, 0.04), "#B9BDC2")
    return s


def liquid_form(name, R, top, re, bell_len, tank_col, n_eng=1):
    """A liquid upper stage as a kind: engine(s) under the aft dome and thrust frame, the tank barrel with its welds, raceway and lines,
    a forward equipment ring with boxes and the payload adapter."""
    s = Stage(name)
    yt = bell_len
    xs = [0.0] if n_eng == 1 else [-R * 0.3, R * 0.3]
    for x in xs:
        s.engine_head("engine", yt, re * 0.35, re * 0.9, "#6F747B", x=x, line_col="#B5BAC1")
        s.bell("engine-bell", yt, re * 0.18, re, bell_len, "#4A4A4C", x=x, seg=44, n=16, p=1.7, ribs=6, inner_col="#1E1F21")
    ya = yt + re * 0.9 + 0.1
    s.struts("thrust-frame", [V(x, yt + re * 0.8, dz) for x in xs for dz in (-0.15, 0.15)],
             [polar(R * 0.85, a, ya + R * 0.35) for a in (30, 150, 210, 330)], "#8E949B", r=max(0.03, R * 0.025))
    ytank = ya + R * 0.45
    dome_c(s, "aft-dome", ytank, R - 0.01, R * 0.45, "#A9AEB5", up=False, seg=72, n=8, cap_r=R * 0.25)
    for a in (60, 240):
        s.bottle("pressurant", polar(R * 0.55, a, ytank - R * 0.32), R * 0.13, "#D9DBDD")
    s.ring("aft-ring", ytank, R, 0.06, "#6F747B", lift=0.015, seg=80)
    yfwd = top - max(0.5, R * 0.35)
    s.barrel("tank", ytank, yfwd, R, tank_col, seg=80, welds=3, weld_col="#9AA0A8", weld_w=0.035, panels=4, tint=0.03)
    s.pad("raceway", (ytank + yfwd) / 2, 90, R, (0.14, (yfwd - ytank) * 0.85, 0.07), "#C9CCCF")
    s.pad("line", (ytank + yfwd) / 2, 270, R, (0.1, (yfwd - ytank) * 0.8, 0.09), "#B5BAC1")
    s.ring("fwd-ring", yfwd, R, 0.06, "#6F747B", lift=0.015, seg=80)
    s.barrel("equipment-ring", yfwd, top - 0.1, R, "#55595F", seg=80)
    for k, a in enumerate(ang_ring(8, 22.5)):
        s.pad("equipment-box-%d" % k, (yfwd + top - 0.1) / 2, a, R, (min(0.5, R * 0.3), min(0.3, (top - 0.1 - yfwd) * 0.6), 0.08),
              "#C9CCCF" if k % 2 else "#2E3034")
    for a in (45, 225):
        s.thruster_pod("rcs", yfwd - 0.2, a, R, "#55595F", BLACK, n=2, size=(0.2, 0.12, 0.1))
    s.plate_disc("deck", top - 0.1, R, "#8E9399", seg=80, r_in=R * 0.5)
    s.cone("payload-adapter", top - 0.1, top, R * 0.5, R * 0.45, "#3A3D43", seg=56)
    s.plate_disc("payload-plate", top, R * 0.45, "#2E3034", seg=56)
    return s


def liquid_small_form():
    """FORM, a size class: a small liquid upper stage, 1.8 m across and 5.0 m long (GCAT: the Falcon 1 and Firefly Alpha second stages,
    1.7-1.8 m by 4.5-5.8 m; the KSLV-II and Long March 6 third stages, 2.25-2.6 m by 4.0 m; the Electron second stage, 1.2 m by 2.4 m; the
    AVUM and the Volga, 1.9-2.7 m by 1.0-1.7 m). Worn as 'the kind of thing, not this one'. OURS: the shape."""
    return liquid_form("liquid-small-form", 0.9, 5.0, 0.42, 0.9, "#D9DBDD")


def liquid_medium_form():
    """FORM, a size class: a medium liquid upper stage, 3.35 m across and 10.5 m long (GCAT: the H-I second stage, 2.5 m by 10.3 m; the
    Zhuque-2E, Long March 12B and Long March 6C second stages, 2.9-4.4 m by 8-12 m). Worn as 'the kind of thing, not this one'; the Long
    March 12B's is a form (its size is not published). OURS: the shape."""
    return liquid_form("liquid-medium-form", 1.675, 10.5, 0.6, 1.4, "#E3E5E7")


def liquid_large_form():
    """FORM, a size class: a large liquid upper stage, 5.0 m across and 12.0 m long (GCAT: the Long March 5 second stage, 5.0 m by 10.6 m;
    the Centaur V, 5.4 m by 11.7 m; the SLS ICPS, 5.1 m by 13.7 m; the Ariane 6 ULPM, 5.5 m by 12.1 m; the H3 second stage, 5.2 m by 12.0 m;
    the Long March 10B second stage, 5.0 m). Worn as 'the kind of thing, not this one'. OURS: the shape (two engines)."""
    return liquid_form("liquid-large-form", 2.5, 12.0, 0.6, 1.6, "#E8EAEC", n_eng=2)


def iabs_form():
    """FORM: the Integrated Apogee Boost Subsystem of the DSCS III satellites (catalogue IABS R/B and ATLAS 2 CENTAUR R/B(2), the numbers GCAT
    names 'IABS'): GCAT gives 270 kg and 0.7 m by 2.9 m, two R-4D-11 or R-4D-12 engines. Drawn as a ring 2.9 m across and 0.7 m high with
    its tanks inside, the two R-4D thrusters below and the interface ring above. OURS: everything but the size and the engines' count."""
    s = Stage("iabs-form")
    R = 1.45
    s.barrel("ring", 0.25, 0.75, R, "#C9CCCF", seg=80, stringers=16, stringer_col="#A9AEB5", stringer_w=0.04, stringer_h=0.008)
    inner(s, "ring-in", 0.25, 0.75, R, "#55595F", seg=80)
    s.plate_disc("ring-rim-low", 0.25, R, "#8E9399", up=False, seg=80, r_in=R - 0.05)
    s.plate_disc("ring-rim-top", 0.75, R, "#8E9399", up=True, seg=80, r_in=R - 0.05)
    for k, a in enumerate(ang_ring(4, 45)):
        s.sphere("propellant-tank", polar(0.95, a, 0.5), 0.3, "#E3E5E7" if k % 2 else "#B9BDC2", seg=24, nlat=12)
    for x in (-0.35, 0.35):
        s.bell("r4d", 0.25, 0.02, 0.08, 0.25, "#3A3836", x=x, seg=16, n=6, p=1.5, inner_col="#1E1E20")
        s.add("r4d-valve", "body", "#8E949B", frustum(V(x, 0.25, 0), V(x, 0.4, 0), 0.04, 0.04, 10, caps=True))
    s.struts("engine-beam", [V(-0.35, 0.38, 0), V(0.35, 0.38, 0)], [polar(R - 0.03, 180, 0.4), polar(R - 0.03, 0, 0.4)], "#8E949B", r=0.03)  # the valves' grey: the beams end in them
    for k, a in enumerate(ang_ring(8, 22.5)):
        s.pad("blanket-%d" % k, 0.5, a, R, (0.5, 0.32, 0.03), "#C9A24A", role="foil")
    return s


def adapter_form():
    """FORM, a size class: a dispenser, adapter or plume shield left in orbit (catalogue ATLAS H R/B, ATLAS F R/B, ATLAS R/B, ATLAS 67F R/B,
    the numbers GCAT names the multi-satellite dispenser's plume shield, 'MSD-PS', 1.8 m across; the Ariane 4 SPELDA, the Ariane 6 payload
    adapter, a Scout adapter and the like). Drawn as a shallow cone 1.8 m across with its flange, ribs and fittings. Worn as 'the kind of
    thing, not this one'. OURS: the shape."""
    s = Stage("adapter-form")
    s.cone("shield", 0.0, 0.35, 0.9, 0.45, "#C9CCCF", seg=72)
    Vv, F = frustum((0, 0.0, 0), (0, 0.35, 0), 0.875, 0.425, 72, caps=False)
    s.add("shield-in", "body", "#55595F", (Vv, F[:, ::-1]))
    s.ring("flange", 0.03, 0.9, 0.06, "#7D838A", lift=0.012, seg=72)
    s.ring("top-ring", 0.37, 0.45, 0.05, "#55595F", lift=0.012, seg=56)
    s.plate_disc("top-plate", 0.39, 0.457, "#3A3D43", seg=56, r_in=0.2)
    for k, a in enumerate(ang_ring(12, 0)):
        p0, p1 = polar(0.9 - 0.45 * 0.25, a, 0.35 * 0.25), polar(0.9 - 0.45 * 0.85, a, 0.35 * 0.85)
        n = polar(1.0, a)
        s.add("rib", "body", "#9AA0A8", rod(p0 + n * 0.016, p1 + n * 0.016, 0.015, 6))
    for a in (60, 180, 300):
        s.add("fitting", "body", "#2E3034", box(polar(0.68, a, 0.2), (0.12, 0.1, 0.1), frame_at(a)))
    return s


def small_piece_form():
    """FORM, a size class: a small object catalogued as a rocket body that GCAT names as something else or cannot name (a payload left
    attached, a subsatellite, a cover, a spurious or unidentified entry, a part not yet in GCAT). Drawn as a small drum 0.6 m across with
    a flange and a stub, the size of most such pieces. Worn as 'the kind of thing, not this one'. OURS: the shape."""
    s = Stage("small-piece-form")
    R = 0.3
    s.barrel("drum", 0.0, 0.4, R, "#B9BDC2", seg=40, welds=1, weld_col="#8E949B")
    s.plate_disc("drum-bottom", 0.0, R, "#55595F", up=False, seg=40)
    s.plate_disc("drum-top", 0.4, R, "#8E9399", seg=40)
    s.ring("flange", 0.06, R, 0.05, "#55595F", lift=0.012, seg=40)
    s.add("stub", "body", "#3A3D43", frustum(V(0, 0.39, 0), V(0, 0.55, 0), 0.08, 0.06, 16, caps=True))
    s.pad("panel", 0.22, 90, R, (0.18, 0.18, 0.02), "#C9A24A", role="foil")
    s.pad("panel-2", 0.22, 270, R, (0.18, 0.18, 0.02), "#43474D")
    return s


BUILDERS = {
    "ariane1-h8": ariane1_h8, "ariane23-h10": ariane23_h10, "agena-b": agena_b, "minotaur4-stage4": minotaur4_stage4,
    "centaur-d1t": centaur_d1t, "centaur-2": centaur_2, "s-ivb": s_ivb,
    "soz-motor-form": soz_motor_form, "dnepr-stage3-form": dnepr_stage3_form, "yz-form": yz_form, "burner2-form": burner2_form,
    "star37-form": star37_form, "delta-dsv3-form": delta_dsv3_form, "haps-form": haps_form, "kick-small-form": kick_small_form,
    "kick-large-form": kick_large_form, "liquid-small-form": liquid_small_form, "liquid-medium-form": liquid_medium_form,
    "liquid-large-form": liquid_large_form, "iabs-form": iabs_form, "adapter-form": adapter_form, "small-piece-form": small_piece_form,
}

if __name__ == "__main__":
    names = sys.argv[1:] or list(BUILDERS)
    for name in names:
        st = BUILDERS[name]()
        d = os.path.join(OUT, name)
        js, png, tris, ncol, length = st.export(d)
        print(name, tris, "tris", ncol, "colours", "%.2f m" % length, js, flush=True)
