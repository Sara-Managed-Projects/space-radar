"""POPPY Block III (smallsat batch, 22 Dec 2026): the US Naval Research Laboratory's 27-inch ELINT (radar-intercept) satellite of the
NRO's POPPY programme, as flown on NRL Composites 6, 7 and 8. Built here for OPS 5712 P/L 153 = NRL PL153 = 'POPPY 5 Charlie'
(NORAD 2874, 1967-053H, launched 31 May 1967 on Thor-Agena D from Vandenberg, NRO Mission 7105C), on the part library of
tools/stage-builder/lib.py.

WHICH CRAFT IT IS: GCAT (satcat.tsv, read 22 Dec 2026) row S02874 names it 'NRL PL153', alias 'POPPY 5 Charlie', bus 'NRL MULTI', 77 kg,
0.8 m long, 0.7 m across, 'Ell + Ant', span 18 m (flagged '?'), owner NRO/NRL. Of the four POPPY 5 craft, GCAT gives PL151 the older
'NRL 24"' bus (Block II) and PL152 (GGSE 4), PL153 and PL154 (GGSE 5) the 'NRL MULTI' bus; Wikipedia's 'Poppy (satellite)' gives Block II
a 24-inch (61 cm) and Block III a 27-inch (69 cm) diameter and puts Block III on Composites 6, 7 and 8. So PL153 is a Block III POPPY:
a 27-inch faceted ellipsoid, gravity-gradient stabilised. (The NORAD number 1967 given in the task is GCAT's S01967, a Blok-L upper stage
of 1965: it is not this craft and nothing here fits it.)

WHAT MAKES IT A POPPY BLOCK III (written down before building, and read off the museum craft and the NRL photographs):
  1. a 12-sided faceted ellipsoid, taller than wide, every sloping facet above and below the waist covered with blocks of blue-black
     solar cells in a bright aluminium frame;
  2. a bare aluminium waist band carrying four big white cup antennas (white cylinders on gold flanges, cut at a slant) and, below it,
     a cluster of four small white cups on gold rings;
  3. eight thin whips: four splayed up-and-out from the upper shoulder, four down-and-out from the lower shoulder;
  4. on the top a small domed hub and a tripod carrying the gravity-gradient boom's canister and a small cell paddle; the boom
     itself, very long and thin, with a small end mass (the 1971 POPPY 7 NRL photograph shows boom and damper);
  5. a small white rectangular horn low on one side.
Pictures, looked at only (nothing traced, nothing shipped):
  - 'POPPY intelligence satellite - National Cryptologic Museum - DSC07964.JPG', Daderot, Wikimedia Commons, CC0
    (https://commons.wikimedia.org/wiki/File:POPPY_intelligence_satellite_-_National_Cryptologic_Museum_-_DSC07964.JPG): the main
    reference, a Block III-style flight-type craft hung in the National Cryptologic Museum, three-quarter view; every feature above.
  - 'POPPY 7.jpg' (NRL PL 171, NRL Composite 8, Block III), Wikimedia Commons, public domain (US Government, NRO release): boom, faceted
    body with round white antennas, paddle on top.
  - 'Poppy (Type 1).jpg', 'Poppy (Type 2).jpg', 'Poppy (Type 2) 2.jpg', 'POPPY 3 satellite (cropped).jpg', 'POPPY 4C (cropped).jpg',
    'POPPY 4D (cropped).jpg', Wikimedia Commons, public domain (NRO/NRL): the earlier blocks and the gravity-gradient artist views, for
    the whip layout and the boom-up attitude.
Sizes: 0.69 m (27 in) across the flats: Wikipedia 'Poppy (satellite)' (read 22 Dec 2026). 0.8 m long, 77 kg, 18 m span: GCAT (above).
WHAT IS OURS: the facet profile (we fit 12 facets and four rings of slope to the museum photograph), the cell-block layout per facet,
the antennas' sizes and azimuths, the whips' length (0.85 m) and splay, the tripod and paddle sizes, the boom's length and the end mass.
BOOM LENGTH UNCERTAIN: drawn 3.0 m. No source documents PL153's own boom: GCAT's 18 m span for it is flagged uncertain, and the
documented 18 m (60 ft) booms belong to other craft (GGSE-4, Wikipedia 'GGSE-4'; NRL 164, NASA CR-2516). At 18 m the body is a dot
on the map, so the boom is drawn short, as a sign that one is there, not at its length. The museum craft may differ in small parts
from PL153, which has no photograph of its own.
Metres, the app's axes: gravity-gradient attitude, so the Earth end (bottom plate, lower whips) is +Z and the boom goes to the zenith
(-Z); the horn faces +X, the cell facets face every way.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "poppy-block3"
KIND = "built-from-dimensions"

ALU = "#C8CCD1"       # bright aluminium structure and cell frames
ALU_D = "#8E949C"     # darker machined parts, bottom plate
CELL = "#1F2C5E"      # blue-black cells
WHITE = "#E8E4D8"     # cup antennas, horn
GOLD = "#C79A45"      # flanges and rings
ROD = "#C9CDD2"       # whips
DARK = "#2B2E34"      # boom canister end, damper
BOOM = "#B7A57A"      # the boom tape (silver-bronze)

N = 12                # facets round
R_MID = 0.345         # half of 27 in across the flats
# profile (z, r across the flats): Earth end +Z first
PROF = [(0.400, 0.17), (0.330, 0.285), (0.215, 0.345), (0.075, R_MID), (-0.075, R_MID), (-0.215, 0.345), (-0.330, 0.285), (-0.400, 0.16)]
CELL_BANDS = {0, 1, 4, 5, 6}   # bands (between PROF[k] and PROF[k+1]) that carry cells; band 3 is the bare waist, 2 the antenna band
WHIP_L = 0.85
BOOM_L = 3.0  # boom length uncertain: see the docstring


def ring_pt(z, r, k):
    """Corner k of the 12-gon at height z, r across the flats (corners at the half-angles, so a facet faces azimuth k*30 deg)."""
    a = 2 * math.pi * (k - 0.5) / N
    rc = r / math.cos(math.pi / N)
    return V(rc * math.cos(a), rc * math.sin(a), z)


def quad_tiles(p00, p10, p01, p11, nu, nv, gap_u, gap_v):
    """A planar quad (bilinear in u, v) cut into nu x nv cells and the frame between them: (cells, frame), no overlap."""
    def cuts(n, g):
        cl = (1 - 2 * g - (n - 1) * g) / n
        xs, kinds = [0.0], []
        x = g
        xs.append(x); kinds.append(False)
        for i in range(n):
            x += cl; xs.append(x); kinds.append(True)
            if i < n - 1:
                x += g; xs.append(x); kinds.append(False)
        xs.append(1.0); kinds.append(False)
        return xs, kinds
    us, uk = cuts(nu, gap_u)
    vs, vk = cuts(nv, gap_v)

    def P(u, v):
        return (1 - u) * (1 - v) * p00 + u * (1 - v) * p10 + (1 - u) * v * p01 + u * v * p11
    def q(u0, u1, v0, v1):
        a, b, c, d = P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)
        return np.array([a, b, c, d]), np.array([[0, 1, 2], [0, 2, 3]], dtype=np.int64)
    cells, rest = [], []
    for j in range(len(vk)):
        if not vk[j]:
            rest.append(q(0, 1, vs[j], vs[j + 1]))      # a full-width frame strip
            continue
        for i in range(len(uk)):
            (cells if uk[i] else rest).append(q(us[i], us[i + 1], vs[j], vs[j + 1]))
    return lib.merge(cells), lib.merge(rest)


def facet(z0, r0, z1, r1, k):
    """One facet of a band, wound to face outward."""
    a, b = ring_pt(z0, r0, k), ring_pt(z0, r0, k + 1)
    c, d = ring_pt(z1, r1, k + 1), ring_pt(z1, r1, k)
    return a, b, d, c


def body(m):
    cells, frames, bare = [], [], []
    for band in range(len(PROF) - 1):
        (z0, r0), (z1, r1) = PROF[band], PROF[band + 1]
        for k in range(N):
            p00, p10, p01, p11 = facet(z0, r0, z1, r1, k)
            n = np.cross(p10 - p00, p01 - p00)
            mid = (p00 + p11) / 2
            if np.dot(n, mid) < 0:            # make the facet face outward
                p00, p10, p01, p11 = p10, p00, p11, p01
            if band in CELL_BANDS:
                nv = 1 if band in (0, 6) else 3
                c, f = quad_tiles(p00, p10, p01, p11, 2, nv, 0.06, 0.07)
                cells.append(c); frames.append(f)
            else:
                bare.append((np.array([p00, p10, p11, p01]), np.array([[0, 1, 2], [0, 2, 3]], dtype=np.int64)))
    m.add("cells", "solar-panel", CELL, lib.merge(cells))
    m.add("cell-frames", "body", ALU, lib.merge(frames))
    m.add("waist", "body", ALU, lib.merge(bare))
    # the end plates: the Earth-end plate (dark machined, a ring on it) and the zenith-end cap
    zb, rb = PROF[0]
    zt, rt = PROF[-1]
    m.add("earth-plate", "body", ALU_D, lib.prism(V(0, 0, zb), (0, 0, 1), N, 2 * rb, 0.012, start=(1, 0, 0)))
    m.add("earth-ring", "body", GOLD, lib.frustum((0, 0, zb + 0.004), (0, 0, zb + 0.03), 0.09, 0.085, 20))
    m.add("top-cap", "body", ALU_D, lib.prism(V(0, 0, zt), (0, 0, -1), N, 2 * rt, 0.012, start=(1, 0, 0)))
    # seam rings at the waist edges (a few mm proud of the facets)
    seams = []
    for z in (0.075, -0.075):
        # a 12-sided hoop 6 mm proud of the facets: the lathe at N segments with its corners on the facet corners
        rc = (R_MID + 0.006) / math.cos(math.pi / N)
        hoop = lib.lathe(V(0, 0, z - 0.007), (0, 0, 1), [(0, rc - 0.008), (0, rc), (0.014, rc), (0.014, rc - 0.008)], seg=N)
        seams.append(lib.xf(hoop, lib.rot("z", -180 / N), t=(0, 0, 0)))
    m.add("seams", "body", ALU_D, lib.merge(seams))


def az(k):
    a = math.radians(30 * k)
    return V(math.cos(a), math.sin(a), 0)


def antennas(m):
    """Four big white cups on the waist (azimuths 0, 90, 180, 270: we turn them 15 deg off the horn), four small cups in a square on
    the lower antenna band, the horn."""
    cups, flanges, small, rings = [], [], [], []
    for k in (1, 4, 7, 10):
        d = az(k)
        base = d * (R_MID - 0.002)
        flanges.append(lib.frustum(base, base + d * 0.02, 0.07, 0.065, 16))
        # the cup: a white cylinder cut at a slant (the end leans down toward +Z), here a frustum and a sloped cap
        top = base + d * 0.105
        cups.append(lib.frustum(base + d * 0.02, top, 0.056, 0.05, 16, caps=False))
        cups.append(lib.disc(top + V(0, 0, 0.0), d + V(0, 0, 0.25), 0.051, 16))
    m.add("cup-flanges", "body", GOLD, lib.merge(flanges))
    m.add("cups", "body", WHITE, lib.merge(cups))
    # small cups: two by two on the band below the waist, on the facet at azimuth 90 deg and the opposite one
    for k in (3, 9):
        d = az(k)
        for dx in (-0.05, 0.05):
            for dz in (0.115, 0.18):
                t = np.cross(V(0, 0, 1), d)
                rr = 0.345 - (dz - 0.075) * 0.0 + 0.0
                base = d * (rr - 0.004) + t * dx + V(0, 0, dz)
                rings.append(lib.frustum(base, base + d * 0.016, 0.026, 0.024, 12))
                small.append(lib.dome(base + d * 0.016, 0.021, axis=d, nlat=3, nlon=12, height=0.02))
    m.add("small-rings", "body", GOLD, lib.merge(rings))
    m.add("small-cups", "body", WHITE, lib.merge(small))
    # the horn, low on the +X side, on the lower band
    d = az(0)
    base = d * 0.33 + V(0, 0, 0.27)
    R = np.column_stack([V(0, 1, 0), V(0, 0, 1), d])
    m.add("horn", "body", WHITE, lib.merge([lib.box(base + d * 0.03, (0.05, 0.035, 0.06), R),
                                             lib.frustum(base + d * 0.06, base + d * 0.11, 0.025, 0.045, 4)]))


def whips(m):
    rods, bases = [], []
    for zsh, rsh, sgn, k0 in ((-0.33, 0.285, -1, 0.5), (0.33, 0.285, 1, 2.0)):
        for i in range(4):
            k = k0 + 3 * i
            d = az(k)
            p0 = d * (rsh + 0.004) + V(0, 0, zsh)
            dirn = lib.unit(d * 0.62 + V(0, 0, sgn * 0.78))
            bases.append(lib.frustum(p0, p0 + dirn * 0.035, 0.011, 0.008, 8))
            rods.append(lib.rod(p0 + dirn * 0.035, p0 + dirn * WHIP_L, 0.0045, 6))
    m.add("whip-bases", "body", ALU_D, lib.merge(bases))
    m.add("whips", "body", ROD, lib.merge(rods))


def top_gear(m):
    """Zenith end (-Z): a small dome, a tripod to the boom canister, a small cell paddle, the gravity-gradient boom and end mass."""
    zt = PROF[-1][0] - 0.012
    m.add("top-dome", "body", ALU, lib.dome(V(0, 0, zt), 0.07, axis=(0, 0, -1), nlat=4, nlon=16, height=0.05))
    apex = V(0, 0, zt - 0.2)
    legs = [lib.rod(V(0.12 * math.cos(a), 0.12 * math.sin(a), zt), apex + V(0, 0, 0.01), 0.008, 6)
            for a in (math.radians(t) for t in (90, 210, 330))]
    m.add("tripod", "body", ALU, lib.merge(legs))
    m.add("canister", "body", ALU_D, lib.frustum(apex, apex + V(0, 0, -0.09), 0.035, 0.035, 12))
    m.add("canister-end", "body", DARK, lib.frustum(apex + V(0, 0, -0.09), apex + V(0, 0, -0.105), 0.03, 0.02, 12))
    # the paddle: a narrow cell strip on a short arm from the canister, standing beside the boom
    arm_a = apex + V(0, 0, -0.04)
    arm_b = arm_a + V(0.11, 0, 0)
    m.add("paddle-arm", "body", ALU, lib.rod(arm_a, arm_b, 0.006, 6))
    c = arm_b + V(0.045, 0, -0.17)
    for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), 0.36, 0.08, (8, 2), 0.004, ALU, cell_col=CELL, thick=0.012,
                                          back_col=ALU_D, border=0.006, flush=True):
        m.add("paddle", role, col, mesh)
    # the boom and its end mass (a damper canister)
    b0 = apex + V(0, 0, -0.105)
    b1 = b0 + V(0, 0, -BOOM_L)
    m.add("boom", "body", BOOM, lib.rod(b0, b1, 0.007, 6))
    m.add("tip-mass", "body", DARK, lib.frustum(b1, b1 + V(0, 0, -0.08), 0.04, 0.04, 10))


def build():
    m = Model("poppy-block3")
    body(m)
    antennas(m)
    whips(m)
    top_gear(m)
    return m
