"""Starlink V2 Mini (SpaceX, Gen2 'F9-2'): every STARLINK-n launched from 2023 on, about nine thousand in the live feed.

Metres, the app's axes: +Z the Earth face, +X the wing axis (the span), +Y the side the cells face.

WHAT IS PUBLISHED, AND READ (sources and read dates in registry/models.yaml row `starlink-v2mini`):
  SpaceX's letter to the FCC of 4 October 2022 (IBFS SAT-LOA-20200526-00055), Exhibit B, 'Satellite dimensions and DAS outputs',
  satellite F9-2: 'Solar Array F9-2  12.8  4.1  2  104.96' and 'Bus F9-2  4.1  2.7  1  11.07', DAS mass 800 kg. That is the V2 Mini
  (J. McDowell's table of the same exhibit; Spaceflight Now, 2023-02-26, from SpaceX: 800 kg, 'a spacecraft body more than 13 feet (4.1
  meters) wide', two solar array wings 'to a span of about 100 feet (30 meters)', 'an argon-fueled electrical propulsion system using
  Hall thrusters', 'more powerful phased array antennas', E-band backhaul). SpaceX's 'Second generation Starlink satellites' (2023):
  dielectric mirror film 'on many surfaces' and a low-reflectivity black paint 'for angled surfaces'.
WHAT IS READ OFF PICTURES, AGAINST THOSE METRES (looked at, nothing traced or reproduced):
  SpaceX's render of a deployed V2 Mini (eoPortal figure 3; Gunter's Space Page): the flat bus, its sky face two long dark panels either
  side of a bright spine along the bus's LONG axis, bright rails on the long edges, round antennas standing proud of the corners; each
  wing hangs off a LONG EDGE on two thin struts, a bright root bar as wide as the bus is long, then fifteen panels between bright hinge
  lines with a faint line down the middle. SpaceX's render of the direct-to-cell variant (eoPortal figure 4): the sky face's spine and
  fittings, the struts as a V from the bus to the wing's root, the wings turned about the span. SpaceX's photograph of the first stack
  (2023-02, the Gen2 page) and the deployment video (2023-02-28): a dark bus of black frames round grids of dark tiles, round
  stack fittings, gateway dishes on the edges. HEO Robotics' image of STARLINK-30058 a week after deployment: two wings IN LINE either
  side of a bright bus, no third.
WHAT IS OURS (NOT PUBLISHED): the bus's thickness (0.22 m); the struts' length (0.85 m: the press's 'about 30 m' span less the filing's
  2.7 + 2 x 12.8); fifteen panels per wing, two cells across, six by three cells a half-panel (read off the render); the Earth face's
  layout (four phased-array tiles, four Ka gateway dishes, two E-band dishes, three laser terminals: their count and places), the
  two argon Hall thrusters' place on a short edge; every colour.
THE WINGS STAND SQUARE TO THE BUS, cells to +Y, as every file built to the app's axes does: the real wings turn about the span to follow
the Sun, and the app lays the Sun square to the span. No logo and no lettering.
"""
import math
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from clib import *  # noqa: F401,F403,E402

FILE_ID = "starlink-v2mini"

BUS = "#2B2F36"        # black-painted structure
BUS_D = "#1F2227"      # the deepest black: laser and thruster housings, the grid frames
RAIL = "#B9BEC6"       # bare aluminium: the long-edge rails, the wing root bars
GREY = "#6E7580"       # fittings, the spine, struts
MIRROR = "#56627A"     # dielectric mirror film: reflects black space, a cold blue-grey
MIRROR_D = "#3D4759"
PHASED = "#4B525E"     # the Earth face's phased-array radomes
DISH = "#C9CED6"       # the reflectors' faces
WHITE = "#E3E7EC"      # the Hall thrusters' ceramic channels
CELL = "#22355E"
CELL_2 = "#2A4072"     # a second blue, half-panel by half-panel: cells are never one flat slab
BACK = "#474D58"       # the wings' dark backsheet
RIB = "#69707C"        # the back's frame lines: where the cell rows and the panel edges are bonded
HINGE = "#A4ABB6"      # the hinge lines across a wing

BX, BY, BZ = 2.7, 4.1, 0.22          # the filing's 2.7 x 4.1 m; the thickness is ours
ARRAY_L, ARRAY_W = 12.8, 4.1         # the filing's array
STRUT = 0.85                         # ours: (30 - 2.7 - 2 * 12.8) / 2, the press's 'about 30 m' span
PANELS = 15                          # read off SpaceX's render


def _bus(m):
    zt, zb = BZ / 2, -BZ / 2
    # the slab, black, and the bright rails along the long edges (the render's two bright lines)
    m.add("bus", "body", BUS, box((0, 0, 0), (BX, BY, BZ)))
    for sx in (-1, 1):
        m.add("rail", "body", RAIL, box((sx * (BX / 2 + 0.02), 0, 0), (0.05, BY + 0.04, BZ + 0.04)))
    for sy in (-1, 1):
        m.add("end-rail", "body", GREY, box((0, sy * (BY / 2 + 0.015), 0), (BX - 0.04, 0.03, BZ * 0.8)))

    # --- the sky face (-Z): two long panels of dielectric mirror tiles either side of a spine along Y
    m.add("spine", "body", GREY, box((0, 0, zb - 0.04), (0.16, BY - 0.1, 0.08)))
    m.add("spine-cap", "body", RAIL, box((0, 0, zb - 0.085), (0.06, BY - 0.2, 0.01)))
    pw, ph = BX / 2 - 0.16, BY - 0.24
    for sx in (-1, 1):
        cx = sx * (0.08 + pw / 2 + 0.02)
        m.add("sky-frame", "body", BUS_D, box((cx, 0, zb - 0.01), (pw, ph, 0.02)))
        nu, nv = 4, 10
        gap = 0.025
        tu, tv = (pw - (nu + 1) * gap) / nu, (ph - (nv + 1) * gap) / nv
        tiles_a, tiles_b = [], []
        for i in range(nu):
            for j in range(nv):
                x = cx - pw / 2 + gap + tu / 2 + i * (tu + gap)
                y = -ph / 2 + gap + tv / 2 + j * (tv + gap)
                t = grid((x, y, zb - 0.021), (0, 1, 0), (1, 0, 0), tv, tu)
                (tiles_a if (i * 7 + j * 3) % 5 else tiles_b).append(t)
        m.add("mirror-tiles", "foil", MIRROR, merge(tiles_a))
        m.add("mirror-tiles", "foil", MIRROR_D, merge(tiles_b))
    # the stack's four round fittings (the photograph's bobbins), on both faces
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.22), sy * (BY / 2 - 0.22), 0)
            m.add("stack-fitting", "body", RAIL, frustum(p + V(0, 0, zb), p + V(0, 0, zb - 0.07), 0.11, 0.09, 14))
            m.add("stack-fitting", "body", BUS_D, disc(p + V(0, 0, zb - 0.072), (0, 0, -1), 0.05, 12))
            m.add("stack-fitting", "body", RAIL, frustum(p + V(0, 0, zt), p + V(0, 0, zt + 0.05), 0.1, 0.08, 14))

    # --- the Earth face (+Z): four phased-array tiles in a black frame, their elements as a grid of seams
    m.add("earth-deck", "body", BUS_D, box((0, 0, zt + 0.01), (BX - 0.1, BY - 0.1, 0.02)))
    aw, ah = 1.12, 1.62
    for sx in (-1, 1):
        for sy in (-1, 1):
            c = V(sx * (aw / 2 + 0.06), sy * (ah / 2 + 0.06), zt + 0.045)
            m.add("phased-array", "body", PHASED, box(c, (aw, ah, 0.05)))
            m.add("phased-seams", "body", BUS_D, lib.seams_on_face(c + V(0, 0, 0.025), (0, 0, 1), (1, 0, 0), aw * 0.94, ah * 0.94, 8, 11, width=0.012, lift=0.004))
    # four Ka gateway dishes on posts, standing proud of the corners as in the render, each turned outward
    for sx, sy in ((-1, -1), (1, -1), (-1, 1), (1, 1)):
        p = V(sx * (BX / 2 - 0.05), sy * (BY / 2 - 0.1), zt + 0.02)
        m.add("gateway-post", "body", GREY, frustum(p, p + V(0, 0, 0.16), 0.07, 0.05, 10))
        m.add("gateway-gimbal", "body", BUS_D, box(p + V(0, 0, 0.19), (0.12, 0.12, 0.08)))
        axis = unit((sx * 0.45, sy * 0.25, 0.86))
        c0 = p + V(0, 0, 0.2) + axis * 0.02
        m.add("gateway-dish", "body", DISH, dish(c0, axis, 0.28, 0.09, seg=22))
        m.add("gateway-feed", "body", GREY, rod(c0 + axis * 0.02, c0 + axis * 0.17, 0.012, 6))
        m.add("gateway-feed", "body", BUS_D, frustum(c0 + axis * 0.17, c0 + axis * 0.21, 0.03, 0.02, 8))
    # two smaller E-band dishes on the long edges' middles
    for sx in (-1, 1):
        p = V(sx * (BX / 2 - 0.18), 0, zt + 0.02)
        m.add("eband-post", "body", GREY, frustum(p, p + V(0, 0, 0.1), 0.05, 0.04, 10))
        axis = unit((sx * 0.4, 0, 0.92))
        c0 = p + V(0, 0, 0.12)
        m.add("eband-dish", "body", DISH, dish(c0, axis, 0.15, 0.05, seg=18))
        m.add("eband-feed", "body", GREY, rod(c0, c0 + axis * 0.11, 0.009, 6))
    # three laser terminals: a drum on the edge and a domed gimballed head, looking along the orbit (+Y, -Y) and across
    for p, look in (((0.75, BY / 2 - 0.2, zt + 0.02), (0, 1, 0)), ((-0.75, BY / 2 - 0.2, zt + 0.02), (0, 1, 0)), ((0.0, -(BY / 2 - 0.2), zt + 0.02), (0, -1, 0))):
        p = V(p)
        m.add("laser-base", "body", BUS_D, frustum(p, p + V(0, 0, 0.16), 0.13, 0.12, 16))
        m.add("laser-ring", "body", RAIL, torus(p + V(0, 0, 0.16), (0, 0, 1), 0.12, 0.012, 16, 4))
        head = p + V(0, 0, 0.17)
        m.add("laser-head", "body", BUS, lib.dome(head, 0.11, axis=(0, 0, 1), nlat=4, nlon=16))
        lk = unit(V(look) * 0.8 + V(0, 0, 0.6))
        m.add("laser-aperture", "body", DISH, disc(head + V(0, 0, 0.05) + lk * 0.085, lk, 0.045, 12))

    # --- the argon Hall thrusters: two on the -Y short edge, channel rings of white ceramic round a dark pole, a cathode beside
    for sx in (-1, 1):
        c = V(sx * 0.55, -BY / 2 - 0.03, -0.01)
        m.add("thruster-body", "body", BUS_D, frustum(c + V(0, 0.03, 0), c + V(0, -0.06, 0), 0.1, 0.1, 18))
        m.add("thruster-channel", "body", WHITE, disc(c + V(0, -0.062, 0), (0, -1, 0), 0.085, 18, r_in=0.05))
        m.add("thruster-pole", "body", GREY, disc(c + V(0, -0.063, 0), (0, -1, 0), 0.045, 12))
        m.add("thruster-cathode", "body", RAIL, rod(c + V(sx * -0.13, 0.0, 0.07), c + V(sx * -0.13, -0.09, 0.07), 0.015, 6))
    # sun sensors and star trackers on the sky face's ends
    for sy in (-1, 1):
        p = V(0.5, sy * (BY / 2 - 0.12), zb)
        m.add("startracker", "body", BUS_D, frustum(p, p + V(0, 0, -0.1), 0.05, 0.065, 12))
        m.add("startracker-baffle", "body", GREY, frustum(p + V(0, 0, -0.1), p + V(0, 0, -0.18), 0.065, 0.08, 12, caps=False, open_top=True))


def _wing(m, sx):
    x0 = sx * (BX / 2 + 0.045)
    xr = sx * (BX / 2 + STRUT)                 # the wing's root bar
    # the struts: a V from two points on the long edge to a drive at the apex (the D2C render's two rods)
    apex = V(xr - sx * 0.14, 0, 0)
    for sy in (-1, 1):
        m.add("strut", "body", GREY, rod((x0, sy * 1.35, 0), apex, 0.025, 6))
        m.add("strut-foot", "body", BUS_D, box((x0 + sx * 0.03, sy * 1.35, 0), (0.06, 0.12, 0.12)))
    m.add("drive", "body", BUS_D, frustum(apex - V(sx * 0.05, 0, 0), apex + V(sx * 0.1, 0, 0), 0.08, 0.08, 14))
    m.add("drive-ring", "body", RAIL, torus(apex + V(sx * 0.1, 0, 0), (sx, 0, 0), 0.08, 0.012, 14, 4))
    # the root bar: bright, as long as the wing is wide, standing on the Z axis like the wing
    m.add("root-bar", "body", RAIL, box((xr, 0, 0), (0.08, 0.06, ARRAY_W + 0.06)))
    m.add("root-yoke", "body", GREY, rod(apex + V(sx * 0.1, 0, 0), (xr, 0, 0), 0.03, 8))

    # fifteen panels, each two cells across (a line down the wing's middle), between bright hinge lines
    pl = ARRAY_L / PANELS
    th = 0.025
    cells_a, cells_b, hinges, mid, ribs = [], [], [], [], []
    for k in range(PANELS):
        xc = xr + sx * (0.04 + pl * (k + 0.5))
        m.add("panel", "body", BACK, box((xc, 0, 0), (pl - 0.012, th, ARRAY_W)))
        if k:
            hinges.append(box((xc - sx * pl / 2, 0, 0), (0.035, th + 0.016, ARRAY_W)))   # through the panel: a hinge line on both faces
        for half in (-1, 1):
            zc = half * ARRAY_W / 4
            nu, nv = 3, 6
            g, bd = 0.012, 0.03
            hw = ARRAY_W / 2 - 0.04
            cu, cv = (pl - 2 * bd - (nu - 1) * g) / nu, (hw - 2 * bd - (nv - 1) * g) / nv
            for i in range(nu):
                for j in range(nv):
                    x = xc - pl / 2 + bd + cu / 2 + i * (cu + g)
                    z = zc - hw / 2 + bd + cv / 2 + j * (cv + g)
                    t = grid((x, th / 2 + 0.003, z), (0, 0, 1), (1, 0, 0), cv, cu)
                    ((cells_a if (k + (half > 0)) % 2 == 0 else cells_b)).append(t)
        mid.append(box((xc, 0, 0), (pl - 0.03, th + 0.012, 0.05)))
        # THE BACK (-Y), what the app's framing often shows first: not a blank slab but the panel's frame, a line where each
        # row of cells is bonded and one along each panel edge (one-sided strips, 2 triangles each)
        yb = -th / 2 - 0.003
        hw = ARRAY_W / 2 - 0.04
        for half in (-1, 1):
            for j in range(1, 6):
                z = half * ARRAY_W / 4 - hw / 2 + hw * j / 6
                ribs.append(grid((xc, yb, z), (1, 0, 0), (0, 0, 1), pl - 0.05, 0.022))
        for e in (-1, 1):
            ribs.append(grid((xc + e * (pl / 2 - 0.03), yb, 0), (1, 0, 0), (0, 0, 1), 0.03, ARRAY_W - 0.04))
    m.add("cells", "solar-panel", CELL, merge(cells_a))
    m.add("cells", "solar-panel", CELL_2, merge(cells_b))
    m.add("hinge", "body", HINGE, merge(hinges))
    m.add("mid-line", "body", HINGE, merge(mid))
    m.add("back-ribs", "body", RIB, merge(ribs))
    # the tip bar
    xt = xr + sx * (0.04 + ARRAY_L)
    m.add("tip-bar", "body", RAIL, box((xt, 0, 0), (0.05, 0.05, ARRAY_W + 0.04)))


def build():
    m = Model("starlink-v2mini")
    _bus(m)
    for sx in (-1, 1):
        _wing(m, sx)
    return m


if __name__ == "__main__":
    mod = build()
    lo, hi = mod.bounds()
    print("tris", mod.triangles(), np.round(lo, 2), np.round(hi, 2))
