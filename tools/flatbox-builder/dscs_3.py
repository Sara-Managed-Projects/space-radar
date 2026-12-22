"""DSCS III (Defense Satellite Communications System III; GE Astro Space, later Lockheed Martin), launched 1982-2003: on the map
USA 134 (B13), USA 153 (B11), USA 167 (A3) and USA 170 (B6).

Metres, the app's axes: +Z the Earth deck (the maker's +Z), +X the wing axis (the maker's north-south, its Y), +Y along the orbit
(the maker's X). The origin is the body's centre.

PUBLISHED: the body 2.1 x 1.9 x 2.0 m (JPL QuickLook, space.jpl.nasa.gov/msl/QuickLooks/dscs3QL.html; the Air Force fact sheet gives
1.8 x 1.8 x 2.1 m) and the span 11.5 m, 38 ft (Air Force fact sheet, archived at webarchive.library.unt.edu ... factsheet.asp?fsID=95;
GCAT's 9.5 m is not used); two wings, 1700 W at the start of life; the antennas: a steerable 61-beam receive lens, two steerable 19-beam
transmit lenses, two earth-coverage receive and two transmit horns, a gimballed dish, the single-channel transponder's transmit and
receive antennas, two S-band TT&C antennas, an Earth sensor (Gunter's Space Page; the USAF 'Diagram of the DSCS III satellite').
READ OFF PICTURES, LOOKED AT ONLY (all US Air Force / NASA, public domain): the USAF photograph of a finished craft in the clean room
(Wikimedia Commons 'DSCS-3 2.jpg', from AFD-060912-025): a box under gold blanket, the Earth deck crowded with the lenses as deep gold
drums capped by flat white sunshields (the 61-beam one largest, low on the deck; the two 19-beam ones side by side above it), a white
cup with a crossed dipole (the single-channel antenna), small white-capped horns at the deck's edge, the gimballed dish standing up at
the deck's top edge; the north and south faces covered by a grid of dark mirror tiles (optical solar reflectors); the USAF diagram:
each wing a long A-frame truss and two panels, a big adapter ring on the anti-Earth face; NASA's STS-51-J photograph of B4/B5 in the bay
(the same white-capped deck). An early USAF painting shows the lenses bare (gold waveguide stacks); all flown craft we see wear the
white shields, so Block A and the B-SLEP craft are drawn the same.
OURS (not published): every antenna's place and size on the deck, the drums' depth, the horns' count on the deck edge, the radiator
grid, the truss's length (1.1 m), the panels' size (1.5 x 1.7 m), the adapter ring, the thruster clusters.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "dscs-3"
BX, BY, BZ = 1.9, 2.0, 2.1
SPAN = 11.5
WHITE = "#E9EAE6"
DARK = "#2A2D33"
GREY = "#8F97A3"
SILVER = "#C3C9D0"
OSR = "#3B4A66"
GOLD = FOIL_GOLD


def lens(m, c, r, depth, seed, label):
    """A lens antenna: a gold-blanketed drum standing off the deck, a white sunshield over its face, a grey rim."""
    c = V(c)
    top = c + V(0, 0, depth)
    m.add(label + "-drum", "foil", GOLD[seed % 3], frustum(c, top, r * 0.94, r, 16, caps=False))
    m.add(label + "-rim", "body", GREY, frustum(top - V(0, 0, 0.03), top + V(0, 0, 0.005), r * 1.02, r * 1.02, 16, caps=False))
    m.add(label + "-shield", "body", WHITE, disc(top + V(0, 0, 0.006), (0, 0, 1), r * 1.0, 16))


def horn(m, base, axis, r, length, label="ec-horn"):
    b, w = V(base), unit(V(axis))
    m.add(label, "foil", GOLD[1], frustum(b, b + w * length, r * 0.55, r, 10, caps=False))
    m.add(label + "-cap", "body", WHITE, disc(b + w * (length + 0.004), w, r, 10))


def build():
    m = Model("dscs-3")
    zf = BZ / 2
    # THE BODY: structure, gold blanket on the E/W faces and the anti-Earth face, the deck in gold too; radiators N and S.
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.06, BY - 0.06, BZ - 0.06)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), GOLD, faces="yYzZ", seed=3, cut=0.3, crinkle=0.014)
    for sx in (-1, 1):
        x = sx * (BX / 2 + 0.01)
        m.add("radiator-frame", "body", SILVER, box((x, 0, 0), (0.02, BY, BZ), faces="xX"))
        tiles = []
        nu, nv = 5, 6
        for i in range(nu):
            for j in range(nv):
                if sx > 0 and i == 2 and j in (2, 3):
                    continue    # the hole round the drive
                y = -BY / 2 + 0.08 + (BY - 0.16) * (i + 0.5) / nu
                z = -BZ / 2 + 0.08 + (BZ - 0.16) * (j + 0.5) / nv
                tiles.append(box((x + sx * 0.012, y, z), (0.006, (BY - 0.16) / nu - 0.04, (BZ - 0.16) / nv - 0.04), faces="X" if sx > 0 else "x"))
        m.add("osr", "mirror", OSR, merge(tiles))
        for y in (-BY / 2 + 0.02, BY / 2 - 0.02):
            for z in (-BZ / 2 + 0.25, BZ / 2 - 0.25):
                m.add("sa-retention", "body", GREY, box((x + sx * 0.05, y, z), (0.08, 0.06, 0.1)))
    for sy in (-1, 1):
        m.add("sun-sensor", "body", WHITE, box((BX / 2 - 0.15, sy * (BY / 2 + 0.05), zf - 0.25), (0.08, 0.06, 0.06)))
    # anti-Earth face: the adapter ring and its fittings, thruster clusters at the corners
    zb = -zf - 0.02
    m.add("adapter", "body", SILVER, frustum((0, 0, zb), (0, 0, zb - 0.2), 0.78, 0.74, 24, caps=False))
    m.add("adapter-in", "body", DARK, frustum((0, 0, zb - 0.2), (0, 0, zb), 0.72, 0.76, 24, caps=False))
    m.add("adapter-lip", "body", GREY, disc((0, 0, zb - 0.2), (0, 0, -1), 0.8, 24, r_in=0.72))
    m.add("adapter-fit", "body", DARK, merge([box((0.76 * math.cos(a), 0.76 * math.sin(a), zb - 0.095), (0.1, 0.1, 0.19)) for a in [k * math.pi / 4 for k in range(8)]]))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), zb)
            m.add("thruster-block", "body", WHITE, box(p + V(0, 0, -0.05), (0.14, 0.14, 0.1)))
            m.add("thruster", "body", DARK, merge([frustum(p + V(0, 0, -0.1), p + V(0, 0, -0.18), 0.02, 0.04, 8, caps=False),
                                                  frustum(p + V(sx * 0.07, 0, -0.05), p + V(sx * 0.15, 0, -0.05), 0.02, 0.035, 8, caps=False)]))
    # THE EARTH DECK (photo: right = +X, up = +Y)
    zd = zf + 0.02
    lens(m, (-0.2, -0.38, zd), 0.56, 0.5, 0, "rx-lens-61")
    lens(m, (-0.5, 0.52, zd), 0.37, 0.4, 1, "tx-lens-19")
    lens(m, (0.28, 0.52, zd), 0.37, 0.4, 2, "tx-lens-19")
    # the single-channel transponder's cup with its crossed dipole
    sc = V(0.62, -0.12, zd)
    cup = frustum(sc + V(0, 0, 0.12), sc + V(0, 0, 0.32), 0.1, 0.28, 16, caps=False)
    m.add("sct-cup", "body", WHITE, cup)
    m.add("sct-cup", "body", WHITE, (cup[0], cup[1][:, ::-1]))
    m.add("sct-cup-in", "body", "#C9CCC8", disc(sc + V(0, 0, 0.13), (0, 0, 1), 0.07, 12))
    m.add("sct-base", "foil", GOLD[2], frustum(sc, sc + V(0, 0, 0.12), 0.1, 0.08, 10))
    m.add("sct-dipole", "body", GREY, merge([rod(sc + V(-0.22, 0, 0.3), sc + V(0.22, 0, 0.3), 0.01, 4),
                                             rod(sc + V(0, -0.22, 0.3), sc + V(0, 0.22, 0.3), 0.01, 4),
                                             rod(sc + V(0, 0, 0.12), sc + V(0, 0, 0.3), 0.015, 5)]))
    # earth-coverage horns on the deck's left edge, the S-band TT&C cones, the Earth sensor
    for p in ((-0.86, 0.05), (-0.86, -0.22), (-0.78, -0.82), (0.55, -0.85)):
        horn(m, (p[0], p[1], zd), (0, 0, 1), 0.075, 0.38)
    for p in ((0.82, 0.22), (0.82, -0.6)):
        m.add("tt&c", "body", WHITE, frustum((p[0], p[1], zd), (p[0], p[1], zd + 0.22), 0.06, 0.02, 10))
    m.add("earth-sensor", "body", DARK, box((0.45, -0.55, zd + 0.06), (0.16, 0.12, 0.12)))
    m.add("earth-sensor-eye", "body", GREY, frustum((0.45, -0.55, zd + 0.12), (0.45, -0.55, zd + 0.17), 0.04, 0.05, 10, caps=False))
    harness(m, [(-0.2, 0.12, zd), (-0.1, 0.12, zd + 0.02), (0.3, 0.05, zd + 0.02), (0.62, -0.12, zd)], r=0.018, colour="#B9BEC6")
    # the gimballed dish standing up on the deck's +Y edge
    m.add("gda-mast", "body", GREY, box((-0.1, BY / 2 - 0.12, zd + 0.15), (0.1, 0.1, 0.3)))
    gimbal_dish(m, "gda", (-0.1, BY / 2 - 0.12, zd + 0.3), (0, 0.25, 1), 0.33, 0.12, arm=0.12, dish_col=WHITE, back_col=SILVER, arm_col=DARK)
    # TWO WINGS: an A-frame truss (1.1 m) and two panels each, 11.5 m tip to tip
    n, yoke, pw = 2, 1.1, 1.8
    plen = (SPAN / 2 - BX / 2 - 0.22 - yoke - 0.05) / n
    for sgn in (-1, 1):
        array_wing_flush(m, sgn, sgn * (BX / 2 + 0.02), n, plen, pw, (6, 6), yoke=yoke, cell_col="#253A6A", frame_col=SILVER, back_col="#3A3F48", line_col="#8E9AB0", z=0.0)
        x0 = sgn * (BX / 2 + 0.24)
        xe = sgn * (BX / 2 + 0.24 + yoke)
        m.add("yoke-brace", "body", SILVER, merge([rod((x0, 0, 0), (xe, k * 0.25, 0), 0.015, 5) for k in (-1, 1)]))
    return palette(m, {(None, "#8E9AB0"): GREY, (None, "#8E959F"): GREY, (None, "#B9BEC6"): SILVER, (None, "#C9CCC8"): WHITE,
                       (None, "#3A3F48"): DARK, (None, "#1C1E22"): DARK, (None, "#7B6A55"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
