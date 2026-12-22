"""Sentinel-2 (Airbus, on the AstroBus-L), three craft from 2015: third pass of internal #411.

Metres, the app's axes, kept from the first build: the body's length along Y (the launch ring at -Y, the instrument at +Y), the
instrument's opening on +Z (the Earth), the wing out of +X.

PUBLISHED (cited in the registry row, unchanged): the craft 3.4 m long, 1.8 m wide, 2.35 m high (ESA); the instrument's structure
1.47 x 0.93 x 0.62 m, its pupil 150 mm, three star trackers on the camera structure; one wing of three panels, 7.1 m2, on a drive
(eoPortal); X-band downlink, a laser terminal (eoPortal).
READ OFF PICTURES, LOOKED AT ONLY (share-alike, in no file): a visitor's photograph of a display model (Rama, Wikimedia Commons,
CC BY-SA 2.0 fr) and ESA's photographs of the flight craft at Kourou (CC BY-SA 2.0): the bus and the instrument above it each a box
in crinkled gold blanket; the instrument a little deeper than the bus on the Earth side, a dark mouth in a raised frame on its Earth
face and a dark band where it sits on the bus; on the bus a wide perforated grey radiator, the round X-band spiral antenna in gold
rings, small boxes and a white cone; the wing out of the middle of one side on a short white yoke, its panels in light frames; the
grey launch ring at the far end.
OURS (not published): the split of the 3.4 m into a 2.0 m bus and a 1.4 m instrument and the bus's 1.9 m depth (as before), the
mouth's size, every radiator's, antenna's, tracker's, thruster's and cable's place and size, the wing's cells to the Earth face's side (the first build turned it 45 degrees).
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "sentinel-2"
L, W, H = 3.4, 1.8, 2.35
YB0, YB1 = -1.7, 0.3            # the bus
YI0, YI1 = 0.3, 1.7             # the instrument
ZS, ZBE, ZIE = -0.95, 0.95, 1.4  # sky face, the bus's Earth face, the instrument's Earth face
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
MESH = "#A9AFB7"
GOLD_RING = "#C9A24A"


def build():
    m = Model("sentinel-2")
    bc = V(0, (YB0 + YB1) / 2, 0)
    bs = (W, YB1 - YB0, ZBE - ZS)
    ic = V(0, (YI0 + YI1) / 2, (ZS + ZIE) / 2)
    isz = (W - 0.1, YI1 - YI0, ZIE - ZS)
    m.add("structure", "body", DARK, box(bc + V(0, 0.025, 0), (bs[0] - 0.07, bs[1] - 0.07, bs[2] - 0.07)))  # 35 mm inside the blanket; its open +Y face where it was
    m.add("structure", "body", DARK, box(ic, (isz[0] - 0.07, isz[1] - 0.07, isz[2] - 0.07)))
    # gold blanket on both boxes: the bus taped in panels, the instrument more deeply rumpled (it is in the photographs)
    blanket_box(m, "blanket", bc, bs, FOIL_GOLD, faces="xXzZy", seed=3, cut=0.22, crinkle=0.014)
    blanket_box(m, "blanket", ic, isz, FOIL_GOLD, faces="xXzZyY", seed=5, cut=0.18, crinkle=0.022)
    # the dark band where the instrument sits on the bus, with the three bipods' feet
    m.add("band", "body", DARK, box((0, YI0 + 0.04, (ZS + ZBE) / 2), (W + 0.03, 0.08, ZBE - ZS + 0.03)))
    m.add("bipod", "body", GREY, merge([box((x, YI0 + 0.02, z), (0.1, 0.1, 0.1)) for x, z in ((-0.6, -0.6), (0.6, -0.6), (0, 0.7))]))
    # THE INSTRUMENT'S EARTH FACE: a raised grey frame round the dark mouth, a baffle lip
    fz = ZIE + 0.035
    yc = (YI0 + YI1) / 2
    m.add("mouth-frame", "body", GREY, merge([box((0, yc + s * 0.38, fz + 0.04), (1.35, 0.12, 0.08)) for s in (-1, 1)] +
                                             [box((s * 0.62, yc, fz + 0.04), (0.12, 0.88, 0.08)) for s in (-1, 1)]))
    m.add("mouth", "body", "#0B0D10", box((0, yc, fz + 0.005), (1.15, 0.62, 0.01)))
    m.add("mouth-lip", "body", DARK, merge([box((0, yc + s * 0.33, fz + 0.1), (1.15, 0.03, 0.06)) for s in (-1, 1)]))
    # the instrument's sky face: the three star trackers on the camera structure, the pale focal-plane radiator with its ribs
    for k, (x, y) in enumerate(((-0.55, YI1 - 0.3), (-0.2, YI1 - 0.25), (0.15, YI1 - 0.3))):
        tracker(m, (x, y, ZS - 0.01), (0.25 * (k - 1), 0.35, -1), up=(0, 1, 0))
    m.add("ifp-radiator", "body", WHITE, box((0.45, yc - 0.1, ZS - 0.02), (0.7, 0.9, 0.02)))
    m.add("ifp-rib", "body", GREY, merge([box((0.45, yc - 0.1 - 0.4 + 0.8 * k / 5, ZS - 0.035), (0.7, 0.015, 0.01)) for k in range(6)]))
    # the instrument's -X side: the calibration-diffuser door, a shallow dark box
    m.add("cal-door", "body", DARK, box((-isz[0] / 2 - 0.03, yc + 0.15, 0.3), (0.05, 0.6, 0.7)))
    # THE BUS: the wide perforated radiator on the side away from the wing, in a frame, with its holes as a field of rows
    rx = -W / 2 - 0.045   # on the blanket's folds, not in them
    m.add("radiator", "body", MESH, box((rx, (YB0 + YB1) / 2 + 0.1, 0.05), (0.02, 1.5, 1.55)))
    m.add("radiator-frame", "body", GREY, merge([box((rx - 0.005, (YB0 + YB1) / 2 + 0.1 + s * 0.76, 0.05), (0.02, 0.03, 1.6)) for s in (-1, 1)] +
                                                [box((rx - 0.005, (YB0 + YB1) / 2 + 0.1, 0.05 + s * 0.79), (0.02, 1.52, 0.03)) for s in (-1, 1)]))
    m.add("radiator-holes", "body", GREY, merge([box((rx - 0.012, (YB0 + YB1) / 2 + 0.1, 0.05 - 0.7 + 1.4 * k / 9), (0.004, 1.4, 0.012)) for k in range(10)]))
    # the bus's Earth face: the X-band spiral antenna (a gold disc in rings), the S-band cone, two boxes, the GNSS patch
    ac = V(0.35, YB0 + 0.6, ZBE + 0.02)
    m.add("xband-post", "body", GREY, frustum(ac, ac + V(0, 0, 0.12), 0.08, 0.08, 10))
    # the disc and its rings are one flat face cut into annuli (no ring laid over the disc)
    rs = (0.07, 0.11, 0.15, 0.19, 0.23)
    m.add("xband-disc", "body", "#E2D9B0", merge([disc(ac + V(0, 0, 0.125), (0, 0, 1), rs[0] - 0.012, 28)] +
                                                [disc(ac + V(0, 0, 0.125), (0, 0, 1), r1 - 0.012, 28, r_in=r0) for r0, r1 in zip(rs, rs[1:] + (0.252,))]))
    m.add("xband-rings", "body", "#8A6A3A", merge([disc(ac + V(0, 0, 0.125), (0, 0, 1), r, 28, r_in=r - 0.012) for r in rs]))
    m.add("sband", "body", WHITE, frustum((-0.5, YB0 + 0.35, ZBE + 0.02), (-0.5, YB0 + 0.35, ZBE + 0.2), 0.07, 0.03, 10))
    m.add("box", "body", "#D8DADC", merge([box((-0.45, YB0 + 1.1, ZBE + 0.08), (0.35, 0.3, 0.14)), box((0.4, YB1 - 0.35, ZBE + 0.07), (0.3, 0.25, 0.12))]))
    # the bus's sky face: the laser terminal (a white drum and its dark dome), two small navigation patches, a sun sensor
    lc = V(-0.3, YB0 + 0.9, ZS - 0.02)
    m.add("lct", "body", WHITE, frustum(lc, lc + V(0, 0, -0.3), 0.22, 0.22, 18))
    m.add("lct-dome", "body", "#2E3238", frustum(lc + V(0, 0, -0.3), lc + V(0, 0, -0.42), 0.16, 0.06, 16))
    m.add("gnss", "body", WHITE, merge([frustum((x, YB0 + 0.35, ZS - 0.02), (x, YB0 + 0.35, ZS - 0.07), 0.07, 0.06, 12) for x in (0.2, 0.55)]))
    # the far end: the grey launch ring, the four thrusters, the battery box
    m.add("launch-ring", "body", "#9AA1AB", frustum((0, YB0 - 0.01, 0), (0, YB0 - 0.12, 0), 0.62, 0.6, 32, caps=False))
    m.add("launch-ring-flange", "body", GREY, disc((0, YB0 - 0.12, 0), (0, -1, 0), 0.66, 32, r_in=0.56))
    for sx in (-1, 1):
        for sz in (-1, 1):
            p = V(sx * 0.72, YB0 - 0.01, sz * 0.78)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, -0.1, 0), 0.025, 0.045, 8, caps=False))
    # harness from the bus to the instrument up the +X side, clipped
    harness(m, [(W / 2 + 0.03, YB1 - 0.6, -0.5), (W / 2 + 0.03, YB1 - 0.05, -0.5), (W / 2 - 0.02, YI0 + 0.3, -0.55)], 0.018, "#C9C6BC", clips=GREY)
    # THE WING: three panels of 1.25 x 1.9 m out of the middle of the +X side on a short white yoke, in the plane of the body's
    # length with the cells to the Earth face's side, as the model photograph shows it (the first build turned it 45 degrees)
    w = Model("wing")
    array_wing(w, 1, 0.0, 3, 1.25, 1.9, (6, 4), yoke=0.45, cell_col="#22335F", frame_col=WHITE, back_col="#3A3F48", line_col="#9FAABB")
    w.transform(R=rot((1, 0, 0), 90))
    w.transform(t=(W / 2, (YB0 + YB1) / 2 + 0.2, 0.0))
    m.parts += w.parts
    return palette(m, {(None, "#9FAABB"): MESH, (None, "#9AA1AB"): MESH, (None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK,
                       (None, "#D8DADC"): WHITE, (None, "#C9C6BC"): "#E2D9B0", (None, "#0B0D10"): "#0B0D10", (None, "#1A2230"): "#1A2230"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
