"""CASSIOPE (CAScade, Smallsat and IOnospheric Polar Explorer; Canadian Space Agency, prime MDA, Bristol Aerospace structure; smallsat batch,
22 Dec 2026): the 481 kg hexagonal MAC-200 craft launched 29 Sep 2013 on the first Falcon 9 v1.1, carrying MDA's Cascade Ka-band store-and-forward
payload and the University of Calgary's e-POP (enhanced Polar Outflow Probe) science payload; since 2018 flown by ESA as Swarm-E (Swarm-Echo).
On the part library of tools/stage-builder/lib.py.

WHAT MAKES IT CASSIOPE (written down before building, read off the CSA render and the two e-POP instrument-layout drawings):
  1. a squat HEXAGONAL prism, 1.8 m across the corners and about 1.2 m high, standing on a wider dark hexagonal base plate;
  2. the zenith face one big blue cell array, and a cell panel high on each of the four oblique side faces, the lower half gold foil
     (five panels: top + four sides); the ram (+X) and wake faces are instrument faces in gold foil;
  3. on the middle of the ram face the RRI pre-amplifier box with four deployer drums, and from it four 3 m monopoles in a big "X";
  4. two short horizontal booms out of the two side corners (+Y: the SEI head; -Y: a longer boom with a round head) just above the base plate,
     and the two star trackers' angled baffles low on the faces beside the ram face;
  5. under the base plate four separation-system feet, a crossed-dipole mast (CER) with three tiers of cross-bars, the 0.93 m magnetometer
     boom (MGF, two sensors 32 cm apart) hanging straight down, and the Cascade Ka-band unit.
References, looked at only (nothing traced, nothing shipped):
  - CSA image 4463, '3D digital model of CASSIOPE' (Canadian Space Agency, 23 Nov 2007; asc-csa.gc.ca/eng/multimedia/search/image/4463; CSA terms:
    reproduction allowed with credit, per asc-csa.gc.ca/eng/terms.asp): the hexagon, blue top and side cells, gold foil faces, the long monopoles,
    the orange-tipped boom.
  - Figures 1 and 2 of Miles, D. M. et al., 'In situ calibration of the Swarm-Echo magnetometers', Geosci. Instrum. Method. Data Syst. 11, 323-333,
    2022 (gi.copernicus.org/articles/11/323/2022/, CC BY 4.0): the instrument layout drawing (3D, with RAM/NADIR axes and the MGF boom) and the
    ram-face elevation drawing (star trackers A and B at 25 degrees, base plate, feet, CER mast, MGF boom, the two side booms). Proportions here
    are measured off that elevation drawing, scaled by the 1.8 m width.
  - CSA's Cascade illustration (asc-csa.gc.ca/images/satellites/cassiope-cascade-eng.jpg): only the colour scheme.
Sizes: 'hexagonal, 180 cm across x 125 cm high', 500 kg, 'solar array of five solar panels', 2 magnetometers, 2 star sensors: e-POP fact sheet,
epop.phys.ucalgary.ca/quickfacts (read 22 Dec 2026); '180 cm long and 125 cm high': CSA, asc-csa.gc.ca/eng/satellites/cassiope.asp (read
22 Dec 2026); the RRI's four 3 m monopoles on the ram face, the MGF's 92.9 cm boom (sensors 32 cm apart) and the SEI's 43 cm boom: James et al.,
'The e-POP Radio Receiver Instrument on CASSIOPE', Space Sci. Rev. 189 (2015), and Miles et al. 2022 (abstract and section 2, read 22 Dec 2026);
481 kg, MAC-200, span 2.0 m: GCAT (J. McDowell, planet4589.org, S39265, read 22 Dec 2026).
WHAT IS OURS: which flat faces carry the cell panels (the drawing shows the two beside the ram face; we give the two beside the wake face the same),
the cell counts, the feet's places on the base plate, the size of every instrument box, the -Y boom's head (the drawing does not name it), the
GPS (GAP) antennas as four small white domes on the zenith corners, the monopoles' thickness, and the foil's wrinkles. The drawings' false CAD
colours (green, yellow, cyan) are drawn in the render's flight colours: gold foil, blue cells, silver booms.
Metres, the app's axes = the spacecraft frame of the e-POP papers: nadir (Earth) +Z, ram +X, +Y toward the SEI boom. There are no wings.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "cassiope"

GOLD = "#C99A3E"        # Kapton foil, crinkled
CELL = "#22377A"        # the blue cells (CSA render)
FRAME = "#3A3F48"       # panel borders, top rim
BASE = "#4B4F57"        # the dark base plate
GREY = "#A9AEB4"        # feet, brackets, boom tubes
SILVER = "#C9CDD2"      # monopoles, CER rods
ORANGE = "#D0772C"      # RRI housing, SEI head
DARK = "#1E2127"        # star tracker baffles, carbon boom
WHITE = "#E4E6E8"       # GPS domes, small boxes
BLUE = "#3E6DB0"        # the Cascade Ka-band unit

R = 0.90                # circumradius: corners at +/-Y, 1.8 m across
APO = R * math.cos(math.pi / 6)   # 0.779: centre to the flat faces (ram face normal +X)
ZT, ZB = -0.62, 0.50    # zenith face, top of the base plate
RIM = 0.09              # the dark rim band round the top
CELL_H = 0.52           # height of the side cell panels
PLATE = 0.04
FEET = ((0.62, 0.37), (-0.62, -0.37), (0.20, -0.72), (-0.20, 0.72))


def hexpts(r, z):
    return [V(r * math.cos(math.radians(90 + 60 * k)), r * math.sin(math.radians(90 + 60 * k)), z) for k in range(6)]


def face_frame(k):
    """Side face k: outward normal at 60k degrees from +X (k=0 is the ram face)."""
    a = math.radians(60 * k)
    n = V(math.cos(a), math.sin(a), 0)
    t = V(-math.sin(a), math.cos(a), 0)
    return n, t


def body(m):
    H = ZB - ZT
    cells, gaps, foil, rim = [], [], [], []
    for k in range(6):
        n, t = face_frame(k)
        c0 = n * APO
        # the rim band at the top of every face
        rim.append(lib.grid(c0 + V(0, 0, ZT + RIM / 2), t, V(0, 0, 1), R, RIM))
        if k in (0, 3):
            # ram / wake: one foil face below the rim
            hf = H - RIM
            foil.append(lib.grid(c0 + V(0, 0, ZT + RIM + hf / 2), t, V(0, 0, 1), R, hf, 7, 8, crinkle=0.006, seed=k))
        else:
            zc = ZT + RIM + CELL_H / 2
            cm, gm = lib.tiled_face(c0 + V(0, 0, zc), t, V(0, 0, 1), R, CELL_H, (9, 5), 0.006, border=0.03)
            cells.append(cm); gaps.append(gm)
            hf = H - RIM - CELL_H
            foil.append(lib.grid(c0 + V(0, 0, ZT + RIM + CELL_H + hf / 2), t, V(0, 0, 1), R, hf, 7, 4, crinkle=0.006, seed=10 + k))
    # zenith face (-Z): a central rectangle tiled with cells, and the two end triangles toward the +/-Y corners in cell colour
    cm, gm = lib.tiled_face(V(0, 0, ZT), V(0, 1, 0), V(1, 0, 0), R, 2 * APO, (6, 10), 0.008, border=0.03)
    cells.append(cm); gaps.append(gm)
    top = hexpts(R, ZT)
    tri = []
    for s in (1, -1):
        corner = V(0, s * R, ZT)
        a, b = V(APO, s * R / 2, ZT), V(-APO, s * R / 2, ZT)
        P = np.array([corner, a, b])
        # facing -Z (outward from the zenith face)
        nrm = np.cross(P[1] - P[0], P[2] - P[0])
        tri.append((P, np.array([[0, 1, 2] if nrm[2] < 0 else [0, 2, 1]])))
    m.add("cells", "solar-panel", CELL, lib.merge(cells + tri))
    m.add("cell-gaps", "body", FRAME, lib.merge(gaps + rim))
    m.add("foil", "foil", GOLD, lib.merge(foil))
    # base plate: a hexagon a little wider than the body, as a thin prism
    m.add("base-plate", "body", BASE, lib.prism(V(0, 0, ZB), V(0, 0, 1), 6, 2 * APO + 0.06, PLATE, start=V(1, 0, 0)))
    # corner posts (the frame shows at the corners in the drawing)
    posts = [lib.box(p + V(0, 0, (ZB - ZT) / 2), (0.03, 0.03, ZB - ZT + 0.01),
                     np.column_stack([lib.unit(V(p[0], p[1], 0)), np.cross(V(0, 0, 1), lib.unit(V(p[0], p[1], 0))), V(0, 0, 1)])) for p in hexpts(R + 0.006, ZT)]
    m.add("posts", "body", GREY, lib.merge(posts))


def ram_face(m):
    """The RRI pre-amplifier housing in the middle of the ram face, its four deployer drums and the four 3 m monopoles in an X (in the Y-Z
    plane); a few instrument boxes (IRM, NMS) lower on the face."""
    x0 = APO
    zc = 0.06
    m.add("rri-box", "body", ORANGE, lib.box(V(x0 + 0.04, 0, zc), (0.08, 0.17, 0.17)))
    drums, poles = [], []
    for sy in (-1, 1):
        for sz in (-1, 1):
            d = lib.unit(V(0, sy, sz))
            p = V(x0 + 0.05, 0, zc) + d * 0.12
            drums.append(lib.frustum(p - d * 0.04, p + d * 0.04, 0.035, 0.035, 12))
            poles.append(lib.rod(p + d * 0.04, p + d * 3.0, 0.009, 6))
    m.add("rri-drums", "body", BLUE, lib.merge(drums))
    m.add("monopoles", "body", SILVER, lib.merge(poles))
    boxes = [lib.box(V(x0 + 0.05, 0.27, 0.30), (0.10, 0.16, 0.12)), lib.box(V(x0 + 0.04, -0.25, 0.34), (0.08, 0.12, 0.14)),
             lib.box(V(x0 + 0.03, 0.0, -0.34), (0.06, 0.10, 0.10))]
    m.add("ram-boxes", "body", GREY, lib.merge(boxes))
    m.add("ram-aperture", "body", DARK, lib.frustum(V(x0 + 0.07, 0.27, 0.30), V(x0 + 0.13, 0.27, 0.30), 0.04, 0.045, 14))
    # the wake face: an imager tube (as in the CSA render) and a radiator box
    m.add("wake-tube", "body", GREY, lib.frustum(V(-APO, -0.15, 0.10), V(-APO - 0.16, -0.15, 0.10), 0.08, 0.08, 18, caps=False))
    m.add("wake-eye", "body", DARK, lib.disc(V(-APO - 0.13, -0.15, 0.10), V(-1, 0, 0), 0.08, 18))  # recessed in the open tube
    m.add("wake-box", "body", WHITE, lib.box(V(-APO - 0.03, 0.22, 0.28), (0.06, 0.18, 0.16)))


def star_trackers(m):
    """Two star trackers low on the faces beside the ram face, their baffles pointing up and out at 25 degrees."""
    bodies, shades = [], []
    for k, side in ((1, 1), (5, -1)):
        n, t = face_frame(k)
        base = n * (APO + 0.05) + t * (side * 0.30) + V(0, 0, 0.28)
        bodies.append(lib.box(base, (0.10, 0.10, 0.12), np.column_stack([n, t, V(0, 0, 1)])))
        d = lib.unit(n * math.cos(math.radians(25)) + V(0, 0, -math.sin(math.radians(25))))
        shades.append(lib.frustum(base + n * 0.05, base + n * 0.057 + d * 0.15, 0.04, 0.055, 14, caps=False))
        shades.append(lib.disc(base + n * 0.057, d, 0.04, 14))  # 7 mm proud of the box (1 mm fought it)
    m.add("st-body", "body", GREY, lib.merge(bodies))
    m.add("st-shade", "body", DARK, lib.merge(shades))


def side_booms(m):
    """Out of the two side corners just above the base plate: +Y the SEI boom (43 cm, orange head), -Y a longer boom with a round grey head."""
    z = ZB - 0.05
    m.add("boom-tubes", "body", GREY, lib.merge([lib.rod(V(0, R, z), V(0, R + 0.50, z), 0.018, 8),
                                                   lib.rod(V(0, -R, z), V(0, -R - 0.70, z), 0.022, 8)]))
    m.add("sei-head", "body", ORANGE, lib.frustum(V(0, R + 0.50, z), V(0, R + 0.60, z), 0.04, 0.04, 14))
    m.add("boom-head", "body", WHITE, lib.frustum(V(0, -R - 0.70, z), V(0, -R - 0.84, z), 0.055, 0.05, 16, caps=False))
    m.add("boom-head-back", "body", WHITE, lib.disc(V(0, -R - 0.70, z), V(0, 1, 0), 0.055, 16))
    m.add("boom-head-eye", "body", DARK, lib.disc(V(0, -R - 0.82, z), V(0, -1, 0), 0.052, 16))  # recessed in the open head


def nadir(m):
    z0 = ZB + PLATE
    feet, rings = [], []
    for x, y in FEET:
        feet.append(lib.frustum(V(x, y, z0), V(x, y, z0 + 0.16), 0.045, 0.045, 12))
        rings.append(lib.frustum(V(x, y, z0 + 0.12), V(x, y, z0 + 0.15), 0.075, 0.075, 16))
    m.add("feet", "body", GREY, lib.merge(feet))
    m.add("feet-rings", "body", BASE, lib.merge(rings))
    # CER: a mast with three tiers of crossed dipoles
    cx, cy = 0.0, 0.39
    rods = [lib.rod(V(cx, cy, z0), V(cx, cy, z0 + 0.68), 0.014, 8)]
    for zz, w in ((0.27, 0.25), (0.45, 0.32), (0.66, 0.83)):
        rods.append(lib.rod(V(cx - w / 2, cy, z0 + zz), V(cx + w / 2, cy, z0 + zz), 0.006, 6))
        rods.append(lib.rod(V(cx, cy - w / 2, z0 + zz + 0.012), V(cx, cy + w / 2, z0 + zz + 0.012), 0.006, 6))
    m.add("cer", "body", SILVER, lib.merge(rods))
    # MGF: a carbon boom straight down (drawn grey: black vanished against space), two sensor boxes 32 cm apart at its end
    bx, by = 0.25, -0.43
    m.add("mgf-boom", "body", GREY, lib.rod(V(bx, by, z0), V(bx, by, z0 + 0.93), 0.018, 8))
    m.add("mgf-sensors", "body", WHITE, lib.merge([lib.box(V(bx, by, z0 + zz), (0.05, 0.05, 0.05)) for zz in (0.61, 0.91)]))
    # Cascade Ka-band unit, a grey horn and boxes on the nadir face
    m.add("cascade", "body", BLUE, lib.box(V(0.05, 0.03, z0 + 0.09), (0.22, 0.22, 0.18)))
    m.add("nadir-gear", "body", GREY, lib.merge([lib.frustum(V(-0.15, -0.52, z0), V(-0.15, -0.52, z0 + 0.14), 0.03, 0.08, 14, caps=False),
                                                 lib.box(V(-0.35, 0.05, z0 + 0.05), (0.14, 0.12, 0.10)),
                                                 lib.box(V(0.40, 0.25, z0 + 0.04), (0.12, 0.16, 0.08))]))


def zenith(m):
    """GPS (GAP) antennas: small white domes standing on the corner triangles of the zenith face, and two lifting brackets on the rim."""
    domes = []
    for s in (1, -1):
        for dx in (-0.10, 0.10):
            domes.append(lib.dome(V(dx, s * (R - 0.22), ZT), 0.04, axis=(0, 0, -1), nlat=3, nlon=12, height=0.025))
    m.add("gps", "body", WHITE, lib.merge(domes))
    m.add("brackets", "body", GREY, lib.merge([lib.box(V(0, s * 0.30, ZT - 0.03), (0.05, 0.04, 0.06)) for s in (-1, 1)]))


def build():
    m = Model("cassiope")
    body(m)
    ram_face(m)
    star_trackers(m)
    side_booms(m)
    nadir(m)
    zenith(m)
    return m
