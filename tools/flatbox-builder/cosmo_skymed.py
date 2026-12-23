"""COSMO-SkyMed, the first generation (Thales Alenia Space Italia for ASI, 2007 to 2010): NORAD 31598, 32376, 33412, 37216.

Metres, the app's axes: the radar antenna's face toward the Earth (+Z), its 5.7 m length along X, the bus behind it toward -Z, the two
wings along X on booms from the bus's flanks with their cells toward +Y.

PUBLISHED: Wikipedia ('COSMO-SkyMed', facts): a phased-array radar antenna of 1.4 x 5.7 m, two solar arrays, about 1 700 kg.
McDowell's GCAT (CC BY 4.0): bus PRIMA, 1 870 kg at launch (1 700 kg dry), length 1.4 m, diameter 1.4 m, span 12.0 m, 'Box + 2 Pan'.
READ OFF A PICTURE, LOOKED AT ONLY (the COSMO-SkyMed picture on ESA's Earth Online mission page; all rights reserved, nothing of it is
in the file; redrawn 23 Dec 2026 to follow it instead of pictures on a site whose terms forbid reuse): a box in crinkled gold foil with
a white dish on its face and a small gold bracket under it; in front of it the long antenna, a grey face of square tiles in a
silver-edged frame; two long wings of four violet panels, each on a dark boom with a wire from the bus.
OURS (not published): the box's 1.9 m height (GCAT's 1.4 m is drawn as its side: the picture shows a box taller than wide), the
antenna's 0.12 m depth and its 20 x 4 tiles, the panels' 1.1 x 1.65 m and the 0.9 m booms (two wings of 0.9 + 4 x 1.1 m and the box
make GCAT's 12 m), every dish, bracket, sensor and thruster.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "cosmo-skymed"
B, H = 1.4, 1.9
AL, AW, AT = 5.7, 1.4, 0.12
ZB = H / 2
ZA = ZB + 0.1
DARK = "#202328"
FRAME = "#B4BAC2"
TILE = "#6D737C"
CELL = "#6A4FA8"
LINE = "#A48AD6"
BACKP = "#4A4F58"
WHITE = "#ECEDEC"


def wing(m, s):
    """A dark boom of 0.9 m out of the bus's +/-X flank, a wire from the bus's corner to the boom's end, then four 1.1 x 1.65 m panels."""
    zc = -0.15
    x0 = s * B / 2
    m.add("sada", "body", DARK, frustum((x0, 0, zc), (x0 + s * 0.16, 0, zc), 0.11, 0.09, 12))
    xe = x0 + s * 0.9
    m.add("boom", "body", DARK, rod((x0 + s * 0.16, 0, zc), (xe, 0, zc), 0.04, 8))
    m.add("boom", "body", DARK, box((xe, 0, zc), (0.06, 0.06, 1.5)))
    m.add("wire", "body", FRAME, merge([rod((x0, 0, zc + k * 0.85), (xe, 0, zc + k * 0.72), 0.006, 4) for k in (-1, 1)]))
    pl, pw, g = 1.1, 1.65, 0.03
    x = xe + s * 0.03
    for i in range(4):
        xc = x + s * pl / 2
        m.add("panel-edge", "body", DARK, box((xc, 0, zc), (pl, 0.03, pw), faces="xXzZ"))
        m.add("panel-back", "body", BACKP, grid((xc, -0.015, zc), (1, 0, 0), (0, 0, 1), pl, pw))
        border, cm = inlay((xc, 0.015, zc), (0, 0, 1), (1, 0, 0), -pw / 2, pw / 2, -pl / 2, pl / 2,
                           [cell_rects(-pw / 2 + 0.03, pw / 2 - 0.03, -pl / 2 + 0.03, pl / 2 - 0.03, 10, 7, 0.012)])
        m.add("panel-line", "body", LINE, border)
        m.add("solar-panel", "solar-panel", CELL, cm)
        if i < 3:
            m.add("hinge", "body", DARK, merge([box((x + s * (pl + g / 2), 0, zc + k * 0.5), (g + 0.03, 0.045, 0.08)) for k in (-1, 1)]))
        x += s * (pl + g)


def build():
    m = Model(FILE_ID)
    blanket_box(m, "bus", (0, 0, 0), (B, B, H), FOIL_GOLD, faces="xXyY", seed=7, crinkle=0.016, panels=(2, 2))
    m.add("deck", "body", DARK, box((0, 0, 0), (B, B, H), faces="zZ"))
    # the white dish on the -Y face (the data downlink), on a short stalk; the small gold bracket under the bus (sun sensors)
    m.add("dish-stalk", "body", DARK, frustum((0.1, -B / 2 - 0.02, 0.2), (0.1, -B / 2 - 0.12, 0.2), 0.05, 0.05, 10))
    m.add("dish", "body", WHITE, lathe((0.1, -B / 2 - 0.12, 0.2), (0, -1, 0), [(0.0, 0.0), (0.02, 0.1), (0.06, 0.2), (0.09, 0.26)], 20, closed=True))
    m.add("bracket", "body", "#C9A24A", merge([box((-0.2, -B / 2 - 0.08, ZB - 0.1), (0.1, 0.16, 0.06)), box((-0.2, -B / 2 - 0.16, ZB - 0.2), (0.16, 0.04, 0.2))]))
    m.add("radiator", "body", WHITE, merge([box((sx * 0.3, B / 2 + 0.035, -0.4), (0.45, 0.02, 0.6)) for sx in (-1, 1)]))
    # the sky end: the launch ring, two TT&C antennas, a star tracker, four thrusters
    zt = -H / 2
    m.add("ring", "body", FRAME, frustum((0, 0, zt), (0, 0, zt - 0.1), 0.5, 0.48, 32, caps=False))
    m.add("ring", "body", FRAME, disc((0, 0, zt - 0.1), (0, 0, -1), 0.48, 32, r_in=0.43))
    m.add("ttc", "body", WHITE, merge([frustum((sx * 0.55, 0.55, zt), (sx * 0.55, 0.55, zt - 0.14), 0.05, 0.03, 10) for sx in (-1, 1)]))
    m.add("thrusters", "body", FRAME, merge([frustum((sx * 0.55, -0.55, zt), (sx * 0.55, -0.55, zt - 0.08), 0.022, 0.04, 10, caps=False) for sx in (-1, 1)]))
    tracker(m, (0.0, 0.5, zt), (0, 0.3, -1), up=(1, 0, 0), r=0.04)
    # the antenna: a silver-edged frame, its Earth face 20 x 4 grey tiles, a dark back on four mounts
    c = V(0, 0, ZA + AT / 2)
    m.add("antenna-edge", "body", FRAME, box(c, (AL, AW, AT), faces="xXyY"))
    m.add("antenna-back", "body", DARK, box(c, (AL, AW, AT), faces="z"))
    tiles, strips = flush_field(V(0, 0, ZA + AT), (1, 0, 0), (0, 1, 0), AL, AW, 20, 4, margin=0.06, gap=0.02)
    m.add("antenna-face", "body", TILE, tiles)
    m.add("antenna-frame", "body", FRAME, strips)
    m.add("mounts", "body", DARK, merge([box((x, y, ZB + 0.05), (0.12, 0.12, 0.1)) for x in (-0.45, 0.45) for y in (-0.45, 0.45)]))
    m.add("mounts", "body", DARK, merge([rod((sx * 0.6, sy * 0.55, ZB), (sx * 2.2, sy * 0.55, ZA), 0.02, 6) for sx in (-1, 1) for sy in (-1, 1)]))
    for s in (-1, 1):
        wing(m, s)
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): FRAME, (None, "#1A2230"): DARK, (None, TAPE): FRAME})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
