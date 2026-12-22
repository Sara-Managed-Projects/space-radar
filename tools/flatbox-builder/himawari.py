"""Himawari-8 and -9 (Mitsubishi Electric, on the DS-2000 bus), launched 2014 and 2016: third pass of internal #411.

Metres, the app's axes, kept from the first build: the Earth face on +Z, the array along +X (JMA's Ys, north-south) with its cells to
+Y, the Ka-band dish on -Y.

PUBLISHED (cited in the registry row, unchanged): the deployed craft 5.2 x 8.0 x 5.3 m on the DS-2000 bus; 2.6 kW; the imager AHI on
an imager bench, the UHF and Ku-band antennas, a star tracker, the Ka-band antenna for the data downlink, the space-environment
monitor SEDA, one array of two panels (eoPortal; JMA's labelled sketch).
READ OFF PICTURES, LOOKED AT ONLY (JMA's artist's view and labelled sketch on its Himawari page, in no file): a tall box in dark navy
blanket; the imager's housing with its sunshade on the Earth face beside the white tapered UHF stack, the Ku-band horn and the star
tracker; pale radiator tiles on the two faces square to the array; a big dark ribbed Ka-band dish on an arm off one side, pointed at
the Earth, and two small pale dishes below it; the far face in grey-green blanket round the launch ring and the engine; one wing of
two dark panels on a slim yoke.
OURS (not published): every size inside the cited envelope (the body 2.4 x 2.4 x 3.15 m, the array's panels 2.1 x 2.4 m on a 0.9 m
yoke, so the whole stays inside the cited 8.0 m, and the Ka-band dish of 2.4 m, as before), the imager's parts and every small part's place.
"""
import flib
from flib import *  # noqa: F401,F403
from clib import dish

FILE_ID = "himawari"
BX, BY, BZ = 2.4, 2.4, 3.15
ZE, ZF = BZ / 2, -BZ / 2
NAVY = ("#1F2B47", "#263452", "#1B2640")
GREENS = ("#55705F", "#5F7A68")
WHITE = "#E6E8E6"
TILE = "#C9D6DA"
DARK = "#1E2126"
GREY = "#8F97A3"
SILVER = "#C7CCD2"


def build():
    m = Model("himawari")
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.07, BY - 0.07, BZ - 0.07)))  # 35 mm inside the blanket
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), NAVY, faces="xXyYZ", seed=21, cut=0.24, crinkle=0.016)
    blanket_box(m, "blanket-far", (0, 0, 0), (BX, BY, BZ), GREENS, faces="z", seed=23, cut=0.24, crinkle=0.014)
    # pale radiator tiles (mirrors) on the two faces square to the array, in a loose grid as the artist's view shows them
    for sy in (-1, 1):
        y = sy * (BY / 2 + 0.06)   # standing on the blanket's folds, not in them
        tiles = [box((-0.55 + 0.55 * i, y, 0.6 - 0.7 * j), (0.48, 0.02, 0.6)) for i in range(3) for j in range(3) if (i, j) != (0, 2)]
        m.add("radiator", "body", TILE, merge(tiles))
    # the far face: the launch ring, the engine, two thrusters
    m.add("launch-ring", "body", WHITE, frustum((0, 0, ZF - 0.01), (0, 0, ZF - 0.12), 0.6, 0.6, 32, caps=False))
    m.add("launch-ring-flange", "body", GREY, disc((0, 0, ZF - 0.12), (0, 0, -1), 0.64, 32, r_in=0.55))
    engine(m, (0, 0, ZF - 0.02), r_throat=0.05, r_exit=0.16, length=0.3, foil=FOIL_GOLD[0])
    for sx in (-1, 1):
        p = V(sx * 0.95, 0.95, ZF - 0.01)
        m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.1), 0.025, 0.045, 8, caps=False))
    # THE EARTH FACE: the imager bench, the imager's housing (a silver box, its dark sunshade over the scan opening), the white UHF stack,
    # the Ku-band horn, the star trackers
    fz = ZE + 0.02
    m.add("bench", "body", GREY, box((-0.2, -0.1, fz + 0.04), (1.5, 1.4, 0.08)))
    ac = V(-0.25, -0.15, fz + 0.6)
    m.add("ahi", "body", SILVER, box(ac, (1.1, 1.0, 1.0)))
    m.add("ahi-shade", "body", DARK, merge([box(ac + V(0, 0.55, 0.15), (1.1, 0.06, 0.8)), box(ac + V(0, 0.75, 0.52), (1.1, 0.45, 0.04))]))
    m.add("ahi-opening", "body", "#0B0D10", box(ac + V(0, 0.52, 0.1), (0.6, 0.01, 0.4)))
    m.add("ahi-radiator", "body", WHITE, box(ac + V(-0.56, 0, 0.2), (0.02, 0.8, 0.5)))
    m.add("ahi-cooler", "body", GREY, frustum(ac + V(0, -0.2, 0.5), ac + V(0, -0.2, 0.75), 0.22, 0.3, 16, caps=False))
    uc = V(0.75, 0.55, fz)
    m.add("uhf", "body", WHITE, merge([frustum(uc + V(0, 0, 0.25 * k), uc + V(0, 0, 0.25 * k + 0.22), 0.16 - 0.025 * k, 0.14 - 0.025 * k, 12) for k in range(5)]))
    m.add("uhf-band", "body", GREY, merge([frustum(uc + V(0, 0, 0.25 * k + 0.22), uc + V(0, 0, 0.25 * k + 0.25), 0.15 - 0.025 * k, 0.15 - 0.025 * k, 12, caps=False) for k in range(4)]))
    kc = V(0.8, -0.7, fz)
    m.add("ku-horn", "body", SILVER, merge([frustum(kc, kc + V(0, 0, 0.3), 0.05, 0.05, 10), frustum(kc + V(0, 0, 0.3), kc + V(0, 0, 0.55), 0.06, 0.16, 12, caps=False)]))
    tracker(m, (0.95, 0.0, fz), (0.4, 0.2, 1), up=(0, 1, 0))
    tracker(m, (0.95, 0.35, fz), (0.4, -0.3, 1), up=(0, 1, 0))
    m.add("sun-sensor", "body", WHITE, merge([box((x, -1.05, fz + 0.04), (0.08, 0.08, 0.08)) for x in (-0.9, 0.3)]))
    # SEDA, the space-environment monitor, a small box low on a side
    m.add("seda", "body", WHITE, box((-BX / 2 - 0.08, 0.6, ZF + 0.6), (0.14, 0.3, 0.25)))
    # THE KA-BAND DISH: 2.4 m, dark and ribbed, on an arm off -Y, pointed at the Earth; two small pale dishes under it
    arm0 = V(0.0, -BY / 2, ZE - 0.6)
    dc = V(0.0, -BY / 2 - 1.15, ZE + 0.2)
    m.add("ka-arm", "body", DARK, merge([rod(arm0, dc - V(0, 0, 0.3), 0.04, 6), rod(arm0 + V(0, 0, -0.8), dc - V(0, -0.3, 0.3), 0.03, 6)]))
    n = unit(V(0, 0.25, 1))
    m.add("ka-dish", "body", "#2B2F37", dish(dc, n, 1.2, 0.28, seg=24, rim=0.03))
    # its ribs on the back: rings of the dish's own profile, a little behind it
    m.add("ka-ribs", "body", GREY, merge([torus(dc + n * (0.28 * f * f - 0.025), n, 1.2 * f, 0.014, 24, 4) for f in (0.45, 0.75, 0.98)]))
    m.add("ka-feed", "body", SILVER, merge([frustum(dc + n * 0.9, dc + n * 0.75, 0.08, 0.12, 10)] +
                                            [rod(dc + n * 0.25 + V(1.0 * math.cos(a), 1.0 * math.sin(a), 0), dc + n * 0.85, 0.01, 4) for a in (math.radians(90 + 120 * k) for k in range(3))]))
    for k, x in enumerate((-0.9, 0.35)):
        c = V(x, -BY / 2 - 0.25, ZE - 0.35)
        m.add("ku-dish", "body", WHITE, dish(c, (0, -0.4, 1), 0.28, 0.07, seg=16))
        m.add("ku-dish-arm", "body", GREY, rod(c, V(x, -BY / 2, ZE - 0.5), 0.02, 5))
    # THE ARRAY: one wing of two panels on a slim yoke along +X, cells to +Y
    array_wing(m, 1, BX / 2, 2, 2.1, 2.4, (8, 7), yoke=0.9, cell_col="#2A2350", frame_col=GREY, back_col="#3A3F48", line_col="#5A5090", z=-0.2)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#0B0D10"): DARK,
                       (None, "#1A2230"): "#2B2F37", (None, "#5A5090"): GREY, (None, "#3A3F48"): "#2B2F37", ("foil", "#C9A24A"): GREENS[0]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
