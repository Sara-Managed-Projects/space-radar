"""GNOMES second generation ('GnomesV2': GNOMES-10 and -11, launched 1 and 20 October 2026), PlanetiQ's Pyxis GNSS radio-occultation
payload on a bus designed and built by Muon Space, on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT GNOMES V2 (read off PlanetiQ's two renders; it looks nothing like GNOMES-1 to -5):
  1. a long box with machined grey isogrid (waffle) side walls and a white end face carrying a dark square sensor window;
  2. two long, thin wings of three panels each, hinged off the tops of the two ends, cells (purple-grey, 2 x 2 per panel) facing up,
     grey hinge frames with dark oval cut-outs between the panels;
  3. on top, an octagonal separation-ring frame and a small grey block with three round ports;
  4. the two Pyxis antenna boards HANGING DOWN below the two ends of the box on short brackets, looking fore and aft: on the outer
     face a pale gold board cut into a 2 x 8 grid of patch elements, on the inner face a copper back with ribs and fittings;
  5. a small grey mast with a short rod under the middle of the box.
References, looked at only (nothing traced or shipped): PlanetiQ's rendering of GNOMES-11 'built by Muon Space with PlanetiQ payload'
(Via Satellite, 22 Oct 2026, credit PlanetiQ); PlanetiQ's 'Successful launch of GNOMES-10' card with a rendering of the craft
(planetiq.com, 2026/09). No photograph of the flight craft was found.
Sizes: NONE are published (no mass, no dimensions: PlanetiQ, Muon Space, Via Satellite, GPS World all checked). The scale is OURS: the
octagonal ring frame taken as 0.30 m across (an 8-inch class separation ring), and every other size read off the renders in
proportion to it: box 0.55 x 0.30 x 0.26 m, antenna boards 0.12 x 0.56 m, wings of three 0.42 x 0.30 m panels a side (about 3.4 m
tip to tip). Treat the overall size as illustrative within perhaps +/-30 %.
WHAT IS OURS: the scale (above), the -X end face (the renders show only the +X end and one long side), the cell layout's exact
count, the brackets' shapes, the small parts on the top and under the box.
Metres, the app's axes: wings out of the +/-X ends, the Earth on +Z (the antenna boards hang toward it), the ring on -Z. The cells face
-Z (the zenith), as both renders show them, NOT +Y as the other small-satellite builds do: the lead may rotate if the app needs +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "gnomes-v2"

ISO = "#8E949D"         # machined isogrid walls
ISO_D = "#666C75"       # isogrid ribs' shadowed faces / deck
WHITE = "#E3E5E8"       # the white end face
ALU = "#BCC1C8"         # ring frame, brackets, wing frames
DARK = "#24272D"
CELL = "#4A4470"        # purple-grey cells
GOLD = "#D7C27A"        # the antenna boards' outer faces
GOLD_D = "#A88F4A"      # slots between patches
COPPER = "#C58A57"      # the boards' backs
YEL = "#C9A93A"         # small gold brackets

BX, BY, BZ = 0.55, 0.30, 0.26
AW, AL, AT = 0.12, 0.56, 0.02
PX, PY, PT = 0.42, 0.30, 0.02          # one wing panel
FR = 0.05                              # hinge frame between panels


def _split_face(c, u, v, su, sv, marks):
    """A flat face (centred on c, u x v outward) cut along every edge of the rectangles `marks` [(cu, cv, wu, wv)], so the marked parts
    (slots) and the rest are separate, non-overlapping faces of one plane: no slot layer lies over the face (depth-fight rule).
    Returns (rest mesh, marked mesh)."""
    c, u, v = V(c), lib.unit(u), lib.unit(v)
    us = {-su / 2, su / 2}
    vs = {-sv / 2, sv / 2}
    for cu, cv, wu, wv in marks:
        us |= {cu - wu / 2, cu + wu / 2}
        vs |= {cv - wv / 2, cv + wv / 2}
    us, vs = sorted(us), sorted(vs)
    rest, marked = [], []
    for i in range(len(us) - 1):
        for j in range(len(vs) - 1):
            w, h = us[i + 1] - us[i], vs[j + 1] - vs[j]
            if w <= 1e-9 or h <= 1e-9:
                continue
            mu, mv = (us[i] + us[i + 1]) / 2, (vs[j] + vs[j + 1]) / 2
            q = lib.grid(c + u * mu + v * mv, u, v, w, h)
            hit = any(abs(mu - cu) < wu / 2 and abs(mv - cv) < wv / 2 for cu, cv, wu, wv in marks)
            (marked if hit else rest).append(q)
    return lib.merge(rest), lib.merge(marked)


def _oct_annulus(c, n, across, sides, r_in, seg=16):
    """The end face of lib.prism(..., n, sides, across, ...) with a round hole r_in: an annulus from the polygon to a seg-gon that
    shares lib.disc(c, n, r_in, seg)'s ring exactly, so a disc in the hole meets it edge to edge."""
    c, n = V(c), lib.unit(n)
    u, v = lib.frame(n)
    step = 2 * math.pi / sides
    P, F = [], []
    for k in range(seg):
        a = 2 * math.pi * k / seg
        d = math.cos(a) * u + math.sin(a) * v
        diff = ((a + step / 2) % step) - step / 2
        P += [c + d * (across / 2 / math.cos(diff)), c + d * r_in]
    for i in range(seg):
        j = (i + 1) % seg
        F += [[2 * i, 2 * j, 2 * j + 1], [2 * i, 2 * j + 1, 2 * i + 1]]
    P, F = np.array(P), np.array(F, dtype=np.int64)
    t = P[F[0]]
    if np.dot(np.cross(t[1] - t[0], t[2] - t[0]), n) < 0:
        F = F[:, ::-1]
    return P, F


def body(m):
    m.add("walls", "body", ISO, lib.box((0, 0, 0), (BX, BY, BZ), faces="yYZ"))
    m.add("deck", "body", ISO_D, lib.box((0, 0, 0), (BX, BY, BZ), faces="z"))
    m.add("end-x", "body", WHITE, lib.box((0, 0, 0), (BX, BY, BZ), faces="xX"))
    # isogrid: raised ribs on both long walls, a 7 x 3 pocket grid with a rim
    ribs = []
    for sy in (-1, 1):
        y = sy * (BY / 2 + 0.006)
        for i in range(8):
            ribs.append(lib.box((-BX / 2 + i * BX / 7, y, 0), (0.01, 0.012, BZ)))
        for j in range(4):
            ribs.append(lib.box((0, y, -BZ / 2 + j * BZ / 3), (BX, 0.012, 0.01)))
    m.add("isogrid", "body", ALU, lib.merge(ribs))
    # +X end: the dark square sensor window in a raised frame, a small connector box (GNOMES-11 render)
    x = BX / 2
    m.add("sensor-frame", "body", ALU, lib.box((x + 0.008, 0.04, -0.04), (0.016, 0.1, 0.1)))
    m.add("sensor-window", "body", DARK, lib.box((x + 0.018, 0.04, -0.04), (0.004, 0.07, 0.07), faces="XyYzZ"))   # 4 mm proud of the frame, facing out
    m.add("end-boxes", "body", ISO, lib.merge([lib.box((x + 0.012, -0.09, 0.05), (0.024, 0.05, 0.04)),
                                               lib.box((x + 0.008, 0.06, 0.08), (0.016, 0.03, 0.03))]))


def top(m):
    """The octagonal ring frame on -Z and the grey block with three round ports at the -X end."""
    z = -BZ / 2
    # the lower octagon's end face is cut round the hole: an aluminium annulus and the dark hole share that plane without overlapping
    P2, F2 = lib.prism((0, 0, z - 0.03), (0, 0, -1), 8, 0.27, 0.012)
    F2 = F2[~(F2 == 2 * 8 + 1).any(axis=1)]          # drop the prism's own end cap
    m.add("ring-frame", "body", ALU, lib.merge([lib.prism((0, 0, z), (0, 0, -1), 8, 0.30, 0.03), (P2, F2),
                                                _oct_annulus((0, 0, z - 0.042), (0, 0, -1), 0.27, 8, 0.11)]))
    m.add("ring-hole", "body", DARK, lib.disc((0, 0, z - 0.042), (0, 0, -1), 0.11, 16))
    m.add("ring-floor", "body", ISO_D, lib.disc((0, 0, z - 0.001), (0, 0, -1), 0.13, 24))
    bx = -BX / 2 + 0.06
    m.add("port-block", "body", ALU, lib.box((bx, -0.08, z - 0.025), (0.09, 0.05, 0.05)))
    # short dark port stubs standing 4 mm out of the block's face (no disc lying on it)
    m.add("ports", "body", DARK, lib.merge([lib.frustum((bx + dx, -0.08, z - 0.054), (bx + dx, -0.08, z - 0.05), 0.011, 0.011, 12, open_top=True) for dx in (-0.027, 0, 0.027)]))


def wings(m):
    """Three panels a side out of the +/-X ends at the deck, cells up (-Z), grey frames with dark ovals between panels."""
    z = -BZ / 2 + PT / 2
    for sx in (-1, 1):
        x0 = sx * (BX / 2 + 0.03)
        m.add("yoke", "body", ALU, lib.merge([lib.box((sx * (BX / 2 + 0.015), dy, z), (0.03, 0.03, 0.02)) for dy in (-0.1, 0.1)]))
        for k in range(3):
            xa = x0 + sx * k * (PX + FR)
            c = V(xa + sx * PX / 2, 0, z)
            # u x v = -Z: u = +X, v = +Y gives +Z, so take v = -Y
            for role, col, mesh in lib.cell_panel(c, (1, 0, 0), (0, -1, 0), PX, PY, (2, 2), 0.01, ALU, cell_col=CELL, thick=PT, back_col=ISO, border=0.012, flush=True):
                m.add("wing", role, col, mesh)
            # the frame after this panel, with its oval (skip after the tip panel)
            if k < 2:
                fc = V(xa + sx * (PX + FR / 2), 0, z)
                m.add("wing-frame", "body", ALU, lib.box(fc, (FR, PY, PT)))
                # a flat oval boss standing 4 mm out of the frame's face (its outer cap only)
                ov = lib.frustum(fc + V(0, 0, -PT / 2 - 0.004), fc + V(0, 0, -PT / 2), 1.0, 1.0, 14, open_top=True)
                P = ov[0].copy()
                P[:, 0] = fc[0] + (P[:, 0] - fc[0]) * 0.016
                P[:, 1] = fc[1] + (P[:, 1] - fc[1]) * 0.05
                m.add("wing-oval", "body", DARK, (P, ov[1]))
            # hinge knuckles at both ends of each panel
            m.add("wing-hinges", "body", ISO_D, lib.merge([lib.rod((xa, dy - 0.02, z - 0.012), (xa, dy + 0.02, z - 0.012), 0.006, 6) for dy in (-0.11, 0.11)]))


def antennas(m):
    """The Pyxis antenna boards hanging below the two ends: gold patch face outward (+/-X), copper ribbed back inward."""
    for sx, yoff in ((1, 0.06), (-1, -0.06)):
        xc = sx * (BX / 2 - 0.02)
        ztop = BZ / 2 + 0.07
        c = V(xc, yoff, ztop + AL / 2)
        n = V(sx, 0, 0)
        m.add("ro-back", "body", COPPER, lib.box(c, (AT, AW, AL)))
        # the gold face plate's outer face is cut into patches and slots (one plane, nothing on top of it)
        fs, fl = AW - 0.006, AL - 0.006
        m.add("ro-face", "body", GOLD, lib.box(c + n * (AT / 2 + 0.002), (0.004, fs, fl), faces="yYzZ"))
        marks = [(0.0, -AL / 2 + j * AL / 8, AW - 0.016, 0.004) for j in range(1, 8)] + [(0.0, 0.0, 0.004, AL - 0.03)]
        face, slots = _split_face(c + n * (AT / 2 + 0.004), V(0, sx, 0), V(0, 0, 1), fs, fl, marks)
        m.add("ro-face", "body", GOLD, face)
        m.add("ro-slots", "body", GOLD_D, slots)
        # ribs and fittings on the back (the render's copper side)
        b = c - n * (AT / 2 + 0.003)
        ribs = [lib.box(b + V(0, 0, -AL / 2 + j * AL / 6), (0.006, AW, 0.006)) for j in range(7)]
        ribs += [lib.box(b + V(0, dy, 0), (0.006, 0.006, AL)) for dy in (-AW / 2 + 0.003, AW / 2 - 0.003)]
        m.add("ro-ribs", "body", COPPER, lib.merge(ribs))
        m.add("ro-fitting", "body", ALU, lib.box(b - n * 0.008 + V(0, 0, AL * 0.3), (0.016, 0.05, 0.05)))
        # the bracket from the box's underside to the board's top
        m.add("ro-bracket", "body", YEL, lib.merge([lib.box(V(xc - sx * 0.02, yoff, BZ / 2 + 0.035), (0.05, 0.06, 0.07))]))


def under(m):
    """The small grey mast with a short rod under the middle (GNOMES-11 render), and the downlink patch beside it."""
    z = BZ / 2
    m.add("mast", "body", ALU, lib.box((0.05, 0.08, z + 0.06), (0.04, 0.04, 0.12)))
    m.add("mast-rod", "body", ISO_D, lib.rod((0.05, 0.08, z + 0.1), (0.05, 0.16, z + 0.1), 0.008, 8))
    m.add("downlink", "body", WHITE, lib.box((-0.08, -0.05, z + 0.006), (0.07, 0.07, 0.012)))


def build():
    m = Model("gnomes-v2")
    body(m)
    top(m)
    wings(m)
    antennas(m)
    under(m)
    return m
