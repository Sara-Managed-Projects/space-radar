"""14F166A No.1: COSMOS 2589 (Angara-A5/Briz-M, Plesetsk, June 2025), a large Russian military craft bound for geostationary orbit,
taken to be a Nivelir-type inspector; it released the subsatellite COSMOS 2590 (ru-14f166-ss, its own file).
ILLUSTRATIVE (level 4): no picture or drawing of the craft is public; this is a form-factor model of what is published.

Metres, the app's axes: the cylinder's axis along Z, the sensor end toward +Z, the flared end (propulsion) toward -Z. The origin is
the middle of the 4.0 m length.

PUBLISHED: GCAT (J. McDowell): 14F166A No.1, ISS Reshetnev with TsNIIKhM, 3200 kg, 4.0 m long, 2.0 m across, shape "Flared cyl",
geostationary; the subsatellite 200 kg, a 0.5 m box. The Space Review (article 5138): launched into a highly elliptical orbit, the
subsatellite (Object D) released on 26 June 2025 and registered as COSMOS 2590, circularising toward GEO; suspected a Nivelir
inspector with counterspace capability. No open or operator page has a picture.
READ OFF PICTURES: none; no image of COSMOS 2589 or any 14F166 craft was found.
OURS (everything about the look): a 1.6 m twelve-sided drum carrying body-mounted cells (GCAT lists no wings), flaring to the
cited 2.0 m over the aft 1.0 m in gold blanket; the sensor end (optical head in a sunshade, a laser rangefinder, two small steerable
dishes, star trackers, omni antennas); the empty cradle on the side where the subsatellite rode; the main engine and thruster blocks.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "ru-14f166"
A = 1.6                    # the drum, across flats (ours, inside GCAT's 2.0 m)
AF = 2.0                   # the flare's end (GCAT's diameter)
Z0, ZF, Z1 = -2.0, -1.0, 2.0
WHITE = "#E3E5E2"
OSR = "#C3CAD3"
FRAME = "#8F97A3"
DARK = "#24272E"
CELL = "#22407F"
GOLD2 = FOIL_GOLD[:2]
NS = 12


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, prism((0, 0, ZF), (0, 0, 1), NS, A - 0.02, Z1 - ZF, start=(1, 0, 0)))
    fw = A * math.tan(math.pi / NS)
    zc = (ZF + Z1) / 2
    L = Z1 - ZF - 0.3
    for k in range(NS):
        t = 2 * math.pi * k / NS
        n = V(math.cos(t), math.sin(t), 0)
        u = np.cross(V(0, 0, 1), n)
        c = n * (A / 2 + 0.006) + V(0, 0, zc)
        if k == 9:
            # the subsatellite's empty cradle face (-Y): silver radiator plate, latches
            m.add("radiator", "body", OSR, plate([c + u * fw * 0.46 * p + V(0, 0, L * 0.5 * q) for p, q in ((-1, -1), (1, -1), (1, 1), (-1, 1))], 0.015, n))
            continue
        tiles = [grid(c + V(0, 0, -L / 2 + L * (j + 0.5) / 7), u, (0, 0, 1), fw - 0.05, L / 7 - 0.03) for j in range(7)]
        m.add("solar-panel", "solar-panel", CELL, merge(tiles))
    m.add("band", "body", FRAME, merge([prism((0, 0, z), (0, 0, 1), NS, A + 0.01, 0.12, start=(1, 0, 0)) for z in (ZF, Z1 - 0.18)]))
    # the flare: a skirt in gold blanket from the drum to the cited 2.0 m
    R0 = A / 2 / math.cos(math.pi / NS)
    R1 = AF / 2 / math.cos(math.pi / NS)
    for k in range(NS):
        t0, t1 = 2 * math.pi * (k - 0.5) / NS, 2 * math.pi * (k + 0.5) / NS
        a, b = V(R0 * math.cos(t0), R0 * math.sin(t0), ZF), V(R0 * math.cos(t1), R0 * math.sin(t1), ZF)
        c, d = V(R1 * math.cos(t1), R1 * math.sin(t1), Z0), V(R1 * math.cos(t0), R1 * math.sin(t0), Z0)
        m.add("blanket", "foil", GOLD2[k % 2], quad(d, c, b, a, 2, 4, crinkle=0.012, seed=60 + k))
    m.add("skirt-rim", "body", FRAME, torus((0, 0, Z0), (0, 0, 1), AF / 2, 0.025, 36, 4))
    m.add("blanket", "foil", GOLD2[1], disc((0, 0, Z0 - 0.01), (0, 0, -1), R1, NS))
    # the cradle: latches and a frame where COSMOS 2590 rode
    y = -A / 2 - 0.02
    m.add("cradle", "body", FRAME, merge([rod((sx * 0.3, y, zc + sz * 0.3), (sx * 0.3, y - 0.12, zc + sz * 0.3), 0.02, 5) for sx in (-1, 1) for sz in (-1, 1)]))
    m.add("latch", "body", DARK, merge([box((sx * 0.3, y - 0.14, zc + sz * 0.3), (0.07, 0.04, 0.07)) for sx in (-1, 1) for sz in (-1, 1)]))

    # --- the sensor end: a silver deck, the optical head under a black sunshade, a laser rangefinder, two steerable dishes, trackers
    zt = Z1 + 0.01
    m.add("deck", "body", OSR, disc((0, 0, zt), (0, 0, 1), R0, NS))
    m.add("payload-drum", "body", WHITE, frustum((0.25, 0, zt), (0.25, 0, zt + 0.3), 0.32, 0.32, 20))
    m.add("sunshade", "body", DARK, frustum((0.25, 0, zt + 0.3), (0.25, 0, zt + 1.0), 0.27, 0.3, 20, caps=False))
    m.add("lens", "mirror", "#1A2230", disc((0.25, 0, zt + 0.45), (0, 0, 1), 0.25, 20))
    m.add("rangefinder", "body", WHITE, box((-0.3, 0.35, zt + 0.12), (0.2, 0.18, 0.24)))
    m.add("lens", "mirror", "#1A2230", merge([disc((-0.3, 0.35 + d, zt + 0.241), (0, 0, 1), 0.035, 8) for d in (-0.045, 0.045)]))
    gimbal_dish(m, "dish", (-0.4, -0.3, zt), (-0.4, -0.3, 1), 0.28, 0.08, arm=0.25, dish_col=WHITE, back_col=WHITE, arm_col=DARK, seg=18)
    gimbal_dish(m, "dish", (0.05, -0.62, zt), (0.1, -0.5, 1), 0.2, 0.06, arm=0.2, dish_col=WHITE, back_col=WHITE, arm_col=DARK, seg=16)
    tracker(m, (-0.55, 0.05, zt), (-0.5, 0.2, 1), up=(0, 1, 0))
    tracker(m, (0.6, 0.45, zt), (0.4, 0.5, 1), up=(1, 0, 0))
    m.add("omni", "body", WHITE, merge([rod((x, 0.6, zt), (x, 0.6, zt + 0.4), 0.012, 4) for x in (-0.15, 0.25)]))
    # --- the aft end: the main engine in its cup, four thruster blocks on the skirt's rim
    m.add("engine", "body", FRAME, frustum((0, 0, Z0 - 0.02), (0, 0, Z0 - 0.2), 0.12, 0.1, 14))
    m.add("nozzle", "body", DARK, frustum((0, 0, Z0 - 0.2), (0, 0, Z0 - 0.6), 0.07, 0.24, 18, caps=False))
    for k in range(4):
        t = math.pi / 4 + k * math.pi / 2
        p = V(0.8 * math.cos(t), 0.8 * math.sin(t), Z0 - 0.02)
        m.add("thruster", "body", WHITE, box(p + V(0, 0, -0.06), (0.18, 0.18, 0.12)))
        m.add("nozzle", "body", DARK, merge([frustum(p + V(dx, dy, -0.12), p + V(dx, dy, -0.2), 0.015, 0.035, 8, caps=False) for dx, dy in ((0.05, 0.05), (-0.05, -0.05))]))
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): FRAME,
                       (None, "#3A3F48"): DARK, (None, "#1A2230"): DARK, (None, "#B9BEC6"): FRAME, ("body", "#8E959F"): FRAME, (None, "#E9EBEE"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
