"""ESA EUCLID (launched 2023-07-01, at Sun-Earth L2): the wide-field survey telescope behind its sunshield. Batch layers-2.

Metres, the app's axes, attitude law `sun`: +Z the Sun-facing side (the sunshield's front, which carries the solar array); +X the long axis of the
stack (the telescope looks out at the +X end, the service module is at -X); +Y the remaining side. The origin is the bottom of the service module.

WHAT IS PUBLISHED, AND USED:
- about 4.5 m tall x 3.1 m with appendages stowed (sci.esa.int/web/euclid/-/spacecraft); 4.7 m tall x 3.7 m (ESA image page,
  esa.int/ESA_Multimedia/Images/2023/05/Euclid_spacecraft). Drawn: 4.8 m along X with the dish (4.4 m without), 3.6 m along Y over the low-gain antennas (the shield 3.1 m), 2.9 m along Z.
- the service module an irregular hexagon round a central cone, the cone's upper ring 2.25 m across, six side panels; the payload module on 3 glass-fibre
  bipods at 6 points of that ring; launcher adapter 1666 mm (eoportal.org/satellite-missions/euclid).
- the sunshield a CFRP frame with two vertical poles, diagonal stiffeners and two struts slanting to the service module; 3 identical solar panels on its fixed
  front; Kapton blanket on its rear; a three-blade baffle along its top edge and a corner piece shading the VIS focal plane (eoPortal).
- the K-band high-gain antenna 0.70 m on a 2-axis mechanism below the service module; 3 X-band low-gain antennas, 2 on opposite sides and 1 on the HGA
  support (eoPortal).
- the Korsch telescope: M1 1.25 m, M2 0.35 m, M1-M2 1.756 m (eoPortal); a white cylindrical baffle above the instrument cavity.
- 2 x 10 hydrazine thrusters of 20 N on pods at the bottom, cold-gas micro-thrusters (eoPortal).
- finish: Kapton on the service module's top floor and the sunshield's rear, gold blanket on the payload cavity and NISP, black on VIS (eoPortal);
  black solar panels and a white cylinder (NASA/JPL caption of PIA25783).

PICTURES LOOKED AT ONLY (nothing traced, no picture in a file):
- NASA/JPL-Caltech PIA25783, Euclid in the clean room at Cannes (photograph; licence as on the JPL page, not verified here: the photograph may be ESA-credited):
  d2pn8kiwq2w21t.cloudfront.net/original_images/jpegPIA25783.jpg
- ESA renders on Wikimedia Commons, CC BY-SA 3.0 IGO: "Euclid spacecraft ESA24866502.png" (labelled parts), "Euclid's sunny side ESA24912429.jpg",
  "Euclid spacecraft ESA24912474.jpg".
- an exhibition model at Lyon 1 university library, Wikimedia Commons, CC0 ("... Maquette du satellite Euclid.jpg").
- media.esa.int did not answer from here; the same ESA renders were seen through Commons.

WHAT IS OURS (ESTIMATED from the pictures): the sunshield's 3.1 x 4.15 m and its flank depths (0.2 to 0.7 m, 1.1 m on the VIS corner), the 0.7 m top roof and
its blade spacing, the poles' and struts' places; the three panels' 0.95 x 3.9 m each and the cell grid; the service module's 0.9 m height and its outline
(3.0 x 2.45 m); the instrument cavity 2.1 m across and 0.5 m tall; the baffle's 1.6 m outer diameter, its slanted rim (3.85 to 4.15 m) and its seven ribs;
the dish's boom and gimbal; the four thruster pods of five nozzles; the star trackers' places.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glib import *  # noqa: F401,F403,E402
import numpy as np  # noqa: E402

FILE_ID = "euclid"

DARK_CELL = "#1F222B"
CFRP = "#2A2D33"
MIRROR = "#C8CED6"
BAFFLE = WHITE

SVM_H = 0.9                       # OURS
HEX = [(1.2, 1.25), (-1.2, 1.25), (-1.5, 0.1), (-0.85, -1.2), (0.85, -1.2), (1.5, 0.1)]  # (y, z), OURS, +Z side under the sunshield
SS_Z = 1.43                       # the sunshield's front (OURS)
SS_W = 3.1                        # its width along Y (OURS; the 3.1 m stowed envelope)
SS_TOP = 4.2                      # its top edge (OURS: 4.7 m tall with the dish)
PLM_X0, PLM_X1 = 1.15, 1.65       # the instrument cavity (OURS)
BZ = -0.15                        # the baffle's axis on Z (OURS)
BR = 0.8                          # its outer radius (OURS)
B_TOP, B_AMP = 4.0, 0.15          # its rim: mid height and slant (OURS)
M1_R, M2_R, M1M2 = 0.625, 0.175, 1.756   # eoPortal


def bells(m, pts, r=0.03):
    """Small thrusters: (point, direction) pairs, each a short bronze cone with a dark throat (a light stand-in for glib.thrusters)."""
    for p, d in pts:
        p, d = V(p), unit(V(d))
        m.add("thruster", "body", BROWN, lib.frustum(p, p + d * 0.09, r * 0.45, r, 8, caps=False))
        m.add("thruster-in", "body", BLACK, lib.disc(p + d * 0.085, -d, r * 0.95, 8))


def sheet(a, b, c, d, nu=1, nv=1, crinkle=0.0, seed=0):
    """A bilinear quad a(0,0) b(1,0) c(1,1) d(0,1), cut nu x nv, facing (b-a) x (d-a); `crinkle` rumples the inside vertices."""
    a, b, c, d = V(a), V(b), V(c), V(d)
    n = unit(np.cross(b - a, d - a))
    rng = np.random.default_rng(seed)
    P = []
    for i in range(nu + 1):
        s = i / nu
        for j in range(nv + 1):
            t = j / nv
            p = (1 - s) * (1 - t) * a + s * (1 - t) * b + s * t * c + (1 - s) * t * d
            if crinkle and 0 < i < nu and 0 < j < nv:
                p = p + n * rng.uniform(-1, 1) * crinkle
            P.append(p)
    F = []
    for i in range(nu):
        for j in range(nv):
            p0, p1, p2, p3 = i * (nv + 1) + j, (i + 1) * (nv + 1) + j, (i + 1) * (nv + 1) + j + 1, i * (nv + 1) + j + 1
            F += [[p0, p1, p2], [p0, p2, p3]]
    return np.array(P), np.array(F, dtype=np.int64)


def hexwall(pts, x0, x1, nv=3, crinkle=0.03, seed=1, faces=None):
    """The side walls of a prism along X over the (y, z) outline `pts` (counter-clockwise seen from +X)."""
    out = []
    k = len(pts)
    for i in range(k):
        if faces is not None and i not in faces:
            continue
        (y0, z0), (y1, z1) = pts[i], pts[(i + 1) % k]
        L = math.hypot(y1 - y0, z1 - z0)
        out.append(sheet((x0, y0, z0), (x0, y1, z1), (x1, y1, z1), (x1, y0, z0), max(1, int(L / 0.35)), nv, crinkle, seed + i))
    return lib.merge(out)


def cap(pts, x, up=True):
    """A flat cap over the outline at height x, facing +X (up) or -X."""
    P = [V(x, y, z) for y, z in pts] + [V(x, np.mean([p[0] for p in pts]), np.mean([p[1] for p in pts]))]
    k = len(pts)
    F = [[k, i, (i + 1) % k] if up else [k, (i + 1) % k, i] for i in range(k)]
    return np.array(P), np.array(F, dtype=np.int64)


def edge_point(pts, i, s, inset=0.0):
    """A point s along edge i of the outline, pulled `inset` metres inward."""
    (y0, z0), (y1, z1) = pts[i], pts[(i + 1) % len(pts)]
    y, z = y0 + (y1 - y0) * s, z0 + (z1 - z0) * s
    ey, ez = y1 - y0, z1 - z0
    L = math.hypot(ey, ez)
    return y - ez / L * inset, z + ey / L * inset, (ez / L, -ey / L)


def service_module(m):
    m.add("svm-wall", "foil", GOLD, hexwall(HEX, 0.0, SVM_H, nv=3, crinkle=0.035, seed=11))
    m.add("svm-top-floor", "foil", GOLD, cap(HEX, SVM_H, True))
    m.add("svm-bottom", "body", CFRP, cap(HEX, 0.0, False))
    # the side panels' radiators: dark bands across five of the six panels (the clean-room photograph), seams of darker tape
    for i in range(1, 6):
        (y0, z0), (y1, z1) = HEX[i], HEX[(i + 1) % 6]
        L = math.hypot(y1 - y0, z1 - z0)
        ny, nz = (z1 - z0) / L, -(y1 - y0) / L
        a = V(0.0, y0 + (y1 - y0) * 0.08 + ny * 0.035, z0 + (z1 - z0) * 0.08 + nz * 0.035)
        b = V(0.0, y0 + (y1 - y0) * 0.92 + ny * 0.035, z0 + (z1 - z0) * 0.92 + nz * 0.035)
        for x0, x1, col in ((0.28, 0.58, BLACK), (0.64, 0.72, SILVER_D)):
            m.add("svm-radiator", "body", col, sheet(a + V(x0, 0, 0), b + V(x0, 0, 0), b + V(x1, 0, 0), a + V(x1, 0, 0), 4, 1))
        m.add("svm-seam", "foil", GOLD_D, sheet(a + V(0.06, 0, 0), b + V(0.06, 0, 0), b + V(0.09, 0, 0), a + V(0.09, 0, 0), 2, 1))
    # launcher adapter (1666 mm) under the central cone
    m.add("adapter", "body", SILVER_D, lib.frustum((-0.16, 0, 0), (0.0, 0, 0), 0.833, 0.95, 36, caps=True))
    m.add("adapter-ring", "body", GREY, lib.torus((-0.16, 0, 0), (1, 0, 0), 0.833, 0.025, 36, 6))
    # the cone's upper ring (2.25 m) on the top floor, and the three bipods to the payload's base plate
    m.add("cone-ring", "body", GREY, lib.torus((SVM_H + 0.03, 0, 0), (1, 0, 0), 1.125, 0.03, 36, 6))
    for k in range(3):
        t = math.radians(120 * k + 30)
        top = V(PLM_X0, 0.95 * math.sin(t), BZ + 0.95 * math.cos(t))
        for dt in (-22, 22):
            tb = t + math.radians(dt)
            m.add("bipod", "body", WHITE, lib.rod((SVM_H + 0.03, 1.125 * math.sin(tb), 1.125 * math.cos(tb)), top, 0.03, 6))
    # thruster pods at the bottom: four pods of five 20 N bells (2 x 10, eoPortal; the pods' places ours)
    for py, pz in ((1.05, 0.75), (-1.05, 0.75), (0.75, -1.0), (-0.75, -1.0)):
        m.add("thruster-pod", "foil", GOLD_D, lib.box((0.0, py, pz), (0.12, 0.3, 0.24), crinkle=0.01, seed=5, div=0.1))
        oy, oz = np.sign(py), np.sign(pz)
        pts = [((-0.06, py, pz), (-1, 0, 0)), ((-0.06, py + 0.1, pz), (-0.8, 0.35 * oy, 0.2 * oz)), ((-0.06, py - 0.1, pz), (-0.8, -0.35 * oy, 0.2 * oz)),
               ((-0.04, py, pz + 0.08 * oz), (-0.5, 0.0, 0.85 * oz)), ((-0.04, py + 0.12 * oy, pz - 0.06 * oz), (-0.4, 0.9 * oy, 0.0))]
        bells(m, pts, r=0.032)
    # cold-gas micro-thrusters: small clusters high on four side panels
    for i in (1, 2, 4, 5):
        y, z, (ny, nz) = edge_point(HEX, i, 0.5, -0.02)
        bells(m, [((0.84, y, z), (0.2, ny, nz))], r=0.02)
    # two low-gain antennas on opposite sides
    for sgn in (-1, 1):
        omni(m, (0.55, sgn * 1.48, 0.1), (0, sgn, 0), 0.32, 0.02, WHITE)
    # star trackers on the top floor, looking out away from the Sun (ours)
    for sy in (-0.45, 0.45):
        startracker(m, (SVM_H, sy, -1.0), (0.5, 0.25 * np.sign(sy), -0.8), r=0.07)


def high_gain(m):
    """The 0.70 m K-band dish on its 2-axis mechanism, hanging below the module under the solar array, and the third LGA on its support."""
    root = V(0.0, 0.75, 1.0)
    hinge = V(-0.1, 0.75, 1.12)
    m.add("hga-boom", "body", GREY, lib.rod(root, hinge, 0.035, 8))
    m.add("hga-gimbal", "body", BLACK, lib.box(hinge, (0.12, 0.14, 0.14)))
    n = unit(V(-0.55, 0.0, 0.84))
    c = hinge + n * 0.12
    m.add("hga-arm", "body", GREY, lib.rod(hinge, c, 0.03, 8))
    front, back, rim, _ = dish_parts(c, n, 0.35, 0.35, 0.09, up=(0, 1, 0), seg=24, rings=4)
    m.add("hga-dish", "body", DISH_FRONT, front)
    m.add("hga-dish-back", "body", WHITE, back)
    m.add("hga-rim", "body", GREY, rim)
    for k in range(3):
        t = math.radians(120 * k)
        u, v = lib.frame(n)
        foot = c + n * 0.09 + 0.33 * (math.cos(t) * u + math.sin(t) * v)
        m.add("hga-strut", "body", GREY, lib.rod(foot, c + n * 0.3, 0.008, 4))
    m.add("hga-feed", "body", BLACK, lib.frustum(c + n * 0.27, c + n * 0.33, 0.035, 0.05, 10))
    omni(m, root + V(-0.05, 0.12, 0.0), (-0.3, 1.0, 0.0), 0.25, 0.018, WHITE)


def sunshield(m):
    z0 = SS_Z - 0.1
    y = SS_W / 2
    # the panel carrying the cells: gold blanket on its edges and its rear (Kapton), a black frame under the cells
    m.add("sunshield-rear", "foil", GOLD, sheet((0.05, y, z0), (0.05, -y, z0), (SS_TOP, -y, z0), (SS_TOP, y, z0), 8, 11, 0.03, 21))
    m.add("sunshield-front", "foil", GOLD, lib.box((SS_TOP / 2 + 0.025, 0, SS_Z - 0.05), (SS_TOP - 0.05, SS_W, 0.1), faces="xXyYZ"))
    # three identical panels, side by side across Y, the cells' long axis along X
    pw, ph = 0.95, 3.9
    for k in (-1, 0, 1):
        m.addmany("solar-panel", lib.cell_panel((0.17 + ph / 2, k * (pw + 0.04), SS_Z + 0.016), (1, 0, 0), (0, 1, 0), ph, pw, (26, 6), 0.012, CFRP, cell_col=DARK_CELL, thick=0.03, back_col=CFRP, border=0.02))
    # flanks: gold sides of the shield, the -Y one carried on as the corner that shades the VIS focal plane
    for sgn in (-1, 1):
        if sgn > 0:
            pts = [(0.05, SS_Z), (SS_TOP, SS_Z), (SS_TOP, 0.73), (SVM_H + 0.05, 1.08), (0.05, 1.25)]
        else:
            pts = [(0.05, SS_Z), (SS_TOP, SS_Z), (SS_TOP - 0.75, 0.35), (1.55, 0.35), (0.05, 1.25)]
        m.add("sunshield-flank", "foil", GOLD, lib.plate([(x, sgn * (y - 0.02), z) for x, z in pts], 0.04, n=(0, sgn, 0)))
        if sgn < 0:
            m.add("vis-corner-edge", "foil", GOLD_D, lib.rod((SS_TOP, -y + 0.02, SS_Z - 0.02), (SS_TOP - 0.75, -y + 0.02, 0.35), 0.03, 6))
    # the roof: a three-blade optical baffle along the top edge, reaching back over the gap to the telescope
    zr = 0.73
    m.add("roof", "foil", GOLD, lib.box((SS_TOP + 0.02, 0, (SS_Z + zr) / 2), (0.04, SS_W, SS_Z - zr), div=0.35, crinkle=0.012, seed=31))
    for zb in (1.22, 1.0, 0.78):
        m.add("roof-blade", "body", CFRP, lib.box((SS_TOP - 0.1, 0, zb), (0.18, SS_W - 0.04, 0.02)))
    # the CFRP frame behind: two poles, diagonal stiffeners, two struts slanting down to the service module
    zp = z0 - 0.06
    for py in (-0.95, 0.95):
        m.add("pole", "body", CFRP, lib.rod((SVM_H, py, zp), (SS_TOP, py, zp), 0.045, 8))
    for xa, xb in ((SVM_H + 0.1, 2.5), (2.5, SS_TOP - 0.1)):
        m.add("stiffener", "body", CFRP, lib.rod((xa, -0.95, zp), (xb, 0.95, zp), 0.025, 6))
        m.add("stiffener", "body", CFRP, lib.rod((xa, 0.95, zp), (xb, -0.95, zp), 0.025, 6))
    for py in (-1.0, 1.0):
        m.add("strut", "body", CFRP, lib.rod((2.9, py * 0.95, zp), (SVM_H + 0.02, py * 1.2, 0.25), 0.035, 8))


def payload(m):
    hexp = [(1.05 * math.sin(math.radians(60 * k + 30)), BZ + 1.05 * math.cos(math.radians(60 * k + 30))) for k in range(6)][::-1]
    # make the outline counter-clockwise seen from +X (y, z)
    area = sum(hexp[i][0] * hexp[(i + 1) % 6][1] - hexp[(i + 1) % 6][0] * hexp[i][1] for i in range(6))
    if area < 0:
        hexp = hexp[::-1]
    m.add("plm-baseplate", "body", GREY, cap(hexp, PLM_X0, False))
    m.add("plm-baseplate-top", "body", GREY, cap(hexp, PLM_X0 + 0.04, True))
    m.add("plm-cavity", "foil", GOLD, hexwall(hexp, PLM_X0, PLM_X1, nv=2, crinkle=0.03, seed=41))
    m.add("plm-cavity-top", "foil", GOLD_D, cap(hexp, PLM_X1, True))
    # VIS (black blanket) and NISP (gold) standing out of the cavity on the side away from the Sun, and the instruments' white radiator
    m.add("vis", "foil", BLACK, lib.box((1.4, -0.45, BZ - 1.0), (0.42, 0.55, 0.3), crinkle=0.015, seed=51, div=0.15))
    m.add("nisp", "foil", GOLD_L, lib.box((1.4, 0.4, BZ - 0.98), (0.42, 0.6, 0.26), crinkle=0.015, seed=52, div=0.15))
    m.add("plm-radiator", "body", WHITE, lib.box((1.42, 0.0, BZ - 1.17), (0.46, 1.3, 0.03)))
    # the telescope baffle: a white cylinder with a slanted rim (higher toward the sunshield), seven ribs, three stringers
    seg = 48
    th = np.linspace(0, 2 * math.pi, seg, endpoint=False)
    ring = np.stack([np.zeros(seg), np.sin(th), np.cos(th)], 1)
    top = B_TOP + B_AMP * np.cos(th)
    rows = 8
    P, Q = [], []
    for j in range(rows + 1):
        s = j / rows
        xs = PLM_X1 + (top - PLM_X1) * s
        P.append(np.stack([xs, np.zeros(seg), np.full(seg, BZ)], 1) + ring * BR)
        Q.append(np.stack([xs, np.zeros(seg), np.full(seg, BZ)], 1) + ring * (BR - 0.03))
    P, Q = np.vstack(P), np.vstack(Q)
    F = []
    for j in range(rows):
        for i in range(seg):
            k = (i + 1) % seg
            a, b, c, d = j * seg + i, j * seg + k, (j + 1) * seg + k, (j + 1) * seg + i
            F += [[a, d, c], [a, c, b]]
    F = np.array(F, dtype=np.int64)
    if np.dot(np.cross(P[F[0][1]] - P[F[0][0]], P[F[0][2]] - P[F[0][0]]), P[F[0][0]] - V(P[F[0][0]][0], 0, BZ)) < 0:
        F = F[:, ::-1]
    m.add("baffle", "body", BAFFLE, (P, F))
    m.add("baffle-inside", "body", BLACK, (Q, F[:, ::-1]))
    rim = np.vstack([P[-seg:], Q[-seg:]])
    RF = []
    for i in range(seg):
        k = (i + 1) % seg
        RF += [[i, k, seg + k], [i, seg + k, seg + i]]
    RF = np.array(RF, dtype=np.int64)
    if np.dot(np.cross(rim[RF[0][1]] - rim[RF[0][0]], rim[RF[0][2]] - rim[RF[0][0]]), V(1, 0, 0)) < 0:
        RF = RF[:, ::-1]
    m.add("baffle-rim", "body", BAFFLE, (rim, RF))
    for k in range(7):
        xr = PLM_X1 + 0.3 + k * 0.33
        m.add("baffle-rib", "body", WHITE, lib.lathe((xr, 0, BZ), (1, 0, 0), [(0, BR), (0, BR + 0.04), (0.035, BR + 0.04), (0.035, BR)], 40))
    for ang in (90, 210, 330):
        t = math.radians(ang)
        d = V(0, math.sin(t), math.cos(t))
        xt = B_TOP + B_AMP * math.cos(t) - 0.02
        u = unit(np.cross(d, V(1, 0, 0)))          # right-handed (X, u, d): a left-handed frame turned the box inside out, its foot facing +X in the cavity's lid
        R = np.column_stack([V(1, 0, 0), u, d])
        m.add("baffle-stringer", "body", WHITE, lib.box(V((PLM_X1 + xt) / 2, 0, BZ) + d * (BR + 0.02), (xt - PLM_X1, 0.08, 0.05), R))
    # inside: the floor, M1 (1.25 m), the spider and M2 (0.35 m) 1.756 m above it
    m.add("baffle-floor", "body", BLACK, lib.disc((PLM_X1 + 0.01, 0, BZ), (1, 0, 0), BR - 0.03, 40))
    x1 = PLM_X1 + 0.12
    m.add("m1", "mirror", MIRROR, dish(V(x1, 0, BZ), (1, 0, 0), M1_R, 0.08, 40, rings=4))
    m.add("m1-hole", "body", BLACK, lib.frustum((x1 - 0.01, 0, BZ), (x1 + 0.12, 0, BZ), 0.1, 0.09, 14))
    x2 = x1 + M1M2
    m.add("m2", "mirror", MIRROR, lib.disc((x2 - 0.005, 0, BZ), (-1, 0, 0), M2_R, 20))
    m.add("m2-housing", "body", CFRP, lib.frustum((x2, 0, BZ), (x2 + 0.12, 0, BZ), M2_R + 0.02, M2_R - 0.03, 20))
    for ang in (0, 120, 240):
        t = math.radians(ang)
        d = V(0, math.sin(t), math.cos(t))
        m.add("spider", "body", CFRP, lib.box(V(x2 + 0.06, 0, BZ) + d * (BR - 0.03 + M2_R) / 2, (0.1, 0.02, BR - 0.03 - M2_R), np.column_stack([V(1, 0, 0), unit(np.cross(d, V(1, 0, 0))), d])))


def build(wings=True):
    m = Model(FILE_ID)
    service_module(m)
    payload(m)
    high_gain(m)
    if wings:
        sunshield(m)
    return palette(m, {(None, STRUCT): GREY, (None, SILVER): SILVER_D, (None, DISH_BACK): WHITE})


if __name__ == "__main__":
    write(build(), FILE_ID)
