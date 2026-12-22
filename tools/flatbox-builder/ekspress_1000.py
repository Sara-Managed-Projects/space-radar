"""The shared parts of ISS Reshetnev's Ekspress-1000 geostationary comms satellites (the Ekspress-1000N / -1000NTB / -1000K bus with a
Thales Alenia Space payload), built by the four thin modules ekspress_1000n.py, ekspress_103.py, ekspress_at.py and ekspress_am8.py: one
model per look the maker's pictures show (see each module's head note for which satellites wear it and why).

Metres, the app's axes for a satellite: +Z the Earth deck, +X the wing axis (the north and south radiator faces the wings leave from),
+Y the side the cells face; the two black faces square to Y are the east and west faces that carry the large reflectors. The origin is
the body's centre.

PUBLISHED: the bus mass 1,300 to 2,300 kg; 4.0 m long, 2.0 m across, 15 m span, "Box + 2 Pan" (J. McDowell's GCAT); two deployable
arrays of Reshetnev panels with NPP Kvant gallium-arsenide cells, 40 square metres in all on Ekspress-AMU3/AMU7; two deployable
reflectors 2.4 and 2.2 m across on AMU3/AMU7, one multi-beam Ku-band, one C/Ku, and dedicated L-band arrays; a central load-bearing
lattice cylinder through a service module (below) and a payload module (above); orbit-correction plasma engines (two SPD-100V on
Ekspress 80/103) (RussianSpaceWeb, russianspaceweb.com/ekspress-amu3-amu7.html, ekspress-80-103.html, ekspress1000n.html); the masses,
bus names and sizes per catalogue number (GCAT, CC BY 4.0).
READ OFF PICTURES, LOOKED AT ONLY (ISS Reshetnev's and Roskosmos's clean-room photographs reproduced on RussianSpaceWeb, Reshetnev's
cut-away drawing of AMU3/AMU7, the maker's render of Ekspress-AM8 reproduced there) and, OPEN, Wikimedia Commons' photograph of
Ekspress-AM8's full-size mock-up in Krasnoyarsk airport (CC BY-SA 4.0: the box, the mirror radiator face, the reflectors past the side
faces, three panels a wing on a V yoke): a tall box in black blanket on every face but the two
radiator faces; silver mirror radiators on the north and south faces; the large reflectors dark grey carbon, stowed flat against the
east and west faces with a gold-taped Y-shaped arm and three or four gold hold-down cups on their backs, deployed beside the box and
tipped toward the Earth past the deck; the Earth deck crowded with gold-wrapped feed assemblies, two dark L-band patch plates, a sun
sensor and the star trackers; a ring at the far end round a silver cone (the separation interface); each wing on a V yoke, three
panels in line, dark cells cut by pale lines, the backs dark.
OURS (not published): the body 2.0 x 2.1 x 2.8 m inside the cited envelope, the panels 1.85 x 3.45 m on a 0.6 m yoke so the span is GCAT's
15 m exactly (six make 38.3 m2, 4 % under RussianSpaceWeb's 40 m2: the published span wins over the area), every antenna's place and tilt, the deck's units and sizes, the thruster blocks,
the harness.
"""
import math

import flib
from flib import *  # noqa: F401,F403
from flatface import blanket, tracker  # noqa: E402 (flush versions)
from glib import dish_parts
from clib import dish
from flatface import flush_wing

BX, BY = 2.0, 2.1
Z0, Z1 = -1.4, 1.4            # far end, Earth deck
ZM = -0.45                    # where the payload module meets the service module
BLACK2 = FOIL_BLACK[:2]
GOLD2 = FOIL_GOLD[:2]
WHITE = "#E4E6E8"
OSR = "#C3CAD3"
FRAME = "#8F97A3"
DARK = "#24272E"
CARBON = "#454A53"            # a reflector's front: dark grey carbon
CELL = "#22305C"
LINE = "#8F97A3"


def body(m):
    """The box: black blanket on the east, west, deck and far faces (taped panels, a band where the modules meet), silver radiators
    north and south in a frame, the adapter ring and the plasma thruster blocks at the far end."""
    zc = (Z0 + Z1) / 2
    m.add("structure", "body", DARK, box((0, 0, zc), (BX - 0.08, BY - 0.08, Z1 - Z0 - 0.08)))
    for sy in (-1, 1):
        for z0, z1, s in ((Z0, ZM, 1), (ZM, Z1, 2)):
            u, v = ((1, 0, 0), (0, 0, 1)) if sy < 0 else ((0, 0, 1), (1, 0, 0))
            su, sv = (BX, z1 - z0) if sy < 0 else (z1 - z0, BX)
            blanket(m, "blanket", (0, sy * (BY / 2 + 0.01), (z0 + z1) / 2), u, v, su, sv, BLACK2, seed=11 * s + sy, cut=0.24, crinkle=0.02, panels=(2, 2))
        m.add("module-band", "body", FRAME, box((0, sy * (BY / 2 + 0.025), ZM), (BX + 0.02, 0.03, 0.06)))
    blanket(m, "blanket", (0, 0, Z1 + 0.01), (1, 0, 0), (0, 1, 0), BX, BY, BLACK2, seed=31, cut=0.24, crinkle=0.014, panels=(2, 2))
    blanket(m, "blanket", (0, 0, Z0 - 0.01), (0, 1, 0), (1, 0, 0), BY, BX, BLACK2, seed=37, cut=0.24, crinkle=0.014, panels=(2, 2))

    # north and south: silver mirror radiators in a frame, two bands of them (payload module, service module)
    for sx in (-1, 1):
        x = sx * (BX / 2 + 0.012)
        for z0, z1 in ((Z0 + 0.06, ZM - 0.04), (ZM + 0.04, Z1 - 0.06)):
            m.add("radiator", "body", OSR, box((x, 0, (z0 + z1) / 2), (0.02, BY - 0.12, z1 - z0)))
        fr = [rod(V(x + sx * 0.012, y, Z0 + 0.03), V(x + sx * 0.012, y, Z1 - 0.03), 0.014, 4) for y in (-BY / 2 + 0.05, BY / 2 - 0.05)]
        fr += [rod(V(x + sx * 0.012, -BY / 2 + 0.05, z), V(x + sx * 0.012, BY / 2 - 0.05, z), 0.012, 4) for z in (Z0 + 0.03, ZM, Z1 - 0.03)]
        fr += [rod(V(x + sx * 0.016, y, ZM + 0.05), V(x + sx * 0.016, y, Z1 - 0.06), 0.006, 4) for y in (-0.5, 0.0, 0.5)]
        m.add("radiator-frame", "body", FRAME, merge(fr))
        # the arrays' hold-down points and the small units the photographs show on the radiator faces
        lugs(m, "lug", [V(x + sx * 0.02, y, z) for y in (-0.8, 0.8) for z in (-1.15, 0.0, 1.15)], (sx, 0, 0), colour=DARK)
        m.add("radiator-unit", "body", DARK, merge([box(V(x + sx * 0.05, y, z), (0.08, 0.2, 0.16)) for y, z in ((-0.45, 0.75), (0.35, -0.9))]))

    # the far end: a ring round a silver cone (the separation interface), the plasma thruster blocks on the lower corners
    m.add("adapter", "body", FRAME, frustum((0, 0, Z0 - 0.02), (0, 0, Z0 - 0.16), 0.6, 0.62, 28, caps=False))
    m.add("adapter-flange", "foil", GOLD2[0], disc((0, 0, Z0 - 0.16), (0, 0, -1), 0.66, 28, r_in=0.56))
    m.add("adapter-cone", "body", OSR, frustum((0, 0, Z0 - 0.03), (0, 0, Z0 + 0.0), 0.56, 0.2, 20, caps=False))
    m.add("tank-dome", "body", FRAME, sphere((0, 0, Z0 + 0.02), 0.2, 6, 14, top=90, axis=(0, 0, -1)))
    for sy in (-1, 1):
        for sx in (-1, 1):
            p = V(sx * 0.62, sy * (BY / 2 + 0.06), Z0 + 0.2)
            m.add("spt-bracket", "body", FRAME, box(p, (0.24, 0.1, 0.18)))
            d = unit(V(sx * 0.2, sy * 0.5, -1))
            q = p + V(0, sy * 0.06, -0.08)
            m.add("spt", "body", WHITE, frustum(q, q + d * 0.13, 0.06, 0.065, 10))
            m.add("spt-exit", "body", DARK, disc(q + d * 0.137, d, 0.045, 10))
    # on the east and west faces: gold blanket squares over units, release lugs for the stowed reflectors, small brackets
    for sy in (-1, 1):
        y = sy * (BY / 2 + 0.03)
        for x, z in ((-0.55, 0.55), (0.6, -0.1)):
            blanket(m, "face-gold", (x, y, z), (0, 0, 1) if sy > 0 else (1, 0, 0), (1, 0, 0) if sy > 0 else (0, 0, 1), 0.55 if sy > 0 else 0.45, 0.45 if sy > 0 else 0.55,
                    GOLD2, seed=50 + int(10 * x) + sy, cut=0.15, crinkle=0.012, seams=False, panels=(1, 1))
        lugs(m, "lug", [V(x, y, z) for x, z in ((-0.75, 1.15), (0.75, 1.15), (-0.75, -0.9), (0.75, -0.9))], (0, sy, 0), size=(0.12, 0.1, 0.08), colour=FOIL_GOLD[1])
    harness(m, [(-0.8, -BY / 2 - 0.035, Z0 + 0.3), (-0.8, -BY / 2 - 0.035, ZM), (-0.5, -BY / 2 - 0.035, ZM + 0.4), (-0.5, -BY / 2 - 0.035, Z1 - 0.15)], r=0.016, colour=FRAME)


def feed(m, base, target, r=0.11, length=0.34, label="feed"):
    """A feed on the deck: a gold-wrapped waveguide block, then a pale horn looking at the reflector."""
    b = V(base)
    d = unit(V(target) - b)
    m.add(label + "-block", "foil", GOLD2[1], box(b + V(0, 0, 0.09), (0.22, 0.22, 0.18), crinkle=0.008, div=0.1))
    s = b + V(0, 0, 0.18)
    m.add(label, "body", WHITE, frustum(s, s + d * length, r * 0.45, r, 12, caps=False))
    m.add(label + "-mouth", "body", DARK, disc(s + d * (length - 0.01), d, r * 0.9, 12))


def reflector(m, sy, r, c, n, hinge, up=(1, 0, 0), pads=4, label="reflector"):
    """A large deployed reflector beside an east or west face: the dark carbon shell (front and back), its rim, the gold-taped Y arm
    across the back with a boom down to the hinge on the face, and the gold hold-down cups on the back."""
    c, n = V(c), unit(V(n))
    front, back, rim, _ = dish_parts(c, n, r, r, r * 0.22, up=up, seg=24, rings=4)
    m.add(label, "body", CARBON, front)
    m.add(label + "-back", "body", DARK, back)
    m.add(label + "-rim", "body", FRAME, rim)
    R = flib.up_frame(n, up)
    u, v = R[:, 0], R[:, 1]
    bc = c - n * 0.13
    # the Y arm on the back: a hub, three spokes, one long leg running down to the hinge on the face
    hub = bc
    tips = [bc + (u * math.cos(a) + v * math.sin(a)) * r * 0.55 + n * (r * 0.22 * 0.3) for a in (math.pi / 2, math.pi / 2 + 2.1, math.pi / 2 - 2.1)]
    arm = [rod(hub, t - n * 0.13, 0.03, 5) for t in tips]
    arm.append(rod(hub, V(hinge), 0.04, 6))
    m.add(label + "-arm", "foil", GOLD2[0], merge(arm))
    m.add(label + "-hinge", "body", DARK, box(V(hinge), (0.22, 0.14, 0.22)))
    cups = []
    for k in range(pads):
        a = 2 * math.pi * (k + 0.5) / pads
        p = c + (u * math.cos(a) + v * math.sin(a)) * r * 0.72 + n * (r * 0.22 * 0.52) - n * 0.13
        cups.append(box(p, (0.14, 0.14, 0.06), R))
    m.add(label + "-cup", "foil", GOLD2[1], merge(cups))


def side_reflector(m, sy, r, zc=0.35, x=0.0, out=0.35, tilt=0.55, label="reflector", feed_at=None, hinge_z=None):
    """A reflector deployed beside the +/-Y face, its centre out past the face and tipped toward the Earth and the deck; a feed on the
    deck's edge looks into it."""
    c = V(x, sy * (BY / 2 + out + r * 0.9), Z1 + zc)
    n = unit(V(0, -sy * tilt, 1.0))
    hinge = V(x, sy * (BY / 2 + 0.08), hinge_z if hinge_z is not None else Z1 - 0.75)
    reflector(m, sy, r, c, n, hinge, label=label)
    f = V(*(feed_at if feed_at else (x * 0.6, sy * (BY / 2 - 0.2), Z1 + 0.01)))
    if abs(f[1]) > BY / 2:      # a feed on an outrigger off the face: two struts back to it
        m.add("feed-strut", "body", FRAME, merge([rod(V(f[0] + k * 0.12, sy * (BY / 2 + 0.02), f[2] - 0.25), f + V(k * 0.08, 0, 0.05), 0.018, 5) for k in (-1, 1)]))
    feed(m, f, c + n * r * 0.22)


def deck(m, ku_dish=True, lband=True, extra=None):
    """The Earth deck: star trackers and a sun sensor at the corners, two dark L-band patch plates, an Earth sensor, a small steerable
    Ku dish, an omni, the harness."""
    fz = Z1 + 0.02
    tracker(m, (0.72, -0.82, fz), (0.3, -0.35, 1), up=(0, 1, 0))
    tracker(m, (0.45, -0.85, fz), (-0.1, -0.45, 1), up=(0, 1, 0))
    m.add("sun-sensor", "body", WHITE, box((-0.8, -0.85, fz + 0.06), (0.12, 0.12, 0.12)))
    m.add("sun-sensor-eye", "body", DARK, disc((-0.8, -0.85, fz + 0.127), (0, 0, 1), 0.04, 8))
    if lband:
        for k, (x, y) in enumerate(((-0.45, -0.15), (0.35, 0.5))):
            m.add("lband-post", "body", FRAME, merge([rod((x + a, y + b, fz), (x + a, y + b, fz + 0.18), 0.015, 4) for a in (-0.2, 0.2) for b in (-0.2, 0.2)]))
            m.add("lband-plate", "body", DARK, box((x, y, fz + 0.2), (0.5, 0.5, 0.03)))
            m.add("lband-patch", "body", FRAME, merge([box((x + a, y + b, fz + 0.219), (0.12, 0.12, 0.006)) for a in (-0.12, 0.12) for b in (-0.12, 0.12)]))
    m.add("earth-sensor", "body", WHITE, merge([box((x, 0.55, fz + 0.07), (0.15, 0.15, 0.14)) for x in (-0.75, 0.75)]))
    m.add("earth-sensor-eye", "body", DARK, merge([disc((x, 0.55, fz + 0.147), (0, 0, 1), 0.045, 8) for x in (-0.75, 0.75)]))
    if ku_dish:
        p = V(0.05, -0.55, fz)
        gimbal_dish(m, "ku-dish", p, (0.0, -0.3, 1), 0.3, 0.09, arm=0.3, dish_col=WHITE, back_col=FRAME, arm_col=DARK)
    # the antenna cluster's middle: a gold-wrapped tower carrying small horns (C/Ku feeds and the beacon), as in the cut-away
    m.add("cluster", "foil", GOLD2[0], box((0.35, 0.05, fz + 0.25), (0.36, 0.3, 0.5), crinkle=0.01, div=0.12))
    for k, (dx, dy, d) in enumerate(((-0.1, -0.08, (0.2, -0.3, 1)), (0.1, 0.08, (-0.1, 0.35, 1)), (0.0, 0.0, (0.0, 0.0, 1)))):
        b = V(0.35 + dx, 0.05 + dy, fz + 0.5)
        dd = unit(V(*d))
        m.add("cluster-horn", "body", WHITE, frustum(b, b + dd * 0.2, 0.035, 0.075, 10, caps=False))
    m.add("omni", "body", FRAME, rod((-0.85, 0.85, fz), (-0.85, 0.85, fz + 0.35), 0.018, 5))
    m.add("omni-tip", "body", WHITE, frustum((-0.85, 0.85, fz + 0.35), (-0.85, 0.85, fz + 0.48), 0.05, 0.0, 8, caps=False))
    harness(m, [(-0.3, -0.85, fz + 0.02), (0.0, -0.3, fz + 0.02), (0.3, 0.4, fz + 0.02)], r=0.014, colour=FRAME)


def wings(m, panels=3):
    """Two wings out of the radiator faces: a drive, a V yoke, `panels` panels in line, dark cells cut by pale lines, dark backs."""
    for sgn in (-1, 1):
        flush_wing(m, sgn, sgn * (BX / 2 + 0.03), panels, 1.85, 3.45, (6, 4), yoke=0.6, gap=0.05, cell_col=CELL, frame_col=DARK,
                   back_col=DARK, line_col=LINE, sada_col=DARK, z=0.0, thick=0.03)


FOLDS = {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#1C1E22"): DARK, (None, "#3A3F48"): DARK,
         (None, "#1A2230"): DARK, (None, "#9AA1AB"): FRAME, (None, "#B9BEC6"): FRAME, (None, "#8F97A3"): FRAME, ("body", "#8E959F"): FRAME,
         (None, "#E8E6DE"): WHITE, (None, "#9AA3B2"): FRAME, ("foil", "#D6B25C"): FOIL_GOLD[0], (None, "#C9CED6"): WHITE, (None, "#E9EBEE"): WHITE}


def done(m):
    return palette(m, FOLDS)
