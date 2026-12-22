"""IRNSS-1 (NavIC, ISRO, on the I-1K bus), seven craft from 2013: fourth pass of internal #411.

Metres, the app's axes, kept from the first build: the antenna face on +Z (the Earth), the wings along X, the cells to +Y.

PUBLISHED (cited in the registry row, unchanged): 1.58 x 1.50 x 1.50 m, 1425 kg, two solar panels of 2.15 x 1.8 m, a 440 N apogee
motor, a C-band transponder, corner-cube retro-reflectors (ISRO, eoPortal, URSC); the dual helix array antenna 1.1 m across (URSC).
READ OFF PICTURES, LOOKED AT ONLY: ISRO's drawing of the craft (GODL-India, Wikimedia Commons): the Earth face in yellow blanket with
the round antenna plate, its helices in a ring round a middle cluster; two big red horns and a small one beside it; the six-sided
plate of retro-reflectors at a corner; the two faces the wings come out of in grey radiator; a dome in a cage on one side face and
the apogee motor's nozzle on the opposite one; each wing one panel on a long A-frame arm.
OURS (not published): the 0.9 m arm (as before), the helices' count, the horns', dome's, plate's, trackers' and thrusters' sizes and
places, the radiator tiling.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "irnss"
BX, BY, BZ = 1.5, 1.5, 1.58      # the wing faces +/-X, the antenna face +Z
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
OSR = "#C9D0D8"
RED = "#C2332B"
COPPER = "#A8743A"


def build():
    m = Model("irnss")
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    # yellow-gold blanket on the antenna face, the dome's face, the nozzle's face and the far face
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="yYzZ", seed=5, cut=0.2, crinkle=0.018)
    # the wing faces: grey mirror radiators in a grid of tiles, a gold blanket border at the top and bottom
    for s in (-1, 1):
        x = s * (BX / 2 + 0.006)
        m.add("radiator", "body", OSR, box((x, 0, 0), (0.012, BY - 0.1, BZ - 0.3), faces="XyYzZ" if s > 0 else "xyYzZ"))  # no face against the box
        m.add("radiator-lines", "body", GREY, merge([box((x + s * 0.011, -BY / 2 + 0.05 + (BY - 0.1) * k / 6, 0), (0.004, 0.012, BZ - 0.31)) for k in range(1, 6)] +
                                                    [box((x + s * 0.011, 0, -BZ / 2 + 0.15 + (BZ - 0.3) * k / 5), (0.004, BY - 0.11, 0.012)) for k in range(1, 5)]))
        blanket(m, "edge-blanket", (s * (BX / 2 + 0.01), 0, (BZ / 2 - 0.075)), (0, s, 0), (0, 0, 1), BY, 0.15, FOIL_GOLD, seed=13 + s, panels=(2, 1), crinkle=0.012)
        blanket(m, "edge-blanket", (s * (BX / 2 + 0.01), 0, -(BZ / 2 - 0.075)), (0, s, 0), (0, 0, 1), BY, 0.15, FOIL_GOLD, seed=17 + s, panels=(2, 1), crinkle=0.012)
    zt = BZ / 2 + 0.02
    # THE ANTENNA: a round pale plate 1.1 m across, its rim, sixteen helices in a ring and seven in the middle, each a copper cup
    # and a short helix
    ac = V(0.05, -0.05, zt)
    m.add("antenna-plate", "body", "#B9C6CF", frustum(ac, ac + V(0, 0, 0.04), 0.55, 0.55, 36))
    m.add("antenna-rim", "body", GREY, torus(ac + V(0, 0, 0.04), (0, 0, 1), 0.55, 0.012, 36, 4))
    pts = [V(0.4 * math.cos(2 * math.pi * k / 16), 0.4 * math.sin(2 * math.pi * k / 16), 0) for k in range(16)]
    pts += [V(0, 0, 0)] + [V(0.17 * math.cos(2 * math.pi * k / 6), 0.17 * math.sin(2 * math.pi * k / 6), 0) for k in range(6)]
    cups, coils, tops = [], [], []
    for p in pts:
        c = ac + p + V(0, 0, 0.04)
        cups.append(frustum(c, c + V(0, 0, 0.05), 0.045, 0.06, 10, caps=False))
        coils.append(frustum(c + V(0, 0, 0.01), c + V(0, 0, 0.13), 0.025, 0.02, 8))
        tops.append(frustum(c + V(0, 0, 0.13), c + V(0, 0, 0.136), 0.02, 0.02, 8))  # a proud cap, not a disc on the coil's end
    m.add("helix-cup", "body", COPPER, merge(cups))
    m.add("helix", "body", "#5A3A24", merge(coils))
    m.add("helix-top", "body", "#2E3238", merge(tops))
    # the red horns: two big ones beside the plate, one small at the corner (the drawing's red cones)
    for c, r, h in (((-0.56, 0.5, zt), 0.16, 0.26), ((0.56, -0.5, zt), 0.16, 0.26), ((-0.62, -0.5, zt), 0.08, 0.14)):
        c = V(c)
        m.add("horn-throat", "body", GREY, frustum(c, c + V(0, 0, h * 0.35), r * 0.4, r * 0.4, 10))
        m.add("horn", "body", RED, frustum(c + V(0, 0, h * 0.35), c + V(0, 0, h), r * 0.45, r, 14))
        m.add("horn-lip", "body", "#8E2620", torus(c + V(0, 0, h), (0, 0, 1), r, 0.012, 14, 4))
    # the six-sided plate of laser retro-reflectors at the corner, tilted, dark cubes in it; a sun sensor
    rc = V(0.55, 0.55, zt + 0.08)
    rn = unit(V(0.3, 0.3, 1))
    m.add("ccrr-post", "body", GREY, rod(V(0.55, 0.55, zt), rc, 0.02, 6))
    m.add("ccrr", "body", "#3A3F48", prism(rc, rn, 6, 0.3, 0.03))
    cubes = []
    u, v = lib.frame(rn)
    for k in range(7):
        q = V(0, 0, 0) if k == 6 else (u * math.cos(k * math.pi / 3) + v * math.sin(k * math.pi / 3)) * 0.085
        cubes.append(disc(rc + rn * 0.037 + q, rn, 0.035, 6))
    m.add("ccrr-cubes", "mirror", "#1A2230", merge(cubes))
    m.add("earth-sensor", "body", "#2E3238", box((-0.1, 0.62, zt + 0.06), (0.18, 0.12, 0.12)))
    # THE DOME on +Y in its cage: a pale half-dome on a ring, four bars round it (the drawing's caged dome)
    dc = V(0.0, BY / 2 + 0.02, 0.25)
    m.add("dome-ring", "body", GREY, frustum(dc, dc + V(0, 0.05, 0), 0.32, 0.32, 24))
    m.add("dome", "body", "#C7CCD2", lathe(dc + V(0, 0.05, 0), (0, 1, 0), [(0.3 * math.sin(math.pi / 2 * k / 5), 0.3 * math.cos(math.pi / 2 * k / 5)) for k in range(6)], 24))
    cage = []
    for a in (0, 90, 180, 270):
        d = V(math.cos(math.radians(a)), 0, math.sin(math.radians(a)))
        p0 = dc + d * 0.36
        cage += [rod(p0, p0 + V(0, 0.3, 0), 0.012, 4), rod(p0 + V(0, 0.3, 0), dc + V(0, 0.38, 0) + d * 0.08, 0.012, 4)]
    m.add("dome-cage", "body", "#DADDE0", merge(cage))
    # THE APOGEE MOTOR on -Y: a grey bell under a heat shield ring; four thrusters at its corners
    nc = V(0, -BY / 2 - 0.01, -0.1)
    m.add("lam-shield", "body", "#B9BEC6", disc(nc + V(0, -0.005, 0), (0, -1, 0), 0.22, 20))
    m.add("lam", "body", "#9AA1AB", frustum(nc - V(0, 0.02, 0), nc - V(0, 0.42, 0), 0.07, 0.17, 18, caps=False))
    m.add("lam-throat", "body", "#2E3238", frustum(nc, nc - V(0, 0.08, 0), 0.08, 0.07, 12))
    for sx in (-1, 1):
        for sz in (-1, 1):
            p = V(sx * 0.6, -BY / 2 - 0.01, sz * 0.62)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, -0.09, 0), 0.022, 0.04, 8, caps=False))
    # the far face (-Z): the launch adapter ring
    m.add("adapter", "body", "#9AA1AB", frustum((0, 0, -BZ / 2 - 0.01), (0, 0, -BZ / 2 - 0.13), 0.5, 0.48, 30, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -BZ / 2 - 0.13), (0, 0, -1), 0.53, 30, r_in=0.44))
    # star trackers on the far face's edge, a harness to the antenna face over the +Y edge
    tracker(m, (0.45, 0.5, -BZ / 2 - 0.01), (0.3, 0.5, -1), up=(1, 0, 0))
    tracker(m, (0.2, 0.6, -BZ / 2 - 0.01), (-0.3, 0.5, -1), up=(1, 0, 0))
    harness(m, [(-0.5, BY / 2 + 0.02, -0.6), (-0.5, BY / 2 + 0.02, BZ / 2 - 0.05), (-0.4, BY / 2 - 0.1, zt + 0.01)], 0.015, "#C9C6BC", clips=GREY)
    # THE WINGS: one panel of 2.15 x 1.8 m each side on a 0.9 m A-frame arm, the drive at the middle of each radiator face
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 1, 2.15, 1.8, (8, 7), yoke=0.68, cell_col="#1F2F8F", frame_col="#9AA1AB", back_col="#2A2D33",
                   line_col="#8F97A3", z=0.0)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#3A3F48"): DARK,                        (None, "#C9C6BC"): WHITE, (None, "#DADDE0"): WHITE, (None, "#9AA1AB"): GREY, (None, "#B9BEC6"): OSR, (None, "#C7CCD2"): OSR,
                       (None, "#B9C6CF"): OSR, (None, "#9AA3B2"): GREY, (None, "#8E2620"): RED})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
