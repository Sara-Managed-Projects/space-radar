"""Collection D10 (22 Dec 2026, models/layers-19): the liquid upper stages that still wore the D7 size-class forms (liquid-small-form,
liquid-medium-form, liquid-large-form), on files of their own where the stage's size is published in an open source.

  python3 stages_d10.py <key> [<key> ...]     builds out/<key>/<id>.json  (then write-glb.mjs, as stages.py)

BUILT FROM PUBLISHED DIMENSIONS AND OPEN PICTURES (kind built-from-dimensions):
  - the SLS Interim Cryogenic Propulsion Stage (ICPS) with the Orion stage adapter it keeps after Orion leaves: NASA's numbers and NASA's
    photographs (public domain);
  - the H-I second stage (one LE-5): Japanese Wikipedia's table of the H-I's main data, the full-size H-I models' photographs on Commons
    (CC BY-SA) and the LE-5 at the National Museum of Nature and Science (CC BY-SA), looked at only.

BUILT AT GCAT'S SIZE (kind built-from-dimensions; layers-20, 23 Dec 2026, approved by the layers lead): the Zhuque-2E second stage, 12.0 m by
3.4 m from GCAT (the maker and Wikipedia publish only the vehicle's width), laid out from the Commons rendering and LandSpace's own launch
photographs, looked at only; its red phoenix is the skin's own faces (painted_barrel). And the Black Arrow's Waxwing third stage (the final
3D gap pass), from Wikipedia's numbers and the flight-standard motors on Commons; its saw-teeth are the drum's own faces (saw_drum).

FORMS AT THEIR PUBLISHED SIZE (kind illustrative): the stage's height and width are published, but no open picture of it is (the
Long March 6 third stage: Chinese Wikipedia's infobox; the Soyuz-2.1v's Volga: Russian Wikipedia's infobox, whose only picture is a
fair-use image, not looked at). Each is an honest form at its real size; the card says it is a form.

Which stage each catalogue number is was read from J. McDowell's GCAT (satcat.tsv of 2026-12-22, CC BY 4.0: Name, PLName, Bus, Length,
Diameter); data/familyroutes.js STAGES says it row by row. Same conventions as stages_d3.py to stages_d9.py: +Y is the stage's axis, the
nozzle's exit at y = 0, metres; flanges and bands stand clear of the skin they ring, open skirts have inside walls, so that no two surfaces
of different colours lie in one plane (tools/stage-builder/coplanar.py). No mirror pass: every part is placed by its own call.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from stagelib import Stage  # noqa: E402
from lib import V, box, frustum, rod  # noqa: E402
import lib  # noqa: E402
import math  # noqa: E402
from stages import ang_ring, polar, BLACK  # noqa: E402
from stages_d3 import inner  # noqa: E402
from stages_d6 import dome_c, frame_at  # noqa: E402

OUT = os.path.join(HERE, "..", "out")


# ============================================================================================ SLS ICPS
def icps():
    """The SLS Interim Cryogenic Propulsion Stage, ICPS (catalogue SLS R/B 54258, which GCAT names ICPS 01, bus ICPS, motor RL10B-2; in
    solar orbit by GCAT, CelesTrak still lists it): 45 ft (13.7 m) tall and 16.7 ft (5.1 m) across, one RL10B-2, liquid hydrogen and
    oxygen; a derivative of the Delta IV 5 m cryogenic second stage with its liquid hydrogen tank lengthened, hydrazine bottles added for
    attitude control and a modified hydrogen vent (NASA 'Space Launch System Interim Cryogenic Propulsion Stage (ICPS)'; Wikipedia
    'Interim Cryogenic Propulsion Stage': a 5 m LH2 tank and a 3.2 m LOX tank). The Orion stage adapter stays on it when Orion leaves
    (the Artemis I CubeSats were set free from it afterwards): 5 ft (1.5 m) tall and 18 ft (5.4 m) across (NASA 'SLS Orion Stage
    Adapter'). Finish from NASA's photographs (public domain, looked at): 'Interim Cryogenic Propulsion Stage.jpg' (the stage on its
    side at ULA: the white foam LH2 tank with cream closeout bands and a ribbed forward ring, a mint-green raceway, the bare tan aft
    dome, the black truss with red bottles, the LOX tank under a silver blanket, a gold ring at the equipment shelf);
    'Orion Stage Adapter Flight Hardware Img 3329 1.jpg' (the adapter: white outside with two black squares set corner to corner, a
    pale green isogrid inside with the CubeSat brackets, a black dome diaphragm at its foot); Artemis I's 'Flight Day 1- ICPS Separates
    from Orion' (the adapter's ring in flight). The engine is drawn with its carbon-carbon extension deployed, as the DCSS's is in
    flight (stages_d3.py dcss: RL10B-2 4.15 m long, 2.15 m across). OURS: the split of the length (the DCSS's, collection D3), the
    LH2 tank's stretch (not published: within the 13.7 m), the bottles' places, the number of black squares, the brackets' sizes."""
    s = Stage("icps")
    R = 2.55
    yt = 4.15                                      # the throat, at the top of the deployed bell
    s.engine_head("rl10b2", yt, 0.25, 0.55, "#9AA0A8", line_col="#B8913E")
    s.bell_ext("rl10b2-bell", yt, 0.08, 1.075, 4.15, 1.6, "#5E636A", "#2A2B2E", seg=56, n=22, p=1.7, ribs_fixed=0, ribs_ext=0,
               joint_col="#9AA0A8")
    ylox = 5.75
    yshelf = ylox - 0.95
    s.sphere("lox-tank", (0, ylox, 0), 1.6, "#CBCED2", role="foil", nlat=14, seg=56, squash=0.72)
    s.foil_patches("lox-blanket", ylox - 0.6, ylox + 0.6, 1.6, "#CBCED2", 10, seed=37, size=(0.9, 0.5), amp=0.0, lift=0.02)
    s.plate_disc("equipment-shelf", yshelf, 1.7, "#9AA0A8", up=False, seg=56)
    G = "#B8913E"                                  # the gold ring at the shelf (photograph): one colour on all its faces
    s.add("shelf-ring", "body", G, frustum((0, yshelf - 0.01, 0), (0, yshelf + 0.09, 0), 1.74, 1.74, 64, caps=False))
    s.add("shelf-ring", "body", G, lib.disc((0, yshelf + 0.09, 0), (0, 1, 0), 1.74, 64, r_in=1.6))
    s.add("shelf-ring", "body", G, lib.disc((0, yshelf - 0.01, 0), (0, -1, 0), 1.74, 64, r_in=1.6))
    for k, a in enumerate(ang_ring(10, 5)):
        s.add("shelf-box-%d" % k, "body", "#9AA0A8" if k % 2 else "#5E636A", box(polar(0.95, a, yshelf - 0.2), (0.34, 0.3, 0.3)))
    for a in ang_ring(4, 30):                      # the red helium bottles under the shelf
        s.add("he", "body", "#B5372E", lib.sphere(polar(1.25, a, yshelf - 0.32), 0.26, 8, 16, 180.0, 1.25))
    ylh = 7.2
    s.struts("lox-truss", [polar(1.45, a, ylox + 0.4) for a in ang_ring(12)], [polar(R - 0.12, a + 15, ylh) for a in ang_ring(12)], "#2A2B2E", r=0.05)
    for a in ang_ring(4, 60):                      # helium bottles in the truss bay (photograph)
        s.add("he-fwd", "body", "#B5372E", lib.sphere(polar(R - 0.6, a, ylh - 0.42), 0.26, 8, 16, 180.0, 1.4))
    for a in (15, 195):                            # the hydrazine bottles SLS added (NASA); their places OURS
        s.add("n2h4", "body", "#B5372E", lib.sphere(polar(R - 0.75, a, ylh - 0.95), 0.3, 10, 18))
    s.dome("lh2-aft-dome", ylh + 0.2, R - 0.03, R * 0.55, "#C9A06A", up=False, seg=72, n=10)     # bare, tan (photograph)
    ytop = 14.3
    s.ring("aft-ring", ylh + 0.2, R, 0.1, "#9AA0A8", lift=0.03, seg=72)
    s.barrel("aft-band", ylh + 0.2, ylh + 0.75, R, "#E3D6AE", seg=72)                       # the cream closeout bands
    s.barrel("lh2-tank", ylh + 0.75, ytop - 1.25, R, "#EEEEEA", seg=72, welds=2, weld_col="#E3D6AE")
    s.barrel("fwd-band", ytop - 1.25, ytop - 0.7, R, "#E3D6AE", seg=72)
    s.barrel("fwd-skirt", ytop - 0.7, ytop, R, "#EEEEEA", seg=72, stringers=72, stringer_col="#E3D6AE", stringer_w=0.035, stringer_h=0.015)
    s.pad("raceway", (ylh + ytop) / 2, 200, R, (0.32, ytop - ylh - 1.0, 0.12), "#8CC9A6")
    s.pad("raceway-box", ylh + 3.0, 200, R + 0.1, (0.22, 0.3, 0.08), "#2A2B2E")
    for a in (30, 210):
        s.thruster_pod("rcs", ylh + 0.5, a, R, "#9AA0A8", "#2A2B2E", n=3, size=(0.4, 0.3, 0.2))
    s.ring("fwd-ring", ytop, R, 0.1, "#9AA0A8", lift=0.03, seg=72)
    # the Orion stage adapter: 1.5 m tall, 5.4 m across at its top; inside it the pale green isogrid and the black diaphragm
    yo, yo1, Ro = ytop + 0.05, ytop + 1.5, 2.7
    s.cone("osa", yo, yo1, R + 0.02, Ro, "#EEEEEA", seg=80)
    Vv, F = frustum((0, yo, 0), (0, yo1, 0), R + 0.01, Ro - 0.01, 80, caps=False)
    s.add("osa-in", "body", "#D6E3A8", (Vv, F[:, ::-1]))
    s.add("osa-rim", "body", "#D6E3A8", lib.disc((0, yo1, 0), (0, 1, 0), Ro, 80, r_in=Ro - 0.03))
    s.ring("osa-foot", yo + 0.04, R + 0.02, 0.08, "#9AA0A8", lift=0.02, seg=80)
    dome_c(s, "osa-diaphragm", yo + 0.15, R - 0.06, 0.75, "#2A2B2E", up=True, seg=72, n=10, cap_r=0.4)
    for a in (20, 200):                             # the two black squares set corner to corner, at two places (OURS: how many)
        for k, (da, dy) in enumerate(((-3.2, 0.95), (3.2, 0.45))):
            rr = R + 0.02 + (Ro - R - 0.02) * (dy / 1.45)
            s.pad("osa-mark", yo + dy, a + da, rr + 0.005, (0.42, 0.42, 0.03), "#2A2B2E", lift=0.012)
    for k, a in enumerate(ang_ring(10, 9)):         # the ten CubeSat brackets on the inside wall (Artemis I flew ten)
        rr = R + 0.02 + (Ro - R - 0.02) * 0.65
        s.add("cubesat-bracket", "body", "#5E636A", box(polar(rr - 0.14, a, yo + 1.0), (0.26, 0.38, 0.14), frame_at(a)))
    return s


# ============================================================================================ H-I second stage
def h1_stage2():
    """The H-I second stage (catalogue H-1 R/B 20491, which GCAT names H-I-21F Stage 2, motor LE-5; 10.3 m by 2.5 m in GCAT): 10.32 m long,
    2.49 m across, 10.6 t loaded with 8.8 t of liquid oxygen and hydrogen, one LE-5, restartable in orbit; the inertial guidance platform
    rides on it; gas jets for roll, and for pitch and yaw while coasting (Japanese Wikipedia 'H-Iロケット', the table of main data). The
    LE-5: 2.67 m long, expansion ratio 140 (Wikipedia 'LE-5'). Finish from the full-size H-I models (Commons 'H-I-FullScaledModel-20090827.jpg',
    CC BY-SA 3.0, and 'Replica of H-I Rocket in Miyazaki Science Center.jpg', CC BY-SA 4.0, looked at: the second stage white under the
    fairing, with its seams) and the LE-5 itself (Commons 'LE-5 engine.jpg', CC BY-SA 3.0, looked at: a bronze tube-wall bell with hoop
    bands, the turbopumps and their bright ducts on top). OURS: the bell's exit (1.63 m across, from the expansion ratio and the
    published thrust), the split of the length (the engine 2.67 m, the aft skirt, the LOX tank below the LH2 tank, the guidance section
    0.7 m, the payload adapter), the cable tunnel, the gas-jet pods' places."""
    s = Stage("h1-stage2")
    R = 2.49 / 2
    yt = 2.2                                       # the throat: the bell 2.2 m, the injector and pumps above it to 2.67 m
    s.engine_head("le5", yt, 0.2, 0.47, "#8A8F96", line_col="#C9CCCF", lines=4)
    s.bell("le5-bell", yt, 0.07, 0.815, yt, "#7D6B55", seg=56, n=18, p=1.5, ribs=11, rib_col="#5E5042", inner_col="#2E2A26")
    for a in (60, 240):
        s.add("actuator", "body", "#A9AEB5", rod(polar(0.55, a, 2.95), polar(0.24, a, 2.4), 0.03, 8))
    s.struts("thrust-frame", [polar(0.22, a, yt + 0.42) for a in ang_ring(6)], [polar(R - 0.06, a + 30, 3.1) for a in ang_ring(6)], "#7B8189", r=0.03)
    s.barrel("aft-skirt", 2.35, 3.25, R, "#E9EAEB", seg=72, stringers=36, stringer_col="#D3D6D9", stringer_h=0.012, stringer_w=0.03)
    inner(s, "aft-skirt-in", 2.35, 3.25, R, "#4A4D52", seg=72)
    s.plate_disc("aft-skirt-rim", 2.35, R, "#9AA0A8", up=False, seg=72, r_in=R - 0.05)
    s.ring("aft-ring", 2.43, R, 0.05, "#B5BAC1", lift=0.012, seg=72)
    dome_c(s, "lox-aft-dome", 3.25, R - 0.02, 0.55, "#D2D4D6", up=False, seg=72, n=8, cap_r=0.25)
    for a in (0, 180):                             # gas-jet pods (hydrazine): roll, pitch and yaw while coasting
        s.thruster_pod("gas-jets", 2.75, a, R, "#4A4E54", BLACK, n=3, size=(0.3, 0.18, 0.12))
    s.ring("lox-ring", 3.27, R, 0.05, "#C9CCCF", lift=0.012, seg=72)
    s.barrel("lox-tank", 3.3, 4.95, R, "#F0F1F1", seg=72, welds=1, weld_col="#D2D5D8")
    s.ring("intertank-ring", 4.98, R, 0.06, "#C9CCCF", lift=0.012, seg=72)
    s.barrel("lh2-tank", 5.01, 9.2, R, "#F2F3F3", seg=72, welds=3, weld_col="#D6D8DA", panels=4, tint=0.01)
    s.pad("cable-tunnel", 6.6, 180, R, (0.18, 6.4, 0.09), "#DCDEE0")
    s.ring("fwd-ring", 9.22, R, 0.05, "#B5BAC1", lift=0.012, seg=72)
    s.barrel("guidance-section", 9.25, 9.95, R, "#E4E6E8", seg=72)
    for k, a in enumerate(ang_ring(6, 40)):
        s.pad("access-panel-%d" % k, 9.6, a, R, (0.32, 0.26, 0.03), "#C9CCCF", lift=0.012)
    s.ring("top-ring", 9.97, R, 0.04, "#9AA0A8", lift=0.012, seg=72)
    s.cone("payload-adapter", 9.99, 10.32, R - 0.02, 0.62, "#3A3D43", seg=64)
    s.ring("adapter-ring", 10.29, 0.62, 0.05, "#A9AEB5", lift=0.015, seg=48)
    s.plate_disc("adapter-plate", 10.32, 0.62, "#2E3034", seg=48)
    return s


# ============================================================================================ the forms at their published size
def squat_form(name, H, R, re, bell_len, ring_col, deck_col, boxes, pods):
    """A short upper stage as a form: one small engine under the aft deck, a ring of skin with welds and boxes, a forward deck with a
    payload ring. Everything here but H and R is OURS. The skin stands 8 cm inside R so the boxes on it stay within the published
    width."""
    s = Stage(name)
    R = R - 0.08
    y0 = bell_len + 0.03
    s.add("engine-head", "body", "#6F747B", frustum((0, bell_len - 0.005, 0), (0, y0 - 0.01, 0), re * 0.35, re * 0.28, 16, caps=True))
    s.bell("engine-bell", bell_len, re * 0.3, re, bell_len, "#3E3F42", seg=32, n=10, p=1.6, ribs=0, inner_col="#1E1F21")
    s.plate_disc("aft-deck", y0, R - 0.005, deck_col, up=False, seg=80)
    for a in ang_ring(4, 45):                       # the tank bottoms showing through the aft deck's openings
        s.add("tank-boss", "body", "#B5BAC1", frustum(polar(R * 0.5, a, y0 - 0.06), polar(R * 0.5, a, y0 + 0.01), 0.16, 0.2, 20, caps=True))
    s.barrel("skin", y0, H - 0.04, R, ring_col, seg=80, welds=1, weld_col="#9AA0A8")
    s.ring("aft-ring", y0 + 0.02, R, 0.04, "#8E9399", lift=0.012, seg=80)
    s.ring("fwd-ring", H - 0.06, R, 0.04, "#8E9399", lift=0.012, seg=80)
    yb = (y0 + H - 0.04) / 2
    for k, a in enumerate(ang_ring(boxes, 15)):
        s.pad("box-%d" % k, yb, a, R, (0.28, min(0.24, (H - y0) * 0.45), 0.08), "#C9CCCF" if k % 2 else "#2E3034")
    for a in ang_ring(pods, 0):                     # attitude jets: a small block on the skin, its nozzle pointing down (within the width)
        s.pad("acs", y0 + 0.12, a, R, (0.16, 0.1, 0.07), "#55595F")
        s.add("acs-n", "body", BLACK, frustum(polar(R + 0.03, a, y0 + 0.08), polar(R + 0.03, a, y0 - 0.03), 0.015, 0.025, 8, caps=True))
    s.plate_disc("fwd-deck", H - 0.04, R - 0.005, deck_col, seg=80)
    s.cone("payload-ring", H - 0.04, H, R * 0.55, R * 0.52, "#3A3D43", seg=64)
    s.plate_disc("payload-plate", H, R * 0.52, "#2E3034", seg=64)
    return s


def cz6_stage3_form():
    """FORM at its published size: the Long March 6 third stage (catalogue CZ-6 R/B 44784, 49023 and 49061, which GCAT names CZ-6 Yn
    Stage 3), 0.786 m high and 2.25 m across, one YF-50E of 6.5 kN, N2O4 and UDMH, about 750 kg of propellant (Chinese Wikipedia
    '长征六号运载火箭', the third stage's column; English Wikipedia 'Long March 6': 2.25 m, 6.5 kN). GCAT's 4.0 m is flagged uncertain and
    not used. No open picture of the stage is public: the shape is a form. OURS: everything but the height and width."""
    return squat_form("cz6-stage3-form", 0.786, 1.125, 0.12, 0.22, "#D9DBDD", "#6F747B", 8, 4)


def volga_form():
    """FORM at its published size: the Soyuz-2.1v's Volga upper stage (catalogue VOLGA R/B 62905 and 68756, which GCAT names Volga 14S46
    No. 9 and 10), 1.025 m long and 2.72 m across, 756 kg dry, UDMH and N2O4, its propulsion taken from the maker's Earth-observation
    satellites (Russian Wikipedia 'Волга (разгонный блок)'; GCAT 1.0 m by 2.7 m; English Wikipedia's 3.2 m disagrees with both and is
    not used). The only picture on those pages is a fair-use image and was not looked at: the shape is a form. OURS: everything but the
    length and width."""
    return squat_form("volga-form", 1.025, 1.36, 0.1, 0.24, "#C9CCCF", "#55595F", 10, 4)


# ============================================================================================ Zhuque-2E second stage
# The red phoenix of LandSpace's livery where it reaches onto the second stage, as two outlines on the stage's front face, in (u, v): u
# across the face as the eye sees it (-1 the left edge, +1 the right), v up the lower section (0 its foot, 1 the ring above it). Drawn by
# eye from the rendering and LandSpace's launch photographs (looked at only, nothing traced): the bird's crest and beak under the ring, its
# body widening to the right edge, the tip of its left wing at the left edge. OURS: every point.
ZQ_PHOENIX = [
    [(0.05, 0.95), (0.18, 0.98), (0.32, 0.88), (0.47, 0.80), (0.36, 0.77), (0.30, 0.70), (0.55, 0.56), (0.95, 0.42), (0.99, 0.0),
     (0.35, 0.0), (-0.05, 0.30), (-0.18, 0.46), (0.08, 0.62), (0.10, 0.80)],
    [(-1.0, 0.56), (-0.58, 0.63), (-0.36, 0.46), (-0.62, 0.16), (-1.0, 0.05)],
]


def _inside(pt, poly):
    x, y = pt
    hit = False
    for (x1, y1), (x2, y2) in zip(poly, poly[1:] + poly[:1]):
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1):
            hit = not hit
    return hit


def painted_barrel(s, label, y0, y1, r, col, paint_col, polys=(), front=0.0, step=2.5, rows=40, mask=None):
    """A cylinder whose paint is the cylinder's own faces (no decal on the skin, tools/stage-builder/coplanar.py): on the half turned to
    azimuth `front`, a grid of quads `step` degrees wide in `rows` rows, each in `paint_col` where its centre lies inside one of `polys`,
    else in `col`; the far half, unpainted, in full-height quads twice as wide. With `mask(azimuth_deg, v)` instead, the grid goes all
    the way round and a quad is painted where the mask says so."""
    import numpy as np
    cells = {col: [], paint_col: []}
    a = front - 90.0
    cols = []
    while a < front + (270.0 if mask else 90.0) - 1e-9:
        cols.append((a, a + step, True)); a += step
    while a < front + 270.0 - 1e-9:
        cols.append((a, a + 2 * step, False)); a += 2 * step
    for a0, a1, near in cols:
        phi = ((a0 + a1) / 2 - front + 180.0) % 360.0 - 180.0
        u = -math.sin(math.radians(phi))
        for j in range(rows if near else 1):
            n = rows if near else 1
            ya, yb = y0 + (y1 - y0) * j / n, y0 + (y1 - y0) * (j + 1) / n
            v = ((ya + yb) / 2 - y0) / (y1 - y0)
            if mask:
                red = mask(((a0 + a1) / 2) % 360.0, v)
            else:
                red = near and abs(phi) < 90 and any(_inside((u, v), p) for p in polys)
            cells[paint_col if red else col].append((polar(r, a0, ya), polar(r, a1, ya), polar(r, a1, yb), polar(r, a0, yb)))
    for c, quads in cells.items():
        if not quads:
            continue
        Vv = np.array([p for q in quads for p in q], dtype=float)
        F = []
        for k in range(len(quads)):
            b = 4 * k
            F += [(b, b + 3, b + 2), (b, b + 2, b + 1)]       # wound outward, as lib's frustum
        s.add(label, "body", c, (Vv, np.array(F, dtype=np.int64)))


def zq2e_stage2():
    """The Zhuque-2E second stage (catalogue ZHUQUE-2E R/B 69537, which GCAT names Zhuque-2E Y6 Stage 2, bus ZQ-2 St 2): BUILT AT GCAT'S SIZE,
    12.0 m long and 3.4 m across (GCAT satcat.tsv of 2026-12-22, neither flagged uncertain); LandSpace and Wikipedia publish only the
    vehicle's 3.35 m width. One TQ-15A burning liquid oxygen and methane, with thrust vectoring and a niobium-alloy nozzle extension; a
    common-bulkhead tank; no vernier engines on the E (English Wikipedia 'Zhuque-2'; Chinese Wikipedia '朱雀二号运载火箭': one 天鹊15A).
    Layout from the rendering on Commons ('Zhuque-2E.png', Shujianyang, CC BY-SA 4.0) and LandSpace's own launch photographs on
    landspace.com (looked at only, nothing traced): a white stage under the fairing, a ring with two fittings about 5.9 m below the
    fairing and the stage's foot about 4.2 m below that ring, the red phoenix's crest and beak on the lower section; lettering and flags are
    not drawn. OURS: the split of the length (the engine 1.9 m below the skin's foot, the aft skirt, the ring at 6.1 m, the forward bay),
    the bell's size (2.9 m long, 1.8 m across at the exit) and the extension's share of it, the phoenix's outline, the fittings' and
    access panels' places, the payload adapter."""
    s = Stage("zq2e-stage2")
    R = 1.7
    yt = 2.9                                       # the throat: the bell 2.9 m, the extension its lower 1.5 m
    s.engine_head("tq15a", yt, 0.3, 0.5, "#8A8F96", line_col="#C9CCCF", lines=4)
    s.bell_ext("tq15a-bell", yt, 0.12, 0.9, 2.9, 1.4, "#6E5B4C", "#4A4852", seg=56, n=20, p=1.6, ribs_fixed=8, ribs_ext=0,
               joint_col="#9AA0A8")
    for a in (45, 135):                            # the thrust-vector actuators
        s.add("actuator", "body", "#A9AEB5", rod(polar(0.75, a, 3.6), polar(0.32, a, 3.05), 0.035, 8))
    s.struts("thrust-frame", [polar(0.3, a, yt + 0.45) for a in ang_ring(8)], [polar(R - 0.08, a + 22.5, 3.75) for a in ang_ring(8)],
             "#7B8189", r=0.035)
    yf = 1.9                                       # the skin's foot (the interstage's top on the stack)
    s.plate_disc("aft-rim", yf, R, "#9AA0A8", up=False, seg=72, r_in=R - 0.05)
    inner(s, "aft-skirt-in", yf, 3.9, R, "#4A4D52", seg=72)
    s.ring("aft-ring", yf + 0.08, R, 0.06, "#B5BAC1", lift=0.012, seg=72)
    dome_c(s, "aft-dome", 3.9, R - 0.02, 0.8, "#C9CCCF", up=False, seg=72, n=8, cap_r=0.3)
    yr = 6.1                                       # the ring between the two sections
    painted_barrel(s, "lower-skin", yf, yr, R, "#EEEFEF", "#D21F1B", ZQ_PHOENIX, front=0.0, step=2.5, rows=40)
    for a in (90, 270):                            # gas-jet pods for attitude in coast (OURS: places)
        s.thruster_pod("gas-jets", yf + 0.45, a, R, "#55595F", BLACK, n=3, size=(0.3, 0.18, 0.12))
    s.pad("raceway", (yf + 11.75) / 2 + 0.3, 180, R, (0.2, 11.75 - yf - 0.9, 0.08), "#DCDEE0")
    s.ring("mid-ring", yr, R, 0.1, "#C9CCCF", lift=0.015, seg=72)
    for a in (90, 270):                            # the two fittings at the ring (rendering)
        s.pad("ring-fitting", yr, a, R + 0.015, (0.34, 0.26, 0.12), "#B5BAC1", lift=0.01)
    ybay = 10.95
    s.barrel("upper-skin", yr, ybay, R, "#F0F1F1", seg=72, welds=2, weld_col="#D6D8DA")
    s.ring("bay-ring", ybay, R, 0.06, "#B5BAC1", lift=0.012, seg=72)
    s.barrel("forward-bay", ybay, 11.75, R, "#E4E6E8", seg=72)
    for k, a in enumerate(ang_ring(6, 30)):
        s.pad("access-panel-%d" % k, 11.35, a, R, (0.36, 0.3, 0.03), "#C9CCCF", lift=0.012)
    s.ring("top-ring", 11.75, R, 0.05, "#9AA0A8", lift=0.012, seg=72)
    s.plate_disc("forward-deck", 11.75, R + 0.005, "#55595F", seg=72)
    s.cone("payload-adapter", 11.75, 12.0, 0.95, 0.75, "#3A3D43", seg=64)
    s.plate_disc("adapter-plate", 12.0, 0.75, "#2E3034", seg=48)
    return s


def saw_drum(s, label, y0, y1, r, col, tooth_col, teeth=24, slices=8, top=0.9):
    """A drum painted with a ring of saw-teeth as its own faces (tools/stage-builder/coplanar.py): each tooth a right triangle standing
    on the aft rim, its upright edge at the tooth's end; every slice of the drum is cut along the tooth's edge into a painted quad below
    and a plain one above, so the edge is exact at any slice count."""
    import numpy as np
    out = {col: [], tooth_col: []}
    n = teeth * slices
    for i in range(n):
        a0, a1 = 360.0 * i / n, 360.0 * (i + 1) / n
        t0, t1 = (i % slices) / slices, (i % slices + 1) / slices
        h0 = y0 + (y1 - y0) * top * (1.0 - t0)
        h1 = y0 + (y1 - y0) * top * (1.0 - t1)
        out[tooth_col].append((polar(r, a0, y0), polar(r, a1, y0), polar(r, a1, h1), polar(r, a0, h0)))
        out[col].append((polar(r, a0, h0), polar(r, a1, h1), polar(r, a1, y1), polar(r, a0, y1)))
    for c, quads in out.items():
        Vv = np.array([p for q in quads for p in q], dtype=float)
        F = []
        for k in range(len(quads)):
            b = 4 * k
            F += [(b, b + 3, b + 2), (b, b + 2, b + 1)]
        s.add(label, "body", c, (Vv, np.array(F, dtype=np.int64)))


# ============================================================================================ Waxwing (Black Arrow third stage)
def waxwing():
    """The Waxwing solid motor, the Black Arrow's third stage (catalogue BLACK ARROW R/B 5581, which GCAT names Waxwing R-3, bus Waxwing:
    the stage that put Prospero in orbit on 28 October 1971): 1.22 m long with its nozzle and 0.69 m across, a spherical case, the nozzle
    0.56 m long and 0.46 m across at its exit, 87 kg empty (Wikipedia 'Waxwing (rocket motor)'; GCAT 1.3 m by 0.7 m). Finish from the
    flight-standard motors on Commons, looked at only: 'Waxwing rocket motor science museum 2012.JPG' and 'Waxwing rocket motor science
    museum.JPG' (Geni, CC BY-SA 4.0), 'Waxwing upper stage.jpg' (Andy Dingley, CC BY-SA 3.0) and 'Waxwing engine.jpg' (James Humphreys,
    CC BY-SA 3.0): the white spherical case with the silver igniter boss on its forward pole; the dark metal ring round its middle with
    boxes and cabling in its bays, its bolted forward flange with four studs and two small connectors; the white aft drum with a ring of
    black saw-teeth; the long copper-red nozzle. OURS: the split of the length (the nozzle 0.56 m, the drum 0.26 m, the ring 0.2 m), the
    number of teeth (24), of boxes and studs."""
    s = Stage("waxwing")
    R = 0.345
    s.bell("nozzle", 0.6, 0.075, 0.23, 0.6, "#8C4A30", seg=48, n=10, p=1.15, ribs=0, inner_col="#3A2620")
    s.add("nozzle-root", "body", "#9AA0A8", frustum((0, 0.58, 0), (0, 0.66, 0), 0.105, 0.13, 32, caps=False))
    ya, yb = 0.6, 0.86                            # the aft drum: white, with a ring of black saw-teeth (photographs)
    s.plate_disc("aft-deck", ya, R - 0.004, "#BFC3C8", up=False, seg=96, r_in=0.13)
    saw_drum(s, "aft-drum", ya, yb, R, "#ECEDEE", "#1E1F21", teeth=24, slices=8, top=0.9)
    s.ring("aft-rim", ya + 0.012, R, 0.024, "#B5BAC1", lift=0.008, seg=96)
    yr0, yr1 = yb, yb + 0.2                        # the dark metal ring with its bays
    s.ring("ring-aft-flange", yr0, R, 0.02, "#8E9399", lift=0.012, seg=96)
    s.barrel("ring", yr0, yr1, R, "#4E4F52", seg=96)
    inner(s, "ring-in", yr0, yr1, R, "#3A3B3E", seg=96)
    for k, a in enumerate(ang_ring(8, 10)):
        s.pad("bay-box", yr0 + 0.1, a, R, (0.12, 0.09, 0.05), "#9AA0A8" if k % 2 else "#6E7278", lift=0.02)
    s.ring("fwd-flange", yr1, R + 0.012, 0.022, "#8E9399", lift=0.012, seg=96)
    for a in ang_ring(4, 45):                      # the four studs standing forward of the flange
        s.add("stud", "body", "#C9CCCF", frustum(polar(R + 0.005, a, yr1 + 0.008), polar(R + 0.005, a, yr1 + 0.07), 0.014, 0.014, 10, caps=True))
    for a in (100, 112):                           # the two small connectors on the flange
        s.add("connector", "body", "#5E8C4A", box(polar(R - 0.01, a, yr1 + 0.035), (0.03, 0.05, 0.03), frame_at(a)))
    yc = 1.195 - 0.33                              # the spherical case: its forward pole at 1.195 m, the igniter to 1.22 m
    s.sphere("case", (0, yc, 0), 0.33, "#EEEEEC", nlat=18, seg=72)
    s.add("igniter-boss", "body", "#B5BAC1", frustum((0, 1.185, 0), (0, 1.207, 0), 0.075, 0.07, 32, caps=True))
    s.add("igniter-cap", "body", "#8E9399", box((0, 1.2125, 0), (0.05, 0.015, 0.05)))
    return s


BUILDERS = {"icps": icps, "h1-stage2": h1_stage2, "cz6-stage3-form": cz6_stage3_form, "volga-form": volga_form,
            "zq2e-stage2": zq2e_stage2, "waxwing": waxwing}

if __name__ == "__main__":
    names = sys.argv[1:] or list(BUILDERS)
    for name in names:
        st = BUILDERS[name]()
        d = os.path.join(OUT, name)
        js, png, tris, ncol, length = st.export(d)
        print(name, tris, "tris", ncol, "colours", "%.2f m" % length, js, flush=True)
