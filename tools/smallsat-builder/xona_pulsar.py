"""Xona Pulsar, Aerospacelab-built (smallsat batch 6, 22 Dec 2026): PULSAR-0 (Pulsar IOV, NORAD 64541, GCAT 2025-135P, Transporter-14,
23 Jun 2025) and PULSAR-01..04 (NORAD 101111-101114, GCAT 2026-237A-D, Bandwagon-5, 20 Oct 2026), on the part library of
tools/stage-builder/lib.py. GCAT: owner XONA, maker ASPLB (Aerospacelab, Belgium), bus 'Pulsar', 149 kg, 'Box + panels'.
Xona's own words (Oct 2026 blog 'Pulsar's First Deployment'): the four 2026 craft 'are built on the Pulsar-0 satellite bus architecture
from Aerospacelab' (modified inside for the mission; no outward change is shown anywhere), so one model fits all five.
NOT for PTS-1 / PTS-2 (NORAD 101137, 101126; GCAT maker XONA, bus 'Pulsar T'): Xona's in-house Burlingame craft are a different machine
(a ribbed drum on a flat deck, a cross of fold-out panels, 9.42 m span) and need their own model.

WHAT MAKES IT PULSAR (Aerospacelab VSP-class), written down before building, read off Aerospacelab's two Pulsar renders:
  1. a near-cube body, gold foil on its lower three quarters, a silver ribbed radiator band round its top, silver corner rails;
  2. on the Earth face a big white round radome (Xona's own isoflux L-band broadcast antenna) almost as wide as the body;
  3. two long wings straight out of opposite faces, each a dark aubergine yoke panel (no cells, a white ring at its middle, dot rows of
     hinge bolts at its ends) and then two wide cell panels in a row, copper-edged, with four red hold-down points and a white centre
     ring each, and a white hinge bracket across the gap between them;
  4. on the zenith deck a dark toothed ring (the separation ring) and small silver blocks at the deck corners;
  5. on the sunward face a white round sensor head, and gold-wrapped cylinders at the two lower corners.
References, looked at only (nothing traced, nothing shipped):
  - Aerospacelab render of Pulsar satellites over the Earth at night (Via Satellite, 13 Jan 2026, 'Xona Space Systems Orders 8 Pulsar
    Satellites from Aerospacelab', caption 'Rendering of satellites built by Aerospacelab. Photo: Aerospacelab'):
    https://www.satellitetoday.com/wp-content/uploads/2026/01/Aerospacelab.png  (all features above, proportions);
  - the same render family over Europe, Aviation Week, Aug 2026, 'Satellite Reveals Scale Of GPS Signal Jamming' (on Pulsar-0's
    jamming map), credit Aerospacelab: https://aviationweek.com/sites/default/files/2026-08/space_pulsar.png (wing layout check);
  - Xona 'Road to Pulsar-0' (10 Jun 2025), photo of Pulsar-0's open structure in integration (credit Aerospacelab): honeycomb panels, a
    big round cut-out in one deck (where the radome sits): https://www.xonaspace.com/news/road-to-pulsar0 ;
  - Aerospacelab 'Versatile Satellite Platform family' data sheet (VSP-50/150/300 renders: gold-foil box, wings of square panels; VSP-150
    bus dry mass 100 kg, payload up to 50 kg): https://aerospacelab.com/documents/content/CK0rb377R5ezA_jhtgMAFAo9a10 ;
  - Xona 'Pulsar's First Deployment' (9 Oct 2026): four on the Pulsar-0 Aerospacelab bus, two in-house:
    https://www.xonaspace.com/news/pulsars-first-deployment ; GCAT satcat (planet4589.org) for mass, maker and the 0.8 m body.
Sizes: the 0.8 m body class and 149 kg are GCAT's; every other length is OURS, scaled off the render from the body width: body
0.72 x 0.70 x 0.74 m, yoke 0.66 x 0.50 m, cell panels 0.86 x 0.68 m, so a 5.7 m span (no published span for this craft; GCAT's 1.8 m is a
stowed figure). Four panels of 0.58 m2 (2.3 m2) fit a high-power 150 kg craft.
WHAT IS OURS: all lengths but the body class (above); the cell count (12 x 14 per panel, as the render's grid reads); the radome's height;
which body face carries the sensor head (the render's sunward face, +Y here); the zenith-corner blocks' size; the panel backs (drawn in
the yoke's aubergine, unseen in the renders); the -Y face (a plain foil face with a small patch, unseen). Cells are drawn dark blue,
their flight colour (the renders light them silver-lilac).
Metres, the app's axes: Earth face (radome) +Z, wings out of +/-X, cells +Y.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "xona-pulsar"

GOLD = "#C99A3E"        # Kapton foil, crinkled
GOLD_D = "#B07F2A"      # foil-wrapped corner cylinders
SILVER = "#B9BEC4"      # radiator band, deck, rails
WHITE = "#E8EAEA"       # radome, rings, sensor, hinge brackets
DARK = "#26282D"        # separation ring, sensor eye
AUB = "#3A2B31"         # yoke panels and panel backs (dark aubergine)
COPPER = "#B86A35"      # panel edges
CELL = "#1F2E5C"        # cells
GAP = "#3A3F4A"         # cell gaps and border
RED = "#9E2F2A"         # hold-down points


class P:
    BX, BY, BZ = 0.72, 0.70, 0.74      # body: between wing faces, sunward, toward the Earth
    BAND = 0.22                        # the silver radiator band at the zenith end
    YL, YH = 0.66, 0.50                # yoke panel: along X, along Z
    PW, PL = 0.86, 0.68                # one cell panel: along X, along Z
    ROOT, GAP = 0.04, 0.04             # body face to yoke; between panels
    T = 0.025                          # panel thickness
    CELLS = (6, 8)                     # along Z, along X
    ZW = -0.04                         # wing centre height (a little toward the zenith, as the render)
    RAD_R, RAD_H = 0.30, 0.10          # radome


def body(m, p):
    bx, by, bz = p.BX, p.BY, p.BZ
    zt = -bz / 2                        # zenith face
    zb = zt + p.BAND                    # band / foil boundary
    lf = bz - p.BAND
    m.add("band", "body", SILVER, lib.box((0, 0, zt + p.BAND / 2), (bx, by, p.BAND), faces="xXyYz"))
    for faces, seed in (("xX", 3), ("yY", 7), ("Z", 11)):
        m.add("foil", "foil", GOLD, lib.box((0, 0, zb + lf / 2), (bx - 0.002, by - 0.002, lf), crinkle=0.005, seed=seed, div=0.12, faces=faces))
    # radiator ribs: horizontal bars standing 6 mm proud of the band's four side faces
    ribs = []
    for k in range(3):
        z = zt + p.BAND * (0.25 + 0.25 * k)
        ribs += [lib.box((0, s * (by / 2 + 0.003), z), (bx - 0.06, 0.006, 0.012)) for s in (-1, 1)]
        ribs += [lib.box((s * (bx / 2 + 0.003), 0, z), (0.006, by - 0.06, 0.012)) for s in (-1, 1)]
    m.add("ribs", "body", WHITE, lib.merge(ribs))
    # vertical corner rails, 7 mm proud of both faces
    rails = [lib.box((sx * bx / 2, sy * by / 2, 0), (0.014, 0.014, bz + 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", SILVER, lib.merge(rails))


def zenith(m, p):
    """The zenith deck (-Z): a dark separation ring with bolt teeth, a small gold item at its middle, silver blocks at the corners."""
    z = -p.BZ / 2
    n = V(0, 0, -1)
    m.add("sep-ring", "body", DARK, lib.frustum((0, 0, z), (0, 0, z - 0.022), 0.22, 0.22, 32, caps=False))
    m.add("sep-ring-top", "body", DARK, lib.disc((0, 0, z - 0.022), n, 0.22, 32, r_in=0.19))
    teeth = []
    for k in range(16):
        a = 2 * math.pi * k / 16
        teeth.append(lib.box((0.232 * math.cos(a), 0.232 * math.sin(a), z - 0.014), (0.022, 0.022, 0.02),
                             R=lib.rot((0, 0, 1), math.degrees(a))))
    m.add("ring-teeth", "body", SILVER, lib.merge(teeth))
    m.add("ring-floor", "body", AUB, lib.disc((0, 0, z - 0.004), n, 0.19, 28))
    m.add("ring-item", "body", GOLD_D, lib.frustum((0.03, 0.04, z - 0.004), (0.03, 0.04, z - 0.05), 0.04, 0.035, 12))
    blocks = [lib.box((sx * (p.BX / 2 - 0.06), sy * (p.BY / 2 - 0.06), z - 0.029), (0.07, 0.07, 0.05)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("deck-blocks", "body", WHITE, lib.merge(blocks))


def faces(m, p):
    """The sunward face (+Y): the white sensor head; the two gold cylinders at the lower corners. The -Y face: a small white patch."""
    y = p.BY / 2
    zc = -p.BZ / 2 + p.BAND + 0.18
    m.add("sensor", "body", WHITE, lib.frustum((0, y, zc), (0, y + 0.07, zc), 0.06, 0.06, 18, caps=False))
    m.add("sensor-cap", "body", WHITE, lib.dome((0, y + 0.07, zc), 0.06, axis=(0, 1, 0), nlat=3, nlon=18, height=0.025))
    m.add("sensor-base", "body", SILVER, lib.box((0, y + 0.012, zc), (0.16, 0.016, 0.16)))
    cyl = []
    for s in (-1, 1):
        c = V(s * (p.BX / 2 - 0.07), y + 0.045, p.BZ / 2 - 0.1)
        cyl.append(lib.frustum(c + V(0, 0, -0.09), c + V(0, 0, 0.11), 0.035, 0.035, 12))
        cyl.append(lib.box(c + V(0, -0.024, -0.02), (0.05, 0.03, 0.05)))   # its foot, 5 mm off the foil
    m.add("corner-cyl", "body", GOLD_D, lib.merge(cyl))
    m.add("aft-patch", "body", WHITE, lib.box((0, -y - 0.010, 0.05), (0.14, 0.012, 0.14)))


def radome(m, p):
    """The isoflux broadcast antenna on the Earth face (+Z): a short white skirt and a shallow white dome."""
    z = p.BZ / 2
    m.add("radome-collar", "body", SILVER, lib.frustum((0, 0, z), (0, 0, z + 0.02), p.RAD_R * 0.9, p.RAD_R * 0.9, 32, caps=False))
    m.add("radome", "body", WHITE, lib.frustum((0, 0, z + 0.02), (0, 0, z + 0.05), p.RAD_R, p.RAD_R, 32, caps=False))
    m.add("radome-dome", "body", WHITE, lib.dome((0, 0, z + 0.05), p.RAD_R, axis=(0, 0, 1), nlat=4, nlon=28, height=p.RAD_H - 0.05))
    m.add("radome-under", "body", SILVER, lib.disc((0, 0, z + 0.02), (0, 0, -1), p.RAD_R, 32, r_in=p.RAD_R * 0.9))


def panel_box(m, c, w, h, t, front_col, front=True):
    """A panel slab in the X-Z plane: copper edges, aubergine back (-Y) and, with front, an aubergine front (+Y)."""
    m.add("panel-edge", "body", COPPER, lib.box(c, (w, t, h), faces="xXzZ"))
    m.add("panel-back", "body", AUB, lib.box(c, (w, t, h), faces="y" + ("Y" if front else "")))


def ring_mark(c, r=0.03):
    """A flat white ring (annulus) facing +Y; callers float it 4 mm or more off its face."""
    return lib.disc(c, (0, 1, 0), r, 14, r_in=r * 0.55)


def wings(m, p):
    zw, t = p.ZW, p.T
    rings, reds, hinges, dots, roots = [], [], [], [], []
    for s in (-1, 1):
        x0 = s * (p.BX / 2 + p.ROOT)
        # root hinge brackets from the body face to the yoke
        for dz in (-0.16, 0.16):
            roots.append(lib.box((s * (p.BX / 2 + p.ROOT / 2 + 0.004), 0, zw + dz), (p.ROOT + 0.014, 0.05, 0.05)))
        # the yoke panel
        yc = V(x0 + s * p.YL / 2, 0, zw)
        panel_box(m, yc, p.YL, p.YH, t, AUB)
        rings.append(ring_mark(yc + V(0, t / 2 + 0.005, 0), 0.028))
        for e in (-1, 1):            # dot rows of hinge bolts near each end of the yoke
            xe = yc[0] + e * (p.YL / 2 - 0.05)
            for i in range(2):
                for j in range(3):
                    dots.append(lib.box((xe + (i - 0.5) * 0.022, t / 2 + 0.008, zw + (j - 1) * 0.022), (0.012, 0.008, 0.012), faces="xXYzZ"))
        # two cell panels
        for k in range(2):
            xc = x0 + s * (p.YL + p.GAP + p.PW / 2 + k * (p.PW + p.GAP))
            c = V(xc, 0, zw)
            m.add("panel-edge", "body", COPPER, lib.box(c, (p.PW, t, p.PL), faces="xXzZ"))
            m.add("panel-back", "body", AUB, lib.box(c, (p.PW, t, p.PL), faces="y"))
            cells, gaps = lib.tiled_face(c + V(0, t / 2, 0), (0, 0, 1), (1, 0, 0), p.PL, p.PW, p.CELLS, 0.006, 0.02)
            m.add("cells", "solar-panel", CELL, cells)
            m.add("cell-gaps", "body", GAP, gaps)
            rings.append(ring_mark(c + V(0, t / 2 + 0.005, 0), 0.026))
            for dx, dz in ((-0.3, -0.27), (0.3, -0.27), (-0.3, 0.27), (0.3, 0.27)):
                reds.append(lib.box(c + V(dx * p.PW, t / 2 + 0.009, dz * p.PL), (0.04, 0.01, 0.03), faces="xXYzZ"))
        # hinge brackets: yoke to panel 1 (silver blocks), panel 1 to panel 2 (the white bracket of the render)
        xg1 = x0 + s * (p.YL + p.GAP / 2)
        for dz in (-0.18, 0.18):
            roots.append(lib.box((xg1, 0, zw + dz), (p.GAP + 0.03, t + 0.01, 0.04)))
        xg2 = x0 + s * (p.YL + p.GAP + p.PW + p.GAP / 2)
        hinges.append(lib.box((xg2, 0, zw), (p.GAP + 0.06, t + 0.03, 0.05)))
        hinges.append(lib.box((xg2, 0, zw + 0.27 * p.PL), (p.GAP + 0.03, t + 0.014, 0.035)))
        hinges.append(lib.box((xg2, 0, zw - 0.27 * p.PL), (p.GAP + 0.03, t + 0.014, 0.035)))
    m.add("rings", "body", WHITE, lib.merge(rings + hinges + dots))
    m.add("hold-downs", "body", RED, lib.merge(reds))
    m.add("hinges", "body", SILVER, lib.merge(roots))


def build():
    m = Model("xona-pulsar")
    body(m, P)
    zenith(m, P)
    faces(m, P)
    radome(m, P)
    wings(m, P)
    return m
