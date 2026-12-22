"""ISRO Chandrayaan-2 orbiter, in lunar orbit after the Vikram lander left it (batch layers-2). Built from published dimensions and the maker's renders.

Metres, the app's axes. Attitude law `nadir`: +Z is the Moon-viewing (+yaw) panel, which carries the DFSAR antenna flat and the cameras (OHRC, TMC-2, IIRS) and CLASS;
+X is the solar-wing axis (the one wing goes out along +X); +Y is the side the cells face. The launch axis lies along Y: -Y is the launcher end (separation ring,
the 440 N engine, the 22 N thruster clusters), +Y the end where the lander sat (the central cylinder stands proud of the box there).

WHAT IS PUBLISHED, AND USED:
- 3.2 x 5.8 x 2.2 m overall (Wikipedia, https://en.wikipedia.org/wiki/Chandrayaan-2). We read 5.8 m as the span with the array deployed (our inference) and 3.2 m as the
  launch-axis length from the engine's exit to the top of the central cylinder (ours, matched to the ISRO CAD drawing's proportions); 2.2 m is drawn as the box's width.
- the structure: a cuboid on ISRO's I-3K-class structure, a central composite cylinder, shear webs and deck panels; tanks and the launcher ring at one end, the lander
  on the other (eoPortal, https://www.eoportal.org/ftp/satellite-missions/c/Chandrayaan2_061221/Chandrayaan2.html; https://space.skyrocket.de/doc_sdat/chandrayaan-2.htm).
- 2 379 kg wet, 1 000 W (Wikipedia, as above). Not geometry; the one panel's 2.75 x 2.0 m is checked against 1 000 W (about 5.5 m2 of cells).
- DFSAR: a flat L+S-band microstrip antenna 1.4 m x 1.1 m, mounted flat on the Moon-viewing (+yaw) panel (https://arxiv.org/abs/2104.14259).
- OHRC: a 300 mm primary mirror (eoPortal, as above); the baffle drawn 0.44 m across is ours.
- a 440 N liquid engine and 22 N thrusters (eoPortal; skyrocket, as above).
- the payloads present: TMC-2, IIRS, CLASS (with an aluminium door), XSM, ChACE-2, DFRS (DFRS uses the craft's own radio link: no separate part is drawn).
PICTURES LOOKED AT ONLY (never traced, none kept):
- ISRO CAD, orbiter and lander stacked (Annadurai, UNCOPUOS 2017, via The Planetary Society:
  https://planetary.s3.amazonaws.com/web/assets/pictures/20171127_Annadurai2017UNCOPUOSfutureexplorationmissionsofISRO_Page_06_Image_0002.png; ISRO, licence not stated).
- eoPortal figures 2, 3, 20, 21 (ISRO CAD and ISRO artist's views, image credit ISRO): the deployed orbiter in figure 20 shows ONE canted panel, which we follow.
- Wikimedia Commons, GODL-India (ISRO photographs): "GSLV Mk III M1, Chandrayaan-2 - Orbiter at SDSC SHAR" and "... 01" (the flight orbiter: gold kapton, white
  radiators in a cross on the side panels, the gold-wrapped central cylinder standing above the box, the copper launcher ring, thruster clusters on the corners, a
  stowed dish folded against the launcher end of one panel); "Chandrayaan-2 orbiter in clean-room being integrated with payloads" (URSC: the cylinder's size).
- https://www.isro.gov.in/media_isro/image/science/chandrayaan2/c1.jpg.webp (a launcher drawing; nothing taken from it).
WHAT IS OURS (ESTIMATED): the box 2.2 (X) x 1.95 (Y) x 2.2 (Z); the central cylinder 1.16 m across standing 0.8 m proud; the launcher ring 1.3 m across; the panel
2.75 x 2.0 m on a 0.45 m yoke and canted 25 deg; the X-band dish 0.7 m on a 0.35 m boom with two gimbal blocks (its size is not published); every payload box, its size and
place on the Moon panel; the radiators' size and the thruster layout; the colours (ISRO's I-3K materials as tools/bus-builder/i3k.py draws them).
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geoparts import *  # noqa: F401,F403,E402

FILE_ID = "chandrayaan2-orbiter"
SX, SY, SZ = 2.2, 1.95, 2.2          # box: X wing axis, Y launch axis, Z Moon axis (ours, from 2.2 m and the CAD's proportions)
CYL_R, CYL_UP = 0.58, 0.8            # central cylinder above the +Y deck (ours)
PANEL_L, PANEL_W, CANT = 2.75, 2.0, 25.0
YOKE, SADA = 0.45, 0.3
DFSAR = (1.4, 1.1)                   # arXiv 2104.14259
DARK_CELL = "#23252E"
COPPER = "#8E5434"                   # the launcher ring as the SDSC SHAR photographs show it
DFSAR_FACE = "#C9CCD0"
DFSAR_PATCH = "#8F97A3"
ALU = "#B9BEC6"


def blanket(m, c, u, v, su, sv, seed, col=GOLD):
    m.add("blanket", "foil", col, lib.grid(c, u, v, su, sv, max(3, int(su / 0.28)), max(3, int(sv / 0.28)), crinkle=0.03, seed=seed))


def box_body(m):
    hx, hy, hz = SX / 2, SY / 2, SZ / 2
    # no inner structure box: every face is blanketed and the twelve edges railed
    # gold kapton on the Moon (+Z) and anti-Moon (-Z) panels and on both ends (+/-Y)
    blanket(m, (0, 0, hz + 0.01), (1, 0, 0), (0, 1, 0), SX * 0.99, SY * 0.99, 11)
    blanket(m, (0, 0, -hz - 0.01), (0, 1, 0), (1, 0, 0), SY * 0.99, SX * 0.99, 12)
    blanket(m, (0, hy + 0.01, 0), (0, 0, 1), (1, 0, 0), SZ * 0.99, SX * 0.99, 13)
    blanket(m, (0, -hy - 0.01, 0), (1, 0, 0), (0, 0, 1), SX * 0.99, SZ * 0.99, 14)
    for sgn in (-1, 1):
        # the side (+/-X) panels: gold blanket under white radiators laid in a cross, as the SDSC SHAR photographs show
        x = sgn * (hx + 0.01)
        u, v = ((0, 1, 0), (0, 0, 1)) if sgn > 0 else ((0, 0, 1), (0, 1, 0))
        su, sv = (SY, SZ) if sgn > 0 else (SZ, SY)
        blanket(m, (x, 0, 0), u, v, su * 0.99, sv * 0.99, 15 + sgn)
        for cy, cz, wy, wz in ((0.0, 0.0, 1.0, 1.9), (0.0, 0.0, 1.75, 0.8)):
            m.add("radiator", "body", WHITE_OSR, lib.box((sgn * (hx + 0.03), cy, cz), (0.03, wy, wz)))
            m.add("radiator-seam", "body", WHITE_OSR_SEAM, lib.seams_on_face((sgn * (hx + 0.048), cy, cz), (sgn, 0, 0), (0, 1, 0), wy, wz, 2, 3, width=0.012, lift=0.0))
        # up to four blanket patches where the radiator cross leaves the blanket bare, none over another (patches over a radiator or over each
        # other fought for depth)
        taken = [(V(-wy / 2, -wz / 2), V(wy / 2, wz / 2)) for wy, wz in ((1.0, 1.9), (1.75, 0.8))]
        kept = 0
        for col, mesh in lib.patches_on_face((sgn * (hx + 0.05), 0, 0), (sgn, 0, 0), (0, 1, 0), SY, SZ, 60, 0.3, [GOLD_L, GOLD_D], 30 + sgn, lift=0.0, amp=0.02):
            lo, hi = mesh[0][:, 1:].min(axis=0), mesh[0][:, 1:].max(axis=0)
            if kept == 4 or any(lo[0] < b[0] + 0.01 and hi[0] > a[0] - 0.01 and lo[1] < b[1] + 0.01 and hi[1] > a[1] - 0.01 for a, b in taken):
                continue
            m.add("blanket-patch", "foil", (GOLD_L, GOLD_D)[kept % 2], mesh)
            taken.append((lo, hi))
            kept += 1
    for ex in (-1, 1):
        for ez in (-1, 1):
            m.add("rail", "body", SILVER_D, lib.box((ex * (hx + 0.01), 0, ez * (hz + 0.01)), (0.05, SY, 0.05)))
    for ea in (-1, 1):
        for eb in (-1, 1):
            m.add("rail", "body", SILVER_D, lib.box((0, ea * (hy + 0.01), eb * (hz + 0.01)), (SX, 0.05, 0.05)))
            m.add("rail", "body", SILVER_D, lib.box((ea * (hx + 0.01), eb * (hy + 0.01), 0), (0.05, 0.05, SZ)))


def lander_end(m):
    """+Y: the central cylinder standing proud, wrapped in gold, its lander-interface ring, the XSM looking sunward, two omnis."""
    hy = SY / 2
    m.add("central-cylinder", "foil", GOLD, lib.lathe((0, hy, 0), (0, 1, 0), [(0.0, CYL_R), (CYL_UP * 0.5, CYL_R + 0.015), (CYL_UP, CYL_R)], seg=32))
    m.add("cylinder-wrinkle", "foil", GOLD_L, lib.frustum((0, hy + 0.25, 0), (0, hy + 0.42, 0), CYL_R + 0.02, CYL_R + 0.02, 32, caps=False))
    m.add("interface-ring", "body", GREY, lib.torus((0, hy + CYL_UP, 0), (0, 1, 0), CYL_R - 0.02, 0.035, 36, 6))
    m.add("cylinder-lid", "foil", GOLD_D, lib.disc((0, hy + CYL_UP - 0.03, 0), (0, 1, 0), CYL_R - 0.03, 32))
    # XSM: a small box with a collimator looking along +Y (the cells' side), corner of the deck (ours)
    m.add("xsm", "foil", GOLD_L, lib.box((0.75, hy + 0.1, 0.75), (0.22, 0.18, 0.18), crinkle=0.01, seed=5))
    m.add("xsm-eye", "body", BLACK, lib.frustum((0.75, hy + 0.19, 0.75), (0.75, hy + 0.27, 0.75), 0.04, 0.05, 10))
    for p in ((-0.8, -0.8), (0.8, -0.8)):
        omni(m, (p[0], hy, p[1]), (0, 1, 0), 0.4)
    startracker(m, (-0.8, hy + 0.02, 0.75), (0.0, 0.8, 0.6))
    startracker(m, (-0.45, hy + 0.02, 0.85), (0.0, 0.8, 0.6))


def launcher_end(m):
    """-Y: the copper launcher ring, the 440 N engine inside it, 22 N thruster clusters on gold-wrapped feet at the corners."""
    yb = -SY / 2
    m.add("adapter-ring", "body", COPPER, lib.frustum((0, yb, 0), (0, yb - 0.24, 0), 0.62, 0.66, 32, caps=False))
    m.add("adapter-ring-in", "body", COPPER, lib.frustum((0, yb - 0.24, 0), (0, yb, 0), 0.6, 0.58, 32, caps=False))
    m.add("separation-ring", "body", SILVER_D, lib.torus((0, yb - 0.25, 0), (0, 1, 0), 0.64, 0.03, 36, 6))
    engine(m, (0, yb - 0.02, 0), 0.06, 0.2, 0.47, foil=GOLD)
    for ex in (-1, 1):
        for ez in (-1, 1):
            c = (ex * (SX / 2 - 0.2), yb - 0.1, ez * (SZ / 2 - 0.2))
            m.add("thruster-foot", "foil", GOLD_L, lib.box(c, (0.3, 0.2, 0.3), crinkle=0.015, seed=40 + ex + 2 * ez, div=0.15))
            m.add("thruster-foot-cover", "body", WHITE_OSR, lib.box((c[0], c[1] - 0.11, c[2]), (0.3, 0.02, 0.3)))
            thrusters(m, [((c[0] + ex * 0.06, c[1] - 0.12, c[2]), (0, -1, 0)), ((c[0] - ex * 0.06, c[1] - 0.12, c[2] + ez * 0.06), (ex * 0.3, -0.95, 0)),
                          ((c[0] + ex * 0.16, c[1], c[2]), (ex, 0, 0))], r=0.035)


def moon_panel(m):
    """+Z, the Moon-viewing panel: DFSAR flat, OHRC, TMC-2, IIRS, CLASS."""
    zf = SZ / 2 + 0.02
    # DFSAR: 1.4 (X) x 1.1 (Y) flat microstrip array on short stand-offs, patches in a grid
    dc = (-0.35, 0.3)
    m.add("dfsar-base", "body", STRUCT, lib.box((dc[0], dc[1], zf + 0.025), (DFSAR[0], DFSAR[1], 0.05), faces="xXyYz"))
    m.add("dfsar", "body", DFSAR_FACE, lib.grid((dc[0], dc[1], zf + 0.05), (1, 0, 0), (0, 1, 0), DFSAR[0], DFSAR[1], 1, 1))
    pts = []
    nu, nv = 8, 6
    for i in range(nu):
        for j in range(nv):
            x = dc[0] + (i - (nu - 1) / 2) * DFSAR[0] / nu
            y = dc[1] + (j - (nv - 1) / 2) * DFSAR[1] / nv
            pts.append(lib.grid((x, y, zf + 0.056), (1, 0, 0), (0, 1, 0), 0.1, 0.1))
    m.add("dfsar-patch", "body", DFSAR_PATCH, lib.merge(pts))
    m.add("dfsar-frame", "body", SILVER_D, edge_frame(dc, DFSAR, zf + 0.04))
    # OHRC: a gold-wrapped telescope body and its baffle (300 mm mirror; the baffle is ours)
    o = (0.58, -0.45)
    m.add("ohrc-body", "foil", GOLD_L, lib.box((o[0], o[1], zf + 0.18), (0.55, 0.55, 0.36), crinkle=0.012, seed=21, div=0.18, faces="xXyYz"))
    m.add("ohrc-body", "foil", GOLD_L, lib.box((o[0], o[1], zf + 0.18), (0.55, 0.55, 0.36), div=0.18, faces="Z"))
    m.add("ohrc-baffle", "foil", GOLD, lib.frustum((o[0], o[1], zf + 0.36), (o[0], o[1], zf + 0.78), 0.22, 0.22, 24, caps=False))
    m.add("ohrc-baffle-in", "body", BLACK, lib.frustum((o[0], o[1], zf + 0.78), (o[0], o[1], zf + 0.36), 0.205, 0.205, 24, caps=False))
    m.add("ohrc-mirror", "body", BLACK, lib.disc((o[0], o[1], zf + 0.37), (0, 0, 1), 0.2, 24))
    m.add("ohrc-lip", "body", SILVER_D, lib.torus((o[0], o[1], zf + 0.78), (0, 0, 1), 0.215, 0.018, 24, 5))
    # TMC-2: a box with three lenses, fore, nadir and aft along the track (Y)
    t = (0.62, 0.55)
    m.add("tmc2", "foil", GOLD_L, lib.box((t[0], t[1], zf + 0.1), (0.3, 0.42, 0.2), crinkle=0.008, seed=22))
    for k in (-1, 0, 1):
        d = unit(V(0, k * 0.45, 1))
        p = V(t[0], t[1] + k * 0.13, zf + 0.2)
        m.add("tmc2-lens", "body", GREY, lib.frustum(p, p + d * 0.08, 0.045, 0.05, 10, open_top=True))
        m.add("tmc2-lens", "body", GREY, lib.disc(p + d * 0.08, d, 0.05, 10, r_in=0.04))
        m.add("tmc2-glass", "body", BLACK, lib.disc(p + d * 0.08, d, 0.04, 10))
    # IIRS: a box with a square aperture and its baffle
    i = (-0.72, -0.55)
    m.add("iirs", "foil", GOLD_L, lib.box((i[0], i[1], zf + 0.15), (0.38, 0.34, 0.3), crinkle=0.01, seed=23))
    m.add("iirs-baffle", "body", BLACK, lib.box((i[0], i[1], zf + 0.36), (0.16, 0.16, 0.12)))
    # CLASS: a box under an aluminium door, swung open
    c = (-0.08, -0.6)
    m.add("class", "body", ALU, lib.box((c[0], c[1], zf + 0.1), (0.32, 0.32, 0.2), faces="xXyYz"))
    window, rim = window_face((c[0], c[1], zf + 0.2), (1, 0, 0), (0, 1, 0), 0.32, 0.32, 0.26, 0.26)
    m.add("class", "body", ALU, rim)
    m.add("class-window", "body", BLACK, window)
    R = lib.rot((1, 0, 0), -70)
    door = lib.box((0, 0.16, 0.0), (0.32, 0.32, 0.015))
    m.add("class-door", "body", ALU, lib.xf(door, R, t=(c[0], c[1] + 0.16, zf + 0.21)))


def window_face(c, u, v, su, sv, wu, wv):
    """A flat face su x sv (normal u x v) cut into a centred window wu x wv and the frame round it: two meshes of one plane that never overlap."""
    c, u, v = V(c), unit(u), unit(v)
    bu, bv = (su - wu) / 2, (sv - wv) / 2
    rim = [lib.grid(c + v * (sv - bv) / 2, u, v, su, bv), lib.grid(c - v * (sv - bv) / 2, u, v, su, bv),
           lib.grid(c + u * (su - bu) / 2, u, v, bu, wv), lib.grid(c - u * (su - bu) / 2, u, v, bu, wv)]
    return lib.grid(c, u, v, wu, wv), lib.merge(rim)


def edge_frame(c, size, z, w=0.03):
    sx, sy = size
    parts = []
    for k in (-1, 1):
        parts.append(lib.box((c[0], c[1] + k * sy / 2, z), (sx + w, w, 0.03)))
        parts.append(lib.box((c[0] + k * sx / 2, c[1], z), (w, sy + w, 0.03)))
    return lib.merge(parts)


def anti_moon(m):
    """-Z: the dual-gimballed X-band dish on a short boom (size ours), a gold equipment box; ChACE-2 on the -X panel."""
    zb = -SZ / 2 - 0.02
    base = V(-0.55, -0.5, zb)
    top = base + V(0, 0, -0.35)
    m.add("hga-boom", "body", SILVER_D, lib.rod(base, top, 0.04, 8))
    m.add("hga-gimbal", "body", GREY, lib.box(top + V(0, 0, -0.06), (0.16, 0.14, 0.12)))
    m.add("hga-gimbal-2", "body", GREY, lib.frustum(top + V(0, 0, -0.12), top + V(0, 0, -0.22), 0.07, 0.07, 12))
    n = unit(V(-0.35, -0.25, -1))
    dc = top + V(0, 0, -0.26)
    reflector(m, "hga", dc, n, 0.35, 0.35, 0.07, up=(1, 0, 0), feed=True, ribs=8, front_col=GOLD_L, back_col=WHITE, seg=24)
    m.add("equipment-box", "foil", GOLD_L, lib.box((0.45, 0.35, zb - 0.15), (0.6, 0.5, 0.3), crinkle=0.015, seed=31, div=0.2))
    # ChACE-2: a small cylinder looking along -X (ram, ours) on the -X panel
    x = -SX / 2 - 0.05
    m.add("chace2", "foil", GOLD_L, lib.box((x - 0.08, 0.55, 0.75), (0.16, 0.22, 0.22), crinkle=0.008, seed=32))
    m.add("chace2-inlet", "body", GREY, lib.frustum((x - 0.16, 0.55, 0.75), (x - 0.3, 0.55, 0.75), 0.06, 0.05, 12, open_top=True))
    m.add("chace2-inlet", "body", GREY, lib.disc((x - 0.3, 0.55, 0.75), (-1, 0, 0), 0.05, 12, r_in=0.045))
    m.add("chace2-mouth", "body", BLACK, lib.disc((x - 0.3, 0.55, 0.75), (-1, 0, 0), 0.045, 12))


def solar_wing(m):
    """The one canted wing out of +X: a drive, a two-tube yoke and a panel of dark cells, its face turned CANT degrees from +Y toward -Z."""
    x0 = SX / 2 + 0.05
    y0, z0 = 0.15, 0.0
    m.add("sada", "body", GREY, lib.frustum((x0, y0, z0), (x0 + SADA, y0, z0), 0.14, 0.14, 14))
    m.add("sada-foil", "foil", GOLD, lib.frustum((x0 + 0.05, y0, z0), (x0 + SADA - 0.05, y0, z0), 0.16, 0.16, 14, caps=False))
    m.add("sada-ring", "body", SILVER_D, lib.torus((x0 + SADA, y0, z0), (1, 0, 0), 0.13, 0.025, 18, 6))
    a = math.radians(CANT)
    u = V(0, math.sin(a), math.cos(a))           # across the panel; u x X = (0, cos a, -sin a), the cells' face
    xe = x0 + SADA + YOKE
    for k in (-1, 1):
        m.add("yoke", "body", SILVER_D, lib.rod((x0 + SADA, y0, z0 + k * 0.07), V(xe, y0, z0) + u * k * PANEL_W * 0.38, 0.028, 6))
    m.add("yoke-brace", "body", SILVER_D, lib.rod(V(xe, y0, z0) - u * PANEL_W * 0.38, V(xe, y0, z0) + u * PANEL_W * 0.38, 0.024, 6))
    c = V(xe + PANEL_L / 2, y0, z0)
    for role, col, mesh in lib.cell_panel(c, u, (1, 0, 0), PANEL_W, PANEL_L, (10, 13), 0.012, CELL_BACK, cell_col=CELL, thick=0.03, back_col=CELL_BACK, border=0.03):
        m.add("panel", role, col, mesh)
    for k in (-1, 1):
        m.add("panel-rail", "body", SILVER_D, lib.box(c + u * k * PANEL_W / 2, (PANEL_L + 0.012, 0.045, 0.035), np.column_stack([V(1, 0, 0), np.cross(u, V(1, 0, 0)), u])))
    nrm = np.cross(u, V(1, 0, 0))
    for k in (-0.25, 0.25):
        R = np.column_stack([V(1, 0, 0), u, -nrm])   # right-handed: (X, u, nrm) turned the strip inside out, its underside facing the cells 1 mm above them
        m.add("panel-string", "body", "#9A3B2E", lib.box(c + u * k * PANEL_W + nrm * 0.024, (PANEL_L * 0.95, 0.022, 0.004), R))


def build(wings=True):
    m = Model(FILE_ID)
    box_body(m)
    lander_end(m)
    launcher_end(m)
    moon_panel(m)
    anti_moon(m)
    if wings:
        solar_wing(m)
    return palette(m, {**COMMON_FOLDS, ("solar-panel", CELL): DARK_CELL, (None, ALU): SILVER_D, (None, DFSAR_PATCH): SILVER_D,
                       (None, WHITE_OSR_SEAM): SILVER_D, (None, "#7B6A55"): COPPER})
