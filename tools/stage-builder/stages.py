"""The thirteen stages of release 1.4.0 stage r14-m1, each a few dozen calls on stagelib.Stage.

  python3 stages.py <id> [<id> ...]      builds out/<id>/<id>.json  (python3 fastrender.py in.json out.png: six views)
Dimensions are the published ones; each function says where. Colours are ours, read off the photographs
named in the registry row.

SHIPPED (registry/models.yaml, site/models): delta2, centaur3, centaur_d, falcon9, h2a, kosmos3m; pslv (release 1.8.0, rebuilt
from ISRO's own photographs); and in collection D2 (11 Dec 2026), once public photographs became usable as references to look at:
zenit2 (rebuilt: the toroidal kerosene tank round the RD-120, the RD-8 ring), tsyklon3 (the 1 + 4 RD-861), cz2c and cz2d (new),
fregat (new), cz4, blok_dm and breezem. Still not shipped: blok_e (its file vostok-blok-e.glb came from tools/vostok-builder).
"""
import math
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from stagelib import Stage, shade, mix, revolve, UP, DOWN  # noqa: E402
import lib  # noqa: E402
from lib import V, rod, box, frustum, merge, torus  # noqa: E402

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out")

WHITE = "#E8EAEC"
OFFWHITE = "#D9DCDF"
STEEL = "#A9AEB5"
STEEL_D = "#7B8189"
GUNMETAL = "#5C6168"
BLACK = "#26282C"
DARKGREY = "#3A3D43"
GOLD = "#C9A24A"
RED_BOTTLE = "#B8484F"


def ang_ring(n, a0=0.0):
    return [a0 + 360.0 * k / n for k in range(n)]


def polar(r, deg, y=0.0):
    a = math.radians(deg)
    return V(r * math.cos(a), y, r * math.sin(a))


def checker(s, y0, y1, r, n, c1, c2, rows=2, lift=0.012):
    """A ring of alternating tiles (a roll-pattern band) on a cylinder."""
    per = []
    for row in range(rows):
        ya, yb = y0 + (y1 - y0) * row / rows, y0 + (y1 - y0) * (row + 1) / rows
        for k in range(n):
            a0, a1 = 2 * math.pi * k / n, 2 * math.pi * (k + 1) / n
            col = c1 if (k + row) % 2 == 0 else c2
            P = [[(r + lift) * math.cos(a), y, (r + lift) * math.sin(a)] for a in (a0, a1) for y in (ya, yb)]
            # vertices: 0=(a0,ya) 1=(a0,yb) 2=(a1,ya) 3=(a1,yb); angle rises counter-clockwise from +Y
            F = [[0, 3, 1], [0, 2, 3]]
            per.append((col, (np.array(P), np.array(F))))
    for col in (c1, c2):
        s.body("checker", col, merge([m for c, m in per if c == col]))


# ============================================================================================ Delta II
def delta2():
    """Delta II second stage, Delta K: 2.44 m across, 6 m long, one AJ10-118K (Wikipedia, Delta II, which
    cites the Boeing Delta II Payload Planner's Guide). Colours and parts from NASA's photographs KSC-02PD-2058
    and -2059, 'Delta II second stage' (George Shelton) and 'Delta II 7920 second stage': an olive
    primer-green tank barrel between two white flange bands, a bare lower dome with the large red helium
    spheres hung round it, the grey engine bell, the dark guidance section and its white cap ring."""
    s = Stage("delta2-second-stage")
    R = 1.22
    GREEN = "#6F8352"
    yd = 2.35  # equator of the lower dome
    s.engine_head("aj10", 1.28, 0.17, 0.34, GUNMETAL, line_col=STEEL)
    s.bell_ext("aj10-bell", 1.28, 0.13, 0.50, 1.28, 0.62, "#8A9098", "#5A5F66", seg=40, n=16, p=1.6,
               ribs_fixed=6, ribs_ext=0, joint_col=STEEL_D)
    s.cone("engine-blanket", 1.30, 1.78, 0.30, 0.62, "#B9BEC6", role="foil", seg=32)
    for a in (35, 215):  # the two gimbal actuators
        s.body("actuator", STEEL, rod(polar(0.5, a, 1.95), polar(0.17, a + 10, 1.4), 0.035, 8))
    s.dome("lower-dome", yd, R, 0.85, "#7C828A", up=False, seg=48, n=10, welds=2)
    s.barrel("aft-band", yd, yd + 0.3, R + 0.02, WHITE, seg=48)
    s.ring("aft-flange", yd, R, 0.06, STEEL, lift=0.045, seg=48)
    s.barrel("tank", yd + 0.3, 4.55, R, GREEN, seg=48, welds=3, weld_col=shade(GREEN, 0.8), panels=4, tint=0.04)
    s.pad("tunnel", 3.6, 100, R, (0.16, 1.7, 0.07), shade(GREEN, 0.7))
    s.pad("tunnel2", 3.6, 262, R, (0.12, 1.7, 0.05), shade(GREEN, 0.78))
    s.barrel("fwd-band", 4.55, 4.85, R + 0.02, WHITE, seg=48)
    s.ring("fwd-flange", 4.85, R, 0.07, STEEL, lift=0.05, seg=48)
    s.cone("fwd-step", 4.87, 5.05, R - 0.02, 1.0, "#9AA0A6", seg=48)
    s.barrel("guidance", 5.05, 5.55, 1.0, "#3C4047", seg=40, welds=1)
    for k, a in enumerate(ang_ring(6, 12)):
        s.pad("bay-%d" % k, 5.30, a, 1.0, (0.36, 0.30, 0.07), "#B7BCC3" if k % 2 else "#8A9098")
    s.cone("cap-cone", 5.55, 5.7, 1.0, 0.96, WHITE, seg=40)
    s.barrel("cap-ring", 5.7, 6.0, 0.97, WHITE, seg=40)
    s.plate_disc("cap", 6.0, 0.97, "#C9CDD2", seg=40)
    # the red helium spheres hung round the dome (two large, two small) on struts
    for a, r, y, rr in ((20, 0.32, 1.95, 1.10), (200, 0.32, 1.95, 1.10), (110, 0.22, 1.80, 0.98), (290, 0.22, 1.80, 0.98)):
        c = polar(rr, a, y)
        s.bottle("he-bottle", c, r, RED_BOTTLE)
        s.body("bottle-strut", STEEL_D, rod(c + V(0, r * 0.9, 0), polar(R - 0.05, a, yd - 0.05), 0.03, 6))
        s.body("bottle-strut2", STEEL_D, rod(c, polar(0.55, a, 1.55), 0.025, 6))
    for a in (60, 150, 240, 330):
        s.pipe("fuel-line", [polar(1.05, a, yd - 0.1), polar(0.82, a, 1.95), polar(0.32, a, 1.55)], 0.028, "#AEB3BA")
    for a in (45, 135, 225, 315):
        s.thruster_pod("n2-pod", yd + 0.18, a, R + 0.02, "#50555C", BLACK)
    return s


# ============================================================================================ Centaur III
def centaur3():
    """Common Centaur (Centaur III) of Atlas V: 3.05 m across and 12.68 m long with one RL10 (ULA Atlas V
    Launch Services User's Guide 2010, as Wikipedia 'Centaur (rocket stage)' cites it; engine 2.32 m long and 1.53
    m across at the exit). Photographs: the Space Force pictures of the Centaur at Los Angeles AFB (public
    domain), NASA/SDASM pictures of Centaur tanks and tube-wall bells."""
    s = Stage("atlas5-centaur")
    R = 1.525
    yt = 2.32  # throat plane
    s.engine_head("rl10", yt, 0.36, 0.34, "#70757C", line_col="#999DA3")
    s.bell_ext("rl10-bell", yt, 0.15, 0.765, 2.32, 1.05, "#8C9096", "#2B2D31", seg=48, n=26, p=1.7,
               ribs_fixed=14, ribs_ext=7, joint_col="#6C727A")
    for a in (60, 180, 300):
        s.body("actuator", STEEL, rod(polar(0.55, a, 2.85), polar(0.28, a, 2.35), 0.035, 8))
    ya = 3.35
    s.dome("aft-dome", ya, R, 0.95, "#868A90", up=False, seg=64, n=10, welds=3)
    s.cone("engine-foil", 2.5, 2.95, 0.52, 0.34, "#C8CDD4", role="foil", seg=32)
    for k in range(6):
        a = 60 * k + 15
        s.body("dome-tab", STEEL_D, box(polar(1.05, a, ya - 0.45), (0.5, 0.05, 0.14), lib.rot("y", -a)))
    s.barrel("lh2", ya, 9.5, R, "#8F9398", seg=64, welds=6, weld_col="#72777C", panels=6, tint=0.025, weld_w=0.04)
    s.ring("intermediate-bulkhead", 9.5, R, 0.1, "#7F858C", lift=0.025, seg=64)
    s.barrel("lox", 9.5, 10.9, R, "#93979C", seg=64, welds=1, weld_col="#72777C", panels=2, tint=0.025, weld_w=0.04)
    s.dome("fwd-dome", 10.9, R, 0.62, "#868A90", up=True, seg=64, n=8, welds=2)
    for a in (80, 235):
        s.pad("fill-line", 6.8, a, R, (0.09, 6.4, 0.09), "#7B8086")
    s.pad("cable-duct", 6.2, 150, R, (0.2, 7.4, 0.06), "#C9CDD2")
    for a in (30, 120, 210, 300):
        s.thruster_pod("rcs", ya + 0.1, a, R, "#43474D", BLACK, n=2)
    s.barrel("fwd-adapter", 11.25, 12.55, 1.42, "#E2E5E8", seg=56, welds=1, weld_col="#989CA1")
    s.cone("fwd-adapter-cone", 11.15, 11.25, R, 1.42, "#989CA1", seg=56)
    for k, a in enumerate(ang_ring(5, 20)):
        s.pad("avionics-%d" % k, 11.9, a, 1.42, (0.55, 0.42, 0.18), "#CDD1D6" if k % 2 else "#7C8188")
    s.ring("payload-ring", 12.6, 1.42, 0.12, "#7B8189", lift=0.03, seg=56)
    s.plate_disc("fwd-plate", 12.66, 1.45, "#6C727A", seg=56)
    s.foil_patches("fwd-foil", 11.35, 12.45, 1.42, GOLD, 5, seed=3, size=(0.55, 0.3))
    for a in (0, 120, 240):
        s.bottle("he", polar(1.0, a + 30, ya - 0.2), 0.19, "#CBD0D6")
    return s


# ============================================================================================ Centaur D
def centaur_d():
    """Centaur D / D-1A of Atlas-Centaur and Titan-Centaur: 3.05 m (10 ft) across, 9.6 m (31.5 ft) long,
    two RL10A-3 engines, four 6 lbf hydrazine thrusters (NASA NTRS 19750004937, Titan IIIE/Centaur D-1T
    Systems Summary, as Wikipedia 'Centaur (rocket stage)' quotes it). Photographs: NASA Lewis 'Centaur 6A
    ... Space Power Chambers Shop Area' (GRC-1964-C-71099; the ribbed stainless aft bulkhead, two corrugated
    bells), 'Centaur 1964 71100L', SDASM 'Centaur Removal From Transporter into Work Stand' (forward equipment)."""
    s = Stage("centaur-d")
    R = 1.525
    # two RL10A-3: fixed bells, 1.5 m long, 1.0 m exit, canted 4 degrees outward, with their pump heads
    for sx, tilt in ((-1, 4.0), (1, -4.0)):
        x = sx * 0.50
        s.engine_head("rl10", 1.6, 0.25, 0.30, "#70757C", x=x, line_col="#999DA3")
        s.bell("rl10-bell", 1.6, 0.10, 0.50, 1.55, "#93979C", x=x, seg=40, n=22, p=1.7, ribs=18,
               rib_col="#798086", tilt=(0, tilt), inner_col="#6A7078")
        s.body("actuator", STEEL, rod(V(x + sx * 0.38, 2.4, 0.0), V(x + sx * 0.2, 1.65, 0.0), 0.03, 8))
        s.body("duct", "#7B8086", rod(V(x * 1.6, 2.2, 0.6), V(x, 1.75, 0.18), 0.06, 8))
        s.body("duct2", "#7B8086", rod(V(x * 1.6, 2.2, -0.6), V(x, 1.75, -0.18), 0.06, 8))
    ya = 2.75
    s.dome("aft-bulkhead", ya, R, 0.95, "#8C9096", up=False, seg=64, n=10, welds=4)
    for k in range(14):  # the rows of doubler tabs on the aft bulkhead
        a = 360 * k / 14 + 8
        s.body("doubler", "#6F747A", box(polar(1.18, a, ya - 0.5), (0.34, 0.04, 0.10), lib.rot("y", -a)))
        s.body("doubler", "#6F747A", box(polar(0.82, a + 12, ya - 0.78), (0.26, 0.04, 0.08), lib.rot("y", -a - 12)))
    s.barrel("lh2", ya, 6.35, R, "#94989D", seg=64, welds=5, weld_col="#72777C", panels=5, tint=0.03, weld_w=0.045)
    s.ring("intermediate-bulkhead", 6.35, R, 0.12, "#80868D", lift=0.03, seg=64)
    s.barrel("lox", 6.35, 7.45, R, "#989CA2", seg=64, welds=1, weld_col="#72777C", panels=2, tint=0.03, weld_w=0.045)
    s.dome("fwd-bulkhead", 7.45, R, 0.62, "#8C9096", up=True, seg=64, n=8, welds=2)
    for a in (90, 250):
        s.pad("line", 4.8, a, R, (0.08, 4.2, 0.08), "#7B8086")
    # forward equipment: a ring of boxes on a truss, gold and silver foil over the guidance package
    s.truss_band("fwd-truss", 8.0, 8.55, R, R, "#7C8188", n=12, tube=0.03)
    for k, a in enumerate(ang_ring(8, 10)):
        s.pad("equip-%d" % k, 8.9, a, 1.42, (0.5, 0.5, 0.22), "#E4E7EA" if k % 3 else "#C9CDD2")
    s.barrel("fwd-skin", 8.55, 9.45, 1.42, "#D8DCE0", seg=56)
    s.foil_patches("fwd-foil", 8.6, 9.4, 1.42, GOLD, 7, seed=5, size=(0.6, 0.4))
    s.foil_patches("fwd-silver", 8.6, 9.4, 1.42, "#C8CDD4", 6, seed=9, size=(0.5, 0.4))
    s.ring("fwd-ring", 9.5, 1.42, 0.12, "#7B8189", lift=0.03, seg=56)
    s.plate_disc("fwd-plate", 9.56, 1.45, "#6C727A", seg=56)
    for a in (40, 140, 220, 320):
        s.thruster_pod("hydrazine", ya + 0.1, a, R, "#43474D", BLACK, n=1)
    return s


# ============================================================================================ Falcon 9
def falcon9():
    """Falcon 9 second stage (Full Thrust): 3.7 m across, 13.8 m long including the engine (Wikipedia, Falcon 9,
    'Second stage' table, which quotes SpaceX). One Merlin Vacuum with its niobium nozzle extension.
    Photographs: Commons 'Falcon 9 second stage fuel tank' (white tank barrel), 'Merlin nozzle' (the bell),
    SpaceX's Thaicom 8 pictures on Commons (CC0): white skin, the cable raceway, the black engine section."""
    s = Stage("falcon9-second-stage")
    R = 1.83
    WH = "#EDEFF0"
    yt = 3.05
    s.engine_head("mvac", yt, 0.42, 0.52, "#6E7279", line_col="#B5BAC1")
    s.bell_ext("mvac-bell", yt, 0.19, 1.34, 3.05, 1.0, "#B7BBC1", "#3B3D42", seg=64, n=30, p=1.9,
               ribs_fixed=9, ribs_ext=12, joint_col="#7A7F86")
    s.cone("thrust-skirt", 2.55, 3.95, 1.05, R, "#2E3034", seg=64)
    s.barrel("engine-band", 3.95, 4.95, R, "#2A2B2F", seg=64, welds=1, weld_col="#1F2023")
    s.ring("band-top", 4.95, R, 0.05, "#56595E", lift=0.015, seg=64)
    s.barrel("rp1", 4.95, 8.0, R, WH, seg=64, welds=2, weld_col="#C9CCCF", panels=3, tint=0.012, weld_w=0.05)
    s.ring("common-bulkhead", 8.0, R, 0.07, "#D0D3D6", lift=0.02, seg=64)
    s.barrel("lox", 8.0, 12.45, R, WH, seg=64, welds=3, weld_col="#C9CCCF", panels=4, tint=0.012, weld_w=0.05)
    s.dome("fwd-dome", 12.45, R, 0.62, "#E6E8EA", up=True, seg=64, n=8, welds=1)
    s.cone("paf-cone", 12.95, 13.3, 1.18, 1.0, "#303236", seg=48)
    s.barrel("paf", 13.3, 13.8, 1.0, "#26282C", seg=48, welds=1, weld_col="#4A4C52")
    s.ring("paf-lip", 13.8, 1.0, 0.06, "#7E8289", lift=0.03, seg=48)
    s.plate_disc("paf-plate", 13.8, 1.0, "#34363A", seg=48)
    s.pad("raceway", 8.7, 95, R, (0.22, 7.6, 0.07), "#DADDE0")
    for k in range(9):
        s.pad("bracket", 5.2 + k * 0.82, 95, R, (0.28, 0.08, 0.1), "#BDC1C5")
    s.pad("conduit", 8.4, 275, R, (0.10, 8.2, 0.05), "#D4D7DA")
    for a in (20, 200):
        s.thruster_pod("gn2-top", 12.2, a, R, "#2C2D31", "#101114", n=2, size=(0.34, 0.2, 0.12))
    for a in (110, 290):
        s.thruster_pod("gn2-bot", 4.3, a, R, "#2C2D31", "#101114", n=2, size=(0.34, 0.2, 0.12))
    for a in (60, 240):
        s.body("antenna", "#C7CACE", box(polar(R + 0.08, a, 12.0), (0.05, 0.5, 0.16), lib.rot("y", -a)))
    s.foil_patches("heat-patch", 9.0, 11.0, R, "#CFC9C0", 3, seed=11, size=(0.6, 0.8), amp=0.004, lift=0.006)
    return s


# ============================================================================================ H-IIA
def h2a():
    """H-IIA second stage: 4 m across, 9.2 m long, one LE-5B (Wikipedia, H-IIA, Second stage table, which
    quotes JAXA). Photographs: Commons 'H-IIA F34/F35 2nd stage' and 'F36 2nd stage' (CC BY 4.0, Quasi-Zenith
    Satellite System website, Cabinet Office of Japan): the cream sprayed-insulation skin, the metal
    forward flange ring with its bolt circle, the vent loop on the forward dome, the black open aft skirt.
    The H-IIA family drawing (Ofuku, CC BY 3.0) for the dark bands."""
    s = Stage("h2a-second-stage")
    R = 2.0
    TAN = "#CDB68C"
    yt = 2.45
    s.engine_head("le5b", yt, 0.45, 0.42, "#7C8189", line_col="#B5BAC1")
    s.bell_ext("le5b-bell", yt, 0.17, 0.80, 2.45, 0.95, "#BDB5A8", "#202226", seg=56, n=26, p=1.8,
               ribs_fixed=7, ribs_ext=0, joint_col="#6C7077")
    for a in (70, 250):
        s.body("actuator", STEEL, rod(polar(0.62, a, 3.0), polar(0.30, a, 2.55), 0.04, 8))
    s.barrel("aft-skirt", 2.9, 4.2, R, "#34363B", seg=64, welds=1, weld_col="#4B4E55")
    s.dome("aft-dome", 4.2, R * 0.98, 1.25, "#B9A47F", up=False, seg=64, n=8, welds=2)
    s.ring("aft-flange", 4.2, R, 0.1, "#9A9FA7", lift=0.03, seg=64)
    s.barrel("tank", 4.2, 8.15, R, TAN, seg=64, welds=4, weld_col="#B39E78", panels=6, tint=0.03, weld_w=0.05)
    s.ring("fwd-flange", 8.15, R, 0.16, "#A7ACB3", lift=0.045, seg=64)
    s.dome("fwd-dome", 8.15, R * 0.98, 1.05, "#CBB48A", up=True, seg=64, n=8, welds=1)
    for k in range(48):
        a = 360 * k / 48
        s.body("bolt", "#6C7077", box(polar(R + 0.02, a, 8.24), (0.07, 0.05, 0.07), lib.rot("y", -a)))
    s.pipe("vent-loop", [polar(0.55, a, 9.18 + 0.03) for a in range(0, 361, 30)], 0.035, "#B9BEC5")
    s.pipe("vent-pipe", [polar(0.55, 0, 9.2), polar(1.1, 0, 9.0), polar(1.7, 0, 8.4), polar(R + 0.04, 0, 8.1)], 0.035, "#B9BEC5")
    s.pad("cable", 6.2, 160, R, (0.2, 3.5, 0.06), "#CFC2A8")
    s.pad("cable2", 6.2, 330, R, (0.14, 3.5, 0.05), "#C2B290")
    for a in (35, 125, 215, 305):
        s.thruster_pod("rcs", 3.3, a, R, "#3C3F45", "#15161A", n=2, size=(0.4, 0.25, 0.15))
    return s


# ============================================================================================ Kosmos-3M
def kosmos3m():
    """Kosmos-3M second stage (the 'Kosmos-2' stage of 11K65M): 2.4 m across, 6.0 m long, one 11D49 (Encyclopedia
    Astronautica, 'Kosmos 11K65M': 'Diameter 2.40 m; Length 6.00 m; 1,435 kg empty'). Photographs: Commons
    'Cosmos3M.jpg' (Trash777, CC BY-SA 4.0) and 'Kosmos rocket.jpg' (Dmitry Shipulja, CC0): the white
    skin with orange belts, the grey instrument section with the two long cylinders on its side and the
    checkerboard roll band at the top; the infographic (Julio Perez Suarez, CC BY-SA 3.0) for the 11D49
    with its steering nozzles."""
    s = Stage("kosmos3m-second-stage")
    R = 1.2
    ORANGE = "#D9692A"
    GREYB = "#7C8087"
    yt = 1.05
    s.engine_head("11d49", yt, 0.22, 0.28, "#7C8087", line_col="#B5BAC1")
    s.bell("11d49-bell", yt, 0.09, 0.40, 0.95, "#A9AEB5", seg=36, n=16, p=1.7, ribs=7, inner_col="#55595F")
    for k, a in enumerate(ang_ring(4, 45)):  # the four steering nozzles of the turbine exhaust
        p = polar(0.62, a, 1.12)
        s.bell("steer-%d" % k, 1.12, 0.03, 0.10, 0.40, "#8A9098", x=p[0], z=p[2], seg=16, n=8, tilt=(0, 0), inner_col="#3A3D42")
        s.body("steer-pipe", STEEL_D, rod(polar(0.22, a, 1.25), polar(0.62, a, 1.15), 0.03, 6))
    ya = 1.75
    s.dome("aft-dome", ya, R, 0.62, "#B5BAC1", up=False, seg=56, n=8, welds=1)
    # white skin with two orange belts: the belts are the skin itself, not a layer on it (no z-fighting at close-up)
    segs = [(ya, 2.25, "#E7E9EB"), (2.25, 2.7, ORANGE), (2.7, 3.55, "#E7E9EB"), (3.55, 4.0, ORANGE), (4.0, 4.55, "#E7E9EB")]
    for k, (a, b, col) in enumerate(segs):
        s.barrel("tank-%d" % k, a, b, R, col, seg=56, panels=2 if b - a > 0.6 else 1, tint=0.015 if col != ORANGE else 0.0)
        if k:
            s.add("seam", "body", "#B9BCBF", frustum((0, a - 0.015, 0), (0, a + 0.015, 0), R + 0.012, R + 0.012, 56, caps=False))
    s.ring("tank-joint", 4.55, R, 0.1, "#9AA0A8", lift=0.02, seg=56)
    s.barrel("instrument", 4.55, 5.55, R, GREYB, seg=56, welds=1, weld_col="#5F6369")
    checker(s, 5.15, 5.55, R, 28, "#E7E9EB", "#26282C", rows=2)
    for a in (30, 150):  # the two long low-thrust tanks on the instrument section
        s.body("lt-tank", "#5C6168", frustum(polar(R + 0.14, a, 4.65), polar(R + 0.14, a, 5.45), 0.12, 0.12, 16, caps=True))
        s.body("lt-clamp", "#8A9098", frustum(polar(R + 0.14, a, 4.85), polar(R + 0.14, a, 4.9), 0.135, 0.135, 16, caps=False))
        s.body("lt-clamp", "#8A9098", frustum(polar(R + 0.14, a, 5.2), polar(R + 0.14, a, 5.25), 0.135, 0.135, 16, caps=False))
    s.pad("duct", 5.0, 250, R, (0.14, 1.0, 0.05), "#55595F")
    s.cone("adapter", 5.55, 6.0, R, 0.95, "#8A9098", seg=56)
    s.ring("adapter-ring", 6.0, 0.95, 0.08, "#C9CDD2", lift=0.02, seg=56)
    s.plate_disc("adapter-plate", 6.04, 0.97, "#5C6168", seg=56)
    for a in (0, 90, 180, 270):
        s.thruster_pod("ctl", 2.0, a + 45, R, "#43474D", BLACK, n=2, size=(0.28, 0.2, 0.1))
    return s


# ============================================================================================ Zenit-2
def zenit2():
    """Zenit-2 second stage 11S772 (SL-16 R/B), rebuilt 11 Dec 2026 (collection D2) from the stage's published layout.
    DIMENSIONS: 11.047 m long, 3.900 m across, 8.9 t dry (RussianSpaceWeb 'Zenit stage 2'; GCAT 11.1 m, 9 300 kg). LAYOUT, top to
    bottom, as RussianSpaceWeb describes it: the instrument section (control system in pressurised containers), the LOX tank, a
    welded intertank, the KEROSENE TANK, A TORUS WITH THE RD-120 NESTED UP THROUGH ITS MIDDLE, and the aluminium tail section
    carrying the RD-8. The RD-120 is one fixed chamber 3.87 m long with an exit about 1.95 m across (Wikipedia 'RD-120'); the RD-8
    is a ring unit 4.0 m across with four single-axis gimballed chambers at its rim, the main bell passing through its hole
    (Wikipedia 'RD-8'; the museum photograph Commons '11D513.jpg', CC BY 4.0, looked at). The truss between the stages stays on
    stage 1, so the stage in orbit ends in a clean skirt. Colours (D2 finish, 12 Dec 2026): a pale grey-green enamel, a darker
    grey-green intertank and tail, a black instrument section under the fairing (NASA's photographs 'Zenit-2 rocket erected.jpg' and
    'Zenit-2 rocket ready for launch.jpg', PD; no written livery: the shades are ours). The chamber sizes of the RD-8 are ours, read off the museum photograph."""
    s = Stage("zenit2-second-stage")
    R = 1.95
    SKIN = "#D9DCD1"     # D2 finish: the pale grey-green of Zenit's enamel (Commons 'Zenit-2 rocket erected.jpg', '...ready for launch.jpg', PD)
    METAL = "#959B92"    # the bare intertank and tail read a darker grey-green beside it
    # The RD-120: its head up inside the torus, the bell hanging below the skirt.
    yt = 2.55
    s.engine_head("rd120", yt + 0.55, 0.36, 0.6, "#6F747B", pump_col="#8A8F96", line_col="#B5BAC1")
    s.bell("rd120-bell", yt, 0.14, 0.975, 2.55, "#8E939A", seg=44, n=18, p=1.75, ribs=12, inner_col="#3E4247")
    # The RD-8: four gimballed chambers on short booms at the rim of the tail, each turned a little (they swivel through +-33 degrees)
    for k, a in enumerate(ang_ring(4, 45)):
        p = polar(1.72, a, 1.55)
        s.bell("rd8-%d" % k, 1.55, 0.05, 0.16, 0.62, "#7E848C", x=p[0], z=p[2], seg=18, n=8, tilt=(0, 0), inner_col="#33363A", ribs=2)
        s.engine_head("rd8-head-%d" % k, 1.62, 0.09, 0.16, "#5C6168", x=p[0], z=p[2], seg=12, lines=2)
        s.body("rd8-boom", STEEL_D, rod(polar(1.95, a, 1.9), p + V(0, 0.12, 0), 0.05, 8))
        s.body("rd8-boom", STEEL_D, rod(polar(1.95, a + 9, 1.75), p + V(0, 0.05, 0), 0.035, 6))
    # The RD-8 ring itself (the turbopump and gas generator run round it) under the skirt.
    s.toroid("rd8-ring", 1.86, 1.55, 0.13, "#6C7178", seg=64, side=10, squash=0.9)
    # The tail: an open aluminium skirt; inside it, the underside of the kerosene torus round the engine.
    s.barrel("tail-skirt", 1.75, 3.45, R, METAL, seg=56, welds=2, weld_col="#838A80", panels=8, tint=0.03)
    s.ring("tail-lip", 1.75, R, 0.07, "#767C73", lift=0.025, seg=56)
    s.toroid("kerosene-torus", 3.45, 1.25, 0.68, "#C4C8BD", seg=56, side=14, squash=0.95, welds=1)
    for a in (20, 110, 200, 290):   # the four 15D4 solid separation motors at the tail
        s.body("sep-motor", "#4A4E54", frustum(polar(R + 0.12, a, 1.95), polar(R + 0.12, a, 2.75), 0.11, 0.11, 14, caps=True))
        s.body("sep-motor-nozzle", "#2E3135", frustum(polar(R + 0.12, a, 1.95), polar(R + 0.12, a, 1.82), 0.11, 0.08, 14, caps=True))
    # The kerosene tank's outer wall, the intertank and the LOX tank.
    s.cone("thrust-cone", 3.0, 4.05, 0.55, 0.34, "#7A7E84", seg=48)          # the engine's mount up through the torus' hole
    s.dome("lox-aft-dome", 4.45, R - 0.03, 0.32, "#B1B6AA", up=False, seg=56, n=8)  # closes the hull above the torus
    s.barrel("fuel-wall", 3.45, 4.45, R, SKIN, seg=56, welds=1, weld_col="#B6BAAE", panels=6, tint=0.02)
    s.barrel("intertank", 4.45, 5.25, R, METAL, seg=56, welds=2, weld_col="#7F867C", panels=12, tint=0.04)
    s.barrel("lox-tank", 5.25, 9.65, R, SKIN, seg=56, welds=4, weld_col="#B6BAAE", panels=6, tint=0.02, weld_w=0.045)
    s.pad("cable-tunnel", 7.2, 115, R, (0.24, 6.6, 0.09), "#C8CCC0")
    s.pad("lox-feed-fairing", 5.0, 300, R, (0.3, 1.2, 0.12), "#B9BDB1")
    # The instrument section: a darker ring with the pressurised containers and their access hatches, then the adapter.
    s.barrel("instrument", 9.65, 10.45, R, "#2D3033", seg=56, welds=1, weld_col="#1F2124")   # the black band under the fairing, both photographs
    for k, a in enumerate(ang_ring(10, 8)):
        s.pad("hatch-%d" % k, 10.05, a, R, (0.42, 0.4, 0.06), "#45494E")
    for a in (60, 240):
        s.pad("antenna", 10.2, a, R, (0.16, 0.16, 0.22), "#2A2C30")
    s.cone("adapter", 10.45, 10.95, R, 1.45, "#9AA096", seg=56)
    s.ring("adapter-ring", 10.95, 1.45, 0.1, "#5C6168", lift=0.02, seg=64)
    s.plate_disc("adapter-plate", 11.047, 1.45, "#3A3D43", seg=64)
    return s


# ============================================================================================ Blok E
def blok_e():
    """Vostok upper stage, Blok E (SL-3 R/B): 2.56 m across, 2.84 m long, one RD-0109 (Wikipedia,
    'Vostok (rocket family)': third stage 2.56 m, 2.84 m, 1,440 kg empty; RD-0109 1.555 m long, 0.733 m across).
    The four vernier nozzles and the RD-0109 as the cutaway 'Block-E rocket stage' (Alexander Mokletsov, CC BY-SA 3.0) shows
    them; skin and truss simplified."""
    s = Stage("blok-e")
    R = 1.28
    yt = 1.15
    s.engine_head("rd0109", yt, 0.2, 0.3, "#6F747B", line_col="#B5BAC1")
    s.bell("rd0109-bell", yt, 0.09, 0.36, 0.95, "#9AA0A8", seg=36, n=16, p=1.7, ribs=6, inner_col="#4C5056")
    for k, a in enumerate(ang_ring(4, 45)):
        p = polar(0.52, a, yt + 0.12)
        s.bell("vern-%d" % k, yt + 0.12, 0.04, 0.12, 0.5, "#8A9098", x=p[0], z=p[2], seg=16, n=8, inner_col="#3A3D42")
    s.truss_band("tail-truss", 0.75, 1.55, 0.55, R, "#8A9098", n=12, tube=0.035)
    s.dome("aft-dome", 1.55, R, 0.35, "#9AA0A8", up=False, seg=56, n=6)
    s.barrel("hull", 1.55, 2.5, R, "#A9ABA6", seg=56, welds=2, weld_col="#81837F", panels=3, tint=0.03)
    s.cone("nose-cone", 2.5, 2.84, R, 0.9, "#8E908B", seg=56)
    s.ring("adapter", 2.84, 0.9, 0.08, "#C9CDD2", lift=0.02, seg=48)
    s.plate_disc("cap", 2.88, 0.92, "#5C6168", seg=48)
    for a in (45, 225):
        s.pad("tank-bump", 2.0, a, R, (0.5, 0.7, 0.12), "#8E908B")
    return s


# ============================================================================================ Tsyklon-3
def tsyklon3():
    """Tsyklon-3 third stage S5M (11S693; SL-14 R/B), refined 11 Dec 2026 (collection D2). About 2.7 m tall and 2.3 m across, 1.4 to
    1.6 t dry (GCAT 2.8 x 2.2 m; Astronautix 2.6 x 2.3 m; Bruegge 2.72 x 2.42 m: the middle is drawn). One RD-861: a fixed main chamber
    1.56 m long and 1.53 m across at the exit, and FOUR SMALL STEERING NOZZLES fed by the gas generator's exhaust, the '1 + 4' layout
    (Wikipedia 'RD-861'). Squat: the big bell is more than half the stage's height. The whole vehicle on display in Dnipro (Commons
    'Tsyklon-3.JPG', CC0) and the dimensioned drawing 'Tsyklon-3 sizes' (CC BY-SA 3.0) were looked at for the skirt and the light grey
    finish. The four small solid motors on the side (an ADU-600 set) are reported, not confirmed: drawn small."""
    s = Stage("tsyklon3-third-stage")
    R = 1.15
    yt = 1.56                     # the RD-861's throat: its 1.56 m bell hangs to y = 0, the stage's foot
    s.engine_head("rd861", yt + 0.05, 0.3, 0.32, "#6F747B", pump_col="#8A8F96", line_col="#B5BAC1")
    s.bell("rd861-bell", yt, 0.13, 0.765, 1.56, "#979CA3", seg=48, n=20, p=1.75, ribs=9, inner_col="#3F4348")
    for k, a in enumerate(ang_ring(4, 45)):     # the four steering nozzles, on stubs from the turbine exhaust manifold
        p = polar(0.8, a, yt - 0.02)
        s.bell("steer-%d" % k, yt - 0.02, 0.035, 0.1, 0.36, "#80868E", x=p[0], z=p[2], seg=14, n=8, tilt=(0, 0), inner_col="#33363A")
        s.body("steer-duct", STEEL_D, rod(polar(0.3, a, yt + 0.12), p + V(0, 0.05, 0), 0.035, 8))
    s.cone("aft-skirt", 1.5, 1.82, 0.98, R, "#9EA3A9", seg=64)
    s.ring("skirt-lip", 1.5, 0.98, 0.05, "#74797F", lift=0.02, seg=56)
    s.dome("aft-dome", 1.82, R, 0.3, "#B5B9BE", up=False, seg=64, n=8, welds=1)
    s.barrel("tank", 1.82, 2.4, R, "#D2D4D2", seg=64, welds=1, weld_col="#A8AAA8", panels=4, tint=0.025)
    s.pad("cable", 2.1, 200, R, (0.16, 0.5, 0.06), "#BFC1BF")
    for a in (35, 125, 215, 305):   # the small solid motors (reported, ADU-600 type)
        s.body("adu", "#4A4E54", frustum(polar(R + 0.1, a, 1.95), polar(R + 0.1, a, 2.35), 0.08, 0.08, 12, caps=True))
        s.body("adu-nozzle", "#2E3135", frustum(polar(R + 0.1, a, 1.95), polar(R + 0.1, a, 1.87), 0.08, 0.055, 12, caps=True))
    s.barrel("instrument", 2.4, 2.6, R, "#8D9197", seg=64, welds=1, weld_col="#6D7177")
    for k, a in enumerate(ang_ring(6, 15)):
        s.pad("hatch-%d" % k, 2.5, a, R, (0.32, 0.16, 0.05), "#6F737A")
    s.cone("adapter", 2.6, 2.72, R, 0.85, "#9EA2A8", seg=56)
    s.plate_disc("adapter-plate", 2.72, 0.85, "#3A3D43", seg=56)
    return s


# ============================================================================================ CZ-4 third
def cz4_third():
    """Long March 4B / 4C third stage: 2.9 m across, 4.79 m long, two YF-40 engines of 1.2 m by 0.63 m (Wikipedia
    'Long March 4B' and 'YF-40'; the infobox's 14.79 m reads as a typo for 4.79 m, which Everyday Astronaut's
    page gives, and 14 t of propellant fits a 1.9 m barrel at 2.9 m across). Shape from the numbers and from
    Commons' 'CZ-4B rendering' (CC BY-SA 4.0) and the CBERS-2B pictures (public domain): white skin, conical aft skirt."""
    s = Stage("cz4-third-stage")
    R = 1.45
    yt = 1.2
    for sx in (-1, 1):
        x = sx * 0.48
        s.engine_head("yf40", yt, 0.2, 0.3, "#6F747B", x=x, line_col="#B5BAC1")
        s.bell("yf40-bell", yt, 0.07, 0.315, 1.2, "#A9AEB5", x=x, seg=28, n=14, p=1.7, ribs=6, tilt=(0, sx * 3.0), inner_col="#4C5056")
    s.cone("aft-skirt", 1.0, 1.9, 1.0, R, "#D8DBDE", seg=56)
    s.barrel("tank", 1.9, 4.0, R, "#E7E9EB", seg=56, welds=2, weld_col="#C3C6C9", panels=3, tint=0.015)
    s.barrel("band", 2.9, 3.15, R + 0.004, "#1F2D5C", seg=56)          # D2 finish, OURS: CASC's navy as the 2C and 2D display models carry it; the
    # 4B was not checked for it, and photographs of the flown third stage suggest bare metal or light grey
    s.barrel("band-aft", 1.9, 2.02, R + 0.004, "#1F2D5C", seg=56)   # OURS, the same navy at the skirt joint
    s.cone("fwd-cone", 4.0, 4.79, R, 1.0, "#CFD2D5", seg=56)
    s.ring("adapter-ring", 4.79, 1.0, 0.08, "#9AA0A8", lift=0.03, seg=48)
    s.plate_disc("adapter-plate", 4.79, 1.0, "#3A3D43", seg=48)
    for a in (30, 150, 270):
        s.thruster_pod("rcs", 2.2, a, R, "#43474D", BLACK, n=2)
    s.pad("cable", 3.0, 200, R, (0.2, 1.8, 0.06), "#BEC2C6")
    return s


# ============================================================================================ Blok DM
def blok_dm():
    """Proton Blok DM (SL-12 R/B(2)): 3.7 m across, 6.28 m long, one 11D58M (Wikipedia 'Blok D' infobox:
    height 6.28 m, diameter 3.70 m). A spherical oxidiser tank in a conical shell on a toroidal fuel tank,
    joined by two open truss rings, the engine below: the layout of the CGI 'Block-D.jpg' (Eberhard Marx, CC BY 3.0,
    looked at, not traced). Details of the skin are not drawn from a photograph of flight hardware."""
    s = Stage("blok-dm")
    R = 1.85
    yt = 1.9
    s.engine_head("11d58m", yt, 0.3, 0.4, "#6F747B", line_col="#B5BAC1")
    s.bell_ext("11d58m-bell", yt, 0.12, 0.60, 1.9, 1.0, "#A9AEB5", "#4C5056", seg=44, n=22, p=1.7, ribs_fixed=8, ribs_ext=4,
               joint_col="#6C727A")
    s.toroid("fuel-torus", 2.85, 1.15, 0.68, "#C9CBCD", seg=64, side=18, squash=0.8)
    s.barrel("torus-skirt", 2.35, 3.3, R, "#D9DBDD", seg=64, welds=1, weld_col="#AEB1B4")
    s.cone("torus-floor", 2.35, 2.05, R, 0.7, "#B5B8BB", seg=64)
    s.truss_band("lower-truss", 3.3, 4.0, R, 1.35, "#B9BDC2", n=16, tube=0.04)
    s.sphere("lox-tank", (0, 4.7, 0), 1.25, "#CDD0D3", nlat=12, seg=40)
    s.cone("lox-shell", 3.95, 5.25, 1.55, 1.55, "#A7ABB0", seg=64)
    s.cone("cap-cone", 5.35, 6.28, 1.55, 0.85, "#E4E6E8", seg=64)
    s.ring("cap-ring", 6.28, 0.85, 0.08, "#9AA0A8", lift=0.03, seg=48)
    s.plate_disc("cap-plate", 6.28, 0.85, "#3A3D43", seg=48)
    s.truss_band("upper-truss", 5.25, 5.35, 1.55, 1.55, "#B9BDC2", n=16, tube=0.03)
    for a in (0, 90, 180, 270):
        s.thruster_pod("rcs", 3.5, a + 45, R, "#43474D", BLACK, n=2)
    return s


# ============================================================================================ Breeze-M
def breezem():
    """Briz-M core (BREEZE-M R/B): the central block is 2.49 m across; the whole stage with its jettisoned
    toroidal tank is 4.1 m across and 2.65 m high; the 14D30 sits recessed into the fuel tank (RussianSpaceWeb), and the 4.1 m transfer
    ring stays on Proton's third stage, so the core in orbit ends at its 2.49 m payload adapter ring; the 14D30 is 0.95 m across and 1.15 m long
    (Khrunichev's layout drawing 'Компоновка разгонного блока Бриз-М', Commons CC BY-SA 4.0, as read 2026-10-26;
    Wikipedia 'Briz-M' and 'S5.98M'). The tank is a separate catalogue object (BREEZE-M DEB), so the core
    alone is built. Photographs: Commons 'Maquettes étages Briz M et KM' (Pline, CC BY-SA 4.0), the MAKS-2021 layout photograph (Kirill Borisenko, CC BY-SA 4.0)."""
    s = Stage("breezem-core")
    R = 1.245
    yt = 1.15                      # the 14D30's throat, recessed up into the fuel tank: only the lower bell shows below the dome
    s.engine_head("14d30", yt, 0.3, 0.3, "#6F747B", line_col="#B5BAC1")
    s.bell_ext("14d30-bell", yt, 0.10, 0.475, 1.15, 0.7, "#B0B5BC", "#2F3136", seg=40, n=18, p=1.7, ribs_fixed=6, ribs_ext=0,
               joint_col="#6C727A")
    s.dome("aft-dome", 0.75, R, 0.42, "#C9CCCF", up=False, seg=56, n=8, welds=1, cap_r=0.5)
    s.barrel("core", 0.75, 2.2, R, "#D6D8DA", seg=56, welds=2, weld_col="#AEB1B4", panels=3, tint=0.02)
    s.foil_patches("blanket", 0.9, 2.05, R, GOLD, 9, seed=4, size=(0.7, 0.5))
    s.ring("core-ring", 2.2, R, 0.1, "#9AA0A8", lift=0.03, seg=56)
    s.barrel("instrument", 2.2, 2.55, R, "#B9BDC2", seg=56)
    for k, a in enumerate(ang_ring(8, 10)):
        s.pad("hatch-%d" % k, 2.38, a, R, (0.34, 0.24, 0.09), "#8A9098")
    s.ring("adapter-ring", 2.6, R, 0.1, "#D0D3D5", lift=0.02, seg=56)
    s.plate_disc("adapter-plate", 2.65, R, "#55595F", seg=56)
    for a in ang_ring(4, 20):
        s.bottle("he", polar(0.95, a, 0.55), 0.24, "#B8BCC1")
    for a in ang_ring(4, 65):
        s.thruster_pod("11d458m", 0.95, a, R, "#43474D", BLACK, n=2, size=(0.34, 0.24, 0.14))
        s.thruster_pod("17d58", 1.4, a + 20, R, "#43474D", BLACK, n=1, size=(0.22, 0.18, 0.1))
    return s


# ============================================================================================ PSLV PS4
def pslv_ps4():
    """PSLV fourth stage PS4 (SATCAT name PSLV R/B), rebuilt in release 1.8.0 from ISRO's own photographs (GODL-India, Commons).
    THE EARLIER BUILD HAD THE WRONG STAGE: its gold tank, big dark bell and ribbed skirt are the THIRD stage's Kevlar motor case
    and nozzle (the gold barrel hanging in 'PSLV-C44 Third and Fourth stages at Stage Preparation Facility' and 'PSLV-C55, TeLEOS-2 -
    Third and fourth stage combined stack' has 'PS3' written on its nozzle). The PS4 is what stands on it: from below, a black
    ribbed conical skirt that flares from the motor's 2.0 m to a white ring about 2.8 m across (the stage's outer diameter, as the
    PSLV's other stages), an open ring of struts with the gold helium spheres in it, the equipment platform with its black and gold
    boxes and blue-green harness, and on the platform the stainless-steel propellant tank (1.34 m across, 2.5 t of MMH and MON-3)
    with a domed top ('PSLV-C11 Fourthstage', 'PSLV-C40 integrated up to fourth stage', 'PSLV-C54, EOS-6 (aka Oceansat-3) on PSLV fourth
    stage'). Two L-2-5 engines of 7.4 kN sit under the tank inside the skirt; no picture shows them, their size is ours. The
    stage's length is the 2.9 to 3.0 m the mission brief gives for the tank section; skirt, ring and struts are read off the photographs
    against the 2.0 m motor and add to it."""
    s = Stage("pslv-ps4")
    RT = 0.67          # tank, 1.34 m across
    RR = 1.40          # white ring and platform, 2.8 m across
    STEEL_T = "#C3C7CD"
    WHITE_R = "#E9ECE6"
    GOLD_S = "#D2AC47"
    # the engines first, hanging from the tank's lower dome inside the skirt
    for sx in (-1, 1):
        x = sx * 0.24
        s.engine_head("l25", 1.33, 0.09, 0.16, "#6F747B", x=x, line_col="#B5BAC1")
        s.bell("l25-bell", 1.33, 0.05, 0.2, 0.58, "#8C9199", x=x, seg=24, n=12, p=1.7, ribs=3, tilt=(0, sx * 3.0), inner_col="#2B2D32")
    # the black ribbed skirt: open at the bottom (the 2.0 m motor's end), 48 ribs on its outside
    s.cone("skirt", 0.0, 0.9, 1.0, RR - 0.02, "#26282C", seg=72)
    s.add("skirt-in", "body", "#17181B", (lambda m: (m[0], m[1][:, ::-1]))(lib.frustum((0, 0.0, 0), (0, 0.9, 0), 0.98, RR - 0.04, 72, caps=False)))
    for k in range(48):
        a = 360.0 * k / 48
        p0, p1 = polar(1.02, a, 0.01), polar(RR - 0.01, a, 0.89)
        s.body("skirt-rib", "#3A3D43", rod(p0, p1, 0.016, 4))
    s.ring("skirt-rim", 0.015, 1.0, 0.03, "#3A3D43", lift=0.015, seg=56)
    # the white ring, with its bolts and a blue-green stripe
    s.barrel("ring", 0.9, 1.25, RR, WHITE_R, seg=72, welds=0)
    s.ring("ring-lip", 1.25, RR, 0.04, "#CDD1CB", lift=0.015, seg=72)
    s.barrel("ring-stripe", 1.05, 1.1, RR + 0.004, "#4B7C8C", seg=72)
    for k in range(36):
        s.pad("ring-bolt", 0.97, 360.0 * k / 36 + 3, RR, (0.05, 0.04, 0.02), "#B9BDB6")
    # the open ring of struts between the white ring and the platform
    s.truss_band("struts", 1.27, 1.88, RR - 0.04, RR - 0.1, "#DADDD6", n=12, tube=0.032)
    for a in (35, 100, 215, 320):
        s.bottle("he", polar(1.0, a, 1.56), 0.23, GOLD_S)
    s.dome("tank-aft", 1.95, RT, 0.4, STEEL_T, up=False, seg=56, n=8, welds=1)
    # the platform: a flat disc with a rim, avionics boxes (black, gold foil) and the harness
    s.barrel("platform-rim", 1.88, 1.95, RR - 0.1, "#9EB3BD", seg=72)
    s.plate_disc("platform", 1.95, RR - 0.1, "#B4B9BF", seg=72, r_in=RT)
    s.plate_disc("platform-under", 1.88, RR - 0.1, "#3A3D43", up=False, seg=72, r_in=0.5)
    for k, (a, rr, w, d, h) in enumerate([(10, 1.0, 0.36, 0.28, 0.16), (50, 1.02, 0.28, 0.24, 0.14), (95, 0.98, 0.34, 0.26, 0.2), (150, 1.0, 0.3, 0.22, 0.14),
                                          (205, 1.02, 0.4, 0.3, 0.16), (255, 0.98, 0.3, 0.26, 0.18), (300, 1.0, 0.34, 0.24, 0.14), (340, 1.02, 0.28, 0.22, 0.16)]):
        p = polar(rr, a, 1.95 + h / 2)
        ang = math.radians(a)
        n_ = np.array([math.cos(ang), 0, math.sin(ang)])
        t_ = np.array([-math.sin(ang), 0, math.cos(ang)])
        R_ = np.column_stack([t_, [0, 1, 0], n_])
        s.body("avionics", "#2B2D31" if k % 3 else "#C9A646", box(p, (w, h, d), R_))
    for a in (22, 120, 190, 280):
        s.pipe("harness", [polar(RR - 0.14, a, 1.97), polar(RR - 0.5, a + 6, 2.0), polar(0.8, a + 12, 2.02)], 0.014, "#3F6FB3")
    # the stainless tank: welds in four bands, a domed top, a boss and the payload adapter
    s.barrel("tank", 1.95, 3.25, RT, STEEL_T, seg=56, welds=3, weld_col="#9FA4AB", weld_w=0.045, weld_lift=0.008, panels=4, tint=0.03)
    s.dome("tank-fwd", 3.25, RT, 0.38, "#CBCFD4", up=True, seg=56, n=8, welds=1)
    s.barrel("neck", 3.6, 3.66, 0.2, "#9FA4AB", seg=32, caps=True)
    s.barrel("adapter", 3.66, 3.74, 0.34, "#26282C", seg=40, caps=True)
    s.ring("adapter-lip", 3.74, 0.34, 0.03, "#D8DBD6", lift=0.012, seg=40)
    return s


def cz2_second(length, name):
    """Long March 2C / 2D second stage (collection D2): 3.35 m across (Wikipedia, GCAT), 7.757 m long on the 2C and 10.9 m on the
    2D (Wikipedia 'Long March 2C', 'Long March 2D'; GCAT 7.5 and 10.4 m), about 4 t dry (GCAT). One YF-24 set: a large central YF-22
    with its nozzle extension and FOUR YF-23 VERNIERS round it, 90 degrees apart, the '1 + 4' tail every photograph of the stage
    shows. Oxidiser forward, fuel aft, an equipment bay ring and a conical payload adapter on top, which stay with the stage in orbit;
    the hot-staging truss stays on stage 1. White overall (CALT's livery; the red characters and the flag are not drawn: no
    lettering on any model). Bell sizes are ours, from the photographs of the rendering 'CZ-2C rendering' (Commons) and launch
    photographs, looked at."""
    s = Stage(name)
    R = 1.675
    WHITE_ = "#ECEDEE"
    yt = 2.1
    s.engine_head("yf22", yt + 0.1, 0.34, 0.5, "#6F747B", pump_col="#8A8F96", line_col="#B5BAC1")
    s.bell_ext("yf22-bell", yt, 0.13, 0.72, 2.1, 0.55, "#8E939A", "#3C3F44", seg=48, n=22, p=1.75, ribs_fixed=8, ribs_ext=0, joint_col="#6C727A")
    for k, a in enumerate(ang_ring(4, 45)):
        p = polar(1.35, a, yt + 0.25)
        s.bell("yf23-%d" % k, yt + 0.25, 0.05, 0.15, 0.6, "#7E848C", x=p[0], z=p[2], seg=16, n=8, tilt=(0, 0), inner_col="#33363A", ribs=2)
        s.engine_head("yf23-head-%d" % k, yt + 0.32, 0.08, 0.16, "#5C6168", x=p[0], z=p[2], seg=12, lines=2)
        s.body("yf23-strut", STEEL_D, rod(polar(R - 0.05, a, yt + 0.75), p + V(0, 0.15, 0), 0.04, 6))
    s.barrel("aft-skirt", yt + 0.15, yt + 0.85, R, "#C7CACD", seg=72, welds=1, weld_col="#9DA1A5")
    s.dome("aft-dome", yt + 0.85, R, 0.6, "#AEB2B7", up=False, seg=64, n=8, welds=1)
    top = length
    bay0 = top - 0.95
    mid = yt + 0.85 + (bay0 - yt - 0.85) * 0.42
    s.barrel("fuel-tank", yt + 0.85, mid, R, WHITE_, seg=72, welds=2, weld_col="#C7C9CC", panels=4, tint=0.015)
    s.barrel("intertank", mid, mid + 0.45, R, "#E2E4E6", seg=72, welds=2, weld_col="#BFC2C5", panels=12, tint=0.03)   # D2 finish: a ribbed WHITE ring, as on the models
    s.barrel("ox-tank", mid + 0.45, bay0, R, WHITE_, seg=72, welds=3, weld_col="#C7C9CC", panels=4, tint=0.015)
    s.pad("cable-tunnel", (yt + 0.85 + bay0) / 2, 90, R, (0.22, bay0 - yt - 1.2, 0.08), "#DADCDE")
    s.barrel("equipment-bay", bay0, bay0 + 0.5, R, "#E4E6E8", seg=72, welds=1, weld_col="#B9BCBF")
    # D2 finish: the dark-blue band round the top of the stage, under the fairing (CASC's display models of the 2C and 2D, Commons
    # 'CZ-2C launch vehicle model.JPG' and 'Maquette Longue Marche 2D DSC 0001.jpg', looked at): one navy ring, the rest white
    s.barrel("band", bay0 + 0.32, bay0 + 0.5, R + 0.004, "#1F2D5C", seg=72)
    for k, a in enumerate(ang_ring(8, 20)):
        s.pad("bay-box-%d" % k, bay0 + 0.16, a, R, (0.38, 0.22, 0.05), "#C9CCCF")
    s.cone("adapter", bay0 + 0.5, top - 0.05, R, 0.6, "#D3D6D9", seg=64)
    s.ring("adapter-ring", top - 0.05, 0.6, 0.05, "#5C6168", lift=0.02, seg=48)
    s.plate_disc("adapter-plate", top - 0.05, 0.6, "#3A3D43", seg=48)
    for a in (0, 180):
        s.thruster_pod("rcs", yt + 1.0, a + 60, R, "#43474D", BLACK, n=2)
    return s


def fregat():
    """Fregat upper stage (FREGAT R/B; collection D2): 1.875 m tall, 3.44 m across, 945 kg dry (Wikipedia 'Fregat'; RussianSpaceWeb
    1.5 m and 3.35 m). SIX OVERLAPPING SPHERES IN A RING: four propellant tanks and two instrument spheres, eight struts through the
    tanks carrying the loads, the S5.92 engine in the central well (677 x 838 x 1 028 mm), twelve hydrazine attitude thrusters and
    small helium spheres (RussianSpaceWeb 'Fregat'). The real exhibit at MAKS-2015 (Commons 'Fregat rocket stage at MAKS-2015.jpg',
    CC BY-SA 4.0) and ESA's clean-room photograph of a flight Fregat were looked at for the finish: metal spheres, blanketed instrument
    spheres. D2 finish (12 Dec 2026): white tanks, gold blanket on the two instrument spheres and gold-coloured frames, as the MAKS
    exhibit shows (a display article: the shades are ours)."""
    s = Stage("fregat")
    rs = 0.74          # each sphere
    rc = 1.0           # the ring of their centres: 2 x (1.0 + 0.74) = 3.48 m across
    yc = 0.95
    for k, a in enumerate(ang_ring(6, 0)):
        c = polar(rc, a, yc)
        if k in (1, 4):   # the two instrument spheres, in blanket
            s.sphere("instrument-blanket-%d" % k, c, rs, GOLD, role="foil", seg=40, nlat=20)   # D2 finish: gold blanket (MAKS-2015 photograph)
        else:
            s.sphere("tank-%d" % k, c, rs, "#EBECED", seg=40, nlat=20)   # white, as the MAKS-2015 exhibit's
            s.add("tank-weld", "body", "#C5C8CB", frustum(c - V(0, 0.015, 0), c + V(0, 0.015, 0), rs + 0.006, rs + 0.006, 40, caps=False))
            s.bottle("he", c + V(0, rs * 0.82, 0), 0.16, "#D9DBDD")
    # the upper and lower frames (the eight struts run inside the spheres and are not drawn)
    s.toroid("upper-frame", yc + 0.66, rc, 0.05, "#B8963E", seg=64, side=8)   # the gold-coloured frames of the exhibit (the struts are not drawn)
    s.toroid("lower-frame", yc - 0.66, rc, 0.05, "#B8963E", seg=64, side=8)
    # the engine in the central well
    s.engine_head("s592", yc + 0.1, 0.18, 0.3, "#6F747B", line_col="#B5BAC1")
    s.bell("s592-bell", yc - 0.05, 0.06, 0.26, 0.75, "#9AA0A8", seg=28, n=14, p=1.7, ribs=4, inner_col="#3F4348")
    # the payload adapter ring on top and the attitude thrusters
    s.cone("adapter", yc + 0.66, 1.875, 1.05, 0.95, "#8E939A", seg=64)
    s.ring("adapter-ring", 1.875, 0.95, 0.06, "#C9CDD2", lift=0.02, seg=64)
    for a in (0, 120, 180, 300):   # on the four tank spheres
        s.thruster_pod("att", yc, a, rc + rs - 0.16, "#43474D", BLACK, n=3, size=(0.26, 0.18, 0.12))
    return s


BUILDERS = {
    "delta2": delta2, "centaur3": centaur3, "centaur_d": centaur_d, "falcon9": falcon9, "h2a": h2a,
    "kosmos3m": kosmos3m, "zenit2": zenit2, "blok_e": blok_e, "tsyklon3": tsyklon3, "cz4": cz4_third,
    "blok_dm": blok_dm, "breezem": breezem, "pslv": pslv_ps4,
    "cz2c": lambda: cz2_second(7.757, "cz2c-second-stage"), "cz2d": lambda: cz2_second(10.9, "cz2d-second-stage"), "fregat": fregat,
}

if __name__ == "__main__":
    names = sys.argv[1:] or list(BUILDERS)
    for name in names:
        st = BUILDERS[name]()
        d = os.path.join(OUT, name)
        js, png, tris, ncol, length = st.export(d)
        print(name, tris, "tris", ncol, "colours", "%.2f m" % length, png, flush=True)
