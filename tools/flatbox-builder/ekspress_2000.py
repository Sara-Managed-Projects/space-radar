"""Ekspress-AM5 (ISS Reshetnev, Ekspress-2000 bus, MDA payload), at 140 E from December 2013: EXPRESS-AM5 (39487).
The same builder with am6=True makes Ekspress-AM6 (ekspress_am6.py, EUTELSAT 53A, 40277): the one visible difference is a second
steerable Ku-band dish on the Earth deck.

Metres, the app's axes for a satellite: +Z the Earth deck (the bus's long axis, the launch axis), +X the wing axis (the north and south
radiator faces the wings leave from), +Y the side the cells face; the two gold faces square to Y are the east and west faces that carry
the two large deployable reflectors. The origin is the body's centre.

PUBLISHED: the Ekspress-2000 bus by ISS Reshetnev with an MDA payload, two deployable arrays, plasma thrusters (GCAT, CC BY 4.0;
Wikipedia 'Ekspress AM5' and 'Ekspress-AM6'); AM5: 3,400 kg, a 1,070 kg payload of C-, Ku-, Ka- and L-band
transponders, "five-section solar panels" of 84 m2 spanning more than 33 m, four SPD-100V thrusters, about 7.7 m tall stowed
(RussianSpaceWeb, russianspaceweb.com/proton_ekspress_am5.html); AM6: 3,358 kg, 72 transponders, 11 antennas among them "a three-mirror
dish" for the Ka-band and "two steerable antennas (one more than on Ekspress-AM5)" for the Ku-band, 88 m2 of arrays, more than 33 m span,
7,702.5 mm tall (russianspaceweb.com/ekspress-am6.html); 6.0 m long, 2.0 m across, 27 m span, "Cyl + 2 Pan" (J. McDowell's GCAT).
READ OFF PICTURES, LOOKED AT ONLY: ISS Reshetnev's render of AM6 in orbit (RussianSpaceWeb iss_render_2.jpg), A. Zak's model picture (RussianSpaceWeb orbit_1.jpg), Reshetnev's AM5 assembly photograph and Khrunichev's photographs
of AM5 on the Briz-M and AM6 before encapsulation (RussianSpaceWeb): a long box, gold blanket on the east, west and end faces, silver
radiators on the north and south faces; a large pale reflector beside each gold face on a hinged arm (one stowed with a gold-taped frame
on its back); on the Earth deck a crowd of smaller pale dishes, a gold-wrapped tower and a faceted silver horn cover; each wing on a long
slender V yoke, then three panels in line with two more flanking the middle one (a cross), deep blue cells; a dark lattice adapter cone.
OPEN PHOTOGRAPHS, COMPARED WITH: the maker's display model of Ekspress-AM5 at Madrid, 2011 (Wikimedia Commons, 'Express-AM5
Satellite.jpg', Andrzej Olchawa, CC BY-SA 2.0) and the same model at CeBIT 2011 (Commons, 'CeBIT 2011 Samstag PD 104.JPG', CC BY-SA
3.0): the long box, the cross-shaped five-panel wings, the deck crowd of horns and dishes. The display model carries four large
reflectors, two past each side face; the maker's later render of the flight craft shows one past each, and the render is followed.
REDRAWN 22 Dec 2026 (the licence rule): checked against those pictures; no picture from a source this repository no longer uses is
drawn from.
OURS (not published): the body 2.2 x 2.4 x 5.0 m (the 6 m and 7.7 m include the deck antennas), the radiators' outlines, every antenna's
size and place (the side reflectors 2.4 m, the steerable dishes 1.1 m, the Ka three-mirror set), the panels 3.4 x 2.5 m (3.5 m on AM6)
on a 5.3 m yoke (so ten panels make the cited 84/88 m2 and the span is over 33 m), the trackers, sensors, thruster blocks and harness.
"""
import flib
from flib import *  # noqa: F401,F403
from flatface import blanket, tracker  # noqa: E402 (flush versions)
from glib import dish_parts
from clib import dish
from flatface import flush_panel

FILE_ID = "ekspress-2000"
BX, BY = 2.2, 2.4
Z0, Z1 = -2.6, 2.4            # far end, Earth deck
ZM = -0.3                     # payload module over service module
GOLD2 = FOIL_GOLD[:2]
WHITE = "#E4E6E8"
GREY = "#A9AFB7"              # the grey shells of the deck dishes in the photographs
OSR = "#C3CAD3"
FRAME = "#8F97A3"
DARK = "#24272E"
CELL = "#24407F"


def fixed_dish(m, c, n, r, foot, col=WHITE, label="deck-dish"):
    """A fixed offset dish: the shell, its rim, two struts to a foot on the deck."""
    c, n = V(c), unit(V(n))
    m.add(label, "body", col, dish(c, n, r, r * 0.3, seg=20))
    m.add(label + "-rim", "body", FRAME, torus(c + n * r * 0.3, n, r, 0.015, 20, 4))
    m.add(label + "-strut", "body", FRAME, merge([rod(V(foot) + V(k * 0.12, 0, 0), c - n * 0.02 + V(k * r * 0.4, 0, 0), 0.025, 5) for k in (-1, 1)]))


def build(am6=False):
    m = Model("ekspress-am6" if am6 else FILE_ID)
    zc = (Z0 + Z1) / 2
    m.add("structure", "body", DARK, box((0, 0, zc), (BX - 0.08, BY - 0.08, Z1 - Z0 - 0.08), faces="xX"))   # the blankets cover the rest
    # --- gold blanket: east and west faces (payload and service modules, a band where they meet), the far end, the Earth deck
    blanket_box(m, "blanket", (0, 0, (ZM + Z1) / 2), (BX, BY, Z1 - ZM), GOLD2, faces="yYZ", seed=3, cut=0.24, crinkle=0.016, panels=(2, 2))
    blanket_box(m, "blanket", (0, 0, (Z0 + ZM) / 2), (BX, BY, ZM - Z0), GOLD2, faces="yYz", seed=9, cut=0.24, crinkle=0.016, panels=(2, 2))
    for sy in (-1, 1):
        m.add("module-band", "body", FRAME, box((0, sy * (BY / 2 + 0.025), ZM), (BX + 0.02, 0.03, 0.08)))

    # --- north and south: broad framed silver radiators, flaring past the Earth end; units and lugs on them
    RY = BY / 2 + 0.1
    for sx in (-1, 1):
        x = sx * (BX / 2 + 0.02)
        out = [V(x, -RY, Z0 + 0.05), V(x, RY, Z0 + 0.05), V(x, RY, Z1 + 0.05), V(x, RY - 0.3, Z1 + 0.5), V(x, -RY + 0.3, Z1 + 0.5), V(x, -RY, Z1 + 0.05)]
        m.add("radiator", "body", OSR, plate(out, 0.025, (sx, 0, 0)))
        fr = [rod(out[i] + V(sx * 0.03, 0, 0), out[(i + 1) % len(out)] + V(sx * 0.03, 0, 0), 0.022, 4) for i in range(len(out))]
        fr += [rod(V(x + sx * 0.035, -RY, z), V(x + sx * 0.035, RY, z), 0.012, 4) for z in (-1.7, -0.9, ZM, 0.5, 1.4)]
        fr += [rod(V(x + sx * 0.035, y, Z0 + 0.05), V(x + sx * 0.035, y, Z1 + 0.05), 0.008, 4) for y in (-0.6, 0.6)]
        m.add("radiator-frame", "body", FRAME, merge(fr))
        m.add("radiator-unit", "body", DARK, merge([box(V(x + sx * 0.06, y, z), (0.1, 0.22, 0.18)) for y, z in ((-0.45, 1.0), (0.4, 1.8), (0.55, -1.5), (-0.6, -2.1))]))
        lugs(m, "lug", [V(x + sx * 0.02, y * (RY - 0.08), z) for y in (-1, 1) for z in (-2.1, -0.3, 1.6)], (sx, 0, 0), colour=DARK)

    # --- the far end: the dark lattice adapter cone, plasma thruster blocks at the corners
    m.add("adapter", "body", DARK, frustum((0, 0, Z0 - 0.02), (0, 0, Z0 - 0.45), 0.95, 0.66, 28, caps=False))
    m.add("adapter-ring", "body", FRAME, merge([torus((0, 0, z), (0, 0, 1), r, 0.02, 28, 4) for z, r in ((Z0 - 0.45, 0.66), (Z0 - 0.24, 0.8))]))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * 0.82, sy * 0.92, Z0 - 0.02)
            m.add("spt-block", "body", FRAME, box(p + V(0, 0, -0.07), (0.3, 0.22, 0.14)))
            d = unit(V(sx * 0.3, sy * 0.2, -1))
            for k in (-1, 1):
                q = p + V(k * 0.08, 0, -0.14)
                m.add("spt", "body", WHITE, frustum(q, q + d * 0.12, 0.055, 0.06, 10))
                m.add("spt-exit", "body", DARK, disc(q + d * 0.127, d, 0.04, 10))
    harness(m, [(-0.8, -BY / 2 - 0.03, Z0 + 0.1), (-0.8, -BY / 2 - 0.03, ZM), (-0.35, -BY / 2 - 0.03, ZM + 0.6), (-0.35, -BY / 2 - 0.03, 1.2)], r=0.018, colour=FRAME)
    for sy in (-1, 1):
        y = sy * (BY / 2 + 0.02)
        lugs(m, "lug", [V(x, y, z) for x in (-0.8, 0.8) for z in (-2.2, -1.0, 2.1)], (0, sy, 0), size=(0.12, 0.1, 0.08), colour=DARK)
        m.add("face-unit", "body", FRAME, merge([box(V(x, y + sy * 0.05, z), (0.22, 0.1, 0.14)) for x, z in ((0.5, -1.6), (-0.5, -0.9), (0.6, 1.6))]))

    # --- the two large reflectors on hinged arms beside the east and west faces, with their feeds on the deck edge
    for sy in (-1, 1):
        foot = V(0.0, sy * (BY / 2 + 0.03), 0.3)
        c = V(0.0, sy * (BY / 2 + 1.55), 1.25)
        n = unit(V(0, -sy * 0.75, 1.0))
        front, back, rim, _ = dish_parts(c, n, 1.2, 1.2, 0.34, up=(1, 0, 0), seg=24, rings=4)
        front, back = (front[0], front[1][:, ::-1]), (back[0], back[1][:, ::-1])   # the pale face on the concave side, toward the feed
        m.add("reflector", "body", WHITE, front)
        m.add("reflector-back", "foil" if sy < 0 else "body", FOIL_GOLD[1] if sy < 0 else GREY, back)
        m.add("reflector-rim", "body", FRAME, rim)
        if sy < 0:   # the gold-taped back frame seen on the stowed reflector
            m.add("reflector-frame", "foil", FOIL_GOLD[0], merge([torus(c - n * 0.06, n, r, 0.035, 24, 4) for r in (0.55, 1.0)]))
        m.add("reflector-arm", "body", FRAME, merge([rod(foot, c - n * 0.08, 0.045, 6), rod(foot + V(0, 0, -0.6), c - n * 0.08 + V(0, 0, -0.4), 0.03, 6)]))
        m.add("reflector-hinge", "body", DARK, box(foot + V(0, sy * 0.06, -0.25), (0.26, 0.12, 0.7)))
        f = V(0.0, sy * (BY / 2 - 0.15), Z1 + 0.02)
        m.add("feed-tower", "foil", FOIL_GOLD[0], box(f + V(0, 0, 0.3), (0.2, 0.2, 0.6)))
        m.add("reflector-feed", "body", WHITE, frustum(f + V(0, 0, 0.6), f + V(0, sy * 0.2, 0.9), 0.08, 0.2, 12, caps=False))
        m.add("reflector-feed-in", "body", DARK, disc(f + V(0, sy * 0.1, 0.75), unit(V(0, sy * 0.66, 1)), 0.12, 10))

    # --- the Earth deck: steerable Ku dish(es), the Ka three-mirror set on a gold tower, a fixed dish, the faceted silver horn cover
    fz = Z1 + 0.02
    gimbal_dish(m, "steer-dish", (0.7, 0.45, fz), (0.25, 0.2, 1), 0.55, 0.16, arm=0.4, dish_col=GREY, back_col=WHITE, arm_col=DARK)
    if am6:
        gimbal_dish(m, "steer-dish", (-0.7, 0.45, fz), (-0.25, 0.2, 1), 0.55, 0.16, arm=0.4, dish_col=GREY, back_col=WHITE, arm_col=DARK)
    else:   # AM5: a fixed pale dish where AM6 has its second steerable one
        fixed_dish(m, V(-0.75, 0.55, fz + 0.75), (-0.3, 0.25, 1), 0.45, (-0.75, 0.3, fz))
    # Ka: a gold-wrapped tower with the main mirror on top and two small sub-mirrors stepped down its side
    blanket_box(m, "blanket", (0.0, -0.3, fz + 0.45), (0.5, 0.5, 0.9), GOLD2, faces="xXyYZ", seed=21, cut=0.2, crinkle=0.012, panels=(1, 1))
    fixed_dish(m, V(0.0, -0.35, fz + 1.35), (0, 0.35, 1), 0.42, (0.0, -0.3, fz + 0.9), col=GREY, label="ka-dish")
    for k, (x, z) in enumerate(((0.32, 0.55), (-0.32, 0.75))):
        m.add("ka-mirror", "body", WHITE, dish(V(x, -0.3, fz + z), V(x * 2.5, -0.3, 0.6), 0.16, 0.04, seg=14))
    # the faceted silver horn cover (C-band) at the -Y edge, a small fixed dish beside it
    hc = V(0.65, -0.65, fz)
    m.add("horn-cover", "foil", FOIL_SILVER[0], frustum(hc, hc + V(0, 0, 0.7), 0.36, 0.2, 6))
    m.add("horn-cover", "foil", FOIL_SILVER[1], frustum(hc + V(0, 0, 0.7), hc + V(0, 0, 0.78), 0.2, 0.12, 6))
    fixed_dish(m, V(-0.7, -0.7, fz + 0.6), (-0.2, -0.4, 1), 0.38, (-0.7, -0.5, fz))
    m.add("earth-sensor", "body", WHITE, merge([box((x, 0.0, fz + 0.07), (0.16, 0.16, 0.14)) for x in (-0.3, 0.3)]))
    m.add("earth-sensor-eye", "body", DARK, merge([disc((x, 0.0, fz + 0.147), (0, 0, 1), 0.045, 8) for x in (-0.3, 0.3)]))
    tracker(m, (0.95, -1.05, fz), (0.3, -0.4, 1), up=(0, 1, 0))
    tracker(m, (-0.95, -1.05, fz), (-0.3, -0.4, 1), up=(0, 1, 0))
    m.add("omni", "body", FRAME, rod((0.6, 1.0, fz), (0.6, 1.0, fz + 0.4), 0.02, 6))
    m.add("omni-tip", "body", WHITE, frustum((0.6, 1.0, fz + 0.4), (0.6, 1.0, fz + 0.55), 0.05, 0.0, 8, caps=False))

    # --- two wings: a drive, a long slender V yoke, a cross of five panels (three in line, two flanking the middle one)
    zw = -0.6
    PL, PW, GAP, YOKE = (3.5 if am6 else 3.4), 2.5, 0.06, 5.3
    for sgn in (-1, 1):
        x0 = sgn * (BX / 2 + 0.04)
        m.add("sada", "body", DARK, frustum((x0, 0, zw), (x0 + sgn * 0.22, 0, zw), 0.14, 0.11, 12))
        xe = x0 + sgn * (0.22 + YOKE)
        m.add("yoke", "body", FRAME, merge([rod((x0 + sgn * 0.22, 0, zw), (xe, 0, zw + k * PW * 0.42), 0.025, 6) for k in (-1, 1)]
                                           + [rod((xe, 0, zw - PW * 0.45), (xe, 0, zw + PW * 0.45), 0.022, 6)]))
        cs, xs = [], xe
        for i in range(3):
            cs.append((xs + sgn * PL / 2, zw))
            if i == 1:
                cs += [(xs + sgn * PL / 2, zw + k * (PW + GAP)) for k in (-1, 1)]
            xs += sgn * (PL + GAP)
        for xc, z in cs:
            flush_panel(m, xc, z, PL, PW, (4, 5), CELL, FRAME, DARK, DARK, line=0.025, label="panel")
        mid = xe + sgn * (PL + GAP + PL / 2)
        hs = [box((xe + sgn * (j * PL + (j - 0.5) * GAP), 0, zw + k * PW * 0.3), (GAP + 0.04, 0.04, 0.1)) for j in (1, 2) for k in (-1, 1)]
        hs += [box((mid + j * PL * 0.3, 0, zw + k * (PW + GAP) / 2), (0.1, 0.04, GAP + 0.04)) for j in (-1, 1) for k in (-1, 1)]
        m.add("hinge", "body", DARK, merge(hs))
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#1C1E22"): DARK,
                       (None, "#3A3F48"): DARK, (None, "#1A2230"): DARK, (None, "#9AA1AB"): FRAME, (None, "#B9BEC6"): FRAME,
                       (None, "#8E959F"): FRAME, (None, "#E8E6DE"): WHITE, (None, "#E9EBEE"): WHITE, (None, "#C9CED6"): GREY,
                       ("foil", "#D6B25C"): FOIL_GOLD[0], ("foil", FOIL_SILVER[1]): FOIL_SILVER[0], ("body", "#C3CAD3"): OSR})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
