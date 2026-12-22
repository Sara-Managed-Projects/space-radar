"""NorSat-4 (smallsat batch, 22 Dec 2026): Norway's AIS and low-light-camera microsatellite, built by the UTIAS Space Flight Laboratory (SFL)
on its 35 kg DEFIANT bus for the Norwegian Space Agency and the Norwegian Coastal Administration, NORAD 62702 (GCAT 2025-009CX), launched
14 January 2025 on SpaceX's Transporter-12 from Vandenberg; the low-light camera by Safran Reosc for FFI. On the part library of
tools/stage-builder/lib.py and the face helpers of norsat_1.py.

WHAT MAKES IT NorSat-4 (written down before building, and read off SFL's flight-model photograph and the agency's render):
  1. a tall DEFIANT box in silver tape, with blocks of gold-edged cells low on the camera face and on the side faces;
  2. the big silver-blanketed camera barrel standing out of the upper camera face on a bolted collar, its wide mouth showing a stack of
     dark baffle rings and a four-vane spider holding a round central obscuration;
  3. two tall deployed panels hinged at the camera face's side edges and folded out nearly into its plane, each a column of cells between
     black strips dotted with screw heads, on a silver panel;
  4. a thin AIS whip straight up from the top and a second canted out from one side.
Pictures, looked at only (nothing traced, nothing shipped): SFL's photograph of the flight model, panels deployed ('NorSat-4 Final Build',
as printed by Ocean News & Technology, January 2025, oceannews.com/wp-content/uploads/2025/01/NorSat-4-Final-Build.jpg; the same picture
credited 'Norwegian Space Agency' on satnews.com, 9 March 2025; all rights reserved); SFL's anechoic-chamber photograph of the stowed craft,
camera up (satnews.com, 9 March 2025, 'SFL-NORSAT-4'); the agency's render 'NorSat-4 in orbit' (satnews.com, 9 March 2025, and romsenter.no's
NorSat-4 card, 'Credit: FFI'; all rights reserved).
Sizes: '76 x 83 x 43 cm. 35 kg' is the agency's NorSat-4 card on romsenter.no (read 22 Dec 2026); the 35 kg DEFIANT bus is SFL's release of
20 January 2025 (satnews.com); GCAT: DEFIANT, 35 kg, 0.4 x 0.3 m, 'Box'. We read 83 as the span across the panels, 76 as the length along
the camera's axis (body and barrel) and 43 as the height of body and panels.
WHAT IS OURS: the body's 28 x 43 x 42 cm split of those numbers, the barrel's 0.21 m bore and 0.32 m reach, the baffle rings' count, the
panels' 8 degrees of sweep back, the cell counts, the hidden back and bottom faces, the whips' lengths (0.6 and 0.45 m).
Metres, the app's axes: the camera looks to the Earth along +Z; the panels reach out along +/-X. The panels lie close to the camera face's
plane as the photograph shows, so their cells face +Z (toward the Earth with the camera), NOT +Y: turning them to +Y would break the one
thing every picture shows (FLAGGED for the lead).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
from aprizesat import flat_face, clipped_cell  # noqa: E402
from norsat_1 import (AL, RAIL, CELL, BLACK, WIRE, PANEL, face_frame, cells, nemo_box, rails)  # noqa: E402

FILE = "norsat-4"

GOLDB = "#C9A04A"       # gold-edged cell boards on this bus
MLI = "#D4D8DD"         # the barrel's silver blanket
STEEL = "#A9AEB4"       # collar, hood, spider
VANE = "#26292F"        # inside the barrel


class P:
    BX, BY, BZ = 0.28, 0.43, 0.42
    PW = 0.275                      # one panel, along X
    SWEEP = 8.0                     # degrees back from the camera face's plane
    CX, CY = 0.0, 0.06              # the barrel's axis on the camera face
    R, REACH = 0.105, 0.32          # bore radius, the barrel's reach past the face
    WHIP_L, ROD_L = 0.60, 0.45


def body(m, p):
    bx, by, bz = p.BX, p.BY, p.BZ
    spec = {}
    # camera face +Z (u = X, v = Y): two columns of three wide cells low left, a connector panel low right
    spec["Z"] = cells(-0.075, -0.183, 2, 3, 0.07, 0.040) + [(0.06, 0.12, -0.19, -0.13, "black")]
    for key in ("X", "x"):
        _, u, v, eu, ev = face_frame(key, (bx, by, bz))
        # two columns of six cells toward the camera face
        z_hi = bz / 2 - 0.03
        z_lo = z_hi - 2 * 0.075 - 0.003
        u_lo = min(z_lo * u[2], z_hi * u[2])
        spec[key] = cells(u_lo + 0.0375, -0.16, 2, 6, 0.075, 0.052)
    spec["z"] = cells(-0.078, -0.13, 3, 4, 0.075, 0.07)        # ours
    nemo_box(m, (bx, by, bz), spec, colours={"board": ("body", GOLDB)})
    return rails(m, (bx, by, bz), axis=1, w=0.014)


def camera(m, p):
    z0 = p.BZ / 2
    c0 = V(p.CX, p.CY, z0)
    zf = z0 + p.REACH
    R = p.R
    steel = [lib.frustum(c0 + V(0, 0, -0.004), c0 + V(0, 0, 0.035), R + 0.018, R + 0.016, 28),
             lib.frustum(V(p.CX, p.CY, zf - 0.055), V(p.CX, p.CY, zf), R + 0.02, R + 0.022, 28, caps=False),
             lib.disc(V(p.CX, p.CY, zf), (0, 0, 1), R + 0.022, 28, r_in=R),
             lib.disc(V(p.CX, p.CY, zf - 0.055), (0, 0, -1), R + 0.02, 28, r_in=R)]
    bolts = []
    for k in range(12):
        a = 2 * math.pi * k / 12
        q = c0 + V((R + 0.008) * math.cos(a), (R + 0.008) * math.sin(a), 0.035)
        bolts.append(lib.frustum(q, q + V(0, 0, 0.006), 0.004, 0.004, 6))
    # the spider: four vanes from the rim to a central disc, a few mm behind the mouth
    zs = zf - 0.008
    for a in (0, 90, 180, 270):
        d = V(math.cos(math.radians(a + 45)), math.sin(math.radians(a + 45)), 0)
        mid = V(p.CX, p.CY, zs) + d * (R + 0.034) / 2
        Rm = np.column_stack([d, V(-d[1], d[0], 0), V(0, 0, 1)])
        steel.append(lib.box(mid, (R - 0.034, 0.005, 0.012), Rm))
    steel.append(lib.frustum(V(p.CX, p.CY, zs - 0.02), V(p.CX, p.CY, zs + 0.006), 0.036, 0.036, 18))
    m.add("camera-steel", "body", STEEL, lib.merge(steel + bolts))
    # the barrel's silver blanket, with two strap rings
    barrel = lib.frustum(c0 + V(0, 0, 0.035), V(p.CX, p.CY, zf - 0.055), R + 0.004, R + 0.004, 28, caps=False)
    m.add("camera-mli", "foil", MLI, barrel)
    straps = [lib.torus(c0 + V(0, 0, s), (0, 0, 1), R + 0.006, 0.004, 28, 4) for s in (0.08, 0.15)]
    m.add("camera-straps", "body", RAIL, lib.merge(straps))
    # inside: the bore's wall (faces turned inward), the dark baffle rings, the back plate
    wall = lib.frustum(V(p.CX, p.CY, zf - 0.22), V(p.CX, p.CY, zf), R - 0.001, R - 0.001, 28, caps=False)
    wall = (wall[0], wall[1][:, ::-1].copy())
    rings = [lib.disc(V(p.CX, p.CY, zf - 0.03 - 0.035 * k), (0, 0, 1), R - 0.002, 28, r_in=R - 0.026 - 0.004 * k) for k in range(5)]
    rings.append(lib.disc(V(p.CX, p.CY, zf - 0.215), (0, 0, 1), R - 0.002, 28))
    m.add("camera-inside", "body", VANE, lib.merge([wall] + rings))


def panels(m, p):
    """Two panels hinged at the camera face's side edges, swept back a few degrees; cells face +Z."""
    cl, plate, black, boards, backs, hw, dots = [], [], [], [], [], [], []
    zp = p.BZ / 2 - 0.022                  # the panels' cell face, a little behind the camera face
    th = 0.018
    H = p.BY
    for s in (-1, 1):
        xc = s * (p.BX / 2 + 0.012 + p.PW / 2)
        c = V(xc, 0, zp)
        u, v = V(1, 0, 0), V(0, 1, 0)       # u x v = +Z
        # strips across the panel from its inner edge: silver 0.05, black 0.06, cells 0.085, black 0.055, silver to the edge
        def span(a, b):
            lo, hi = s * (a - p.PW / 2), s * (b - p.PW / 2)
            return min(lo, hi), max(lo, hi)
        rects = []
        x0, x1 = span(0.135, 0.215)
        nv = 8
        chh = (H - 0.06 - (nv - 1) * 0.003) / nv
        for j in range(nv):
            y = -H / 2 + 0.03 + chh / 2 + j * (chh + 0.003)
            rects.append((x0, x1, y - chh / 2, y + chh / 2, "cell"))
        rects.append((x0 - 0.006, x1 + 0.006, -H / 2 + 0.024, H / 2 - 0.024, "board"))
        for a, b in ((0.06, 0.12), (0.225, 0.262)):
            lo, hi = span(a, b)
            rects.append((lo, hi, -H / 2 + 0.02, H / 2 - 0.02, "black"))
            for k in range(7):
                y = -H / 2 + 0.05 + k * (H - 0.1) / 6
                dots.append(V(xc + (lo + hi) / 2, y, zp))
        pl, cc, bb, bl = [], [], [], []
        for r in rects:
            if r[4] == "cell":
                clipped_cell(c + u * (r[0] + r[1]) / 2 + v * (r[2] + r[3]) / 2, u, v, r[1] - r[0], r[3] - r[2], 0.008, cc, bb)
        for k, ms in flat_face(c, u, v, p.PW / 2, H / 2, rects).items():
            {"board": bb, "black": bl}.get(k, pl).extend(ms)
        back = lib.box(V(xc, 0, zp - th / 2), (p.PW, H, th), faces="xXyYz")
        hx = s * (p.BX / 2 + 0.006)
        hinge = [lib.box(V(hx, y, zp - th / 2), (0.022, 0.05, 0.03)) for y in (-0.15, 0.0, 0.15)]
        ds = [lib.box(q + V(0, 0, 0.002), (0.008, 0.008, 0.007), faces="xXyYZ") for q in dots[-14:]]
        # sweep the panel back about its hinge line (Y through x = +/-BX/2, z = zp)
        R = lib.rot((0, 1, 0), s * p.SWEEP)
        about = (s * p.BX / 2, 0, zp)
        tr = lambda ms: [lib.xf(mm, R, (0, 0, 0), about) for mm in ms]
        cl += tr(cc); boards += tr(bb); black += tr(bl); plate += tr(pl); backs += tr([back]); hw += hinge + tr(ds)
    m.add("panel-cells", "solar-panel", CELL, lib.merge(cl))
    m.add("panel-boards", "body", GOLDB, lib.merge(boards))
    m.add("panel-black", "body", BLACK, lib.merge(black))
    m.add("panel-face", "body", AL, lib.merge(plate))
    m.add("panel-back", "body", PANEL, lib.merge(backs))
    return hw


def whips(p):
    bases, out = [], []
    top = V(-0.07, p.BY / 2, -0.12)
    bases.append(lib.frustum(top, top + V(0, 0.02, 0), 0.012, 0.009, 8))
    out.append(lib.rod(top + V(0, 0.015, 0), top + V(0, p.WHIP_L, 0), 0.003, 6))
    side = V(-p.BX / 2, -0.05, -0.12)
    bases.append(lib.box(side + V(-0.01, 0, 0), (0.02, 0.03, 0.03)))
    d = lib.unit(V(-1, -0.25, 0.75))
    out.append(lib.rod(side + V(-0.015, 0, 0), side + V(-0.015, 0, 0) + d * p.ROD_L, 0.0025, 6))
    return bases, out


def build():
    p = P
    m = Model("norsat-4")
    rl = body(m, p)
    camera(m, p)
    hw = panels(m, p)
    bases, wh = whips(p)
    m.add("rails", "body", RAIL, lib.merge(rl + hw + bases))
    m.add("whips", "body", WIRE, lib.merge(wh))
    return m
