"""Sentinel-3 (Thales Alenia Space, on the Prima bus), craft from 2016: third pass of internal #411.

Metres, the app's axes, kept from the first build: the body's length along Y (the altimeter's dish and the launch ring at -Y), the
instruments on +Z (the Earth), the wing out of +X.

PUBLISHED (cited in the registry row, unchanged): the bus 3.9 x 2.2 x 2.21 m; one wing of three panels, 10.5 m2, on a drive; the
altimeter's 1.2 m reflector with its feed about 430 mm in front on three struts 120 degrees apart; the colour camera 1.24 x 0.83 x
1.32 m with five cameras; the surface-temperature radiometer's two views, each through its own baffle; the microwave radiometer's
single 60 cm offset reflector (eoPortal); passive cooling by radiators (eoPortal).
READ OFF PICTURES, LOOKED AT ONLY (share-alike, in no file): photographs of the display models at EUMETSAT (Neq00) and at a show
(Pline), and ESA's render (J. Huart, CC BY 2.0), all on Wikimedia Commons: a tall box in black blanket; the altimeter's big silver dish
at the bottom of the Earth face, a flat spiral antenna and a small gold disc beside it; at the top the radiometer's black housing with
its two curved hoods and the gold reflector at the top corner; pale radiator tiles on the side away from the wing; the wing of three
dark-blue panels with copper strings on a long thin white yoke.
OURS (not published): where each instrument stands on the face and every size not above, the hoods' shapes, the radiators' tiling,
the trackers' and small antennas' places, the wing's cells to the Earth face's side (the first build turned it 45 degrees).
"""
import flib
from flib import *  # noqa: F401,F403
from clib import dish

FILE_ID = "sentinel-3"
LY, WX, DZ = 3.9, 2.2, 2.21
Y0, Y1 = -LY / 2, LY / 2
ZE, ZS = DZ / 2, -DZ / 2
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
SILVER = "#C7CCD2"
GOLDR = "#C9A24A"
BLACKS = ("#2C2E33", "#36383D", "#26282C")   # black blanket, a little lifted so the box keeps its shape far off


def build():
    m = Model("sentinel-3")
    m.add("structure", "body", DARK, box((0, 0, 0), (WX - 0.07, LY - 0.07, DZ - 0.07)))  # 35 mm inside the blanket
    blanket_box(m, "blanket", (0, 0, 0), (WX, LY, DZ), BLACKS, faces="xXyYzZ", seed=13, cut=0.22, crinkle=0.016)
    fz = ZE + 0.02
    # THE ALTIMETER: the 1.2 m dish in silver blanket at the bottom of the Earth face, its feed on three struts
    dc = V(0.1, Y0 + 0.75, fz + 0.06)
    m.add("sral-mount", "body", DARK, frustum(dc - V(0, 0, 0.09), dc, 0.25, 0.2, 16, caps=False))  # its foot in the box, its top under the dish
    m.add("sral-dish", "foil", SILVER, dish(dc, (0, 0, 1), 0.6, 0.21, seg=28, rim=0.02))
    feed = dc + V(0, 0, 0.21 + 0.43 - 0.21)
    m.add("sral-feed", "body", GREY, frustum(feed, feed + V(0, 0, -0.14), 0.05, 0.08, 12))
    m.add("sral-strut", "body", WHITE, merge([rod(dc + V(0.58 * math.cos(a), 0.58 * math.sin(a), 0.2), feed, 0.012, 5)
                                              for a in (math.radians(90 + 120 * k) for k in range(3))]))
    # the flat spiral antenna, the small gold disc (DORIS) and an S-band cone beside the dish
    sc = V(-0.72, Y0 + 1.55, fz)
    m.add("spiral-post", "body", DARK, frustum(sc, sc + V(0, 0, 0.08), 0.06, 0.06, 10))
    m.add("spiral", "body", SILVER, disc(sc + V(0, 0, 0.085), (0, 0, 1), 0.2, 24))
    m.add("spiral-rings", "body", DARK, merge([disc(sc + V(0, 0, 0.088), (0, 0, 1), r, 24, r_in=r - 0.012) for r in (0.06, 0.1, 0.14, 0.18)]))
    gc = V(0.72, Y0 + 1.5, fz)
    m.add("doris", "body", GOLDR, merge([frustum(gc, gc + V(0, 0, 0.12), 0.04, 0.04, 8), disc(gc + V(0, 0, 0.12), (0, 0, 1), 0.16, 20)]))
    m.add("sband", "body", WHITE, frustum((0.75, Y0 + 0.2, fz), (0.75, Y0 + 0.2, fz + 0.2), 0.07, 0.03, 10))
    m.add("lrr", "mirror", "#B7C1CF", merge([disc((-0.85 + 0.07 * i, Y0 + 0.3, fz + 0.03), (0, 0, 1), 0.03, 6) for i in range(3)]))
    # THE SURFACE-TEMPERATURE RADIOMETER: a black housing at the top of the Earth face with its two curved hoods (nadir and oblique)
    hc = V(0.25, Y1 - 0.85, fz + 0.3)
    m.add("slstr", "foil", BLACKS[1], box(hc, (1.1, 1.0, 0.6), crinkle=0.012, seed=4))
    for k, (dy, tilt) in enumerate(((-0.22, 0.0), (0.25, 40.0))):
        c = hc + V(0, dy, 0.3)
        n = unit(V(0, math.sin(math.radians(tilt)), math.cos(math.radians(tilt))))
        m.add("slstr-hood", "body", DARK, frustum(c, c + n * 0.18, 0.2, 0.26, 18, caps=False))
        m.add("slstr-hood-rim", "body", GREY, torus(c + n * 0.18, n, 0.26, 0.015, 18, 4))
        m.add("slstr-eye", "body", "#0B0D10", disc(c + n * 0.01, n, 0.19, 18))
    # THE COLOUR CAMERA: its box beside the radiometer, the five cameras in a fan across the track
    oc = V(-0.62, Y1 - 1.0, fz + 0.2)
    m.add("olci", "foil", BLACKS[2], box(oc, (0.83, 1.24, 0.4), crinkle=0.01, seed=6))
    m.add("olci-plate", "body", GREY, box(oc + V(0, 0, 0.21), (0.75, 0.5, 0.02)))
    for k in range(5):
        a = math.radians(-24 + 12 * k)
        n = unit(V(math.sin(a), 0, math.cos(a)))
        p = oc + V(-0.28 + 0.14 * k, 0, 0.22)
        m.add("olci-lens", "body", DARK, frustum(p, p + n * 0.1, 0.05, 0.055, 10, caps=False))
        m.add("olci-glass", "mirror", "#1A2230", disc(p + n * 0.02, n, 0.045, 10))
    # THE MICROWAVE RADIOMETER: its 60 cm gold offset reflector on a post at the top corner, its two feeds
    mc = V(0.8, Y1 - 0.1, fz + 0.25)
    m.add("mwr-post", "body", DARK, box(mc - V(0, 0, 0.15), (0.18, 0.18, 0.3)))
    n = unit(V(0.2, 0.75, 0.6))
    m.add("mwr", "foil", GOLDR, dish(mc + V(0, 0.08, 0.15), n, 0.3, 0.06, seg=22))
    m.add("mwr-feed", "body", WHITE, merge([frustum(mc + V(-0.1 + 0.2 * k, -0.15, 0.1), mc + V(-0.1 + 0.2 * k, -0.05, 0.2), 0.03, 0.05, 8) for k in range(2)]))
    # THE SIDE AWAY FROM THE WING: six pale radiator tiles in a frame
    rx = -WX / 2 - 0.045   # on the blanket's folds, not in them
    tiles = [box((rx, -1.0 + 1.0 * j, -0.5 + 1.0 * i), (0.02, 0.9, 0.9)) for i in range(2) for j in range(3)]
    m.add("radiator", "body", "#DADDE0", merge(tiles))
    m.add("radiator-frame", "body", GREY, merge([box((rx - 0.004, -1.5 + 1.0 * j, 0), (0.02, 0.04, 1.95)) for j in range(4)] +
                                                [box((rx - 0.004, 0, -1.0 + 1.0 * i), (0.02, 3.0, 0.04)) for i in range(3)]))
    # THE SKY FACE: a radiator, two star trackers, the GNSS patches
    m.add("sky-radiator", "body", "#DADDE0", box((-0.3, 0.6, ZS - 0.045), (1.1, 1.4, 0.02)))
    tracker(m, (0.55, 1.2, ZS - 0.01), (0.3, 0.3, -1), up=(0, 1, 0))
    tracker(m, (0.7, 0.6, ZS - 0.01), (0.4, -0.2, -1), up=(0, 1, 0))
    m.add("gnss", "body", WHITE, merge([frustum((x, Y0 + 0.4, ZS - 0.02), (x, Y0 + 0.4, ZS - 0.07), 0.07, 0.06, 12) for x in (-0.5, 0.5)]))
    # THE FAR END: the launch ring and four thrusters
    m.add("launch-ring", "body", GREY, frustum((0, Y0 - 0.01, 0), (0, Y0 - 0.14, 0), 0.6, 0.58, 32, caps=False))
    m.add("launch-ring-flange", "body", SILVER, disc((0, Y0 - 0.14, 0), (0, -1, 0), 0.64, 32, r_in=0.54))
    for sx in (-1, 1):
        for sz in (-1, 1):
            p = V(sx * 0.9, Y0 - 0.01, sz * 0.9)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, -0.1, 0), 0.025, 0.045, 8, caps=False))
    harness(m, [(WX / 2 + 0.03, -0.6, -0.7), (WX / 2 + 0.03, 0.6, -0.7), (WX / 2 + 0.03, 1.3, 0.2)], 0.018, "#C9C6BC", clips=GREY)
    # THE WING: three panels of 1.5 x 2.33 m out of the middle of +X on a long thin white yoke, cells to the Earth face's side, as the models show
    w = Model("wing")
    array_wing(w, 1, 0.0, 3, 1.5, 2.33, (7, 5), yoke=1.3, cell_col="#1F2E66", frame_col=WHITE, back_col="#3A3F48", line_col="#9A5A3A")
    w.transform(R=rot((1, 0, 0), 90))
    w.transform(t=(WX / 2, 0.0, -0.2))
    m.parts += w.parts
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#C9C6BC"): SILVER,
                       (None, "#3A3F48"): BLACKS[1]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
