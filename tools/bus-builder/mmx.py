"""JAXA MMX (Martian Moons eXploration): the full stack as launched on 2026-10 and now in cruise to Mars: the propulsion module (bottom), the return module
(middle) and the exploration module (top) with its four landing legs. Batch layers-2.

Metres, the app's axes, attitude law `earth`: +Z the high-gain dish's boresight (the face the dish is on), +X the solar-paddle axis, +Y the side the cells
face, which is also the stack's axis from the propulsion module (-Y) up to the exploration module's observation face (+Y). Origin: the stack's axis at the
return module's base, about the middle of the stack.

WHAT IS PUBLISHED, AND USED AS THE SIZE:
- Body 3.4 x 3.9 x 4.9 m, paddles about 9 m tip to tip, about 4 200 kg: JAXA model-info sheet 2025, https://www.jaxa.jp/projects/pr/model/files/p_mmx_2025.pdf
  (4 480 kg: Mitsubishi Electric and Wikipedia). Drawn: stack 4.74 m from the engine exits to the deck instruments, 9.5 m over the paddles.
- Propulsion module 1 750 kg, discarded at Mars, 500 N engines "arranged in the Z-plane"; return module 1 100 kg with power, communications, the return
  propulsion, the sample return capsule (about 0.60 m across), two thin-film paddles that track the Sun and the X/Ka-band high-gain dish on its side; the
  exploration module with instruments on its observation face, four landing legs, the C-SMP coring sampler, P-SMP at one leg's footpad; the IDEFIX rover
  231 x 376 x 415 mm (DLR/CNES); stack order propulsion / return / exploration (NASA NSSDCA). Leg sets of one main leg and two sub legs, a honeycomb shock
  absorber in the main leg: Mitsubishi Electric DSPACE, https://www.mitsubishielectric.co.jp/me/dspace/column/c2612_1.html
- MEASURED ON JAXA'S 1:48 MODEL KIT (MMX 3D model data for 3D printers, https://www.mmx.jaxa.jp/gallery/3D/MMX_3D_model_data_for_3Dprinter.zip and its
  instructions PDF, JAXA site policy https://global.jaxa.jp/policy.html; the STL files were measured only (x 48) and are not shipped, traced or meshed from):
  propulsion module a 1.22 m central cylinder 2.5 m tall with ring frames, two tall 0.54 m tanks on +/-Z and two short ones on +/-X, an X-shaped
  platform with four 0.32 m engine bells 0.65 m long at (+/-0.76, +/-0.76); return module a 3.16 (X) x 1.42 (Z) box 1.74 m tall in two storeys, a bay
  on -Z holding the capsule (0.59 m) out to 2.1 m from the axis, a bay on +Z for the dish, two return-engine bells 0.32 m under it at X = +/-1.05;
  exploration module a 1.45 m box under an octagonal deck 2.57 x 2.81 m with instruments to 0.4 m above it; paddles: three strips 1.42 x 2.38 m side
  by side a paddle (4.28 m across, 2.38 m out) on a 0.8 m yoke; high-gain dish 1.63 m, medium-gain dish 0.81 m; legs: footpads 0.46 m at
  (+/-2.12, +/-2.14), 1.0 m above the deck, main strut from the module's lower corner, two sub struts from the deck edge.
PICTURES LOOKED AT ONLY: JAXA https://www.mmx.jaxa.jp/images/mission/config_launch.png and parts_a.png (JAXA site policy); the kit instructions'
drawings; DLR's 2026 Tanegashima clean-room photographs "The MMX space probe, still in two parts, in the cleanroom" (CC BY-NC-ND 3.0) and "The
spacecraft's exploration and landing module with the Idefix rover and return module" (all rights reserved), https://www.dlr.de/en/latest/news/2026/
off-to-the-moons-of-mars-mmx-mission-and-idefix-rover-ready-for-launch . They show: crinkled gold blanket over the return and exploration modules, the
propulsion module in gold and silver blanket, legs wrapped in black with bellows over the dampers, silver footpads with a radial pattern, dark grey
paddle strips in silver frames, red-capped thrusters. The legs stand at launch as the kit has them: no stowed-leg pose is shown or published, so the
legs are drawn in the photographed pose.
ESA's three-modules image (https://media.esa.int/.../MMX_spacecraft_three_modules.jpg) was not looked at: it would not download here.
WHAT IS OURS (ESTIMATED): the high-gain dish's diameter is not published (1.63 m is read off the kit, so a kit measure, not a JAXA figure); the heights of the paddle
drives (0.6 m) and dishes; the paddles' cell grid; the instruments' and C-SMP arm's shapes; where IDEFIX sits (on the exploration module's -X wall);
P-SMP's shape; thruster places; blanket colours by face; the paddles drawn flat with cells to +Y (they turn about X to track the Sun).
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geoparts import *  # noqa: F401,F403,E402

FILE_ID = "mmx"

GOLD = "#C9A24A"
GOLD_L = "#DDBB64"
SILVERF = "#C3C9D0"
BLACK = "#24272E"
GREY = "#6C737E"
RAIL = "#8F97A3"
WHITE = "#E6E9EE"
FILM = "#3A4452"          # thin-film paddle strips, dark grey
BELL = "#7B6A55"
ORANGE = "#C0682A"        # kapton-wrapped instruments and red-capped thrusters
HEAT = "#5A4A3A"          # the capsule's heat shield

# heights (Y) of the stack, from the kit
Y_PROP0, Y_PROP1 = -2.37, 0.0       # propulsion module: engine exits to the separation ring
Y_RET0, Y_RET1 = 0.10, 1.84        # return module
Y_DECK = 1.96                       # exploration deck
RX, RZ0, RZ1 = 1.58, -0.80, 0.62     # return module box half width in X and its Z faces


def window_face(c, u, v, su, sv, wu, wv):
    """A flat face su x sv (normal u x v) cut into a centred window wu x wv and the frame round it: two meshes of one plane that never overlap."""
    c, u, v = V(c), unit(u), unit(v)
    bu, bv = (su - wu) / 2, (sv - wv) / 2
    rim = [lib.grid(c + v * (sv - bv) / 2, u, v, su, bv), lib.grid(c - v * (sv - bv) / 2, u, v, su, bv),
           lib.grid(c + u * (su - bu) / 2, u, v, bu, wv), lib.grid(c - u * (su - bu) / 2, u, v, bu, wv)]
    return lib.grid(c, u, v, wu, wv), lib.merge(rim)


def prop_module(m):
    yb = -2.03
    m.add("prop-core", "foil", SILVERF, lib.frustum((0, yb, 0), (0, 0.0, 0), 0.61, 0.61, 28))
    for y in (-2.04, -1.84, -1.09, -0.39):
        m.add("prop-ring", "foil", GOLD, lib.frustum((0, y - 0.04, 0), (0, y + 0.04, 0), 0.635, 0.635, 28, caps=False))
    m.add("sep-ring", "body", RAIL, lib.frustum((0, 0.0, 0), (0, 0.11, 0), 0.585, 0.56, 28))
    # tall tanks on +/-Z, short ones on +/-X, a small one
    for s in (-1, 1):
        m.add("tank", "foil", GOLD, lib.frustum((0, -1.84, s * 0.91), (0, -0.66, s * 0.91), 0.27, 0.27, 16, caps=False))
        for y, d in ((-1.84, -1), (-0.66, 1)):
            m.add("tank-dome", "foil", GOLD, lib.dome((0, y, s * 0.91), 0.27, axis=(0, d, 0), nlat=4, nlon=16))
        m.add("tank-x", "foil", GOLD_L, lib.frustum((s * 0.91, -1.98, 0), (s * 0.91, -1.5, 0), 0.27, 0.27, 16, caps=False))
        m.add("tank-x-dome", "foil", GOLD_L, lib.dome((s * 0.91, -1.5, 0), 0.27, axis=(0, 1, 0), nlat=4, nlon=16))
    m.add("tank-small", "foil", SILVERF, lib.frustum((-0.83, -1.6, 0.4), (-0.83, -1.12, 0.4), 0.2, 0.2, 12))
    # X-shaped engine platform and four 500 N engines
    for sx in (-1, 1):
        for sz in (-1, 1):
            R = lib.rot((0, 1, 0), 45 * sx * sz)
            m.add("platform-arm", "body", GREY, lib.box((sx * 0.5, -1.7, sz * 0.5), (0.35, 0.06, 1.25), R))
            m.add("platform-plate", "foil", GOLD, lib.box((sx * 0.76, -1.66, sz * 0.76), (0.5, 0.04, 0.5), R))
            outer, inner = lib.nozzle((sx * 0.76, -1.72, sz * 0.76), (0, -1, 0), 0.65, 0.06, 0.16, 12)
            m.add("engine-bell", "body", BELL, outer)
            m.add("engine-bell-in", "body", BLACK, inner)
            m.add("engine-valve", "body", GREY, lib.frustum((sx * 0.76, -1.72, sz * 0.76), (sx * 0.76, -1.55, sz * 0.76), 0.09, 0.07, 10))
    # struts from the platform up to the return module's floor
    for a in range(4):
        t = math.radians(45 + 90 * a)
        m.add("prop-strut", "body", RAIL, lib.rod((0.6 * math.cos(t), -1.66, 0.6 * math.sin(t)), (0.95 * math.cos(t), Y_RET0, 0.95 * math.sin(t)), 0.03, 6))


def return_module(m):
    # two storeys of gold blanket: a box 3.16 x 1.45, a lower and an upper
    for y0, y1, seed in ((Y_RET0, 0.86, 3), (0.90, Y_RET1, 9)):
        h = y1 - y0
        foil_box(m, "return-box", (0, (y0 + y1) / 2, (RZ0 + RZ1) / 2), (2 * RX, h, RZ1 - RZ0), "xXyYz", div=0.35, crinkle=0.035, seed=seed, colour=GOLD)
        # the +Z face as lib.box would draw it (same cuts, same rumple), a few of its own cells in the lighter gold: patches IN the blanket, not on it
        nu, nv = max(1, round(2 * RX / 0.35)), max(1, round(h / 0.35))
        Vv, F = lib.grid((0, (y0 + y1) / 2, RZ1), (1, 0, 0), (0, 1, 0), 2 * RX, h, nu, nv, 0.035, seed + 5)
        cells = np.random.default_rng(seed + 30).choice(nu * nv, 4, replace=False)
        patch = np.zeros(len(F), bool)
        for k in cells:
            patch[2 * k:2 * k + 2] = True
        m.add("return-box", "foil", GOLD, (Vv, F[~patch]))
        m.add("return-patch", "foil", GOLD_L, (Vv, F[patch]))
    m.add("storey-band", "body", GREY, lib.box((0, 0.88, (RZ0 + RZ1) / 2), (2 * RX + 0.04, 0.06, RZ1 - RZ0 + 0.04)))
    for sx in (-1, 1):
        for sz, z in ((-1, RZ0), (1, RZ1)):
            m.add("corner-rail", "body", RAIL, lib.box((sx * RX, (Y_RET0 + Y_RET1) / 2, z), (0.05, Y_RET1 - Y_RET0 + 0.012, 0.05)))
    # -Z bay with the sample return capsule (0.59 m) looking out along -Z, its mount above (CMDM-S, SSTM)
    foil_box(m, "src-bay", (-0.05, 0.95, -1.35), (0.62, 1.9, 1.1), "xXyYz", div=0.3, crinkle=0.03, seed=21, colour=GOLD_L)
    m.add("src-ring", "body", RAIL, lib.torus((-0.05, 1.05, -1.87), (0, 0, 1), 0.31, 0.035, 24, 6))
    m.add("src-capsule", "body", HEAT, lib.dome((-0.05, 1.05, -1.86), 0.295, axis=(0, 0, -1), nlat=5, nlon=22, height=0.16))
    m.add("src-back", "foil", GOLD, lib.frustum((-0.05, 1.05, -1.86), (-0.05, 1.05, -1.7), 0.3, 0.22, 22, caps=False))
    m.add("sstm", "body", GREY, lib.box((-0.05, 1.7, -1.55), (0.55, 0.28, 0.5)))
    # +Z bay for the dish
    foil_box(m, "dish-bay", (0, 0.5, 0.78), (1.3, 1.0, 0.32), "xXyYZ", div=0.3, crinkle=0.03, seed=27, colour=GOLD_L)
    # return engines under the box at X = +/-1.05
    for sx in (-1, 1):
        outer, inner = lib.nozzle((sx * 1.05, Y_RET0 + 0.02, 0.0), (0, -1, 0), 0.6, 0.06, 0.16, 12)
        m.add("return-engine", "body", BELL, outer)
        m.add("return-engine-in", "body", BLACK, inner)
    # high-gain dish (1.63 m) and medium-gain dish (0.81 m), both looking +Z
    reflector(m, "hga", (0.0, 0.5, 1.06), (0, 0, 1), 0.815, 0.815, 0.22, up=(0, 1, 0), feed=False, ribs=6, front_col=WHITE, back_col=WHITE, seg=24)
    m.add("hga-sub-strut", "body", GREY, lib.merge([lib.rod((0.75 * math.cos(t), 0.5 + 0.75 * math.sin(t), 1.27), (0, 0.5, 1.62), 0.012, 4) for t in (0.5, 2.6, 4.7)]))
    m.add("hga-sub", "body", WHITE, lib.frustum((0, 0.5, 1.6), (0, 0.5, 1.66), 0.13, 0.11, 14))
    m.add("hga-feed", "body", GREY, lib.frustum((0, 0.5, 1.08), (0, 0.5, 1.42), 0.07, 0.05, 12))
    m.add("mga-arm", "body", GREY, lib.rod((0.75, 0.1, 0.5), (0.75, -0.42, 0.88), 0.04, 6))
    reflector(m, "mga", (0.75, -0.45, 0.92), (0.25, -0.3, 0.92), 0.405, 0.405, 0.12, up=(0, 1, 0), feed=False, ribs=5, front_col=WHITE, back_col=WHITE, seg=16)
    m.add("mga-feed", "body", GREY, lib.rod((0.75, -0.45, 0.92), (0.83, -0.55, 1.2), 0.02, 6))
    # star trackers, RCS thrusters at the corners, red caps
    startracker(m, (-1.2, 0.3, RZ0 - 0.02), (-0.3, -0.5, -0.8))
    startracker(m, (-0.85, 0.3, RZ0 - 0.02), (0.2, -0.5, -0.85))
    pts = []
    for sx in (-1, 1):
        for sz, z in ((-1, RZ0), (1, RZ1)):
            pts.append(((sx * (RX - 0.12), Y_RET1 - 0.1, z), (0.3 * sx, 0.3, 0.9 * sz)))
            pts.append(((sx * (RX - 0.12), Y_RET0 + 0.15, z), (0.3 * sx, -0.4, 0.9 * sz)))
            pts.append(((sx * RX, 0.2, z * 0.7), (sx, 0.0, 0.0)))
    for p, d in pts:
        p, d = V(p), unit(V(d))
        m.add("thruster-cap", "body", ORANGE, lib.frustum(p - d * 0.03, p + d * 0.04, 0.045, 0.04, 8))
        m.add("thruster", "body", BELL, lib.frustum(p + d * 0.04, p + d * 0.14, 0.02, 0.045, 8, caps=False))


def paddles(m):
    """Two thin-film paddles out of the +/-X walls: a drive, a 0.8 m yoke, three strips 1.42 x 2.38 side by side (4.28 m across Z, 2.38 m out); cells face +Y."""
    y = 0.6
    for s in (-1, 1):
        x0 = s * RX
        m.add("sada", "body", GREY, lib.frustum((x0, y, 0), (x0 + s * 0.3, y, 0), 0.13, 0.13, 14))
        m.add("sada-foil", "foil", GOLD, lib.frustum((x0 + s * 0.05, y, 0), (x0 + s * 0.25, y, 0), 0.15, 0.15, 14, caps=False))
        xe = x0 + s * 0.8
        for k in (-1, 1):
            m.add("yoke", "body", RAIL, lib.rod((x0 + s * 0.3, y, k * 0.08), (xe, y, k * 1.6), 0.03, 6))
        m.add("yoke-brace", "body", RAIL, lib.rod((xe, y, -2.14), (xe, y, 2.14), 0.035, 6))
        xc = xe + s * 1.19
        for j in (-1, 0, 1):
            for role, col, mesh in lib.cell_panel((xc, y, j * 1.43), (0, 0, 1), (1, 0, 0), 1.42, 2.38, (3, 5), 0.025, None,
                                                  cell_col=FILM, thick=0.03, back_col=RAIL, border=0.04):
                if role == "solar-panel":   # the cells only: a closed substrate under them fights them for depth at 9 m, so its back is a sheet below
                    m.add("panel", role, col, mesh)
            m.add("panel-back", "body", BLACK, lib.grid((xc, y - 0.004, j * 1.43), (1, 0, 0), (0, 0, 1), 2.36, 1.4, 5, 3))
            m.add("panel-frame", "body", RAIL, lib.box((xc, y - 0.005, j * 1.43 + 0.7), (2.38, 0.03, 0.03)))
        for zz in (-2.14, 2.14):
            m.add("panel-rail", "body", RAIL, lib.box((xc, y, zz), (2.38, 0.05, 0.05)))
        m.add("tip-rail", "body", RAIL, lib.box((xe + s * 2.38, y, 0), (0.05, 0.05, 4.28)))


def exploration_module(m):
    yb, yt = 1.51, Y_DECK - 0.04
    foil_box(m, "explo-box", (0, (yb + yt) / 2, -0.2), (1.45, yt - yb, 1.4), "xXyz", div=0.3, crinkle=0.03, seed=33, colour=GOLD)
    m.add("explo-box-front", "foil", GOLD_L, lib.grid((0, (yb + yt) / 2, 0.5), (1, 0, 0), (0, 1, 0), 1.45, yt - yb, 4, 1, crinkle=0.02, seed=34))
    # octagonal deck: long faces on the diagonals, where the legs are
    oct_pts = [(0.4, -1.3), (-0.4, -1.3), (-1.3, -0.4), (-1.3, 0.3), (-0.35, 1.3), (0.35, 1.3), (1.4, 0.3), (1.4, -0.4)]
    m.add("deck", "foil", GOLD, lib.plate([(x, Y_DECK, z) for x, z in oct_pts], 0.08, n=(0, 1, 0)))
    m.add("deck-top", "foil", GOLD_L, lib.grid((0.05, Y_DECK + 0.046, 0), (0, 0, 1), (1, 0, 0), 1.8, 1.8, 6, 6))
    m.add("deck-edge", "body", RAIL, lib.merge([lib.rod((oct_pts[i][0], Y_DECK + 0.04, oct_pts[i][1]), (oct_pts[(i + 1) % 8][0], Y_DECK + 0.04, oct_pts[(i + 1) % 8][1]), 0.025, 4) for i in range(8)]))
    y0 = Y_DECK + 0.04
    # instruments on the observation face (shapes ours, places and sizes from the kit)
    m.add("instr-big", "foil", GOLD, lib.box((-0.24, y0 + 0.14, -0.53), (1.19, 0.28, 0.9), crinkle=0.02, seed=36, div=0.3))
    m.add("instr-box", "body", BLACK, lib.box((0.14, y0 + 0.16, 0.4), (0.4, 0.33, 0.48)))
    m.add("instr-eyes", "body", GREY, lib.merge([lib.frustum((0.14 + dx, y0 + 0.33, 0.4), (0.14 + dx, y0 + 0.4, 0.4), 0.06, 0.07, 10) for dx in (-0.1, 0.1)]))
    m.add("instr-orange", "body", ORANGE, lib.box((-0.5, y0 + 0.37, -0.45), (0.35, 0.18, 0.3)))
    for x, z in ((-0.49, 0.83), (0.57, 0.83), (0.75, -0.6)):
        m.add("camera", "body", ORANGE, lib.frustum((x, y0, z), (x, y0 + 0.3, z), 0.12, 0.12, 12, open_top=True))
        m.add("camera", "body", ORANGE, lib.disc((x, y0 + 0.3, z), (0, 1, 0), 0.12, 12, r_in=0.08))
        m.add("camera-lens", "body", BLACK, lib.disc((x, y0 + 0.3, z), (0, 1, 0), 0.08, 12))
    m.add("lidar", "body", WHITE, lib.box((0.9, y0 + 0.1, 0.1), (0.3, 0.2, 0.3)))
    # C-SMP coring sampler: a black two-link arm folded on the deck with its corer
    m.add("csmp-base", "body", BLACK, lib.frustum((0.55, y0, -0.15), (0.55, y0 + 0.2, -0.15), 0.12, 0.1, 10))
    m.add("csmp-arm", "body", BLACK, lib.rod((0.55, y0 + 0.2, -0.15), (-0.2, y0 + 0.45, 0.2), 0.06, 8))
    m.add("csmp-arm2", "body", BLACK, lib.rod((-0.2, y0 + 0.45, 0.2), (0.35, y0 + 0.5, 0.75), 0.05, 8))
    m.add("csmp-corer", "body", GREY, lib.frustum((0.35, y0 + 0.5, 0.75), (0.35, y0 + 0.25, 0.75), 0.07, 0.06, 10))
    # IDEFIX rover (0.415 x 0.376 x 0.231 m) stowed on the -X wall, wheels folded against it
    rc = (-0.725 - 0.12, 1.74, 0.0)
    m.add("idefix", "foil", SILVERF, lib.box(rc, (0.231, 0.376, 0.415), faces="XyYzZ"))
    cells, rim = window_face((rc[0] - 0.1155, rc[1], rc[2]), (0, 0, 1), (0, 1, 0), 0.415, 0.376, 0.36, 0.3)
    m.add("idefix", "foil", SILVERF, rim)
    m.add("idefix-panel", "solar-panel", FILM, cells)
    for dy in (-0.17, 0.17):
        for dz in (-0.22, 0.22):
            m.add("idefix-wheel", "body", BLACK, lib.frustum((rc[0], rc[1] + dy, rc[2] + dz), (rc[0], rc[1] + dy, rc[2] + dz + math.copysign(0.04, dz)), 0.08, 0.08, 10))


def legs(m):
    """Four leg sets on the deck's diagonals, as photographed at launch: a main strut (black-wrapped, a bellows over the damper) from the module's lower
    corner to a silver footpad 1.0 m above the deck, two sub struts from the deck edge; P-SMP at the +X+Z footpad."""
    for sx in (-1, 1):
        for sz in (-1, 1):
            fp = V(sx * 2.12, 2.99, sz * 2.14)
            base = V(sx * 0.73, 1.57, sz * 0.75)
            knee = base + (fp - base) * 0.45
            m.add("leg-main", "body", BLACK, lib.rod(base, knee, 0.085, 8))
            m.add("leg-bellows", "body", BLACK, lib.merge([lib.frustum(knee + (fp - base) * (0.02 * k), knee + (fp - base) * (0.02 * k + 0.012), 0.1, 0.1, 8) for k in range(4)]))
            m.add("leg-main", "body", BLACK, lib.rod(knee, fp - V(0, 0.08, 0), 0.07, 8))
            for a in ((sx * 1.11, 2.04, sz * 0.21), (sx * 0.19, 2.04, sz * 1.14)):
                m.add("leg-sub", "body", BLACK, lib.rod(V(a), fp - V(0, 0.08, 0) - unit(fp - V(a)) * 0.05, 0.055, 8))
                m.add("leg-hinge", "body", GREY, lib.sphere(V(a), 0.07, 3, 6))
            m.add("leg-hinge", "body", GREY, lib.sphere(base, 0.09, 3, 6))
            m.add("footpad", "body", RAIL, lib.frustum(fp - V(0, 0.08, 0), fp + V(0, 0.02, 0), 0.16, 0.23, 20, open_top=True))
            m.add("footpad", "body", RAIL, lib.disc(fp + V(0, 0.02, 0), (0, 1, 0), 0.23, 20, r_in=0.22))
            m.add("footpad-face", "body", SILVERF, lib.disc(fp + V(0, 0.02, 0), (0, 1, 0), 0.22, 20))
            m.add("footpad-spokes", "body", GREY, lib.merge([lib.box(fp + V(0.11 * math.cos(t), 0.024, 0.11 * math.sin(t)), (0.2, 0.004, 0.015), lib.rot((0, 1, 0), -math.degrees(t))) for t in [k * math.pi / 4 for k in range(8)]]))
            if sx > 0 and sz > 0:
                d = unit(V(sx, 0, sz))
                pc = fp - d * 0.18 + V(0, 0.05, 0)
                m.add("psmp", "body", ORANGE, lib.box(pc, (0.25, 0.18, 0.12), lib.rot((0, 1, 0), -45)))
                m.add("psmp-scoop", "body", RAIL, lib.torus(fp + V(0, 0.1, 0), unit(V(-sz, 0, sx)), 0.2, 0.025, 12, 5))


def build(wings=True):
    m = Model(FILE_ID)
    prop_module(m)
    return_module(m)
    exploration_module(m)
    legs(m)
    if wings:
        paddles(m)
    return palette(m, {(None, STRUCT): GREY, (None, "#7B6A55"): BELL})
