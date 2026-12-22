"""Geo-IK-2 (Musson-2, 14F31; ISS Reshetnev), the Russian military geodetic satellites: COSMOS 2517 (2016) and COSMOS 2540 (2019).

Metres, the app's axes: +Z the Earth (the altimeter's dish looks down it), the body's cylinder along Z, +X the wing axis, +Y the side
the cells face. The origin is near the middle of the pressurised cylinder.

PUBLISHED: a pressurised container about 1.3 m across and 1.3 m long, thermal control by shutters and honeycomb radiator panels, a
three-axis-stabilised bus sharing power and thruster units with Uragan-M (GLONASS-M), the SADKO-3 radar altimeter (Thales Alenia
Space), laser retroreflectors ("two-cone", ILRS) and a GLONASS/GPS receiver (ILRS gik2_general; RussianSpaceWeb geo-ik-2-3.html;
Wikipedia 'Geo-IK-2'); GCAT: 900 kg, 3.0 m long, 1.3 m across.
READ OFF PICTURES, LOOKED AT ONLY (ISS Reshetnev's circa-2015 "deployed, sans thermal
protection" render on RussianSpaceWeb and ILRS; REDRAWN 22 Dec 2026 under the licence rule: an older view on a source this repository no
longer uses is no longer drawn from, and the shape stands on this render alone, unchanged): a grey cylinder with a drum of round shutter holes near its
far end and tall flat grey radiator panels standing off its sides; a gold-wrapped instrument section at the Earth end carrying a
large black shallow dish with a feed on thin struts; two wings of three square panels of deep blue cells on yokes from the cylinder's
far half; a green drum on a frame at the far end with small boxes and short masts; an orange-and-white striped cone and a perforated
white cup (read here as the retroreflector and an antenna) at the dish's rim; white thruster pods with dark nozzles on struts.
OURS (not published): the wings' size (three 1.4 m panels a side, scaled off the renders; GCAT's 3.0 m span is taken as the stowed
width), the dish's 1.2 m, the radiators' outlines, the drum, every small part's size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from milcom_flush import array_wing, tracker, blanket, blanket_box  # noqa: E402  (flush faces: models-milcom-2)

FILE_ID = "geo-ik-2"
R = 0.65                 # the cylinder's radius (1.3 m across, published)
Z_TOP, Z_BOT = -1.0, 0.35   # the cylinder, far end to Earth end
GREY = "#9AA0A8"
GREY_D = "#5E646C"
WHITE = "#E4E6E3"
DARK = "#202328"
DISH = "#34383F"
GREEN = "#4E6B3A"
ORANGE = "#D9772F"
CELL = "#22378A"


def build():
    m = Model("geo-ik-2")
    # --- THE PRESSURISED CYLINDER, grey, with a domed far end and the drum of round shutter holes
    m.add("cylinder", "body", GREY, frustum((0, 0, Z_TOP), (0, 0, Z_BOT), R, R, 28, caps=False))
    m.add("cylinder-end", "body", GREY, lathe((0, 0, Z_TOP), (0, 0, -1), [(0.12 * math.sin(math.pi / 2 * k / 4), R * math.cos(math.pi / 2 * k / 4)) for k in range(5)], 28))
    m.add("ring", "body", GREY_D, merge([torus((0, 0, z), (0, 0, 1), R + 0.01, 0.018, 28, 4) for z in (Z_TOP + 0.02, -0.35, Z_BOT - 0.02)]))
    holes = []
    for k in range(18):
        t = 2 * math.pi * (k + 0.5) / 18
        if abs(math.cos(t)) > 0.93:  # the wings' roots
            continue
        for z in (-0.82, -0.62):
            holes.append(disc((R * 1.005 * math.cos(t), R * 1.005 * math.sin(t), z), (math.cos(t), math.sin(t), 0), 0.055, 8))
    m.add("shutter-holes", "body", GREY_D, merge(holes))
    # the tall flat radiator panels standing off the +/-Y sides, with their shutter slats
    for s in (-1, 1):
        y = s * (R + 0.12)
        m.add("radiator", "body", WHITE, box((0, y, -0.25), (1.0, 0.03, 1.15)))
        m.add("radiator-slat", "body", GREY_D, merge([box((0, y + s * 0.02, -0.75 + 0.1 * i), (0.9, 0.006, 0.04), faces="yY") for i in range(11)]))
        m.add("radiator-arm", "body", GREY_D, merge([rod((x, s * R * 0.95, z), (x, y, z), 0.015, 5) for x in (-0.4, 0.4) for z in (-0.7, 0.2)]))

    # --- THE EARTH END: the gold-wrapped instrument section and the SADKO dish
    ic = V(0, 0, Z_BOT + 0.2)
    m.add("instr", "body", DARK, prism(ic - V(0, 0, 0.2), (0, 0, 1), 8, 1.3, 0.4, start=(1, 0, 0)))
    for k in range(8):
        t = 2 * math.pi * k / 8
        n = V(math.cos(t), math.sin(t), 0)
        blanket(m, "blanket", ic + n * 0.675, (0, 0, 1), np.cross(n, (0, 0, 1)), 0.4, 0.52, FOIL_GOLD, seed=k + 2, cut=0.14, crinkle=0.01, seams=False, panels=(1, 1))
    zd = Z_BOT + 0.42
    rd, dep = 0.6, 0.13
    m.add("dish", "body", DISH, lathe((0, 0, zd), (0, 0, 1), [(dep * (k / 6) ** 2, rd * k / 6) for k in range(7)], 32))
    back = lathe((0, 0, zd - 0.01), (0, 0, 1), [(dep * (k / 6) ** 2, rd * k / 6) for k in range(7)], 32)
    m.add("dish-back", "body", DARK, (back[0], back[1][:, ::-1]))
    m.add("dish-rim", "body", GREY_D, torus((0, 0, zd + dep), (0, 0, 1), rd, 0.012, 32, 4))
    f = V(0, 0, zd + rd * rd / (4 * dep) * 0.55)
    m.add("feed", "body", WHITE, frustum(f - V(0, 0, 0.08), f + V(0, 0, 0.04), 0.035, 0.06, 10))
    m.add("feed-strut", "body", WHITE, merge([rod((rd * 0.95 * math.cos(t), rd * 0.95 * math.sin(t), zd + dep), f, 0.006, 4) for t in (0.5, 2.6, 4.7)]))
    m.add("dish-mount", "body", GREY_D, frustum((0, 0, Z_BOT + 0.4), (0, 0, zd + 0.02), 0.2, 0.12, 12))
    # the striped cone and the perforated white cup at the dish's rim
    cb = V(0.72, 0.35, Z_BOT + 0.38)
    cax = unit(V(0.3, 0.2, 1))
    m.add("cone", "body", WHITE, frustum(cb, cb + cax * 0.36, 0.13, 0.02, 14))
    m.add("cone-band", "body", ORANGE, merge([frustum(cb + cax * (0.04 + 0.08 * i), cb + cax * (0.08 + 0.08 * i), 0.13 - 0.11 * (0.04 + 0.08 * i) / 0.36 + 0.004, 0.13 - 0.11 * (0.08 + 0.08 * i) / 0.36 + 0.004, 14, caps=False) for i in range(4)]))
    m.add("strut", "body", GREY_D, rod(cb, V(0.55, 0.3, Z_BOT + 0.25), 0.015, 5))
    cu = V(-0.7, -0.4, Z_BOT + 0.55)
    cup = lathe(cu, (0, 0, 1), [(0, 0.03), (0.04, 0.13), (0.08, 0.16)], 16, closed=True)
    m.add("lrr", "body", WHITE, merge([cup, (cup[0], cup[1][:, ::-1])]))
    m.add("lrr-cubes", "mirror", "#B7C1CF", merge([disc(cu + V(0.11 * math.cos(t), 0.11 * math.sin(t), 0.05), (math.cos(t) * 0.5, math.sin(t) * 0.5, 1), 0.018, 6) for t in [2 * math.pi * k / 10 for k in range(10)]]))
    m.add("strut", "body", GREY_D, rod(cu, V(-0.55, -0.35, Z_BOT + 0.3), 0.015, 5))
    # white thruster pods with dark nozzles on struts round the Earth end
    for k, t in enumerate((0.9, 2.3, 3.9, 5.4)):
        d = V(math.cos(t), math.sin(t), 0)
        p = d * 0.85 + V(0, 0, Z_BOT + 0.15)
        m.add("pod", "body", WHITE, frustum(p - d * 0.08, p + d * 0.08, 0.06, 0.06, 10))
        m.add("nozzle", "body", DARK, frustum(p + V(0, 0, 0.05), p + V(0, 0, 0.12), 0.02, 0.04, 8, caps=False))
        m.add("strut", "body", GREY_D, merge([rod(d * R * 0.98 + V(0, 0, Z_BOT + dz), p, 0.01, 4) for dz in (-0.15, 0.1)]))
    # small boxes and a star tracker on the gold section
    m.add("unit", "body", WHITE, merge([box(V(0.5, -0.55, Z_BOT + 0.1), (0.16, 0.12, 0.12)), box(V(-0.45, 0.58, Z_BOT + 0.12), (0.14, 0.12, 0.16))]))
    tracker(m, V(0.35, 0.6, Z_BOT + 0.05), (0.2, 0.6, 0.8), r=0.035, up=(1, 0, 0), body_col=DARK, baffle_col=DARK)

    # --- THE FAR END: the green drum on its frame, small boxes, short masts (the GNSS antennas toward the sky, -Z)
    gz = Z_TOP - 0.12
    m.add("frame", "body", GREY_D, merge([rod((0.4 * math.cos(t), 0.4 * math.sin(t), Z_TOP - 0.05), (0.15 * math.cos(t), 0.15 * math.sin(t), gz - 0.05), 0.015, 4) for t in (0.3, 1.9, 3.5, 5.1)]))
    m.add("green-drum", "body", GREEN, frustum((-0.05, 0, gz - 0.05), (-0.05, 0, gz - 0.55), 0.2, 0.2, 16))
    m.add("green-band", "body", GREY_D, merge([torus((-0.05, 0, gz - z), (0, 0, 1), 0.205, 0.01, 16, 4) for z in (0.2, 0.42)]))
    m.add("unit", "body", WHITE, merge([box((0.32, 0.18, gz - 0.1), (0.14, 0.12, 0.16)), box((-0.3, -0.25, gz - 0.05), (0.12, 0.16, 0.12))]))
    for x, y in ((0.25, -0.2), (-0.35, 0.25)):
        m.add("mast", "body", WHITE, rod((x, y, gz), (x, y, gz - 0.45), 0.012, 5))
        m.add("mast-head", "body", WHITE, frustum((x, y, gz - 0.45), (x, y, gz - 0.5), 0.05, 0.03, 10))
    m.add("mast-head", "body", WHITE, frustum((-0.05, 0, gz - 0.55), (-0.05, 0, gz - 0.62), 0.08, 0.05, 12))

    # --- THE WINGS: three square panels a side on yokes from the cylinder's far half
    for s in (-1, 1):
        array_wing(m, s, s * R, 3, 1.4, 1.4, (4, 6), yoke=0.5, cell_col=CELL, frame_col="#2A2D33", back_col="#3A3F48", line_col="#9AA3B2", z=-0.45)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): GREY_D, (None, "#9AA3B2"): GREY, (None, "#8F97A3"): GREY,
                       (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#1A2230"): DARK,
                       (None, "#B7C1CF"): GREY, (None, FOIL_GOLD[1]): FOIL_GOLD[0], (None, FOIL_GOLD[2]): FOIL_GOLD[0]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
