"""EKS "Tundra" (14F142, Kupol; RKK Energia's UKP/Viktoria bus, TsNII Kometa's payload module and BAO telescope), launched from 2015
as COSMOS 2510, 2518, 2541, 2546, 2552 and 2563 into Molniya-type orbits: a first build for the milcom batch.

Metres, the app's axes: the telescope looks at the Earth, so its sunshade points along +Z; the wings come out of +/-X, the cells on +Y.
The origin is near the middle of the box (the sunshade's rim is 2.15 m up, the bus's floor 1.85 m down).

PUBLISHED: 2550 kg; 4.0 m long, 2.0 m across, 10 m span, "Box + 2 Pan" (J. McDowell, GCAT, satcat rows 41032 and on); the bus is
RKK Energia's unpressurised Universal Space Platform (UKP) derived from Yamal's, the payload module is two sections, "A" below and
"B" above, with honeycomb panels and radiators, the On-Board Detection Equipment (BAO) telescope through both, a sunshade on the upper
part, SPD-100 thruster modules on the upper section, satellite-navigation antennas (ASN), steerable and phased-array antennas of the
radio link (BRTK) and low- and high-gain antennas of the control link (BKUPI) (B. Hendrickx, The Space Review, 8 Feb 2021,
https://www.thespacereview.com/article/4121/1, from Kometa's own papers and posters; A. Zak, https://www.russianspaceweb.com/eks-tundra.html).
READ OFF PICTURES, LOOKED AT ONLY (all rights reserved): Kometa's poster "Схема размещения средств МЦА" (exploded payload module,
russianspaceweb exploded_view_1.jpg and The Space Review 4121d.jpg), the two Kometa exploded drawings of the whole craft (The Space
Review 4121a.jpg and 4121c.jpg, from myshared.ru slide 903127), and Kometa's 2017 photograph of a Tundra in the plant (4121b.jpg, from
the VKR-01_2017 paper): a tall square box; on top a white sunshade flaring upward, dark inside and ringed with baffle vanes, an inner
baffle below it; light silver-beige blanket on the payload module with large white radiator panels on its faces, gold blanket lower
down; a steerable dish on a yellow arm on two faces (ONA BKUPI, the BRTK dishes), a square phased array with rows of red elements on a
long boom over one corner, small ASN dishes and masts on the top deck beside the shade, dark thruster modules at the upper corners,
red bent low-gain antennas, the wings leaving the lower part of the box.
OURS (not published): every size inside the 4.0 x 2.0 m box (the box 1.9 m square and 2.55 m tall, the sections' heights, the shade
1.3 to 1.6 m across and 1.4 m tall), the wings as two panels each (1.65 x 1.45 m, sized to GCAT's 10 m span), the dishes' and the
array's sizes and places, the vane count, the bus's star trackers and separation ring.
"""
import flib
from flib import *  # noqa: F401,F403
from milcom_flush import array_wing, tracker, blanket, blanket_box, gimbal_dish  # noqa: E402  (flush faces: models-milcom-2)

FILE_ID = "eks-tundra"
B = 1.9                     # the box across
Z0, ZA, ZB, Z1 = -1.85, -1.1, -0.3, 0.7   # the bus floor, the bus/section A join, A/B join, the top deck
ZT = 2.15                   # the sunshade's rim
R0, R1 = 0.64, 0.8          # the sunshade's foot and rim radii
WHITE = "#E8E9E6"
DARK = "#24272D"
GREY = "#8F97A3"
YELLOW = "#C9A030"
RED = "#A8452E"
SHADE_IN = "#3A3F48"


def build():
    m = Model(FILE_ID)
    h = B / 2
    # --- the box: a dark core, the bus in gold blanket, sections A and B in silver blanket, white radiator panels on their faces
    m.add("structure", "body", DARK, box((0, 0, (Z0 + Z1) / 2), (B - 0.07, B - 0.07, Z1 - Z0 - 0.06)))  # 35 mm inside the blankets
    blanket_box(m, "bus-blanket", (0, 0, (Z0 + ZA) / 2), (B, B, ZA - Z0), FOIL_GOLD, faces="xXyYz", seed=11, panels=(2, 1), crinkle=0.006)
    blanket_box(m, "pm-blanket", (0, 0, (ZA + Z1) / 2), (B, B, Z1 - ZA), FOIL_SILVER, faces="xXyYZ", seed=21, panels=(2, 2), crinkle=0.006)
    m.add("frame", "body", GREY, merge([box((0, 0, z), (B + 0.1, B + 0.1, 0.04), faces="xXyY") for z in (ZA, ZB, Z1 - 0.02)]))
    m.add("frame", "body", GREY, merge([box((sx * (h + 0.05), sy * (h + 0.05), (Z0 + Z1) / 2), (0.05, 0.05, Z1 - Z0)) for sx in (-1, 1) for sy in (-1, 1)]))
    rads = []
    for zc, hh in (((ZB + Z1) / 2, 0.85), ((ZA + ZB) / 2, 0.6)):
        for n, u in (((1, 0, 0), (0, 1, 0)), ((-1, 0, 0), (0, 1, 0)), ((0, 1, 0), (1, 0, 0)), ((0, -1, 0), (1, 0, 0))):
            c = V(n) * (h + 0.045) + V(0, 0, zc)
            for k in (-1, 1):
                rads.append(plate([c + V(u) * (k * 0.44 + s * 0.41) + V(0, 0, t * hh / 2) for s, t in ((-1, -1), (1, -1), (1, 1), (-1, 1))], 0.02, n))
    m.add("radiator", "body", WHITE, merge(rads))
    # the bus's floor: the adapter ring, the Yamal-type engine block, two star trackers on the bus's -Y face
    m.add("sep-ring", "body", GREY, torus((0, 0, Z0 - 0.04), (0, 0, 1), 0.6, 0.03, 28, 5))
    m.add("adapter", "body", DARK, frustum((0, 0, Z0 - 0.01), (0, 0, Z0 - 0.04), 0.62, 0.62, 28, caps=False))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * 0.7, sy * 0.7, Z0 - 0.02)
            m.add("rcs", "body", DARK, frustum(p, p - V(0, 0, 0.09), 0.025, 0.045, 8, caps=False))
    for x in (-0.45, 0.45):
        tracker(m, (x, -h - 0.02, Z0 + 0.35), (0, -1, -0.6))
    # --- the top deck: the sunshade (white outside, dark and vaned inside), the inner baffle's top, the telescope's dark eye
    zt = Z1 + 0.02
    m.add("shade-foot", "body", GREY, frustum((0, 0, zt - 0.02), (0, 0, zt + 0.08), R0 + 0.06, R0 + 0.04, 32))
    m.add("shade", "body", WHITE, frustum((0, 0, zt + 0.08), (0, 0, ZT), R0, R1, 32, caps=False))
    inner = frustum((0, 0, zt + 0.08), (0, 0, ZT), R0 - 0.015, R1 - 0.015, 32, caps=False)
    m.add("shade-inside", "body", SHADE_IN, (inner[0], inner[1][:, ::-1]))
    m.add("shade-lip", "body", WHITE, torus((0, 0, ZT), (0, 0, 1), R1 - 0.008, 0.016, 32, 4))
    vanes = []
    for k in range(1, 8):
        s = k / 8
        z = zt + 0.08 + (ZT - zt - 0.08) * s
        r = R0 + (R1 - R0) * s - 0.015
        vanes.append(disc((0, 0, z), (0, 0, 1), r, 32, r_in=r - 0.06))
        vanes.append(disc((0, 0, z - 0.004), (0, 0, -1), r, 32, r_in=r - 0.06))
    m.add("shade-vanes", "body", GREY, merge(vanes))
    m.add("baffle-floor", "body", DARK, disc((0, 0, zt + 0.1), (0, 0, 1), R0 - 0.02, 32, r_in=0.42))
    m.add("inner-baffle", "body", SHADE_IN, frustum((0, 0, zt + 0.1), (0, 0, zt + 0.3), 0.42, 0.42, 28, caps=False))
    m.add("telescope-eye", "mirror", "#1A2230", disc((0, 0, zt + 0.12), (0, 0, 1), 0.41, 28))
    m.add("shade-mark", "body", YELLOW, plate([V(0.06, -R0 - 0.11, zt + 0.9), V(0, -R0 - 0.11, zt + 0.98), V(-0.06, -R0 - 0.11, zt + 0.9), V(0, -R0 - 0.11, zt + 0.82)], 0.006, (0, -1, 0)))
    # ASN: a small dish on a mast and a short helix mast on the deck, the thruster modules (SPD-100) at the four top corners
    m.add("asn-mast", "body", YELLOW, rod((0.72, 0.15, zt), (0.72, 0.15, zt + 0.45), 0.015, 6))
    m.add("asn-dish", "body", WHITE, lathe(V(0.72, 0.15, zt + 0.45), (0, 1, 0.6), [(0.03 * (k / 4) ** 2, 0.11 * k / 4) for k in range(5)], 14))
    helix(m, (-0.75, 0.2, zt), (0, 0, 1), 0.35, 0.025, cup=0.05, radome=YELLOW, band="#7E4A2C", cup_col=GREY, bands=3, seg=8, label="mrl-asn")
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (h - 0.12), sy * (h - 0.12), zt)
            m.add("thruster-module", "body", DARK, box(p + V(0, 0, 0.07), (0.2, 0.2, 0.14)))
            m.add("spd-100", "body", GREY, merge([frustum(p + V(dx, dy, 0.14), p + V(dx, dy, 0.2), 0.045, 0.05, 10) for dx, dy in ((0.05 * sx, -0.04 * sy), (-0.04 * sx, 0.05 * sy))]))
    # --- the antennas off the faces: ONA BKUPI on +Y, ONA-1 BRTK on -Y (yellow arms), ONA-2 BRTK smaller on -X
    gimbal_dish(m, "ona-bkupi", (0.3, h + 0.04, Z1 - 0.15), (0.3, 1, 0.7), 0.42, 0.08, arm=0.25, dish_col="#D6D9DD", back_col=WHITE, arm_col=YELLOW, seg=18)
    gimbal_dish(m, "ona1-brtk", (-0.3, -h - 0.04, Z1 - 0.15), (-0.2, -1, 0.8), 0.38, 0.07, arm=0.25, dish_col="#D6D9DD", back_col=WHITE, arm_col=YELLOW, seg=18)
    gimbal_dish(m, "ona2-brtk", (-h - 0.04, -0.4, Z1 - 0.2), (-1, -0.3, 0.6), 0.2, 0.04, arm=0.18, dish_col="#D6D9DD", back_col=WHITE, arm_col=YELLOW, seg=14)
    # the BRTK active phased array: a square white panel with rows of red elements, on a boom over the +X,-Y corner, tilted to the Earth
    root = V(h + 0.02, -h + 0.25, Z1 - 0.1)
    elbow = root + V(0.3, -0.15, 0.5)
    m.add("afar-boom", "body", YELLOW, merge([rod(root, elbow, 0.025, 6), rod(root + V(0, 0.3, 0), elbow, 0.02, 6)]))
    ac = elbow + V(0.4, -0.3, 0.15)
    n = unit(V(0.35, -0.25, 1))
    u = unit(np.cross(n, (0, 1, 0)))
    v = np.cross(n, u)
    R = np.column_stack([u, v, n])
    m.add("afar-hinge", "body", DARK, rod(elbow, ac - n * 0.05, 0.03, 6))
    m.add("afar", "body", WHITE, box(ac, (1.2, 1.0, 0.06), R))
    m.add("afar-edge", "body", GREY, box(ac - n * 0.035, (1.24, 1.04, 0.01), R, faces="z"))
    # each element a short raised stud on the plate (models-milcom-2: not a disc 2 mm over it)
    els = [frustum(ac + n * 0.03 + u * (-0.52 + 0.104 * i) + v * (-0.42 + 0.105 * j), ac + n * 0.04 + u * (-0.52 + 0.104 * i) + v * (-0.42 + 0.105 * j), 0.03, 0.03, 6) for i in range(11) for j in range(9)]
    m.add("afar-elements", "body", RED, merge(els))
    # MNA BKUPI: red bent low-gain antennas on +X and -X near the top
    for sx in (-1, 1):
        a = V(sx * (h + 0.04), 0.55 * sx, ZB + 0.15)
        pts = [a, a + V(sx * 0.18, 0, 0), a + V(sx * 0.18, 0, 0.3), a + V(sx * 0.32, 0, 0.3)]
        m.add("mna-bkupi", "body", RED, merge([rod(pts[i], pts[i + 1], 0.012, 5) for i in range(3)]))
        m.add("mna-bkupi", "body", RED, disc(pts[-1], (sx, 0, 0), 0.05, 8))
    harness(m, [(h + 0.04, -0.2, ZB - 0.1), (h + 0.04, -0.2, Z1 - 0.15), (h + 0.04, -h + 0.25, Z1 - 0.12)], r=0.012, colour="#E8E6DE")
    # --- two wings (GCAT's 10 m span) from the bus's +/-X faces, each a yoke and two panels
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * (h + 0.02), 2, 1.65, 1.45, (5, 6), yoke=0.6, z=(Z0 + ZA) / 2 + 0.05, cell_col="#22397A")
    return palette(m, {(None, "#5C626C"): GREY, (None, "#9AA3B2"): GREY, (None, "#8E959F"): GREY, (None, "#2A2D33"): DARK,
                       (None, "#B9BEC6"): GREY, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK,
                       (None, "#9AA1AB"): GREY, (None, "#7E4A2C"): RED, (None, "#E8E6DE"): WHITE, (None, "#D6D9DD"): WHITE,
                       (None, "#E9EBEE"): WHITE, (None, "#1C1E22"): DARK, ("body", "#1A2230"): DARK, ("foil", "#D1D6DC"): "#C3C9D0", (None, SHADE_IN): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
