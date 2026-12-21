"""EUTELSAT QUANTUM (ESA partnership project; Airbus payload, SSTL platform), launched 2021-07-30 on an Ariane 5: the first
software-reconfigurable commercial telecommunications satellite.

Metres, the app's axes for a satellite: +Z the Earth deck, +X the wing axis (the north and south radiator faces), +Y the side the cells
face; the gold faces square to Y carry the two reflectors. The origin is the body's centre.

PUBLISHED: about 3.5 t at launch, a Ku-band payload of about 5 kW with eight independently reconfigurable beams, the ELSA+ active
(electronically steerable) antenna built by Airbus in Madrid, the platform built by SSTL in Guildford on its GMP-T bus with conventional
(chemical) propulsion (ESA articles "Reprogrammable satellite takes shape" 2019, "Active antenna ready to ship" 2019, "Reprogrammable
satellite completes radio-frequency tests" 2020, esa.int; Gunter's Space Page, space.skyrocket.de/doc_sdat/eutelsat-quantum.htm);
2.5 m long, 2.5 m across, 17 m span (J. McDowell's GCAT).
READ OFF PICTURES, LOOKED AT ONLY (ESA/Airbus photographs: the satellite after mating of payload and service modules, 2019; in the
radio-frequency test chamber, whole and in detail, 2020, esa.int multimedia; the artist's view as shown by Gunter's Space Page): a box with
broad silver radiators on the north and south faces carrying small dark fittings, gold blanket elsewhere; on the Earth deck a gold-wrapped
payload block whose face carries the ELSA+ array, a grey square of tiles; two hexagonal clusters of nineteen bronze horns on the deck
feeding two deployed reflectors, one each side, white sunshields on their fronts and black crinkled blanket on their backs, on white
support frames; a gold-wrapped mast with an antenna at the deck's corner; two wings of three panels, blue cells, gold edge lines.
OURS (not published): the body 2.4 x 2.4 x 2.0 m and the payload block 1.9 x 1.9 x 0.5 m (inside the cited 2.5 m), the array's
1.0 x 0.9 m and its 8 x 7 tiles, the reflectors' 1.8 m and their places, the horn clusters' places and aim, the mast, the apogee engine
and thrusters, the panels 2.0 x 1.7 m on a 0.9 m yoke (so the span is about the cited 17 m).
"""
import flib
from flib import *  # noqa: F401,F403
from glib import dish_parts, engine, thrusters

FILE_ID = "eutelsat-quantum"
BX, BY = 2.4, 2.4
Z0, Z1 = -1.2, 0.8         # the platform; the payload block sits on it to Z1 + 0.5
ZP = Z1 + 0.5
GOLD2 = FOIL_GOLD[:2]
WHITE = "#E6E8EA"
OSR = "#C4CBD3"
FRAME = "#8F97A3"
DARK = "#25282F"
BRONZE = "#9C7A48"
ELSA = "#6E747E"
CELL = "#24407F"
LINE = "#C9A24A"


def build():
    m = Model(FILE_ID)
    zc = (Z0 + Z1) / 2
    H = Z1 - Z0
    m.add("structure", "body", DARK, box((0, 0, zc), (BX - 0.02, BY - 0.02, H - 0.02)))
    # gold east and west faces and aft end; silver north and south radiators with dark fittings
    for sy in (-1, 1):
        u, v = ((1, 0, 0), (0, 0, 1)) if sy < 0 else ((0, 0, 1), (1, 0, 0))
        su, sv = (BX, H) if sy < 0 else (H, BX)
        blanket(m, "blanket", (0, sy * (BY / 2 + 0.01), zc), u, v, su, sv, GOLD2, seed=4 + sy, cut=0.22, crinkle=0.016, panels=(2, 2))
    blanket(m, "blanket", (0, 0, Z0 - 0.01), (0, 1, 0), (1, 0, 0), BY, BX, GOLD2, seed=9, cut=0.22, crinkle=0.012, panels=(2, 2))
    blanket(m, "blanket", (0, 0, Z1 + 0.01), (1, 0, 0), (0, 1, 0), BX, BY, GOLD2, seed=13, cut=0.22, crinkle=0.012, panels=(2, 2))
    for sx in (-1, 1):
        x = sx * (BX / 2 + 0.02)
        m.add("radiator", "body", OSR, box((x, 0, zc), (0.03, BY + 0.04, H)))
        fit = []
        for y in (-0.6, 0.0, 0.6):
            for z in (zc - 0.5, zc + 0.5):
                p = V(x + sx * 0.03, y, z)
                fit += [box(p, (0.03, 0.16, 0.03)), box(p, (0.03, 0.03, 0.16))]
        m.add("radiator-fitting", "body", DARK, merge(fit))
        m.add("radiator-seam", "body", FRAME, merge([box((x + sx * 0.016, 0, z), (0.003, BY, 0.012)) for z in np.linspace(Z0 + 0.4, Z1 - 0.4, 4)]))
        lugs(m, "lug", [V(x, y, z) for y in (-0.9, 0.9) for z in (Z0 + 0.3, Z1 - 0.3)], (sx, 0, 0), size=(0.08, 0.06, 0.05), colour=DARK)
    harness(m, [(BX / 2 + 0.05, -1.0, Z0 + 0.1), (BX / 2 + 0.05, -1.0, zc), (BX / 2 + 0.05, -0.5, Z1 - 0.1)], r=0.014, colour=FRAME)

    # the payload block on the deck, gold, the ELSA+ active array on its Earth face
    m.add("payload", "body", DARK, box((0, 0, (Z1 + ZP) / 2), (1.88, 1.88, ZP - Z1 - 0.02)))
    blanket_box(m, "blanket", (0, 0, (Z1 + ZP) / 2), (1.9, 1.9, ZP - Z1), GOLD2, faces="xXyYZ", seed=21, cut=0.2, crinkle=0.012)
    ez = ZP + 0.03
    m.add("elsa-plate", "body", ELSA, box((0.1, 0, ez), (1.0, 0.9, 0.05)))
    tiles = []
    for i in range(8):
        for j in range(7):
            tiles.append(box((0.1 - 0.45 + 0.9 * (i + 0.5) / 8, -0.4 + 0.8 * (j + 0.5) / 7, ez + 0.03), (0.095, 0.095, 0.012), faces="Z"))
    m.add("elsa-tile", "body", DARK, merge(tiles))
    m.add("elsa-frame", "body", FRAME, merge([rod(V(0.1 + a * 0.52, -0.47, ez + 0.03), V(0.1 + a * 0.52, 0.47, ez + 0.03), 0.02, 4) for a in (-1, 1)]
                                            + [rod(V(-0.42, b * 0.47, ez + 0.03), V(0.62, b * 0.47, ez + 0.03), 0.02, 4) for b in (-1, 1)]))

    # two reflectors, one off each gold face near the deck, white sunshield fronts, black blanket backs, white support frames; each fed
    # by a hexagonal cluster of nineteen bronze horns on the deck
    for sy in (-1, 1):
        c = V(-0.25 * sy, sy * (BY / 2 + 1.05), Z1 + 0.35)
        n = unit(V(0.1 * sy, -0.75 * sy, 0.6))
        front, back, rim, R = dish_parts(c, n, 0.9, 0.9, 0.2, up=(1, 0, 0), seg=24, rings=4)
        m.add("reflector", "body", WHITE, back)        # the concave face (see eurostar_neo_hotbird.reflector)
        m.add("reflector-back", "foil", FOIL_BLACK[0], front)
        m.add("reflector-rim", "body", FRAME, rim)
        foot = V(-0.25 * sy, sy * (BY / 2 + 0.03), Z1 - 0.4)
        b = c - n * 0.1
        d = foot - c
        d = unit(d - np.dot(d, n) * n)
        e = np.cross(n, d)
        rp = c + d * 0.86 + n * 0.17      # the rim point nearest the face: the support meets the reflector there, not through it
        m.add("reflector-support", "body", WHITE, merge([box(foot + V(0, sy * 0.12, 0), (0.5, 0.24, 0.5)), rod(foot + V(0, sy * 0.2, 0.1), rp, 0.07, 6),
                                                       rod(foot + V(0.2, sy * 0.2, -0.15), rp + e * 0.35, 0.04, 5), rod(foot + V(-0.2, sy * 0.2, -0.15), rp - e * 0.35, 0.04, 5),
                                                       rod(rp, b + d * 0.3, 0.05, 5)]))
        # the horn cluster on the deck at the payload block's foot, looking up and out toward its reflector
        hc = V(0.55 * sy, sy * 1.02, Z1 + 0.03)
        w = unit(c + n * 0.4 - hc)
        Rh = up_frame(w, (1, 0, 0))
        m.add("horn-base", "body", FRAME, prism(hc, w, 6, 0.62, 0.08, start=Rh[:, 0]))
        horns, mouths = [], []
        for q in range(-2, 3):
            for r_ in range(-2, 3):
                if abs(q + r_) > 2:
                    continue
                off = Rh[:, 0] * 0.12 * (q + r_ / 2) + Rh[:, 1] * 0.12 * (r_ * 0.866)
                p = hc + w * 0.08 + off
                horns.append(frustum(p, p + w * 0.22, 0.035, 0.058, 8, caps=False))
                mouths.append(disc(p + w * 0.2, w, 0.05, 8))
        m.add("horn", "body", BRONZE, merge(horns))
        m.add("horn-mouth", "body", DARK, merge(mouths))
    # the gold-wrapped mast at the deck's corner with its antenna, star trackers, an omni
    a = V(-1.05, 0.95, Z1 + 0.02)
    t = a + V(-0.05, 0.05, 1.1)
    m.add("mast", "foil", FOIL_GOLD[0], rod(a, t, 0.04, 6))
    m.add("mast-antenna", "body", WHITE, frustum(t, t + V(0, 0, 0.2), 0.09, 0.03, 10))
    m.add("mast-foot", "body", DARK, box(a + V(0, 0, 0.06), (0.16, 0.16, 0.12)))
    tracker(m, (-0.95, -1.0, Z1 + 0.02), (-0.3, -0.3, 1), up=(0, 1, 0))
    tracker(m, (-0.7, -1.05, Z1 + 0.02), (0.1, -0.5, 1), up=(0, 1, 0))
    m.add("omni", "body", FRAME, rod((1.0, -0.95, Z1 + 0.02), (1.0, -0.95, Z1 + 0.4), 0.02, 5))
    m.add("omni-tip", "body", WHITE, frustum((1.0, -0.95, Z1 + 0.4), (1.0, -0.95, Z1 + 0.55), 0.05, 0.0, 8, caps=False))

    # the aft end: adapter ring, apogee engine, thrusters at the corners
    m.add("adapter", "body", FRAME, frustum((0, 0, Z0 - 0.02), (0, 0, Z0 - 0.2), 0.58, 0.6, 24, caps=False))
    m.add("adapter-flange", "body", DARK, disc((0, 0, Z0 - 0.2), (0, 0, -1), 0.64, 24, r_in=0.54))
    engine(m, (0, 0, Z0 - 0.02), r_throat=0.06, r_exit=0.22, length=0.45, foil=FOIL_GOLD[0])
    thrusters(m, [((sx * 1.0, sy * 1.0, Z0 - 0.02), (sx * 0.3, sy * 0.3, -1)) for sx in (-1, 1) for sy in (-1, 1)], r=0.035)

    # two wings of three panels: drive, yoke, blue cells with gold edge lines
    PL, PW, GAP, YOKE = 2.0, 1.7, 0.05, 0.9
    zw = zc
    for sgn in (-1, 1):
        x0 = sgn * (BX / 2 + 0.04)
        m.add("sada", "body", DARK, frustum((x0, 0, zw), (x0 + sgn * 0.25, 0, zw), 0.12, 0.1, 12))
        xe = x0 + sgn * (0.25 + YOKE)
        for k in (-1, 1):
            m.add("yoke", "body", FRAME, rod((x0 + sgn * 0.25, 0, zw), (xe, 0, zw + k * PW * 0.42), 0.025, 6))
        m.add("yoke", "body", FRAME, rod((xe, 0, zw - PW * 0.45), (xe, 0, zw + PW * 0.45), 0.022, 6))
        xs = xe
        for i in range(3):
            xc = xs + sgn * PL / 2
            m.add("panel-frame", "body", LINE, box((xc, 0, zw), (PL, 0.03, PW), faces="xXzZY"))
            m.add("panel-back", "body", DARK, box((xc, 0, zw), (PL, 0.03, PW), faces="y"))
            t_ = []
            na, nb = 3, 4
            cw, ch = (PW - 0.06) / na, (PL - 0.06) / nb
            for a_ in range(na):
                for b_ in range(nb):
                    t_.append(grid((xc - PL / 2 + 0.03 + ch * (b_ + 0.5), 0.02, zw - PW / 2 + 0.03 + cw * (a_ + 0.5)), (0, 0, 1), (1, 0, 0), cw - 0.02, ch - 0.02))
            m.add("solar-panel", "solar-panel", CELL, merge(t_))
            if i < 2:
                m.add("hinge", "body", DARK, merge([box((xs + sgn * (PL + GAP / 2), 0, zw + k * PW * 0.3), (GAP + 0.04, 0.04, 0.08)) for k in (-1, 1)]))
            xs += sgn * (PL + GAP)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#1C1E22"): DARK, (None, "#9AA1AB"): FRAME,
                       (None, "#3A3F48"): DARK, (None, "#1A2230"): DARK, (None, "#B9BEC6"): FRAME, (None, "#24272E"): DARK, (None, "#6C737E"): FRAME,
                       (None, "#7B6A55"): BRONZE, ("body", "#8E959F"): FRAME, (None, "#E8E6DE"): WHITE, ("foil", "#D6B25C"): FOIL_GOLD[0],
                       ("foil", FOIL_GOLD[0]): FOIL_GOLD[0], ("foil", "#C9A24A"): FOIL_GOLD[0]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
