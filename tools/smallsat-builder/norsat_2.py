"""NorSat-2 (smallsat batch, 22 Dec 2026): Norway's VDES test satellite, built by the UTIAS Space Flight Laboratory (SFL) on its NEMO bus for
Space Norway / the Norwegian Coastal Administration, NORAD 42828 (GCAT 2017-042D), launched 14 July 2017 with NorSat-1 on a Soyuz-2.1a
from Baikonur; payloads (AIS and VDES) by Kongsberg Seatex. On the part library of tools/stage-builder/lib.py and the NEMO parts of
norsat_1.py.

WHAT MAKES IT NorSat-2 (written down before building, and read off SFL's clean-room photographs and render):
  1. the big deployable crossed Yagi for VHF data exchange (SFL with the University of Toronto's Electromagnetics Group): a gold-coloured
     boom about twice the craft's length out of one end, with three stations of crossed elements, a plain cross (reflector) by the body,
     crossed folded dipoles (the driven pair, drawn as V-pairs) in the middle and a smaller cross (directors) at the tip;
  2. the NEMO box (20 x 30 x 40 cm) in bare aluminium with blocks of cells on the far half of its faces and a gold band toward the
     antenna end, whose end face carries a round white patch and three black squares with white S-band/GPS patches;
  3. two fixed solar wings in one plane at the far end, reaching out past both sides;
  4. long thin AIS whips at the far end.
Pictures, looked at only (nothing traced, nothing shipped): SFL's clean-room photograph 'NORsat-2 in the SFL clean room with VDE Yagi
antenna deployed' (UTIAS/SFL, as printed by Marine Link 2017, images.marinelink.com/.../norsat2-clean-75891.jpg; all rights reserved);
'NorSat-2 under construction in Canada. This the antenna. Photo: UTIAS' (romsenter.no, 'Satellites, space infrastructure and their use',
the NorSat-2 card; all rights reserved); SFL's render 'NORSAT-2-Deployed.png' on SatNOGS DB (db.satnogs.org/satellite/42828, credited
there to SFL); the agency's render 'NorSat-1 og 2 i bane' (romsenter.no; all rights reserved).
Sizes: '20x30x40 cm. 15 kg' is the agency's NorSat-2 card on romsenter.no (read 22 Dec 2026); 'once deployed, the antenna is twice as long
as the NORsat-2 microsatellite' is SFL's release of 24 July 2017 (satnews.com, read through the search index 22 Dec 2026); GCAT gives
'Box +2 pan+4 ant' and a 0.92 m span (the same line as NorSat-1; its 30 kg is not used).
WHAT IS OURS: the boom's 0.80 m and the elements' lengths (about a half wave at VHF, 0.84 to 1.0 m tip to tip, as the photograph's
proportions read), the station spacing, the wings' size (0.26 x 0.26 m each, so a 0.64 m span: the photograph shows them reaching about
0.2 m past the body, so GCAT's 0.92 m is not used), the cells per face, the AIS whips' count (two) and length (0.6 m), the patches' places.
Metres, the app's axes: the Yagi points to the Earth along +Z; the wing plane under the -Y face, cells facing +Y, wings along +/-X.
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
from norsat_1 import (AL, RAIL, BLACK, WHITE, GOLD, WIRE, face_frame, cells, nemo_box, rails, nemo_wings, patch)  # noqa: E402

FILE = "norsat-2"

BOOM = "#C9A04A"        # the Yagi's gold-coloured fibreglass boom
ELEM = "#C8CCD2"        # the elements


class P:
    BX, BY, BZ = 0.20, 0.30, 0.40
    STAND = 0.03
    X_IN, X_OUT = 0.06, 0.32
    WZ0, WZ1 = -0.20, 0.06
    BOOM_L = 0.80
    STATIONS = ((0.07, 0.50, "cross"), (0.43, 0.47, "folded"), (0.80, 0.42, "cross"))   # along the boom, half span, kind
    WHIP_L = 0.60


def body(m, p):
    bx, by, bz = p.BX, p.BY, p.BZ
    spec = {}
    for key in ("X", "x"):
        _, u, v, eu, ev = face_frame(key, (bx, by, bz))
        # four cells along Z (the far, -Z half) x two along Y; a gold band toward +Z
        z_lo = -bz / 2 + 0.02
        z_hi = z_lo + 4 * 0.042 + 3 * 0.003
        u_lo = min(z_lo * u[2], z_hi * u[2])
        spec[key] = cells(u_lo + 0.021, -0.066, 4, 2, 0.042, 0.128)
        zb0, zb1 = 0.07, 0.15
        spec[key].append((min(zb0 * u[2], zb1 * u[2]), max(zb0 * u[2], zb1 * u[2]), -ev, ev, "gold"))
    # +Y (u = Z, v = X): four along Z x two along X in the far half, the gold band
    spec["Y"] = cells(-bz / 2 + 0.02 + 0.021, -0.043, 4, 2, 0.042, 0.083) + [(0.07, 0.15, -bx / 2, bx / 2, "gold")]
    # +Z end (u = X, v = Y): black squares upper and lower right and lower left, the round patch upper left, a gold band low
    sq = [(0.05, 0.085), (0.05, -0.085), (-0.05, -0.085)]
    spec["Z"] = [(x - 0.032, x + 0.032, y - 0.032, y + 0.032, "black") for x, y in sq] + [(-bx / 2, bx / 2, -0.145, -0.125, "gold")]
    # -Z end (u = -X, v = Y): two by three cells (ours)
    spec["z"] = cells(-0.043, -0.09, 2, 3, 0.083, 0.058)
    nemo_box(m, (bx, by, bz), spec)
    c, u, v, _, _ = face_frame("Z", (bx, by, bz))
    n = V(0, 0, 1)
    pat = [patch(c + u * x + v * y, u, v, n, 0.02, 0.02) for x, y in sq]
    pat.append(lib.frustum(c + u * -0.05 + v * 0.085, c + u * -0.05 + v * 0.085 + n * 0.010, 0.036, 0.034, 24))
    m.add("patches", "body", WHITE, lib.merge(pat))
    return rails(m, (bx, by, bz))


def yagi(m, p):
    """The crossed Yagi along +Z from a black hinge block on the +Z end's lower middle (below the round patch)."""
    z0 = p.BZ / 2
    root = V(0, 0.0, z0)
    m.add("yagi-hinge", "body", BLACK, lib.merge([lib.box(root + V(0, 0, 0.022), (0.07, 0.06, 0.044)),
                                                   lib.frustum(root + V(0, 0, 0.044), root + V(0, 0, 0.09), 0.017, 0.015, 12)]))
    a, b = root + V(0, 0, 0.09), root + V(0, 0, 0.044 + p.BOOM_L)
    m.add("yagi-boom", "body", BOOM, lib.frustum(a, b, 0.012, 0.009, 12))
    elems, hubs = [], []
    for s, half, kind in p.STATIONS:
        c = root + V(0, 0, 0.044 + s)
        hubs.append(lib.frustum(c - V(0, 0, 0.016), c + V(0, 0, 0.016), 0.019, 0.019, 12))
        for ang in (45, 135):
            d = V(math.cos(math.radians(ang)), math.sin(math.radians(ang)), 0)
            if kind == "cross":
                elems.append(lib.rod(c - d * half, c + d * half, 0.0045, 6))
            else:
                # a folded dipole seen edge-on in the photograph as a narrow V: two rods from the hub to tips 3 cm apart
                for sd in (-1, 1):
                    for k in (-1, 1):
                        tip = c + d * (sd * half) + V(0, 0, k * 0.015)
                        elems.append(lib.rod(c + d * (sd * 0.02) + V(0, 0, k * 0.006), tip, 0.0035, 5))
    m.add("yagi-elements", "body", ELEM, lib.merge(elems))
    return hubs


def whips(p):
    out, bases = [], []
    for sx in (-1, 1):
        p0 = V(sx * (p.BX / 2 - 0.03), p.BY / 2 - 0.03, -p.BZ / 2)
        bases.append(lib.box(p0 + V(0, 0, -0.008), (0.022, 0.022, 0.016)))
        d = lib.unit(V(sx * 0.35, 0.35, -1))
        out.append(lib.rod(p0 + V(0, 0, -0.012), p0 + V(0, 0, -0.012) + d * p.WHIP_L, 0.002, 5))
    return bases, out


def build():
    p = P
    m = Model("norsat-2")
    rl = body(m, p)
    struts = nemo_wings(m, p.BX, p.BY, p.WZ0, p.WZ1, p.X_IN, p.X_OUT, p.STAND, [(4, 3, 0.5, 0.055, 0.065)])
    hubs = yagi(m, p)
    bases, wh = whips(p)
    m.add("rails", "body", RAIL, lib.merge(rl + struts + bases + hubs))
    m.add("whips", "body", WIRE, lib.merge(wh))
    return m
