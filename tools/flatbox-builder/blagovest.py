"""Blagovest (14F149; ISS Reshetnev, on its Ekspress-2000 bus), four in geostationary orbit from 2017: COSMOS 2520, 2526, 2533, 2539.

Metres, the app's axes for a satellite: +Z the Earth deck (the bus's long axis, the launch axis), +X the wing axis (the north and south
radiator faces the wings leave from), +Y the side the cells face; the two gold faces square to Y are the east and west faces that carry
the large reflectors. The origin is the body's centre.

PUBLISHED: launch mass 3162 kg, the Ekspress-2000 bus, two deployable arrays, a 15-year life, Ka-, Q- and C-band (?) payload
(GCAT, CC BY 4.0; RussianSpaceWeb, russianspaceweb.com/blagovest.html: "a large
expansion of the payload module and enlarged radiators" against the plain Ekspress-2000, fixed antennas only); 6.0 m long, 2.0 m across,
27 m span, "Cyl + 2 Pan" (J. McDowell's GCAT).
OPEN PHOTOGRAPH, COMPARED WITH: the maker's scale model of Blagovest at the Armiya 2021 exhibition (Wikimedia Commons, Kirill
Borisenko, CC BY-SA 4.0): the long gold box, the framed mirror radiators, the cluster of three small dishes at the Earth end, a large
reflector past a gold face, each wing a cross of five panels on a long V yoke. REDRAWN 22 Dec 2026 (the licence rule): checked against
it; no picture from a source this repository no longer uses is drawn from.
READ OFF PICTURES, LOOKED AT ONLY (ISS Reshetnev's artist's view as shown by RussianSpaceWeb, and the maker's
clean-room photographs reproduced on RussianSpaceWeb: initial assembly, antenna testing in March 2016, the vacuum chamber in 2017): a long
box, gold blanket on the east, west and end faces cut across the middle where the payload module meets the service module; broad silver
radiator panels on the north and south faces, framed, larger than the box and flaring past it at the Earth end; a cluster of three pale
offset dishes fixed at the Earth end over one gold face; a large pale reflector beside each gold face, gold blanket on its back (the
stowed reflector in the photographs); each wing on a long slender V yoke, then three panels in line with two more flanking the middle one
(a cross), deep blue cells with pale lines; small dark boxes, brackets and release lugs on the faces; thruster blocks at the far end.
OURS (not published): the body 2.0 x 2.3 x 4.7 m inside the cited envelope, the radiators' outlines, every antenna's size and place
(the three deck dishes 1.15 m, the two reflectors 2.5 m), the panels 3.1 x 2.5 m on a 2.8 m yoke (so the span is the cited 27 m), the
Earth deck's horns, sensors and trackers, the thruster blocks (Reshetnev's plasma thrusters), the harness.
"""
import flib
from flib import *  # noqa: F401,F403
from milcom_flush import tracker, blanket, blanket_box, flush_cells  # noqa: E402  (flush faces: models-milcom-2)
from glib import dish_parts
from clib import dish

FILE_ID = "blagovest"
BX, BY, BZ = 2.0, 2.3, 4.7
Z0, Z1 = -2.45, 2.25          # far end, Earth deck
ZM = -0.25                    # where the payload module meets the service module
GOLD2 = FOIL_GOLD[:2]
WHITE = "#E4E6E8"
OSR = "#C3CAD3"
FRAME = "#8F97A3"
DARK = "#24272E"
CELL = "#24407F"
LINE = "#8F97A3"


def deck_dish(m, c, n, r, foot, label):
    """A fixed offset dish: the pale shell, its stiff back, two struts to a foot on the deck, a feed horn on the deck below it."""
    c, n = V(c), unit(V(n))
    m.add(label, "body", WHITE, dish(c, n, r, r * 0.3, seg=20))
    m.add(label + "-rim", "body", FRAME, torus(c + n * r * 0.3, n, r, 0.015, 20, 4))
    m.add(label + "-strut", "body", FRAME, merge([rod(V(foot) + V(k * 0.12, 0, 0), c - n * 0.02 + V(k * r * 0.4, 0, 0), 0.025, 5) for k in (-1, 1)]))


def build():
    m = Model(FILE_ID)
    zc = (Z0 + Z1) / 2
    m.add("structure", "body", DARK, box((0, 0, zc), (BX - 0.07, BY - 0.07, BZ - 0.07)))  # 35 mm inside the blankets
    # --- gold blanket on the east and west faces (two modules, a taped band where they meet), the far end and the Earth deck
    for sy in (-1, 1):
        for z0, z1, s in ((Z0, ZM, 1), (ZM, Z1, 2)):
            u, v = ((1, 0, 0), (0, 0, 1)) if sy < 0 else ((0, 0, 1), (1, 0, 0))
            su, sv = (BX, z1 - z0) if sy < 0 else (z1 - z0, BX)
            pn = (2, 2) if sy < 0 else (2, 2)
            blanket(m, "blanket", (0, sy * (BY / 2 + 0.01), (z0 + z1) / 2), u, v, su, sv, GOLD2, seed=11 * s + sy, cut=0.24, crinkle=0.016, panels=pn, seams=False)
        m.add("module-band", "body", FRAME, box((0, sy * (BY / 2 + 0.02), ZM), (BX + 0.02, 0.03, 0.08)))
    blanket(m, "blanket", (0, 0, Z1 + 0.01), (1, 0, 0), (0, 1, 0), BX, BY, GOLD2, seed=31, cut=0.24, crinkle=0.012, panels=(2, 2))
    blanket(m, "blanket", (0, 0, Z0 - 0.01), (0, 1, 0), (1, 0, 0), BY, BX, GOLD2, seed=37, cut=0.24, crinkle=0.012, panels=(2, 2))

    # --- the north and south radiators: broad silver panels in a frame, wider than the box and flaring past the Earth end
    RY = BY / 2 + 0.12
    for sx in (-1, 1):
        x = sx * (BX / 2 + 0.02)
        out = [V(x, -RY, Z0 + 0.05), V(x, RY, Z0 + 0.05), V(x, RY, Z1 + 0.05), V(x, RY - 0.25, Z1 + 0.55), V(x, -RY + 0.25, Z1 + 0.55), V(x, -RY, Z1 + 0.05)]
        m.add("radiator", "body", OSR, plate(out, 0.025, (sx, 0, 0)))
        # the frame round it and the ribs across it (heat pipes under the mirrors)
        fr = [rod(out[i] - unit(out[(i + 1) % len(out)] - out[i]) * 0.03, out[(i + 1) % len(out)] + unit(out[(i + 1) % len(out)] - out[i]) * 0.03, 0.03, 4) for i in range(len(out))]  # past the corners: no end cap in an edge's plane  # thick enough that no facet lies within mm of the plate
        fr += [rod(V(x + sx * 0.015, -RY + 0.03, z), V(x + sx * 0.015, RY - 0.03, z), 0.012, 4) for z in (-1.5, -0.6, ZM, 0.6, 1.5)]  # ending inside the outline rods
        fr += [rod(V(x + sx * 0.015, y, Z0 + 0.08), V(x + sx * 0.015, y, Z1 + 0.02), 0.008, 4) for y in (-0.6, 0.6)]
        m.add("radiator-frame", "body", FRAME, merge(fr))
        # small dark units and brackets on the radiator, as the artist's view shows them
        m.add("radiator-unit", "body", DARK, merge([box(V(x + sx * 0.06, y, z), (0.1, 0.22, 0.18)) for y, z in ((-0.35, 0.9), (-0.2, 1.15), (0.5, -1.4))]))
        lugs(m, "lug", [V(x + sx * 0.02, y * (RY - 0.08), z) for y in (-1, 1) for z in (-1.9, 0.0, 1.9)], (sx, 0, 0), colour=DARK)

    # --- the far end: launch adapter ring, plasma thruster blocks at the corners, a pair of chemical thrusters
    m.add("adapter", "body", FRAME, frustum((0, 0, Z0 - 0.02), (0, 0, Z0 - 0.22), 0.62, 0.66, 28, caps=False))
    m.add("adapter-flange", "body", DARK, disc((0, 0, Z0 - 0.22), (0, 0, -1), 0.7, 28, r_in=0.6))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * 0.72, sy * 0.88, Z0 - 0.02)
            m.add("spt-block", "body", FRAME, box(p + V(0, 0, -0.07), (0.32, 0.22, 0.14)))
            d = unit(V(sx * 0.3, sy * 0.2, -1))
            for k in (-1, 1):
                q = p + V(k * 0.08, 0, -0.14)
                m.add("spt", "body", WHITE, frustum(q, q + d * 0.12, 0.055, 0.06, 10, open_top=True))
                m.add("spt", "body", WHITE, disc(q + d * 0.12, d, 0.06, 10, r_in=0.04))  # the thruster's end face: a ring round its exit
                m.add("spt-exit", "body", DARK, disc(q + d * 0.12, d, 0.04, 10))
    # on the gold faces: the stowed reflectors' hold-down points, small dark units, brackets
    for sy in (-1, 1):
        y = sy * (BY / 2 + 0.02)
        lugs(m, "lug", [V(x, y, z) for x in (-0.7, 0.7) for z in (-1.9, 1.0, 1.9)], (0, sy, 0), size=(0.12, 0.1, 0.08), colour=DARK)
        m.add("face-unit", "body", FRAME, merge([box(V(x, y + sy * 0.05, z), (0.22, 0.1, 0.14)) for x, z in ((0.4, -1.4), (-0.3, 0.5), (0.6, 1.7))]))
    harness(m, [(-0.75, -BY / 2 - 0.03, Z0 + 0.1), (-0.75, -BY / 2 - 0.03, ZM), (-0.3, -BY / 2 - 0.03, ZM + 0.6), (-0.3, -BY / 2 - 0.03, Z1 - 0.2)], r=0.018, colour=FRAME)

    # --- the Earth deck: a cluster of three pale offset dishes fixed over the +Y edge, horns, sensors, trackers
    fz = Z1 + 0.02
    for k, (x, z, n) in enumerate(((-0.5, 0.65, (0.25, -0.45, 1)), (0.55, 0.55, (-0.25, -0.4, 1)), (0.0, 1.25, (0, -0.55, 1)))):
        c = V(x, BY / 2 + 0.25 + 0.1 * (k == 2), fz + z)
        deck_dish(m, c, n, 0.58, (x, BY / 2 - 0.2, fz), "deck-dish")
    for k, (x, y) in enumerate(((-0.45, 0.55), (0.55, 0.55), (0.05, 0.35))):
        p = V(x, y, fz)
        m.add("deck-feed", "body", FRAME, frustum(p, p + V(0, 0.05, 0.28), 0.06, 0.06, 10))
        m.add("deck-horn", "body", WHITE, frustum(p + V(0, 0.05, 0.28), p + V(0, 0.15, 0.5), 0.07, 0.16, 12, caps=False))
    # two small steered-looking horns and the C-band horn toward -Y, earth sensors, trackers
    for x in (-0.55, 0.55):
        p = V(x, -0.55, fz)
        m.add("deck-horn", "body", WHITE, frustum(p, p + V(0, 0, 0.45), 0.08, 0.22, 12, caps=False))
        m.add("deck-feed", "body", DARK, disc(p + V(0, 0, 0.02), (0, 0, 1), 0.08, 10))
    m.add("earth-sensor", "body", WHITE, merge([box((x, 0.0, fz + 0.07), (0.16, 0.16, 0.14)) for x in (-0.35, 0.35)]))
    m.add("earth-sensor-eye", "body", DARK, merge([frustum((x, 0.0, fz + 0.14), (x, 0.0, fz + 0.155), 0.045, 0.04, 8) for x in (-0.35, 0.35)]))  # a raised lens
    tracker(m, (0.75, -0.95, fz), (0.3, -0.4, 1), up=(0, 1, 0))
    tracker(m, (-0.75, -0.95, fz), (-0.3, -0.4, 1), up=(0, 1, 0))
    m.add("omni", "body", FRAME, rod((0.0, -0.9, fz), (0.0, -0.9, fz + 0.4), 0.02, 5))
    m.add("omni-tip", "body", WHITE, frustum((0.0, -0.9, fz + 0.4), (0.0, -0.9, fz + 0.55), 0.05, 0.0, 8, caps=False))

    # --- the two large reflectors, one beside each gold face, on a boom from its foot near the Earth end, pale fronts, gold backs
    for sy in (-1, 1):
        foot = V(0.0, sy * (BY / 2 + 0.02), -0.2)
        c = V(0.0, sy * (BY / 2 + 1.4), 0.15)
        n = unit(V(0, -sy * 0.6, 1.0))
        front, back, rim, _ = dish_parts(c, n, 1.25, 1.25, 0.33, up=(1, 0, 0), seg=24, rings=4)
        m.add("reflector", "body", WHITE, front)
        m.add("reflector-back", "foil", FOIL_GOLD[1], back)
        m.add("reflector-rim", "body", FRAME, rim)
        m.add("reflector-boom", "body", FRAME, merge([rod(foot, c - n * 0.05, 0.04, 6), rod(foot + V(0, 0, -0.5), c - n * 0.05 + V(0, 0, -0.3), 0.03, 6)]))
        m.add("reflector-hinge", "body", DARK, box(foot + V(0, sy * 0.06, -0.2), (0.24, 0.12, 0.6)))
        # its feed: a horn on the deck edge looking down into it
        f = V(0.0, sy * (BY / 2 - 0.12), fz)
        m.add("reflector-feed", "body", WHITE, frustum(f, f + V(0, sy * 0.15, 0.3), 0.07, 0.19, 12, caps=False))
        m.add("reflector-feed-in", "body", DARK, disc(f + V(0, sy * 0.03, 0.06), (0, 0, 1), 0.07, 10))  # in the horn's throat, clear of the deck blanket's tape

    # --- two wings out of the radiator faces: a drive, a long slender V yoke, a cross of five panels (three in line, two flanking the middle)
    zw = 0.0
    PL, PW, GAP, YOKE = 3.1, 2.5, 0.06, 2.8
    for sgn in (-1, 1):
        x0 = sgn * (BX / 2 + 0.04)
        m.add("sada", "body", DARK, frustum((x0, 0, zw), (x0 + sgn * 0.22, 0, zw), 0.14, 0.11, 12))
        xe = x0 + sgn * (0.22 + YOKE)
        for k in (-1, 1):
            m.add("yoke", "body", FRAME, rod((x0 + sgn * 0.22, 0, zw), (xe, 0, zw + k * PW * 0.42), 0.025, 6))
        m.add("yoke", "body", FRAME, rod((xe, 0, zw - PW * 0.45), (xe, 0, zw + PW * 0.45), 0.022, 6))
        cs = []
        xs = xe
        for i in range(3):
            cs.append((xs + sgn * PL / 2, zw))
            if i == 1:
                cs += [(xs + sgn * PL / 2, zw + k * (PW + GAP)) for k in (-1, 1)]
            xs += sgn * (PL + GAP)
        for xc, z in cs:
            m.add("panel-frame", "body", DARK, box((xc, 0, z), (PL, 0.03, PW), faces="xXzZ"))
            m.add("panel-back", "body", "#3A3F48", box((xc, 0, z), (PL, 0.03, PW), faces="y"))
            # the cell side FLUSH on the panel's own +Y face (models-milcom-2): cells, light lines and the dark rim in one plane
            flush_cells(m, (xc, 0.015, z), (0, 0, 1), (1, 0, 0), PW, PL, (4, 5), 0.025, 0.0525, CELL, LINE, rim_col=DARK)
        # hinges: in line, and the two flank panels' hinges to the middle one
        mid = xe + sgn * (PL + GAP + PL / 2)
        hs = [box((xe + sgn * (PL + GAP / 2), 0, zw + k * PW * 0.3), (GAP + 0.04, 0.04, 0.1)) for k in (-1, 1)]
        hs += [box((xe + sgn * (2 * PL + 1.5 * GAP), 0, zw + k * PW * 0.3), (GAP + 0.04, 0.04, 0.1)) for k in (-1, 1)]
        hs += [box((mid + j * PL * 0.3, 0, zw + k * (PW + GAP) / 2), (0.1, 0.04, GAP + 0.04)) for j in (-1, 1) for k in (-1, 1)]
        m.add("hinge", "body", DARK, merge(hs))
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#1C1E22"): DARK, (None, "#9AA1AB"): FRAME,
                       (None, "#3A3F48"): DARK, (None, "#1A2230"): DARK, (None, "#B9BEC6"): FRAME, (None, "#3A3F48"): DARK,
                       ("body", "#8E959F"): FRAME, (None, "#E8E6DE"): WHITE, ("foil", "#D6B25C"): FOIL_GOLD[0]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
