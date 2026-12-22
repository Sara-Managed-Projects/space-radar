"""Globalstar first generation (Space Systems/Loral with Alenia, the LS-400 bus): the 52 craft of 1998 to 2000 and the eight spares of
2007 (M066, M069 and M072 among them), the same design.

Metres, the app's axes: +Z the Earth deck (the arrays), +X the wing axis, +Y the side the cells face. The origin is the body's centre.

PUBLISHED: Starsem's 'Globalstar launch kit' (May 2007, starsem.com/news/images/Globalstar_launch_kit.pdf): 'a trapezoidal main body,
two solar arrays, and a boom-mounted magnetometer', about 450 kg, the body of aluminium honeycomb, trapezoidal so that several fit
under one fairing, five hydrazine thrusters, sun and Earth sensors, 1,100 W from two sun-tracking arrays, the antennas 'mounted on the
Earth deck, which is the larger of the two rectangular faces', C-band antennas for the gateways and L- and S-band phased arrays for
the users. Gunter's Space Page (globalstar.htm): LS-400 bus, 450 kg wet, the payload antennas phased arrays on the body. McDowell's
GCAT (CC BY 4.0): body 1.5 and 0.6 m, span 12 m, 'Box + 2 Pan'.
READ OFF PICTURES, LOOKED AT ONLY: the launch kit's clean-room photograph (a 2007 spare in Starsem's PPF, seen end-on): the body a
trapezoid in section, the wide face up, all in gold-orange blanket with a few small white squares on the end face, the folded wings
lying flat against the two sloping sides; its photograph of the spares on the dispenser: a white hexagonal array on the wide face,
the wings' frames folded over it; Starsem's and Gunter's maker painting (the same picture): a white and orange body, a long thin boom
off one top corner with a small red head, each wing on a big white frame that narrows to the body (a 'D' of flat bars) and four
dark panels; the first-generation painting in Ilcev's article (Microwave Journal, Oct 2022, fig. 4a): on the Earth deck two
hexagonal arrays side by side across the wings, one white with small round horns at its corners, one black in a white surround,
gold edges round the deck, white trapezoid frames, four panels a wing.
OURS (not published): which GCAT number is which (1.5 m taken as the Earth deck across the wings, 0.6 m as the anti-Earth face's
width: the clean-room photograph's section fits it), the body's depth (0.85 m) and length along the wings (1.4 m), the arrays' size
(0.72 m corner to corner) and element counts (61 L-band, 91 S-band, the usual figures for these arrays, not checked against a
primary source), the horns, sensors, thrusters' places, the radiators, the boom's length (2.2 m) and angle, the frames, the panels
(1.1 x 0.95 m, set so the span is 12 m and a panel fits the sloping side folded).
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "globalstar-1"
flib.FLUSH_TRACKER = True  # the no-coplanar rule: flush star-tracker lenses
LX = 1.4                  # along the wing axis
WT, WB, H = 1.5, 0.6, 0.85  # the Earth deck's width (Y), the anti-Earth face's width, the depth (Z)
ZT, ZB = H / 2, -H / 2
WHITE = "#E6E8E6"
DARK = "#24272D"
GREY = "#8F97A3"
SILVER = "#C3C9D0"
CELL = "#1F3570"
RED = "#B0402E"


def section(y, z):
    return V(0, y, z)


def hex_points(c, r, u=(1, 0, 0), v=(0, 1, 0)):
    c, u, v = V(c), V(u), V(v)
    return [c + r * (math.cos(math.radians(60 * k)) * u + math.sin(math.radians(60 * k)) * v) for k in range(6)]


def hex_lattice(rings):
    """Centres of a hexagonal lattice of `rings` rings (1 + 3 r (r + 1) points), unit spacing, in (a, b) coordinates."""
    pts = []
    for q in range(-rings, rings + 1):
        for r in range(max(-rings, -q - rings), min(rings, -q + rings) + 1):
            pts.append((q + r / 2.0, r * math.sqrt(3) / 2))
    return pts


def build():
    m = Model(FILE_ID)
    hx = LX / 2
    # --- the body: a trapezoidal prism along X (the wide face the Earth deck), a dark core, gold blanket on the end faces and the
    # sloping sides, white radiator panels on the sloping sides (the painting's white sides), the Earth deck white with gold edges
    sec = [(-WT / 2, ZT), (WT / 2, ZT), (WB / 2, ZB), (-WB / 2, ZB)]
    m.add("structure", "body", DARK, plate([V(0, y * 0.99, z * 0.99) for y, z in sec], LX - 0.02, (1, 0, 0)))
    # the two trapezoid end faces: gold blanket in three strips with tape between, small white squares (read off the PPF photograph)
    for sx in (-1, 1):
        x = sx * (hx + 0.008)
        for k in range(3):
            z0, z1 = ZT - H * k / 3, ZT - H * (k + 1) / 3
            w0 = WB + (WT - WB) * (z0 - ZB) / H
            w1 = WB + (WT - WB) * (z1 - ZB) / H
            q = quad(V(x, -w0 / 2, z0), V(x, w0 / 2, z0), V(x, w1 / 2, z1), V(x, -w1 / 2, z1), 6, 2, crinkle=0.012, seed=10 + k + 5 * (sx > 0), outward=(sx, 0, 0))
            m.add("blanket", "foil", FOIL_GOLD[k], q)
            if k:
                m.add("blanket-tape", "body", TAPE, box((x + sx * 0.003, 0, z0), (0.004, w0, 0.025)))
        for py, pz in ((-0.55, 0.3), (0.55, 0.3), (-0.35, -0.05), (0.35, -0.05), (0.0, 0.3)):
            m.add("end-patch", "body", WHITE, box((x + sx * 0.008, py, pz), (0.006, 0.08, 0.08)))
    # the sloping sides (+-Y): gold blanket, a white radiator panel let into each, its edges taped
    for sy in (-1, 1):
        a, b = V(0, sy * WT / 2, ZT), V(0, sy * WB / 2, ZB)
        n = unit(V(0, sy * H, -(WT - WB) / 2))   # outward normal of the sloping face (it leans: the top is wider)
        o = n * 0.01
        q = quad(a + o + V(-hx, 0, 0), a + o + V(hx, 0, 0), b + o + V(hx, 0, 0), b + o + V(-hx, 0, 0), 7, 4, crinkle=0.012, seed=20 + sy, outward=n)
        m.add("blanket", "foil", FOIL_GOLD[1], q)
        s = unit(b - a)
        L = np.linalg.norm(b - a)
        c = (a + b) / 2 + n * 0.04   # clear of the crinkled blanket under it (the no-coplanar rule)
        R = np.column_stack([V(1, 0, 0), s, n])
        m.add("radiator", "body", WHITE, box(c, (LX - 0.3, L - 0.24, 0.012), R, faces="xXyYZ"))  # no face toward the blanket under it
        m.add("radiator-seam", "body", GREY, merge([box(c + V(1, 0, 0) * xx + n * 0.009, (0.012, L - 0.24, 0.004), R) for xx in (-0.37, 0.0, 0.37)]))
        # the stowed wing's hold-down cups along the side's edges
        lugs(m, "holddown", [a + s * 0.07 + V(xx, 0, 0) + o for xx in (-0.55, 0.55)] + [b - s * 0.07 + V(xx, 0, 0) + o for xx in (-0.55, 0.55)], n, size=(0.06, 0.05, 0.04), colour=GREY)
    # the anti-Earth face: gold blanket, the five thrusters (four at the corners, one in the middle), four separation lugs
    blanket(m, "blanket", (0, 0, ZB - 0.01), (0, 1, 0), (1, 0, 0), WB, LX, FOIL_GOLD, seed=30, cut=0.2, crinkle=0.01, panels=(1, 2))
    for p in ((-0.5, -0.17), (0.5, -0.17), (-0.5, 0.17), (0.5, 0.17), (0.0, 0.0)):
        b0 = V(p[0], p[1], ZB - 0.015)
        m.add("thruster-mount", "body", SILVER, frustum(b0, b0 + V(0, 0, -0.03), 0.035, 0.03, 10))
        o_, i_ = lib.nozzle(b0 + V(0, 0, -0.03), (0, 0, -1), 0.07, 0.012, 0.028, 10)
        m.add("thruster", "body", GREY, o_)
        m.add("thruster-in", "body", DARK, i_)
    lugs(m, "sep-lug", [V(x, y, ZB - 0.015) for x in (-0.3, 0.3) for y in (-0.22, 0.22)], (0, 0, -1), size=(0.07, 0.07, 0.03), colour=DARK)

    # --- the Earth deck (+Z): a white deck with gold edges, the two hexagonal arrays side by side across the wings (+-Y),
    # C-band horns, Earth and sun sensors, GPS patches
    fz = ZT + 0.01
    m.add("deck", "body", WHITE, box((0, 0, ZT + 0.004), (LX - 0.16, WT - 0.16, 0.008)))
    for sy in (-1, 1):
        m.add("deck-edge", "foil", FOIL_GOLD[2], grid((0, sy * (WT / 2 - 0.04), fz), (1, 0, 0), (0, 1, 0), LX, 0.08, 8, 1, crinkle=0.006, seed=40 + sy))
    for sx in (-1, 1):
        m.add("deck-edge", "foil", FOIL_GOLD[2], grid((sx * (hx - 0.04), 0, fz), (1, 0, 0), (0, 1, 0), 0.08, WT - 0.16, 1, 8, crinkle=0.006, seed=45 + sx))
    RA = 0.36   # corner radius of each array
    # the L-band (receive) array, -Y: a white hexagonal radome over 61 elements, a low white frame, four small round C-band horns round it
    cl = V(0, -0.37, fz)
    m.add("lband-frame", "body", GREY, plate(hex_points(cl + V(0, 0, 0.02), RA + 0.03), 0.04))
    m.add("lband", "body", WHITE, plate(hex_points(cl + V(0, 0, 0.05), RA), 0.02))
    sp = RA * 0.95 / 4.6
    m.add("lband-element", "body", SILVER, merge([prism(cl + V(a * sp, b * sp, 0.06), (0, 0, 1), 6, sp * 0.62, 0.008) for a, b in hex_lattice(4)]))
    # the S-band (transmit) array, +Y: a black hexagonal face in a white surround, its 91 elements as small pale discs
    cs = V(0, 0.37, fz)
    m.add("sband-frame", "body", WHITE, plate(hex_points(cs + V(0, 0, 0.025), RA + 0.035), 0.05))
    m.add("sband", "body", DARK, plate(hex_points(cs + V(0, 0, 0.051), RA - 0.01), 0.006))
    sp2 = (RA - 0.02) * 0.95 / 5.6
    m.add("sband-element", "body", SILVER, merge([disc(cs + V(a * sp2, b * sp2, 0.059), (0, 0, 1), sp2 * 0.28, 6) for a, b in hex_lattice(5)]))
    # the C-band feeder-link horns: two pairs of small round white horns at the deck's ends, between the arrays
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * 0.5, sy * 0.1, fz)
            m.add("cband-horn", "body", WHITE, frustum(p, p + V(0, 0, 0.1), 0.045, 0.065, 12, caps=False))
            m.add("cband-horn-in", "body", DARK, disc(p + V(0, 0, 0.02), (0, 0, 1), 0.045, 12))
    # Earth sensors and sun sensors
    for p in ((-0.5, 0.62), (0.5, -0.62)):
        q = V(p[0], p[1], fz)
        m.add("earth-sensor", "body", GREY, box(q + V(0, 0, 0.04), (0.12, 0.09, 0.08)))
        m.add("earth-sensor-eye", "body", DARK, frustum(q + V(0, 0, 0.08), q + V(0, 0, 0.11), 0.025, 0.035, 8, caps=False))
    for p in ((0.5, 0.62), (-0.5, -0.62)):
        m.add("gps-patch", "body", WHITE, frustum(V(p[0], p[1], fz), V(p[0], p[1], fz + 0.025), 0.05, 0.045, 10))
    # a harness run between the arrays
    harness(m, [(-0.62, 0.0, fz + 0.01), (-0.3, 0.0, fz + 0.01), (0.3, 0.0, fz + 0.01), (0.62, 0.0, fz + 0.01)], r=0.012, colour="#E8E6DE")

    # --- the magnetometer boom: a long thin boom off the corner at the -X/-Y end, leaning away from the Earth, a small red head (read off the painting)
    root = V(-hx + 0.05, -WB / 2 - 0.02, ZB + 0.06)
    m.add("boom-hinge", "body", DARK, box(root, (0.08, 0.08, 0.08)))
    d = unit(V(-0.5, -0.35, -0.8))
    tip = root + d * 2.2
    m.add("boom", "body", GREY, rod(root, tip, 0.014, 6))
    m.add("boom-head", "body", RED, frustum(tip, tip + d * 0.16, 0.035, 0.035, 10))

    # --- two wings: a drive out of each end face, a big white frame of flat bars narrowing to the drive (the 'D'), four panels.
    # The wing's plane is X-Z, the cells on +Y.
    PL, PW, GAP = 1.1, 0.95, 0.04
    YK = 0.85
    for sgn in (-1, 1):
        x0 = sgn * hx
        m.add("sada", "body", DARK, frustum((x0, 0, 0), (x0 + sgn * 0.16, 0, 0), 0.08, 0.07, 12))
        m.add("sada-ring", "body", GREY, torus((x0 + sgn * 0.02, 0, 0), (1, 0, 0), 0.085, 0.012, 14, 4))
        xa = x0 + sgn * 0.16               # the frame's narrow end
        xb = x0 + sgn * YK                 # the panel side
        pts = [(xa, -0.12), (xa + sgn * 0.08, -0.32), (xb - sgn * 0.12, -PW / 2 + 0.02), (xb, -PW / 2), (xb, PW / 2), (xb - sgn * 0.12, PW / 2 - 0.02), (xa + sgn * 0.08, 0.32), (xa, 0.12)]
        bars = []
        for i in range(len(pts)):
            a, b = V(pts[i][0], 0, pts[i][1]), V(pts[(i + 1) % len(pts)][0], 0, pts[(i + 1) % len(pts)][1])
            dd = b - a
            Ld = np.linalg.norm(dd)
            R = np.column_stack([unit(dd), V(0, 1, 0), np.cross(unit(dd), V(0, 1, 0))])
            bars.append(box((a + b) / 2, (Ld + 0.05, 0.04, 0.07), R))
        m.add("yoke", "body", WHITE, merge(bars))
        xs = xb
        for i in range(4):
            xc = xs + sgn * PL / 2
            m.add("panel-frame", "body", GREY, box((xc, 0, 0), (PL, 0.03, PW), faces="xXzZY"))
            m.add("panel-back", "body", DARK, box((xc, 0, 0), (PL, 0.03, PW), faces="y"))
            tiles = []
            nu, nv = 6, 5
            cw, ch = (PW - 0.06) / nu, (PL - 0.06) / nv
            for a in range(nu):
                for b in range(nv):
                    tiles.append(grid((xc - PL / 2 + 0.03 + ch * (b + 0.5), 0.019, -PW / 2 + 0.03 + cw * (a + 0.5)), (0, 0, 1), (1, 0, 0), cw - 0.012, ch - 0.012))
            m.add("solar-panel", "solar-panel", CELL, merge(tiles))
            if i < 3:
                m.add("hinge", "body", GREY, merge([box((xs + sgn * (PL + GAP / 2), 0, k * PW * 0.32), (GAP + 0.03, 0.045, 0.07)) for k in (-1, 1)]))
            xs += sgn * (PL + GAP)
    return palette(m, {(None, TAPE): GREY, (None, "#E8E6DE"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
