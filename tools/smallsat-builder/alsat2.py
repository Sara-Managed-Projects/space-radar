"""ALSAT-2A / ALSAT-2B (smallsat batch 6, 22 Dec 2026): the Algerian Space Agency's (ASAL) two 2.5 m optical microsatellites, built by EADS
Astrium (now Airbus Defence and Space) on its AstroSat-100 bus, Astrium's version of CNES's Myriade platform: ALSAT-2A (NORAD 36798, PSLV-C15,
12 July 2010, built and tested in Toulouse) and ALSAT-2B (NORAD 41786, PSLV-C35, 26 Sept 2016, integrated by ASAL in Oran); one design, one model.
On the part library of tools/stage-builder/lib.py.

WHAT MAKES IT AN ASTROSAT-100 / ALSAT-2 (written down before building, read off the photographs below):
  1. two stacked halves about as tall as each other: the Myriade platform, a 60 cm square box 50 cm high wrapped in gold foil, with corner
     angle rails and a heavy aluminium base plate (the launcher interface) at the anti-Earth end;
  2. on the platform's top panel the NAOMI telescope, a fat black-wrapped cylinder (SiC Korsch, 200 mm aperture) standing in a truss of
     struts with gold-coloured end fittings, its aperture and baffle looking at the Earth;
  3. beside the telescope a silver-foil electronics box and the star-tracker heads with their white sun shades;
  4. ONE wing of two hinged panels out of one side of the platform, turned about one axis by a drive (the Myriade generator, 0.8 m2);
  5. small details: four hydrazine thrusters at the base corners, S-band caps on both ends, an X-band cone, sun sensors, a white radiator.
Pictures, looked at only (nothing traced or shipped):
  - 'SSOT Chile.jpg' (Wikimedia Commons; author Agencia Chilena del Espacio; licensing section CC0 1.0, its source line links CC BY 2.0 CL):
    SSOT/FASat-Charlie, the third AstroSat-100, in integration at Astrium: platform box below, black NAOMI cylinder in its strut truss with
    yellow-gold fittings and the electronics box beside it above -- the two-halves layout and the payload truss come from here;
  - CNES 'Myriade - plateforme' page (cnes.fr/projets/myriade/plateforme, read 22 Dec 2026): the photograph of Parasol and the ESSAIM
    satellites on Ariane 5's ASAP5 plate (credit Arianespace, (c)): flight-dressed Myriade boxes in gold foil with silver-foil tops -- the
    foil colours come from here; and the CNES photograph of a bare platform with its side panels opened (looked at for the base plate).
  No photograph or render of ALSAT-2A/2B itself in flight dress was found on allowed sources (Airbus, ASAL, CNES, Wikipedia/Commons): the
  ASAL and un-spider pages carry its images of the ground, not of the craft. So the telescope module is SSOT's, which shares the bus and the
  NAOMI product line (SSOT's NAOMI is the longer-focal 1.45 m version; ALSAT-2's has the same 200 mm aperture, per its Wikipedia page).
Sizes: platform 60 x 60 cm base, 50 cm high, two articulated panels folded against it at launch, 0.8 m2, ~180 W BOL, one-axis drive, four 1 N
hydrazine thrusters: CNES Myriade platform page (read 22 Dec 2026). Mass 116-117 kg, length 1.0 m, span 1.8 m, 'Box + Pan': GCAT (planet4589.org,
read 22 Dec 2026). NAOMI 200 mm aperture, 175-180 W, hydrazine 4.5 kg: Wikipedia 'Alsat-2A' (read 22 Dec 2026).
WHAT IS OURS: the payload half's height (0.5 m, GCAT's 1.0 m length less the platform's 0.5 m), the telescope's diameter (0.28 m) and the strut
layout (six struts, read loosely off the SSOT photograph), which side the wing leaves (+X), the panels' 0.58 x 0.69 m (0.8 m2 over two,
span 1.82 m against GCAT's 1.8 m), the cell count, the positions and sizes of the star trackers, electronics box, antennas, sun sensors,
radiator and thrusters, and the foil's wrinkles. The wing's turn about X is drawn with the cells facing +Y.
Metres, the app's axes: telescope aperture (Earth face) +Z, base plate -Z, the one wing out of +X, cells +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "alsat-2"

GOLD = "#C99A3E"        # platform Kapton foil
GOLD_D = "#A97F2E"      # strut end fittings, hinge, brackets
SILVER = "#C3C7CC"      # silver foil: top panel, electronics box
BLACKFOIL = "#2A2C31"   # the telescope's black blanket
GREY = "#9EA3AA"        # bare aluminium: base plate, rails, drive, separation ring
WHITE = "#E6E8E8"       # S-band caps, sun shades, radiator
DARK = "#16181D"        # aperture, star-tracker eyes, thruster throats
CELL = "#1B2A55"        # GaAs cells
FRAME = "#3A3F48"       # panel substrate
BLUE = "#4C7FB8"        # sun-sensor glass


class P:
    BX = BY = 0.60          # platform base
    Z0, ZP = -0.50, 0.0     # platform: base plate bottom, top panel
    ZT = 0.50               # top of the payload half (GCAT length 1.0 m)
    TR = 0.14               # telescope radius
    PW, PL = 0.58, 0.69     # one panel: along X, along Z
    GAP, YOKE = 0.012, 0.05
    WZ = -0.22              # wing axis height
    CELLS = (9, 11)         # along X, along Z


def platform(m, p):
    bx, z0, zp = p.BX, p.Z0, p.ZP
    zb = z0 + 0.02           # top of the base plate
    zc, h = (zb + zp) / 2, zp - zb
    for faces, seed in (("xX", 3), ("yY", 9)):
        m.add("foil", "foil", GOLD, lib.box((0, 0, zc), (bx - 0.002, bx - 0.002, h), crinkle=0.006, seed=seed, div=0.06, faces=faces))
    m.add("base-plate", "body", GREY, lib.box((0, 0, z0 + 0.01), (bx + 0.012, bx + 0.012, 0.02)))
    m.add("top-panel", "body", SILVER, lib.box((0, 0, zp + 0.008), (bx + 0.02, bx + 0.02, 0.016)))
    # the four corner angles (stand 10 mm past the foil: the crinkle reaches 6 mm; they end at the plates)
    rails = [lib.box((sx * (bx / 2 - 0.004), sy * (bx / 2 - 0.004), zc), (0.026, 0.026, h)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", GREY, lib.merge(rails))
    # white radiator on the -Y face, 8 mm off the foil
    m.add("radiator", "body", WHITE, lib.box((0.02, -bx / 2 - 0.006, zc - 0.03), (0.38, 0.012, 0.28)))
    m.add("radiator-bolts", "body", GREY, lib.merge([lib.box((x, -bx / 2 - 0.0135, z), (0.012, 0.003, 0.012))
                                                     for x in (-0.16, 0.2) for z in (zc - 0.16, zc + 0.10)]))
    # separation ring and thrusters under the base plate
    m.add("sep-ring", "body", GREY, lib.frustum((0, 0, z0), (0, 0, z0 - 0.03), 0.17, 0.17, 28, caps=False))
    noz, thr = [], []
    for sx in (-1, 1):
        for sy in (-1, 1):
            a = V(sx * 0.24, sy * 0.24, z0)
            d = lib.unit(V(sx * 0.25, sy * 0.25, -1))
            noz.append(lib.frustum(a, a + d * 0.035, 0.008, 0.016, 10, caps=False))
            thr.append(lib.disc(a + d * 0.004, d, 0.0075, 10))
    m.add("thrusters", "body", GREY, lib.merge(noz))
    m.add("thruster-throats", "body", DARK, lib.merge(thr))
    # S-band cap under the base, sun sensors on two faces
    m.add("s-cap-low", "body", WHITE, lib.dome((0.0, 0.23, z0), 0.035, axis=(0, 0, -1), nlat=3, nlon=14, height=0.02))
    ss = [lib.box((-0.18, bx / 2 + 0.008, zp - 0.07), (0.05, 0.016, 0.05)), lib.box((-bx / 2 - 0.008, 0.16, zp - 0.07), (0.016, 0.05, 0.05))]
    m.add("sun-sensors", "body", GREY, lib.merge(ss))
    gl = [lib.box((-0.18, bx / 2 + 0.018, zp - 0.07), (0.034, 0.006, 0.034)), lib.box((-bx / 2 - 0.018, 0.16, zp - 0.07), (0.006, 0.034, 0.034))]
    m.add("sun-glass", "body", BLUE, lib.merge(gl))


def payload(m, p):
    zp = p.ZP + 0.016                # top of the top panel
    r = p.TR
    zt0, zt1 = zp + 0.07, p.ZT - 0.06
    # NAOMI: black blanket on a cylinder, a grey mounting ring, a short baffle and the dark aperture
    m.add("naomi", "foil", BLACKFOIL, lib.lathe((0, 0, zt0), (0, 0, 1), [(0, r * 0.82), (0.02, r), (zt1 - zt0 - 0.02, r), (zt1 - zt0, r * 0.9)], seg=24, closed=True))
    m.add("naomi-ring", "body", GREY, lib.torus((0, 0, zt0 + 0.16), (0, 0, 1), r + 0.004, 0.012, 24, 6))
    m.add("baffle", "body", GREY, lib.frustum((0, 0, zt1 - 0.005), (0, 0, p.ZT), r * 0.86, r * 0.82, 24, caps=False))
    m.add("aperture", "body", DARK, lib.disc((0, 0, zt1 + 0.014), (0, 0, 1), r * 0.86, 24))
    # six struts from the top panel to the ring, in pairs (a hexapod), gold end fittings
    struts, fits = [], []
    for k in range(3):
        a0 = math.radians(30 + 120 * k)
        for s in (-1, 1):
            foot = V(0.25 * math.cos(a0 + s * 0.42), 0.25 * math.sin(a0 + s * 0.42), zp)
            top = V((r + 0.01) * math.cos(a0 + s * 0.12), (r + 0.01) * math.sin(a0 + s * 0.12), zt0 + 0.16)
            struts.append(lib.rod(foot + V(0, 0, 0.02), top, 0.009, 6))
            fits.append(lib.box(foot + V(0, 0, 0.01), (0.04, 0.04, 0.02)))
    m.add("struts", "body", GREY, lib.merge(struts))
    m.add("fittings", "body", GOLD_D, lib.merge(fits))
    # telescope feet (three short blocks under it)
    feet = [lib.box((0.11 * math.cos(math.radians(90 + 120 * k)), 0.11 * math.sin(math.radians(90 + 120 * k)), zp + 0.035), (0.05, 0.05, 0.07)) for k in range(3)]
    m.add("feet", "body", GOLD_D, lib.merge(feet))
    # electronics box in silver foil at the -X,-Y corner
    m.add("elec-box", "foil", SILVER, lib.box((-0.2, -0.19, zp + 0.075), (0.17, 0.17, 0.15), crinkle=0.004, seed=21, div=0.06, faces="xXyYZ"))
    # star trackers: a bracket at the +X,-Y corner with two heads leaning out, white sun shades
    m.add("st-bracket", "body", GOLD_D, lib.box((0.22, -0.21, zp + 0.05), (0.1, 0.1, 0.1)))
    shades, eyes = [], []
    for d in (lib.unit(V(0.6, -0.25, 0.75)), lib.unit(V(0.15, -0.65, 0.75))):
        a = V(0.22, -0.21, zp + 0.1)
        shades.append(lib.frustum(a + d * 0.02, a + d * 0.13, 0.03, 0.045, 16, caps=False))
        eyes.append(lib.disc(a + d * 0.021, d, 0.029, 14))
    m.add("st-shades", "body", WHITE, lib.merge(shades))
    m.add("st-eyes", "body", DARK, lib.merge(eyes))
    # X-band cone and S-band cap on the top panel
    m.add("x-band", "body", WHITE, lib.frustum((0.22, 0.21, zp + 0.012), (0.22, 0.21, zp + 0.1), 0.04, 0.012, 14))
    m.add("x-band-base", "body", GREY, lib.frustum((0.22, 0.21, zp), (0.22, 0.21, zp + 0.012), 0.05, 0.05, 14))
    m.add("s-cap-high", "body", WHITE, lib.dome((-0.22, 0.22, zp), 0.035, axis=(0, 0, 1), nlat=3, nlon=14, height=0.02))


def wing(m, p):
    x0 = p.BX / 2
    z = p.WZ
    # the drive (one axis, along X) and the hinge yoke
    m.add("drive", "body", GREY, lib.frustum((x0 - 0.01, 0, z), (x0 + 0.035, 0, z), 0.045, 0.04, 16))
    xin = x0 + p.YOKE
    hub = V(x0 + 0.035, 0, z)
    yokes = [lib.rod(hub, V(xin, 0, z + s * p.PL * 0.38), 0.008, 6) for s in (-1, 1)]
    m.add("yoke", "body", GOLD_D, lib.merge(yokes))
    bushes = []
    for k in range(2):
        xc = xin + p.PW / 2 + k * (p.PW + p.GAP)
        c = V(xc, 0, z)
        for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), p.PL, p.PW, (p.CELLS[1], p.CELLS[0]), 0.006, FRAME, cell_col=CELL,
                                              thick=0.022, back_col=FRAME, border=0.016, flush=True):
            m.add("panel", role, col, mesh)
        if k == 0:
            xh = xin + p.PW + p.GAP / 2
            bushes += [lib.box(V(xh, 0, s * p.PL * 0.32 + z), (p.GAP + 0.02, 0.03, 0.045)) for s in (-1, 1)]
        # hold-down bushes on the back (-Y) of each panel
        for dx in (-0.3, 0.3):
            q = c + V(dx * p.PW, -0.011, 0)
            bushes.append(lib.frustum(q, q + V(0, -0.014, 0), 0.014, 0.011, 10))
    bushes.append(lib.box(V(xin + 0.004, 0, z), (0.02, 0.03, p.PL * 0.8)))
    m.add("bushes", "body", GOLD_D, lib.merge(bushes))


def build():
    m = Model("alsat-2")
    platform(m, P)
    payload(m, P)
    wing(m, P)
    return m
